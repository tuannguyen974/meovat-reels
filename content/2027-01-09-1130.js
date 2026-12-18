(function () {
  const CONTENT = {
  "kind": "quiz",
  "series": "Mẹo Tết #17",
  "hook": [
    "Mẹo an toàn",
    "ngày Tết: đúng hay sai?"
  ],
  "color": "#4A90C8",
  "items": [
    {
      "q": "Cắm nhiều thiết bị công suất lớn chung một ổ điện là an toàn",
      "a": false,
      "why": "Dễ quá tải, nóng dây và gây cháy. Nên chia ra nhiều ổ"
    },
    {
      "q": "Nên rút điện thiết bị trước khi đi chơi Tết dài ngày",
      "a": true,
      "why": "Giảm nguy cơ chập cháy khi nhà vắng người"
    }
  ],
  "cta": [
    "Lưu lại để dùng dần",
    "Theo dõi xem mẹo tiếp theo"
  ]
};
  if (typeof module !== 'undefined') module.exports = CONTENT; else globalThis.CONTENT = CONTENT;
})();
