#!/usr/bin/env python3
"""Post due Reels to Instagram and videos to Threads via the official Meta APIs.

Reads content/meta-schedule.json (date, time in Asia/Bangkok, video URL, caption,
optional "ai": true for realistic AI video, which turns on the platform AI label).
Posts every entry whose time falls in [now - BEFORE, now + AFTER] minutes.
Tokens come from env: INS_API_TOKEN (Facebook user token with
instagram_content_publish) and THREADS_API_TOKEN. Tokens are never printed.

Usage: python3 scripts/meta_post.py [--dry-run] [--only ig|threads]
"""
import json, os, sys, time, urllib.parse, urllib.request
from datetime import datetime, timedelta, timezone

VN = timezone(timedelta(hours=7))
IG_USER = "17841405440000536"
FB = "https://graph.facebook.com/v21.0"
TH = "https://graph.threads.net/v1.0"
BEFORE, AFTER = 40, 10  # minutes

def call(method, url, params):
    data = urllib.parse.urlencode(params).encode()
    if method == "GET":
        req = urllib.request.Request(url + "?" + data.decode())
    else:
        req = urllib.request.Request(url, data=data, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        body = e.read().decode(errors="replace")
        raise RuntimeError(f"HTTP {e.code}: {body[:300]}")

def wait_ready(url, tok, field, ok, bad, tries=40, gap=15):
    for _ in range(tries):
        st = call("GET", url, {"fields": field, "access_token": tok}).get(field, "")
        if st in ok:
            return
        if st in bad:
            raise RuntimeError(f"container status {st}")
        time.sleep(gap)
    raise RuntimeError("container not ready in time")

def ai_label(e, field):
    return {field: "true"} if e.get("ai") else {}

def label_status(url, tok, field):
    """Read the AI label back. Never raises: the post is already live by now."""
    try:
        return call("GET", url, {"fields": field, "access_token": tok}).get(field, "not returned")
    except Exception as ex:
        return f"unreadable ({ex})"

def post_ig(e, tok):
    c = call("POST", f"{FB}/{IG_USER}/media", {
        "media_type": "REELS", "video_url": e["video"], "caption": e["caption"],
        "share_to_feed": "true", "access_token": tok, **ai_label(e, "is_ai_generated")})["id"]
    wait_ready(f"{FB}/{c}", tok, "status_code", {"FINISHED"}, {"ERROR", "EXPIRED"})
    pid = call("POST", f"{FB}/{IG_USER}/media_publish",
               {"creation_id": c, "access_token": tok})["id"]
    if e.get("ai"):
        return f"{pid} AI label={label_status(f'{FB}/{pid}', tok, 'is_ai_generated')}"
    return pid

def post_threads(e, tok):
    text = e.get("threads_caption", e["caption"])[:500]
    c = call("POST", f"{TH}/me/threads", {
        "media_type": "VIDEO", "video_url": e["video"], "text": text,
        "access_token": tok, **ai_label(e, "is_made_with_ai")})["id"]
    wait_ready(f"{TH}/{c}", tok, "status", {"FINISHED"}, {"ERROR", "EXPIRED"})
    pid = call("POST", f"{TH}/me/threads_publish",
               {"creation_id": c, "access_token": tok})["id"]
    for txt in e.get("threads_replies", []):
        time.sleep(10)
        r = call("POST", f"{TH}/me/threads", {"media_type": "TEXT", "text": txt[:500],
                 "reply_to_id": pid, "access_token": tok})["id"]
        time.sleep(5)
        call("POST", f"{TH}/me/threads_publish", {"creation_id": r, "access_token": tok})
    return pid

def main():
    dry = "--dry-run" in sys.argv
    only = sys.argv[sys.argv.index("--only") + 1] if "--only" in sys.argv else None
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    sched = json.load(open(os.path.join(root, "content", "meta-schedule.json")))
    now = datetime.now(VN)
    due = []
    for e in sched:
        t = datetime.fromisoformat(f"{e['date']}T{e['time']}:00").replace(tzinfo=VN)
        if now - timedelta(minutes=BEFORE) <= t <= now + timedelta(minutes=AFTER):
            due.append((t, e))
    print(f"now {now:%Y-%m-%d %H:%M} VN, due: {len(due)}")
    toks = {"ig": os.environ.get("INS_API_TOKEN", ""), "threads": os.environ.get("THREADS_API_TOKEN", "")}
    fails = 0
    for t, e in sorted(due, key=lambda x: x[0]):
        name = e["video"].rsplit("/", 1)[-1]
        for net, fn in (("ig", post_ig), ("threads", post_threads)):
            if only and net != only:
                continue
            if not toks[net]:
                print(f"{e['date']} {e['time']} {net}: SKIP (token missing)"); fails += 1; continue
            if dry:
                print(f"{e['date']} {e['time']} {net}: would post {name}"); continue
            try:
                pid = fn(e, toks[net])
                print(f"{e['date']} {e['time']} {net}: OK {pid} ({name})")
            except Exception as ex:
                fails += 1
                print(f"{e['date']} {e['time']} {net}: FAIL {ex} ({name})")
    sys.exit(1 if fails else 0)

if __name__ == "__main__":
    main()
