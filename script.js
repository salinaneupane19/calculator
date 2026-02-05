let result = document.querySelector("#result");
let expression = "";
let lastAnswer = 0;

// Number buttons
let one = document.querySelector("#one");
let two = document.querySelector("#two");
let three = document.querySelector("#three");
let four = document.querySelector("#four");
let five = document.querySelector("#five");
let six = document.querySelector("#six");
let seven = document.querySelector("#seven");
let eight = document.querySelector("#eight");
let nine = document.querySelector("#nine");
let zerobtn = document.querySelector("#zerobtn");
let dot = document.querySelector("#dot");

// Operator buttons
let add = document.querySelector("#add");
let minus = document.querySelector("#minus");
let mul = document.querySelector("#mul");
let division = document.querySelector("#division");

// Special buttons
let equalsto = document.querySelector("#equalsto");
let backbtn = document.querySelector("#backbtn");
let deletebtn = document.querySelector("#deletebtn");
let ansbtn = document.querySelector("#ansbtn");

// Number button event listeners
one.addEventListener("click", () => {
  appendValue("1");
});
two.addEventListener("click", () => {
  appendValue("2");
});
three.addEventListener("click", () => {
  appendValue("3");
});
four.addEventListener("click", () => {
  appendValue("4");
});
five.addEventListener("click", () => {
  appendValue("5");
});
six.addEventListener("click", () => {
  appendValue("6");
});
seven.addEventListener("click", () => {
  appendValue("7");
});
eight.addEventListener("click", () => {
  appendValue("8");
});
nine.addEventListener("click", () => {
  appendValue("9");
});
zerobtn.addEventListener("click", () => {
  appendValue("0");
});
dot.addEventListener("click", () => {
  appendValue(".");
});

// Operator button event listeners
add.addEventListener("click", () => {
  appendValue("+");
});
minus.addEventListener("click", () => {
  appendValue("-");
});
mul.addEventListener("click", () => {
  appendValue("*");
});
division.addEventListener("click", () => {
  appendValue("/");
});

// Equals button
equalsto.addEventListener("click", () => {
  try {
    let finalresult = eval(expression);
    lastAnswer = finalresult;
    result.value = finalresult;
    expression = finalresult.toString();
  } catch (error) {
    result.value = "Error";
    expression = "";
  }
});

// Clear button (C)
backbtn.addEventListener("click", () => {
  expression = "";
  result.value = "";
});

// Delete button (DEL)
deletebtn.addEventListener("click", () => {
  let expressionarray = expression.split("");
  expressionarray.pop();
  expression = expressionarray.join("");
  result.value = expression;
});

// ANS button
ansbtn.addEventListener("click", () => {
  appendValue(lastAnswer);
});

// Function to append value
function appendValue(num) {
  expression += num;
  result.value = expression;
}
  // Background color changing every second

let colors = [
  "#d81710",
  "#4ECDC4",
  "#d145ae",
  "#e59b7e",
  "#1a1e1d",
  "#F7DC6F",
  "#3bb96f",
  "#85C1E2",
  "#755844",
  "#AED6F1"
];

let colorIndex = 0;

setInterval(() => {
  document.body.style.backgroundColor = colors[colorIndex];
    document.body.style.transition = "background-color 0.2s ease";
  colorIndex++;
  if (colorIndex >= colors.length) {
    colorIndex = 0;
  }
}, 1000);
