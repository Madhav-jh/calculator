# Ex.No:06 JavaScript Calculator
## Date:
## AIM

To design and develop a simple calculator using HTML, CSS, and JavaScript to perform basic arithmetic operations such as addition, subtraction, multiplication, and division.

## ALGORITHM

1. Create an HTML page to design the calculator interface.
2. Create a display field to show the numbers and calculation results.
3. Create buttons for digits from 0 to 9 and arithmetic operators.
4. Use CSS to arrange and style the calculator buttons and display.
5. Write JavaScript functions to handle button clicks.
6. Store the entered numbers and operators in the calculator display.
7. Use JavaScript to evaluate the arithmetic expression.
8. Display the calculated result on the calculator screen.
9. Provide a clear button to reset the calculator.
10. Test the calculator with different arithmetic operations.

## PROGRAM
### index.html
```html
<!DOCTYPE html>
<html>
<head>
  <title>Calculator</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="calculator">
    <h2>Calculator</h2>
    <input type="text" id="display" readonly>
    <div class="buttons">
      <button class="clear" onclick="clearDisplay()">C</button>
      <button onclick="press('7')">7</button>
      <button onclick="press('8')">8</button>
      <button onclick="press('9')">9</button>
      <button class="op" onclick="press('/')">/</button>
      <button onclick="press('4')">4</button>
      <button onclick="press('5')">5</button>
      <button onclick="press('6')">6</button>
      <button class="op" onclick="press('*')">*</button>
      <button onclick="press('1')">1</button>
      <button onclick="press('2')">2</button>
      <button onclick="press('3')">3</button>
      <button class="op" onclick="press('-')">-</button>
      <button onclick="press('0')">0</button>
      <button onclick="press('.')">.</button>
      <button class="equal" onclick="calculate()">=</button>
      <button class="op" onclick="press('+')">+</button>
    </div>
  </div>
  <script src="script.js"></script>
</body>
</html>
```

### style.css
```css
body {
  font-family: Arial;
  background: linear-gradient(to right, #6a1b9a, #1565c0);
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
}
.calculator {
  background: #222;
  padding: 20px;
  border-radius: 20px;
  width: 280px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.5);
}
h2 {
  color: white;
  text-align: center;
  margin-top: 0;
}
#display {
  width: 100%;
  height: 50px;
  font-size: 24px;
  text-align: right;
  border: none;
  border-radius: 10px;
  padding: 5px 10px;
  box-sizing: border-box;
  margin-bottom: 15px;
}
.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}
button {
  height: 50px;
  font-size: 20px;
  border: none;
  border-radius: 10px;
  background: #555;
  color: white;
  cursor: pointer;
}
button:hover {
  opacity: 0.8;
}
.op {
  background: #ff9800;
}
.equal {
  background: #4caf50;
}
.clear {
  background: #e53935;
  grid-column: span 4;
}
```

### script.js
```js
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
```
## OUTPUT
![alt text](<Screenshot 2026-12-12 183533.png>)
![alt text](<Screenshot 2026-12-12 183545.png>)
## RESULT

Thus, a JavaScript-based calculator was successfully designed and developed to perform basic arithmetic operations using HTML, CSS, and JavaScript.


