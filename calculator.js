var screen = document.getElementById('screen');
function btnClick(value){
    screen.value += value;
}
function clearScreen (){
    screen.value = '';
}
function findresult (){
    var result = eval(screen.value);
    screen.value = result;
    
}





function goBack() {
    // Go back to the previous page
    window.history.back();
}
