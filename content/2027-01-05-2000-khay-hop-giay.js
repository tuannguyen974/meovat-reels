(function () {
  const CONTENT = {
  "hook": [
    "Đừng vứt",
    "hộp giày đi!"
  ],
  "hero": "📦",
  "heroBad": "😵",
  "steps": [
    {
      "props": [
        "✂️",
        "📦"
      ],
      "motion": "chop",
      "text": "Cắt hộp giày thành khay thấp"
    },
    {
      "props": [
        "🎨",
        "📦"
      ],
      "motion": "default",
      "text": "Dán giấy màu cho đẹp"
    },
    {
      "props": [
        "🗄️",
        "📦"
      ],
      "motion": "drop",
      "text": "Đặt vào ngăn kéo, chia đồ theo loại"
    }
  ],
  "before": {
    "emoji": "😵",
    "label": "TRƯỚC"
  },
  "after": {
    "emoji": "📦",
    "label": "SAU"
  },
  "win": [
    "GỌN GÀNG",
    "không tốn tiền!"
  ],
  "ask": [
    "Bạn có giữ",
    "hộp giày không?"
  ],
  "a": "1 = Vứt luôn",
  "b": "2 = Giữ lại dùng",
  "color": "#3C9D6B"
};
  if (typeof module !== 'undefined') module.exports = CONTENT; else globalThis.CONTENT = CONTENT;
})();
