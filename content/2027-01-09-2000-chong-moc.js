(function () {
  const CONTENT = {
  "hook": [
    "Trời nồm",
    "quần áo lên mốc?"
  ],
  "hero": "👕",
  "heroBad": "🦠",
  "steps": [
    {
      "props": [
        "☀️",
        "👕"
      ],
      "motion": "default",
      "text": "Phơi thật khô trước khi cất"
    },
    {
      "props": [
        "🫙",
        "🧂"
      ],
      "motion": "drop",
      "text": "Đặt hũ hạt hút ẩm trong tủ"
    },
    {
      "props": [
        "🚪",
        "👕"
      ],
      "motion": "default",
      "text": "Mở tủ cho thoáng khi trời khô ráo"
    }
  ],
  "before": {
    "emoji": "🦠",
    "label": "TRƯỚC"
  },
  "after": {
    "emoji": "👕",
    "label": "SAU"
  },
  "win": [
    "HẾT MỐC",
    "thơm tho!"
  ],
  "ask": [
    "Nhà bạn có bị",
    "nồm ẩm không?"
  ],
  "a": "1 = Có, khổ lắm",
  "b": "2 = Không",
  "color": "#4A90C8"
};
  if (typeof module !== 'undefined') module.exports = CONTENT; else globalThis.CONTENT = CONTENT;
})();
