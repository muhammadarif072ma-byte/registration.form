//let a=5;
//let b=3;
//console.log("a = ",5, "b =",3);
/*console.log("a + b =", a+b);
console.log("a - b =", a-b);
console.log("a * b =", a*b);
console.log("a / b =", a/b);
console.log("a % b =", a%b);
console.log("a ** b =", a**b);*/
//console.log("value of increment a is =", ++a);

//a /=5;
//console.log("a =",a);
//console.log("a!=b",a!=b);
//console.log("a<b", a<b);
/*let num=prompt("enter a number");
if(num%5==0){
    console.log(num, "is  multiple of 5");
}
else{
console.log(num, "is not multiple of 5 ");
}*/

/*let scores= 85;
let grade;
if(score>=80 && score<=100){
    grade= "A";
}
elseif(score>=60 && score<80){
      grade = "B";
}
elseif(score>=50 && score<=60){
    grade= "C";
}
elseif(score>=40 && score>=50){
     grade= "D";
}
elseif(score>=0 && score<50){
grade= "F";
}
console.log("your grade is", grade);*/




/*let num=7;

for(let num=7; num<=7; num++){
    for(let i=1; i<=10; i++){
         console.log(num, "x" ,i ,"=" ,(num*i));
    }
    //console.log(i, "*" ,j ,"=" ,(i*j));
}*/


//factorial of a number we find here
/*let fact=1;
for(let i=1; i<=5; i++){
    fact=fact*i;
}
console.log(fact);*/

/*let num=17;
let prime=true;
for(let i=2; i<17; i++){
    if(num%i==0){
        prime=false;
        break;
    }
}
if(prime){
    console.log("prime number");
}
else{
console.log("not prime number");

}*/




/*for (let num = 2; num <= 100; num++) {
    let isprime = true;

    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            isprime = false;
            break;
        }
    }

    if (isprime) {
        console.log(num);
    }
}*/


/*for(let i=5; i>=1; i--){
    for(let j=1; j<=i; j++){
        console.log("*");
    }
}*/

/*for (let i = 5; i >= 1; i--) {

    let star = "";

    for (let j = 1; j <= i; j++) {
        star += "*";
    }

    console.log(star);
}*/




/*for(let i=1; i<=5; i++){
    let pattern="";
    for(let j=1; j<=5; j++){
        pattern+="i";
    }
    console.log(pattern);
}*/



/*for (let i = 1; i <= 5; i++) {

    let pattern = "";

    for (let j = 1; j <= 5-i; j++) {
        pattern += " ";
    }
    for(let k=1; k<=(2*i-1); k++){
   pattern+="*";
    }

    console.log(pattern);
}*/


/*for(let i=1; i<=5; i++){
    let pattern="";
for(let j=1; j<=i; j++){
    pattern +=i;
}
console.log(pattern);
}*/

/*for (let i = 5; i>=1; i--) {

    let pattern = "";

    for (let j = 1; j <= i; j++) {
        pattern += j;
    }

    console.log(pattern);
}*/


//character pattern practise"
/*let letters="ABCDE"
for(let i=0; i<=5; i++){
    let pattern ="";
    for(let j=0; j<=i; j++){
        pattern +=letters[i];
    }
    console.log(pattern);

}*/



//add at the end of line fruit name
/*let fruits=["apple", "banana"];
fruits.push("mangoes");
console.log(fruits);*/


//delete at the at end of line color
/*let colors=["green","blue", "yellow"];
colors.pop("yellow");
console.log(colors);
console.log(colors.length);*/

//convert array  into string
/*let cities=["islamabad","lahore","norwal","karachi"];
 let resuit=cities.tostring();
 console.log(result);*/


 //add something at the start 
/*let fruits=["apple", "banana"];
fruits.unshift("mangoes","litche");
console.log(fruits);
console.log(fruits.length);*/

//remove something at the start
/*let fruits=["apple", "banana","mangoes","litche"];
 let name=fruits.shift();
console.log(name);
console.log(fruits.length);*/
//joining two arrays using two concat
/*let a=[1,3,4];
let b=[5,6,7];
let c= b.concat(a);
console.log(c) ;*/


//get elements from index 2 to 4 using slice
/*let num=[10,20,30,40,50,70];
let result=num.slice(2,5);*/

/*let colors=["green", "red", "yellow"];
 colors.splice(1, 1, "blue");
console.log(colors);*/


/*let subjects=["english","science","computer"];
 subjects.splice(1, 0, "math");
console.log(results);*/

/*let arr=[10,20,30,40,50];
let sum=0;
for(let i=0; i <arr.length; i++){
   // let sum=0;
sum =sum + arr[i];
}
console.log(sum);*/


/*let arr=[10,20,30,90,50,70];
let largest=arr[0];
for(let i=1; i<arr.length; i++){
    if(arr[i]>largest){
        largest=arr[i];
    }
    console.log("largest number is =" ,largest);
}*/



/*let arr=[10,20,30,5,90,50,70];
let smallest =arr[0];
for(let i=1; i<arr.length; i++){
    if(arr[i]<smallest){
        smallest =arr[i];
    }
    console.log("smallest number is =" ,smallest);
}*/


