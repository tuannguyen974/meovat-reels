(function () {
  const CONTENT = {
  "hook": [
    "Giày ướt sũng",
    "sáng mai phải đi?"
  ],
  "hero": "👟",
  "heroBad": "💦",
  "steps": [
    {
      "props": [
        "📰",
        "👟"
      ],
      "motion": "drop",
      "text": "Nhét giấy báo vào trong giày"
    },
    {
      "props": [
        "🔄",
        "📰"
      ],
      "motion": "spin",
      "text": "Thay giấy mới khi giấy ướt"
    },
    {
      "props": [
        "🌬️",
        "👟"
      ],
      "motion": "default",
      "text": "Để chỗ thoáng gió, tránh nguồn nhiệt mạnh"
    }
  ],
  "before": {
    "emoji": "💦",
    "label": "TRƯỚC"
  },
  "after": {
    "emoji": "👟",
    "label": "SAU"
  },
  "win": [
    "KHÔ NHANH",
    "không hôi!"
  ],
  "ask": [
    "Bạn làm khô giày",
    "bằng gì?"
  ],
  "a": "1 = Máy sấy",
  "b": "2 = Giấy báo",
  "color": "#3C9D6B"
};
  if (typeof module !== 'undefined') module.exports = CONTENT; else globalThis.CONTENT = CONTENT;
})();
