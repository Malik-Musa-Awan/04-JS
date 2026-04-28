//conditonal statements
//if and else statements

const age=23;

if(age>=18){
console.log("Yes,you can vote")
}
else if(age>=80)
{
    console.log("yes,you are an adult")
}
else{
    console.log("No, you can't vote")
}

//just like if age is 2 then you can't vote
//you can also use logical operators
//one if one esle and infinite else if
//one match other excluded
//ladder if esle

//ternary if else
const a=90;
if(a>=18){
    console.log('Yes')
}
else{
    console.log('No')
}

const b=90;
age>=18 ? console.log('Yes') : console.log('No')
//this is a ternary operator ? and else is : separator

//switch statements
//cases

//if its one condition matches it also prints all next
//we should use break
const option=1;
switch(option){
    case 1:{
        console.log('Hello')
        break;
    }
    case 2:{
        console.log('Hi')
        break;
    }
    default:console.log('Invalid option')
}

let d=30;
let opt='+';
let e=40;

switch(opt){
    case '+':console.log(d+e);
    break;
    case '-':console.log(e-d);
    break;
    case'*':console.log(d*e);
    break;
    default:console.log('IDk')
}

let f=30;
let opti='-';
let g=40;

switch(opti){
    case '+':console.log(f+g);
    break;
    case '-':console.log(g-f);
    break;
    case'*':console.log(g*f);
    break;
    default:console.log('IDk')
}

let i=30;
let opton='*';
let j=40;

switch(opton){
    case '+':console.log(i+j);
    break;
    case '-':console.log(i-j);
    break;
    case'*':console.log(i*j);
    break;
    default:console.log('IDk')
}