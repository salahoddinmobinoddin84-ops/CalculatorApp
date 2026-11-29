let display = document.getElementById("display");
function appendValue(value){
    display.value +=value;
}
function clearDisplay(){
    display.value = "";
}
function deleteLast(){
    display.value = display.value.slice(0, -1);
}
function calculate() {
    try {
        let expression = display.value.replace(/(\d+(?:\.\d+)?)%/g, "($1/100)");
        display.value = Function('"use strict"; return (' + expression + ')')();
    } catch {
        display.value = "Error";
    }
}