(function () {
  const CONTENT = {
  "hook": [
    "Rau mùi mua về",
    "hai hôm đã héo?"
  ],
  "hero": "🌿",
  "heroBad": "🥀",
  "steps": [
    {
      "props": [
        "✂️",
        "🌿"
      ],
      "motion": "chop",
      "text": "Cắt bớt 1cm cuống rau"
    },
    {
      "props": [
        "🫙",
        "💧"
      ],
      "motion": "drop",
      "text": "Cắm rau vào lọ có ít nước"
    },
    {
      "props": [
        "🛍️",
        "❄️"
      ],
      "motion": "cover",
      "text": "Trùm túi lỏng, để ngăn mát"
    }
  ],
  "before": {
    "emoji": "🥀",
    "label": "TRƯỚC"
  },
  "after": {
    "emoji": "🌿",
    "label": "SAU"
  },
  "win": [
    "TƯƠI LÂU",
    "hơn hẳn!"
  ],
  "ask": [
    "Nhà bạn bảo quản",
    "rau thơm kiểu gì?"
  ],
  "a": "1 = Để tủ lạnh",
  "b": "2 = Cắm nước",
  "color": "#3C9D6B"
};
  if (typeof module !== 'undefined') module.exports = CONTENT; else globalThis.CONTENT = CONTENT;
})();
