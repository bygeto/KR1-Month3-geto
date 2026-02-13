const buttons = document.querySelectorAll(".accordion-btn");

buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const content = btn.nextElementSibling;
    const AllContents = document.querySelectorAll(".accordion-content");
    AllContents.forEach(function (item) {
      item.style.display = "none";
    });
    content.style.display = "block";
    const sign = btn.querySelector("span");
    buttons.forEach(function (item) {
      item.querySelector("span").textContent = "+";
    });
    sign.textContent = "-";
  });
});
