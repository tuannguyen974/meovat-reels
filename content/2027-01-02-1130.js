(function () {
  const CONTENT = {
  "kind": "quiz",
  "series": "Mẹo Tết #3",
  "hook": [
    "Mẹo sắm Tết:",
    "đúng hay sai?"
  ],
  "color": "#E8604A",
  "items": [
    {
      "q": "Mua bánh mứt Tết nên xem kỹ hạn dùng và nhãn mác",
      "a": true,
      "why": "Hàng không nhãn, không hạn dùng dễ kém chất lượng"
    },
    {
      "q": "Hoa quả bóng đẹp bất thường luôn là quả tươi ngon nhất",
      "a": false,
      "why": "Vỏ bóng bất thường có thể do phủ sáp, nên chọn quả tự nhiên và rửa kỹ"
    }
  ],
  "cta": [
    "Lưu lại để dùng dần",
    "Theo dõi xem mẹo tiếp theo"
  ]
};
  if (typeof module !== 'undefined') module.exports = CONTENT; else globalThis.CONTENT = CONTENT;
})();
