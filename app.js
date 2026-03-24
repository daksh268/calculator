let input = document.getElementById('res');
let buttons = document.querySelectorAll(".btn");

let string = "";
let arr = Array.from(buttons);

arr.forEach(button => {
  button.addEventListener("click", (e) => {
    if (navigator.vibrate) {
      navigator.vibrate(50);
    }

    let value = e.target.innerHTML;

    if (value == "=") {
      let result = eval(string);
      input.value = result;
      string = result.toString();
    }
    else if (value == "AC") {
      string = "";
      input.value = string;
    }
    else if (value == "DEL") {
      string = string.slice(0, -1);
      input.value = input.value.slice(0, -1);
    }
    else {
      if (value === "×") {
        string += "*";
        input.value += "×";
      } 
      else if (value === "÷") {
        string += "/";
        input.value += "÷";
      } 
      else if (value === "−") {
        string += "-";
        input.value += "−";
      } 
      else {
        string += value;
        input.value += value;
      }
    }
  });
});
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}
