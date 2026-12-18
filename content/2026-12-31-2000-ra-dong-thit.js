(function () {
  const CONTENT = {
  "hook": [
    "Quên rã đông thịt?",
    "Cứu ngay!"
  ],
  "hero": "🥩",
  "heroBad": "🧊",
  "steps": [
    {
      "props": [
        "🛍️",
        "🥩"
      ],
      "motion": "cover",
      "text": "Cho thịt vào túi kín, ép hết khí"
    },
    {
      "props": [
        "🥣",
        "💧"
      ],
      "motion": "drop",
      "text": "Ngâm túi trong tô nước lạnh"
    },
    {
      "props": [
        "⏱️",
        "🥣"
      ],
      "motion": "default",
      "text": "Thay nước lạnh 30 phút một lần"
    }
  ],
  "before": {
    "emoji": "🧊",
    "label": "TRƯỚC"
  },
  "after": {
    "emoji": "🥩",
    "label": "SAU"
  },
  "win": [
    "MỀM NHANH",
    "vẫn an toàn!"
  ],
  "ask": [
    "Bạn hay rã đông",
    "bằng cách nào?"
  ],
  "a": "1 = Ngâm nước lạnh",
  "b": "2 = Ngăn mát",
  "color": "#E8604A"
};
  if (typeof module !== 'undefined') module.exports = CONTENT; else globalThis.CONTENT = CONTENT;
})();
