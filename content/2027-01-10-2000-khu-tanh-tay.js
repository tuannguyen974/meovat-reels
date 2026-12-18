(function () {
  const CONTENT = {
  "hook": [
    "Làm cá xong",
    "tay tanh mãi?"
  ],
  "hero": "✋",
  "heroBad": "🐟",
  "steps": [
    {
      "props": [
        "🍋",
        "✋"
      ],
      "motion": "wipe",
      "text": "Chà tay với nước cốt chanh"
    },
    {
      "props": [
        "🧼",
        "✋"
      ],
      "motion": "wipe",
      "text": "Rửa lại bằng xà phòng, nước ấm"
    },
    {
      "props": [
        "🧻",
        "✋"
      ],
      "motion": "default",
      "text": "Lau khô tay bằng khăn sạch"
    }
  ],
  "before": {
    "emoji": "🐟",
    "label": "TRƯỚC"
  },
  "after": {
    "emoji": "✋",
    "label": "SAU"
  },
  "win": [
    "HẾT TANH",
    "sạch tay!"
  ],
  "ask": [
    "Tuần sau bạn muốn",
    "xem mẹo gì?"
  ],
  "a": "1 = Mẹo bếp Tết",
  "b": "2 = Mẹo dọn nhà",
  "color": "#E8604A"
};
  if (typeof module !== 'undefined') module.exports = CONTENT; else globalThis.CONTENT = CONTENT;
})();
