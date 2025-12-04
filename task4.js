function reverseNumber() {
    const input = document.getElementById("input").value;
    let num = parseInt(input);
    const resultDiv = document.getElementById("result");

    if (isNaN(num)) {
        resultDiv.textContent = "ERROR";
        resultDiv.textContent = "Please enter a valid number!";
        resultDiv.style.color = "red";
        return;
    }
let isNegative = num < 0;
    let reversed = Math.abs(num).toString().split("").reverse().join("");

    if (isNegative) {
        reversed = "-" + reversed;
    }

    resultDiv.style.color = "green";
    resultDiv.textContent = "Reversed Number: " + reversed;
}
