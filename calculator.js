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

function btnClick(val){
    document.getElementById("screen").value += val;
}

function clearScreen(){
    document.getElementById("screen").value = "";
}

function findresult(){
    let x = document.getElementById("screen").value;
    try{
        document.getElementById("screen").value = eval(x);
    }catch{
        document.getElementById("screen").value = "Error";
    }
}

function goBack(){
    history.back();
}

