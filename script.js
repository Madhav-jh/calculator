function press(value) {
  document.getElementById("display").value += value;
}

function clearDisplay() {
  document.getElementById("display").value = "";
}

function calculate() {
  var display = document.getElementById("display");
  if (display.value === "") {
    return;
  }
  try {
    display.value = eval(display.value);
  } catch (error) {
    display.value = "Error";
  }
}