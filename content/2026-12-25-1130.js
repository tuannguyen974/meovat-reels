(function () {
  const CONTENT = {
  "kind": "quiz",
  "series": "Đúng hay Sai #2",
  "hook": [
    "2 thói quen bếp",
    "nhiều nhà vẫn làm"
  ],
  "color": "#4A90C8",
  "items": [
    {
      "q": "Rửa thịt gà sống dưới vòi nước giúp diệt vi khuẩn",
      "a": false,
      "why": "Rửa làm văng vi khuẩn ra bồn. Nấu chín kỹ mới diệt được khuẩn"
    },
    {
      "q": "Nước vo gạo có thể dùng để tưới cây",
      "a": true,
      "why": "Nước vo gạo không muối, không dầu tưới cây được, đỡ phí nước"
    }
  ],
  "cta": [
    "Lưu lại để dùng dần",
    "Theo dõi xem mẹo tiếp theo"
  ]
};
  if (typeof module !== 'undefined') module.exports = CONTENT; else globalThis.CONTENT = CONTENT;
})();