/*let arr=[10,20,30,40,40];
let sum=0;
for(let i=0; i<arr.length; i++){
    sum = sum + arr[i];
}
let avg= sum /arr.length;
console.log(avg);*/



/*let arr=[10,15,7,5,40];
let even =0;
let odd =0;
for(let i=0; i<arr.length; i++){
    if(arr[i] % 2 ==0){
        even++;
    }else{
        odd++;
    }
    //console.log(even);
    //console.log(odd);
}
  console.log(even);
    console.log(odd);*/


   /* let arr=[10,15,7,5,40];
let search_element =7;
let found =false;
for(let i=0; i<arr.length; i++){
    if(arr[i]==search_element){
        found=true;
        break;
    }
}
if(found){
    console.log("number found");
}
else  {
    console.log("number  not found");

}*/


   /*let arr=[10,15,7,5,40];
for(let i=arr.length; i>0; i--){
    console.log(arr[i]);
}*/

/*let arr=[10,20,30,40,50];
let product=1;
for(let i=0; i <arr.length; i++){
   // let sum=0;
product =product * arr[i];
}
console.log(product);*/

/*let arr=[10,15,7,5,40];
console.log(arr);*/




// today we start a function concept basic
/*function sum(a,b){
    s=a+b;
    return s;
}


let val=sum(3,4);
console.log(val);*/

/*function checkevenodd(num){
    if(num%2==0){
        console.log("even number");
    }
    else{
        console.log("odd number");
    }
}

checkevenodd(26);*/

/*function findmax(a,b){
    if(a>b){
         console.log("maximum number a  =",a);
        return a;
        //console.log("maximum number a  =",a);
    }else{
        return b;
    }
}

let val=findmax(45,46)*/



/*function fact(num){
     let fact=1;
     for(let i=1; i<=num; i++){
    fact=fact*i;
}
return fact;
}
let val=fact(5);
console.log(val);*/


/*function printnum(n){
for(let i=1; i<=n; i++){
    console.log(i);
}
}
console.log(printnum(5));*/



/*function reversenum(n){
for(let i=n; i>=1; i--){
    console.log(i);
}
}
console.log(reversenum(5));*/


/*function sumnum(n){
let sum=0;
for(let i=1; i<=n; i++){
    sum=sum+i;
}
return sum;
}
console.log(sumnum(5));*/

/*function mul(n){
for(let i=1; i<=10; i++){
    console.log(n , "x" , i , "=" , n*i);
}
}
console.log(mul(5));*/


/*function primenum(n){
    if(n<2){
        return "not prime number";
    }
    for(let i=1; i<n; i++){
        if(n%2==0){
            return "not prime";
        }
    }
    return "prime number;"
}

console.log(primenum(18));*/


/*let num=[1,2,3,4,5];
let result=num.map(function(num){
    return num*2;
})
console.log(result);*/


/*let num=[1,2,3,4,5];
let result=num.map(function(num){
    return num*num;
})
console.log(result);*/

/*let names=["ali","nasir", "irfan"];
let result=names.map((names)=>{
    return names.toUpperCase();
})
console.log(result);*/



/*let num=[5,10,15,20];
let val=num.map((num)=>{
    return num+10;
})


console.log(val);*/

/*let num=[5,10,15,20];
let val=num.map((num)=>{
    return num*5;
})


console.log(val);*/


/*let num=[5,10,15,20];
let val=num.map((num)=>{
    return num/2;
})


console.log(val);*/

/*let names=["Ali","Nasir", "Irfan"];
let result=names.map((names)=>{
    return names.toLowerCase();
})
console.log(result);*/


/*let num=[2,3,4,5,6,7,8];
let newarr=num.filter((num)=>{
    return num%2==0;
})
console.log(newarr);*/




/*let num=[20,40,50,60,60,80];
let newarr=num.filter((num)=>{
    return num>50;
})
console.log(newarr);*/



/*let words=["css","java script", "python","c++"];
let result=words.filter((words)=>{
    return  words.length>5;
})

console.log(result);*/


/*let students=[
    {name: "Ali", marks: 85},
      {name: "Yasir", marks : 67},
        {name:"Irfan", marks : 70}
];
let result=students.filter((students)=>{
    return students.marks >=70;
})
console.log(result);*/


/*let names=['apple','banana', 'ali','ahmad', 'orange'];
let result=names.filter((names)=>{
    return names.startsWith('a');
})

console.log(result);*/


/*let names=['manan','banana', 'kashan','ahmad', 'orange'];
let result=names.filter((names)=>{
    return names.endsWith('n');
})

console.log(result);*/




/*let student=[
    {name : 'ali', age :25},
     {name : 'ali', age :19},
      {name : 'ali', age :17}
];

let result=student.filter((student)=>{
    return student.age>18 && student.age<25;
})

console.log(result);*/



//console.log("hellow!");
//console.dir(document.body.childNodes(1));
//document.body.childNodes(3).Innertext ="abcd";
//console.dir(document.head);
//let heading = document.getElementById("heading");
//console.dir(heading);


