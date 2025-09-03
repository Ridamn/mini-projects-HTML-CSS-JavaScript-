function Convert(event) {
    event.preventDefault(); 

    let temp = parseFloat(document.getElementById("textBox").value);
    let toF = document.getElementById("toF").checked;
    let toC = document.getElementById("toC").checked;
    let result = document.getElementById("result");

    if (toF) {
        result.innerHTML = `${(temp * 9/5 + 32).toFixed(2)} °F`;
    } 
    else if (toC) {
        result.innerHTML = `${((temp - 32) * 5/9).toFixed(2)} °C`;
    } 
    else {
        result.innerHTML = "⚠️ Please select a conversion type.";
    }
}
