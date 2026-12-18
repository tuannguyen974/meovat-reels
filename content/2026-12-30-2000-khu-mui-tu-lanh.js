(function () {
  const CONTENT = {
  "hook": [
    "Mở tủ lạnh ra",
    "là có mùi?"
  ],
  "hero": "🧊",
  "heroBad": "🤢",
  "steps": [
    {
      "props": [
        "☕",
        "🫙"
      ],
      "motion": "pour",
      "text": "Phơi khô bã cà phê, cho vào hũ"
    },
    {
      "props": [
        "🫙",
        "🧊"
      ],
      "motion": "drop",
      "text": "Để hũ mở nắp trong ngăn mát"
    },
    {
      "props": [
        "🔄",
        "🫙"
      ],
      "motion": "spin",
      "text": "Thay bã mới mỗi tuần"
    }
  ],
  "before": {
    "emoji": "🤢",
    "label": "TRƯỚC"
  },
  "after": {
    "emoji": "😊",
    "label": "SAU"
  },
  "win": [
    "HẾT MÙI",
    "dễ chịu hẳn!"
  ],
  "ask": [
    "Bạn khử mùi",
    "tủ lạnh bằng gì?"
  ],
  "a": "1 = Bã cà phê",
  "b": "2 = Than hoạt tính",
  "color": "#3C9D6B"
};
  if (typeof module !== 'undefined') module.exports = CONTENT; else globalThis.CONTENT = CONTENT;
})();
