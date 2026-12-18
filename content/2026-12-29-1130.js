(function () {
  const CONTENT = {
  "kind": "quiz",
  "series": "Đúng hay Sai #4",
  "hook": [
    "Mẹo dọn nhà",
    "đúng hay sai?"
  ],
  "color": "#4A90C8",
  "items": [
    {
      "q": "Lau sàn bằng nước càng nóng càng sạch, sàn nào cũng vậy",
      "a": false,
      "why": "Nước quá nóng có thể làm hỏng sàn gỗ, nên dùng nước ấm vừa"
    },
    {
      "q": "Giặt khăn lau bếp thường xuyên giúp hạn chế vi khuẩn",
      "a": true,
      "why": "Khăn ẩm lâu ngày dễ sinh vi khuẩn, nên giặt và phơi thật khô"
    }
  ],
  "cta": [
    "Lưu lại để dùng dần",
    "Theo dõi xem mẹo tiếp theo"
  ]
};
  if (typeof module !== 'undefined') module.exports = CONTENT; else globalThis.CONTENT = CONTENT;
})();
