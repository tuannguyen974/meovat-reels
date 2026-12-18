(function () {
  const CONTENT = {
  "kind": "quiz",
  "series": "Đúng hay Sai #1",
  "hook": [
    "Mẹo giữ chuối lâu chín.",
    "Bạn biết chưa?"
  ],
  "color": "#4A90C8",
  "items": [
    {
      "q": "Để chuối chung với táo giúp chuối chín chậm hơn",
      "a": false,
      "why": "Táo tiết khí ethylene làm chuối chín nhanh hơn, nên để riêng"
    },
    {
      "q": "Bọc kín cuống chuối bằng màng bọc giúp chuối chậm chín hơn",
      "a": true,
      "why": "Cuống là nơi thoát nhiều khí ethylene, bọc lại giúp chậm chín"
    }
  ],
  "cta": [
    "Lưu lại để dùng dần",
    "Theo dõi xem mẹo tiếp theo"
  ]
};
  if (typeof module !== 'undefined') module.exports = CONTENT; else globalThis.CONTENT = CONTENT;
})();
