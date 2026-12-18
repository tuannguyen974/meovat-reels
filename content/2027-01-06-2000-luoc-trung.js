(function () {
  const CONTENT = {
  "hook": [
    "Luộc trứng",
    "bóc toàn dính vỏ?"
  ],
  "hero": "🥚",
  "heroBad": "😤",
  "steps": [
    {
      "props": [
        "💧",
        "🥚"
      ],
      "motion": "drop",
      "text": "Thả trứng vào nước đã sôi"
    },
    {
      "props": [
        "⏱️",
        "🥚"
      ],
      "motion": "default",
      "text": "Luộc 9–11 phút tùy độ chín"
    },
    {
      "props": [
        "🧊",
        "🥚"
      ],
      "motion": "drop",
      "text": "Ngâm ngay vào nước đá 5 phút"
    }
  ],
  "before": {
    "emoji": "😤",
    "label": "TRƯỚC"
  },
  "after": {
    "emoji": "🥚",
    "label": "SAU"
  },
  "win": [
    "BÓC LÀ TUỘT",
    "không dính!"
  ],
  "ask": [
    "Bạn thích trứng",
    "kiểu nào?"
  ],
  "a": "1 = Lòng đào",
  "b": "2 = Chín kỹ",
  "color": "#E8604A"
};
  if (typeof module !== 'undefined') module.exports = CONTENT; else globalThis.CONTENT = CONTENT;
})();
