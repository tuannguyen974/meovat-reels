(function () {
  const CONTENT = {
  "kind": "quiz",
  "series": "Mẹo Tết #9",
  "hook": [
    "Mẹo bếp ngày Tết",
    "đúng hay sai?"
  ],
  "color": "#4A90C8",
  "items": [
    {
      "q": "Bánh chưng còn nóng không nên bọc kín ni lông",
      "a": true,
      "why": "Bọc kín lúc nóng dễ đọng hơi nước, bánh nhanh mốc"
    },
    {
      "q": "Hâm đi hâm lại thức ăn nhiều lần không ảnh hưởng gì",
      "a": false,
      "why": "Mỗi lần chỉ nên lấy phần đủ ăn để hâm, tránh hâm nhiều lần"
    }
  ],
  "cta": [
    "Lưu lại để dùng dần",
    "Theo dõi xem mẹo tiếp theo"
  ]
};
  if (typeof module !== 'undefined') module.exports = CONTENT; else globalThis.CONTENT = CONTENT;
})();
