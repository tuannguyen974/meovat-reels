(function () {
  const CONTENT = {
  "hook": [
    "Bạn có đang",
    "sạc pin sai cách?"
  ],
  "hero": "📱",
  "heroBad": "🔋",
  "steps": [
    {
      "props": [
        "🔌",
        "📱"
      ],
      "motion": "default",
      "text": "Dùng sạc chính hãng hoặc đạt chuẩn"
    },
    {
      "props": [
        "🔋",
        "📱"
      ],
      "motion": "default",
      "text": "Giữ pin trong khoảng 20–80%"
    },
    {
      "props": [
        "🌡️",
        "📱"
      ],
      "motion": "default",
      "text": "Tránh vừa sạc vừa chơi game nặng"
    }
  ],
  "before": {
    "emoji": "🔋",
    "label": "TRƯỚC"
  },
  "after": {
    "emoji": "📱",
    "label": "SAU"
  },
  "win": [
    "PIN BỀN",
    "lâu chai!"
  ],
  "ask": [
    "Bạn hay sạc",
    "lúc nào?"
  ],
  "a": "1 = Sạc qua đêm",
  "b": "2 = Sạc khi gần hết",
  "color": "#3C9D6B"
};
  if (typeof module !== 'undefined') module.exports = CONTENT; else globalThis.CONTENT = CONTENT;
})();
