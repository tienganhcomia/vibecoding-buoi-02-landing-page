const form = document.getElementById("contact-form");
const formNote = document.getElementById("form-note");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  formNote.textContent = "Cảm ơn bạn! Đây là form minh họa, dữ liệu chưa được gửi.";
  form.reset();
});
