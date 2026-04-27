function msg(){
   console.log("welome");
}
msg()


let table= function (){
    for(let x=1; x<=10;x++){
    console.log(2*x);
}
}

table()

function grandparent(msg){
    function parent(msg){
        function child(msg){
            function grandchild(msg){
                return msg
            }
            return grandchild(msg);

        }
        return child(msg);
    }
    return parent(msg);
}
console.log(grandparent("heelo"));


function call(msg){
    return msg;

}
function high( msg, call){
    return call(msg);

}
console.log(high("hi", call));

let x=(a,b)=>{
    return(a*b);
}
console.log(x(5,7));

let m=(a,b)=>{
    if(a>b){
        return a;
    }
    else{
        return b;
    }
}
console.log(m(7,9));

let n = (a)=>{
    if(a%2==0){
        return("Even");
    }
    else{
        return("odd");
    }
}
console.log(n(4));