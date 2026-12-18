(function () {
  const CONTENT = {
  "hook": [
    "Chiên cá mà",
    "dầu bắn tung tóe?"
  ],
  "hero": "🍳",
  "heroBad": "😖",
  "steps": [
    {
      "props": [
        "🧻",
        "🐟"
      ],
      "motion": "wipe",
      "text": "Thấm thật khô cá bằng giấy"
    },
    {
      "props": [
        "🍳",
        "🐟"
      ],
      "motion": "drop",
      "text": "Thả cá nhẹ từ mép chảo, xa người"
    },
    {
      "props": [
        "🛡️",
        "🍳"
      ],
      "motion": "cover",
      "text": "Dùng nắp hoặc lưới chắn dầu"
    }
  ],
  "before": {
    "emoji": "😖",
    "label": "TRƯỚC"
  },
  "after": {
    "emoji": "🍳",
    "label": "SAU"
  },
  "win": [
    "HẾT BẮN",
    "an toàn hơn!"
  ],
  "ask": [
    "Bạn hay chiên",
    "bằng gì?"
  ],
  "a": "1 = Chảo thường",
  "b": "2 = Nồi chiên không dầu",
  "color": "#E8604A"
};
  if (typeof module !== 'undefined') module.exports = CONTENT; else globalThis.CONTENT = CONTENT;
})();
