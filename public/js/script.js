// Toàn bộ hiệu ứng blink cursor, hover skill-tag/project-card đã xử lý bằng CSS
// (animation + :hover) nên không cần JS can thiệp. File này để dành cho
// các hành vi tương lai, ví dụ: theo dõi click vào project card để log analytics,
// hoặc thêm smooth-scroll khi CV có nhiều section hơn.

document.addEventListener("DOMContentLoaded", () => {
  // Ví dụ: log khi người dùng click vào 1 project (mở rộng thoải mái)
  document.querySelectorAll(".project-card").forEach((card) => {
    const link = card.querySelector(".project-link");
    if (!link) return;
    card.addEventListener("click", () => {
      // Có thể thay bằng gọi API / gtag / plausible... nếu cần track
      console.log(`Opening project: ${card.querySelector(".project-title")?.textContent}`);
    });
  });
});
