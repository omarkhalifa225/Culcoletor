let result = document.getElementById("print");
let numbers = document.querySelectorAll(" .number");
let calculat = document.querySelectorAll(".calcu");
let backSpace = document.getElementById("back");
let clear = document.getElementById("clr");
let equal = document.getElementById("but");

result.addEventListener("input", function () {
  result.value = result.value.replace(/[^0-9.*-+÷()]/g, "");
});

numbers.forEach((btn) => {
  btn.addEventListener("click", function () {
    result.value += btn.textContent;
  });
});

calculat.forEach((btn) => {
  btn.addEventListener("click", function () {
    result.value += btn.textContent;
  });
});

backSpace.addEventListener("click", function () {
  result.value = result.value.slice(0,-1);
});

clear.addEventListener("click", function () {
  result.value = "";
});

equal.addEventListener("click", function () {
  let quation = result.value;
  let res = eval(quation);
  result.value = "Result = " + res;
});
