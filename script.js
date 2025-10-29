// Select all boxes
const boxes = document.querySelectorAll(".box");

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    // Remove active class and hide options from others
    boxes.forEach((b) => {
      b.classList.remove("active");
      const opt = b.querySelector(".options");
      if (opt) opt.classList.add("hidden");
      const radio = b.querySelector("input[type='radio']");
      if (radio) radio.checked = false;
    });

    // Activate clicked box
    box.classList.add("active");
    const radio = box.querySelector("input[type='radio']");
    if (radio) radio.checked = true;

    // Show its options if available
    const options = box.querySelector(".options");
    if (options) options.classList.remove("hidden");
  });
});