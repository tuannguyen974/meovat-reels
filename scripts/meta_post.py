#!/usr/bin/env python3
"""Post due Reels to Instagram and videos to Threads via the official Meta APIs.

Reads content/meta-schedule.json (date, time in Asia/Bangkok, video URL, caption,
optional "ai": true for realistic AI video, which turns on the platform AI label).
Posts every entry whose time falls in [now - BEFORE, now + AFTER] minutes.
Tokens come from env: INS_API_TOKEN (Facebook user token with
instagram_content_publish) and THREADS_API_TOKEN. Everything printed, errors and
tracebacks included, goes through Redactor, so tokens never reach a log.

Usage: python3 scripts/meta_post.py [--dry-run] [--only ig|threads]
"""
import json, os, re, sys, time, urllib.parse, urllib.request
from datetime import datetime, timedelta, timezone

VN = timezone(timedelta(hours=7))
IG_USER = "17841405440000536"
FB = "https://graph.facebook.com/v21.0"
TH = "https://graph.threads.net/v1.0"
BEFORE, AFTER = 40, 10  # minutes
# Scheduled run times (VN). With --catch-up, a run posts every entry due after the
# previous run time and up to now+AFTER, so entries at odd times (e.g. 22:46) are
# posted by the next run, exactly once, without a ledger. Keep in sync with the
# "Đăng IG + Threads" scheduled tasks.
# Meta treats Facebook, Instagram and Threads as one actor: never publish the same
# content on two of them at once. Facebook goes out at the scheduled time t (scheduled
# on Meta's side), Instagram at t+5 min, Threads at t+10 min, and any two publish
# calls in one run are at least GAP apart. Rule from Tuan, 23/12/2026.
GAP = timedelta(minutes=5)
OFFSET = {"ig": GAP, "threads": 2 * GAP}

RUN_TIMES = ["06:27", "09:27", "11:30", "18:30", "20:02", "22:52"]

def prev_run(now):
    """Latest scheduled run time strictly more than 15 minutes before now."""
    cands = []
    for d in (0, 1):
        day = (now - timedelta(days=d)).date()
        for hm in RUN_TIMES:
            h, m = map(int, hm.split(":"))
            t = datetime(day.year, day.month, day.day, h, m, tzinfo=VN)
            if t < now - timedelta(minutes=15):
                cands.append(t)
    return max(cands)


TOKEN_ENV = ("INS_API_TOKEN", "THREADS_API_TOKEN")
TOKEN_RE = re.compile(r"\b(?:THAA|EAA|IGAA|IGQ)[A-Za-z0-9_\-]{16,}|(?<=access_token=)[^&\s\"']+")

def redact(text):
    for name in TOKEN_ENV:
        tok = os.environ.get(name, "")
        if tok:
            text = text.replace(tok, "***").replace(urllib.parse.quote_plus(tok), "***")
    return TOKEN_RE.sub("***", text)

class Redactor:
    """Wraps a text stream. Holds back partial lines so a split token is still caught."""
    def __init__(self, out):
        self.out, self.buf = out, ""
    def write(self, text):
        self.buf += text
        done, nl, self.buf = self.buf.rpartition("\n")
        if nl:
            self.out.write(redact(done) + nl)
            self.out.flush()
        return len(text)
    def flush(self):
        self.out.flush()
    def close_line(self):
        self.out.write(redact(self.buf))
        self.buf = ""
        self.out.flush()

def call(method, url, params):
    data = urllib.parse.urlencode(params).encode()
    if method == "GET":
        req = urllib.request.Request(url + "?" + data.decode())
    else:
        req = urllib.request.Request(url, data=data, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            res = json.load(r)
            if isinstance(res, dict):
                res.pop("paging", None)  # its next/previous links contain the token
            return res
    except urllib.error.HTTPError as e:
        body = e.read().decode(errors="replace")
        raise RuntimeError(f"HTTP {e.code}: {redact(body)[:300]}")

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
        "share_to_feed": "true", "access_token": tok, **ai_label(e, "is_ai_generated"),
        **({"cover_url": e["cover"]} if e.get("cover") else {})})["id"]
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
    # --at "YYYY-MM-DD HH:MM": catch-up for one missed slot, ignores the time window
    at = sys.argv[sys.argv.index("--at") + 1] if "--at" in sys.argv else None
    catch_up = "--catch-up" in sys.argv
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    sched = json.load(open(os.path.join(root, "content", "meta-schedule.json")))
    now = datetime.now(VN)
    if "--now" in sys.argv:  # testing: --now "YYYY-MM-DD HH:MM"
        now = datetime.fromisoformat(sys.argv[sys.argv.index("--now") + 1]).replace(tzinfo=VN)
    due = []
    for e in sched:
        if e.get("cancelled"):
            continue
        t = datetime.fromisoformat(f"{e['date']}T{e['time']}:00").replace(tzinfo=VN)
        if at:
            if f"{e['date']} {e['time']}" == at:
                due.append((t, e))
        elif catch_up:
            if prev_run(now) + timedelta(minutes=AFTER) < t <= now + timedelta(minutes=AFTER):
                due.append((t, e))
        elif now - timedelta(minutes=BEFORE) <= t <= now + timedelta(minutes=AFTER):
            due.append((t, e))
    print(f"now {now:%Y-%m-%d %H:%M} VN, due: {len(due)}")
    toks = {"ig": os.environ.get("INS_API_TOKEN", ""), "threads": os.environ.get("THREADS_API_TOKEN", "")}
    fails = 0
    last_call = None
    for t, e in sorted(due, key=lambda x: x[0]):
        name = e["video"].rsplit("/", 1)[-1]
        for net, fn in (("ig", post_ig), ("threads", post_threads)):
            if only and net != only:
                continue
            if not toks[net]:
                print(f"{e['date']} {e['time']} {net}: SKIP (token missing)"); fails += 1; continue
            start = t + OFFSET[net]
            if last_call:
                start = max(start, last_call + GAP)
            if dry:
                print(f"{e['date']} {e['time']} {net}: would post {name} at {start:%H:%M}"); last_call = start; continue
            wait = (start - datetime.now(VN)).total_seconds()
            if wait > 0:
                print(f"{net}: waiting {int(wait)}s (Meta gap rule)"); sys.stdout.flush()
                time.sleep(wait)
            last_call = datetime.now(VN)
            try:
                pid = fn(e, toks[net])
                print(f"{e['date']} {e['time']} {net}: OK {pid} ({name})")
            except Exception as ex:
                fails += 1
                print(f"{e['date']} {e['time']} {net}: FAIL {ex} ({name})")
    sys.exit(1 if fails else 0)

if __name__ == "__main__":
    import atexit
    sys.stdout, sys.stderr = Redactor(sys.stdout), Redactor(sys.stderr)
    atexit.register(lambda: (sys.stdout.close_line(), sys.stderr.close_line()))
    main()
