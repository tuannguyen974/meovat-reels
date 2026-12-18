(function () {
  const CONTENT = {
  "hook": [
    "Đừng tháo rèm",
    "ra giặt nữa!"
  ],
  "hero": "🪟",
  "heroBad": "😷",
  "steps": [
    {
      "props": [
        "🧹",
        "🪟"
      ],
      "motion": "wipe",
      "text": "Hút bụi rèm bằng đầu hút có chổi"
    },
    {
      "props": [
        "🧽",
        "🪟"
      ],
      "motion": "wipe",
      "text": "Lau vết bẩn bằng khăn ẩm vắt kỹ"
    },
    {
      "props": [
        "🌬️",
        "🪟"
      ],
      "motion": "default",
      "text": "Mở cửa cho rèm khô thoáng"
    }
  ],
  "before": {
    "emoji": "😷",
    "label": "TRƯỚC"
  },
  "after": {
    "emoji": "🪟",
    "label": "SAU"
  },
  "win": [
    "SẠCH BỤI",
    "không cần tháo!"
  ],
  "ask": [
    "Tuần sau bạn muốn",
    "xem mẹo gì?"
  ],
  "a": "1 = Mẹo bếp Tết",
  "b": "2 = Mẹo dọn nhà",
  "color": "#4A90C8"
};
  if (typeof module !== 'undefined') module.exports = CONTENT; else globalThis.CONTENT = CONTENT;
})();
