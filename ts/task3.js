let colorInput = document.getElementById('colorInput');

colorInput.addEventListener('input', (event)=>{
    let color=event.target.value;
    switch(color){
        case ('red'): 
        document.body.style.backgroundColor='red';
        break;
        case('brown'):
        document.body.style.backgroundColor='brown';
        break;
        default:
            document.body.style.backgroundColor='white';
            break;
    }


});