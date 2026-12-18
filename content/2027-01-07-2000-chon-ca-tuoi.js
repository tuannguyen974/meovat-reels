(function () {
  const CONTENT = {
  "hook": [
    "Đi chợ Tết",
    "chọn cá sao cho tươi?"
  ],
  "hero": "🐟",
  "heroBad": "🤔",
  "steps": [
    {
      "props": [
        "👀",
        "🐟"
      ],
      "motion": "default",
      "text": "Mắt cá trong, lồi, không đục"
    },
    {
      "props": [
        "🔴",
        "🐟"
      ],
      "motion": "default",
      "text": "Mang cá đỏ tươi, không nhớt"
    },
    {
      "props": [
        "👆",
        "🐟"
      ],
      "motion": "default",
      "text": "Ấn thân cá thấy chắc, đàn hồi"
    }
  ],
  "before": {
    "emoji": "🤔",
    "label": "TRƯỚC"
  },
  "after": {
    "emoji": "🐟",
    "label": "SAU"
  },
  "win": [
    "CHỌN ĐÚNG",
    "cá tươi!"
  ],
  "ask": [
    "Bạn hay mua cá",
    "ở đâu?"
  ],
  "a": "1 = Chợ",
  "b": "2 = Siêu thị",
  "color": "#4A90C8"
};
  if (typeof module !== 'undefined') module.exports = CONTENT; else globalThis.CONTENT = CONTENT;
})();
