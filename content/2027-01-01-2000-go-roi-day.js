(function () {
  const CONTENT = {
  "hook": [
    "Năm mới gọn gàng:",
    "hết rối dây sạc!"
  ],
  "hero": "🔌",
  "heroBad": "😵",
  "steps": [
    {
      "props": [
        "🔌",
        "🌀"
      ],
      "motion": "spin",
      "text": "Quấn dây thành vòng số 8"
    },
    {
      "props": [
        "🖇️",
        "🔌"
      ],
      "motion": "default",
      "text": "Kẹp lại bằng kẹp giấy"
    },
    {
      "props": [
        "📦",
        "🔌"
      ],
      "motion": "drop",
      "text": "Xếp vào hộp, dán nhãn từng loại"
    }
  ],
  "before": {
    "emoji": "😵",
    "label": "TRƯỚC"
  },
  "after": {
    "emoji": "🔌",
    "label": "SAU"
  },
  "win": [
    "GỌN GÀNG",
    "dễ tìm!"
  ],
  "ask": [
    "Dây sạc nhà bạn",
    "có rối không?"
  ],
  "a": "1 = Rối lắm",
  "b": "2 = Gọn rồi",
  "color": "#4A90C8"
};
  if (typeof module !== 'undefined') module.exports = CONTENT; else globalThis.CONTENT = CONTENT;
})();
