(function () {
  const CONTENT = {
  "kind": "quiz",
  "series": "Đúng hay Sai #3",
  "hook": [
    "Pha chất tẩy rửa",
    "tại nhà: đúng hay sai?"
  ],
  "color": "#4A90C8",
  "items": [
    {
      "q": "Trộn giấm với baking soda cho ra chất tẩy rửa mạnh hơn",
      "a": false,
      "why": "Hai chất trung hòa nhau, sủi bọt nhưng tẩy rửa không mạnh hơn"
    },
    {
      "q": "Tuyệt đối không trộn nước tẩy Javel với giấm",
      "a": true,
      "why": "Hỗn hợp này sinh khí clo độc, rất nguy hiểm khi hít phải"
    }
  ],
  "cta": [
    "Lưu lại để dùng dần",
    "Theo dõi xem mẹo tiếp theo"
  ]
};
  if (typeof module !== 'undefined') module.exports = CONTENT; else globalThis.CONTENT = CONTENT;
})();
