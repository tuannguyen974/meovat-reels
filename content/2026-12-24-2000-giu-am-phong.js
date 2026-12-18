(function () {
  const CONTENT = {
  "hook": [
    "Phòng ngủ lạnh",
    "buốt mỗi đêm?"
  ],
  "hero": "🛏️",
  "heroBad": "🥶",
  "steps": [
    {
      "props": [
        "🧣",
        "🚪"
      ],
      "motion": "cover",
      "text": "Chèn khăn cuộn vào khe cửa"
    },
    {
      "props": [
        "🌙",
        "🛏️"
      ],
      "motion": "default",
      "text": "Kéo rèm dày khi trời tối"
    },
    {
      "props": [
        "🧦",
        "🛏️"
      ],
      "motion": "drop",
      "text": "Đi tất mỏng khi ngủ"
    }
  ],
  "before": {
    "emoji": "🥶",
    "label": "TRƯỚC"
  },
  "after": {
    "emoji": "😴",
    "label": "SAU"
  },
  "win": [
    "ẤM HƠN",
    "không tốn điện!"
  ],
  "ask": [
    "Bạn giữ ấm",
    "bằng cách nào?"
  ],
  "a": "1 = Máy sưởi",
  "b": "2 = Chăn dày",
  "color": "#4A90C8"
};
  if (typeof module !== 'undefined') module.exports = CONTENT; else globalThis.CONTENT = CONTENT;
})();
