function cleardisplay(){
document.getElementById('display').value ='';
}
function appendvalue(value){
    document.getElementById('display').value += value;
}
function calculateResult(){
     document.getElementById('display').value = eval(document.getElementById('display').value);
}
