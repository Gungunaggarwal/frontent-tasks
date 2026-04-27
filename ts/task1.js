let value=0;
document.getElementById('increaseBtn').addEventListener('click', ()=>{
    value++;
    document.getElementById('display').textContent=value;
});

document.getElementById('decreaseBtn').addEventListener('click', ()=>{
    value--;
    document.getElementById('display').textContent=value;
});
