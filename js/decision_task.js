let mark=50;
switch(true){
    case mark<35:{
        console.log("Fail");
        break;
    }
     case mark>35:{
        console.log("Pass");
        break;
    }
     case mark>70:{
        console.log("ces");
        break;
    }
     case mark>80:{
        console.log("first class");
        break;
    }
     case mark>90:{
        console.log("Fail");
        break;
    }
    default:{
        console.log("not a value");
    }

}

let age=20;
if(age<18){
    console.log("age less than 18");
}
else if(age>18 && age < 100){
    console.log("age is greather than 18");

}
else{
    console.log("not exist");
}