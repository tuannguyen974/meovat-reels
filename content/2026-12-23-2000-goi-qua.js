(function () {
  const CONTENT = {
  "hook": [
    "Hết giấy gói quà?",
    "Dùng giấy báo!"
  ],
  "hero": "🎁",
  "heroBad": "📦",
  "steps": [
    {
      "props": [
        "📰",
        "📦"
      ],
      "motion": "cover",
      "text": "Đặt hộp quà lên tờ giấy báo cũ"
    },
    {
      "props": [
        "✂️",
        "📰"
      ],
      "motion": "chop",
      "text": "Cắt giấy dư, gấp mép thật gọn"
    },
    {
      "props": [
        "🎀",
        "📦"
      ],
      "motion": "default",
      "text": "Buộc ruy băng hoặc dây gai"
    }
  ],
  "before": {
    "emoji": "📦",
    "label": "TRƯỚC"
  },
  "after": {
    "emoji": "🎁",
    "label": "SAU"
  },
  "win": [
    "ĐẸP MÀ",
    "tiết kiệm!"
  ],
  "ask": [
    "Bạn gói quà Tết",
    "bằng gì?"
  ],
  "a": "1 = Giấy gói mua",
  "b": "2 = Giấy báo cũ",
  "color": "#E8604A"
};
  if (typeof module !== 'undefined') module.exports = CONTENT; else globalThis.CONTENT = CONTENT;
})();
