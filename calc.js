const display = document.querySelector(".display");
const buttons = document.querySelectorAll("button");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (button.id === "clear") {
      display.value = "";
    } else if (button.id === "equal") {
      try {
        display.value = eval(display.value);
      } catch (err) {
        display.value = "Error";
      }
    } else {
      display.value += value;
    }
  });
});
