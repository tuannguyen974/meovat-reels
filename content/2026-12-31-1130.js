(function () {
  const CONTENT = {
  "kind": "quiz",
  "series": "Đúng hay Sai #5",
  "hook": [
    "Nấu tiệc tất niên",
    "đúng hay sai?"
  ],
  "color": "#4A90C8",
  "items": [
    {
      "q": "Để thức ăn chín ngoài nhiệt độ phòng qua đêm vẫn an toàn",
      "a": false,
      "why": "Nên cất vào tủ lạnh trong vòng 2 giờ sau khi nấu"
    },
    {
      "q": "Nên dùng thớt riêng cho đồ sống và đồ chín",
      "a": true,
      "why": "Giúp tránh lây vi khuẩn từ thịt sống sang đồ ăn chín"
    }
  ],
  "cta": [
    "Lưu lại để dùng dần",
    "Theo dõi xem mẹo tiếp theo"
  ]
};
  if (typeof module !== 'undefined') module.exports = CONTENT; else globalThis.CONTENT = CONTENT;
})();
