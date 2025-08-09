const display = document.getElementById("display");
const historyList = document.getElementById("historyList");

function appendValue(val) {
  if (val === "π") val = Math.PI.toFixed(8);
  if (val === "√(") val = "Math.sqrt(";
  if (val === "^") val = "**";
  if (["sin(", "cos(", "tan("].includes(val)) val = "Math." + val;

  display.value += val;
}

function clearDisplay() {
  display.value = "";
}

function backspace() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    const result = eval(display.value);
    historyList.innerHTML += `<li>${display.value} = ${result}</li>`;
    display.value = result;
  } catch (e) {
    display.value = "Error";
  }
}

function toggleMode() {
  document.body.classList.toggle("dark");
}


function setTheme(themeName) {
  document.body.className = themeName; // Apply class to body
}

function setTheme(themeName) {
  document.body.className = themeName;
  localStorage.setItem("theme", themeName);
}

function loadSavedTheme() {
  const saved = localStorage.getItem("theme");
  if (saved) {
    document.body.className = saved;
  } else {
    setTheme("light"); // default theme
  }
}