/*let heading=document.getElementsByClassName("heading");
console.log(heading);
console.dir(heading);*/


/*let parah= document.getElementsByTagName("p");
console.dir(parah);*/

/*let first=document.querySelector("p");
console.log(first);
console.dir(first);

let allele=document.querySelectorAll("p");
console.log(allele);*/


/*let first=document.querySelector(".myclass");
console.log(first);
console.dir(first);*/

/*let div=document.querySelector("div");
console.dir(div);

let heading=document.querySelector("h1");
console.log(heading);*/



//let div=document.querySelector("div");
//console.log(div);

//let id=div.getAttribute("id");
//console.log(id);
/*let div=document.querySelector("div");
div.style.backgroundColor="green";
div.style.fontSize="26px";
div.style.border="10px solid balck";
div.innerText="this is a box";*/


/*let newbtn=document.createElement("button");
console.log(newbtn);
newbtn.innerText="click me!";

let div=document.querySelector("div");
div.append(newbtn);*/



let btn1=document.querySelector("#btn1");

/*btn1.onclick = (evt) => {
    console.log(evt);
};*/
   

/*let div=document.querySelector("div");
div.onmouseover= () =>{
    console.log("you are inside div");
};*/

/*btn1.addEventListener("click", ()=>{
    console.log("button 1 was clicked-handler 1");

});

btn1.addEventListener("click", ()=>{
    console.log("button 1 was clicked-handler 2");

});

const handler3=()=>{
 console.log("button 1 was clicked-handler 3");
};

btn1.addEventListener("click", handler3);


btn1.addEventListener("click", ()=>{
    console.log("button 1 was clicked-handler 4");

});

btn1.removeEventListener("click", handler3);*/

/*let mode=document.querySelector("#mode");

let currmode="light";
mode.addEventListener ("click",()=>{
if(currmode=="light"){
currmode="dark";
document.querySelector("body").style.backgroundColor="black";
}else{
    currmode="light";
    document.querySelector("body").style.backgroundColor="white";
}
console.log(currmode);
});*/



/*let mode=document.querySelector("#mode");
let body=document.querySelector("body");

let currmode="light";
mode.addEventListener ("click",()=>{
if(currmode=="light"){
currmode="dark";
body.classList.add("dark");
}else{
    currmode="light";
    body.classList.add("light");
}
console.log(currmode);
});*/

/*let box = document.getElementById("box");

box.addEventListener("mouseover", function () {
    box.style.backgroundColor = "green";
});*/

// ===========================
// Select Form
// ===========================

const form = document.getElementById("registrationForm");

// ===========================
// Submit Event
// ===========================

form.addEventListener("submit", function(event){

    event.preventDefault();

    // Password
    const password = document.getElementById("password").value;

    // Confirm Password
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Email
    const email = document.getElementById("email").value;

    // Phone Number
    const phone = document.getElementById("phone").value;

    // CNIC
    const cnic = document.getElementById("cnic").value;

    // Date of Birth
    const dob = document.getElementById("dob").value;

    // ===========================
    // Password Validation
    // ===========================

    if(password !== confirmPassword){

        alert("Passwords do not match.");

        return;

    }

    // ===========================
    // Password Length
    // ===========================

    if(password.length < 8){

        alert("Password must be at least 8 characters.");

        return;

    }

    alert("Password Validation Passed");

});

// ===========================
// Email Validation
// ===========================

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailPattern.test(email)) {

    alert("Please enter a valid email address.");

    return;

}


// ===========================
// Phone Number Validation
// ===========================

const phonePattern = /^03[0-9]{9}$/;

if (!phonePattern.test(phone)) {

    alert("Please enter a valid phone number.");

    return;

}


// ===========================
// CNIC Validation
// Format: 12345-1234567-1
// ===========================

const cnicPattern = /^[0-9]{5}-[0-9]{7}-[0-9]{1}$/;

if (!cnicPattern.test(cnic)) {

    alert("Please enter a valid CNIC.");

    return;

}

alert("Email, Phone and CNIC Validation Passed.");


// ===========================
// Date of Birth Validation
// ===========================

const birthDate = new Date(dob);
const today = new Date();

let age = today.getFullYear() - birthDate.getFullYear();

const month = today.getMonth() - birthDate.getMonth();

if (month < 0 || (month === 0 && today.getDate() < birthDate.getDate())) {
    age--;
}

if (age < 18) {

    alert("Age must be 18 years or above.");

    return;

}


// ===========================
// Show / Hide Password
// ===========================

const showPassword = document.getElementById("showPassword");

showPassword.addEventListener("change", function () {

    const password = document.getElementById("password");

    if (showPassword.checked) {

        password.type = "text";

    } else {

        password.type = "password";

    }

});

const passwordInput = document.getElementById("password");

passwordInput.addEventListener("keyup", function () {

    let password = passwordInput.value;

    if (password.length < 8) {

        console.log("Weak Password");

    } else if (password.length < 12) {

        console.log("Medium Password");

    } else {

        console.log("Strong Password");

    }

});