// const fruit="amba";
//  //fruit="mango" can not change the value of fruit because of const 
// console.log(fruit)

// var num =20
// num=40
// console.log(num);



// let num = undefined 
// console.log(typeof num);
// console.log(typeof (num));

// convertIntoNumber = Number (num);
// console.log(typeof convertIntoNumber);

// console.log(convertIntoNumber);

// 23 ==> number
// "23" ==> number
// "34asw" ==> NaN =means not a number 
// "bolean"==> 1/0
// undifined ==> NaN

// console.log(2 >= 1);
// 2 > 1 ==> Tru but   2 == 1 ==> false  so overall true false == true  that's why we will get true answer in the  output...

// what is VPN  ==>  besically  vpn is an  private ip address where we can show the another location of ip  address even though i are the another location....


// concept of heap and stack primitive datatypes are immutable and  non-primitive datatypes are  mutable  like heap object =====>


// stack Example :
// let name = "sanjay"

// let lastName = name;

// lastName = "yedage"
// console.log(lastName);
// console.log(name);


// Heap Example :

// let student = {
//     name: "sanjay",
//     email : "yedagesanjay8@gmail.com"
// }
// let newStudent = student ; 

// newStudent.name = "Yedage"

// console.log(newStudent);
// console.log(student);


// --------------------- Maths Concept -----------------------------

// console.log(Math.floor(Math.random()*10)+1); --------- very imp formula


// ------------------------ Arrays --------------------------------------

// if you update the original array it  will makes changes to original array also

// let newArray = ["sanjay", "kunal", "shreayash", 2 , 6, 7];
// let updateArray = newArray ;

// updateArray.push("tammim","sarang")

// updateArray.pop();
// updateArray.pop();

// console.log(updateArray);
// console.log(newArray);

// FLAT(Infinity) METHOD :
// let newArray = [2 , 4 , 6 , 7 , 9 , 9 ,[2 , 5 , 8 ,[7,8,0,3]]]
// const correctArray = newArray.flat(Infinity);
// console.log(correctArray);

// let duplicateArray = [2,4,5,6,7,7,7];

// WITH LOOP METHOD TO REMOVE duplicateArray :

// const removeDuplicate = []

// for (let index = 0; index < duplicateArray.length; index++) {
//      if (!removeDuplicate.includes(duplicateArray[index])) {
//         removeDuplicate.push(duplicateArray[index])
//      }

// }

// WITHOUT LOOP METHOD :

// const removeDuplicate = [...new Set(duplicateArray)];
//  console.log(removeDuplicate);

// Objects and Symbols 

// const syn1 = Symbol ("sanjay")

// obj1 = {
//     [syn1] : "sanjay",
//     "name" : "sanjay yedage",
//      age  : 19,
//      email : "yedagesanjay8@gmail.com"
// }

// console.log(obj1.age); //this methos connot access the name value 
// console.log(obj1["age"]); // this is correct method ....
// console.log(obj1[syn1]); //this is for symbol object access method


// let name = prompt("Enter your name")
// console.log(`welcome to codeHub ${name}`);

// function newFunction(name) {
//     console.log(name);

// }

// console.log(newFunction("sanjay"));
// console.log(typeof name);

// arrow function :-
// const myFunction = () => {   
// }


// two EFI function how to write :

// (function  first() {
//     console.log("first function executed successfully");

// })(); // here semicoln is most important otherwise the second arrow function will not executed 

// ((name
//  console.log(`${name} second function executed successfully`);

// })("sanjay")

// let balance = 1000
// if (balance > 500) console.log(`Balance is : ${balance}`);



// if(true){
//   let name = "sanjay"  
// }

//  let newName = name
//      newName = "vikas"
//  console.log(newName);
//  console.log(name);

// const myName = prompt ("Enter your name :")

// console.log(`your name is : ${myName}`);


// const value = BigInt(0n);
// console.log( value);

// if(value) {
//     console.log("this is truethy value");    
// }
// else {
//     console.log("this is falsey value");

// }

// most inp question can ask in interviews like tha space in string double cots - " " is truethy value and without space of string is falsy value - "" keep in the mind 

// let var1 = "" ;
// if( var1){
//     console.log("var is truethy value");

// }


// terniary operator :- 

// let iceCream = 100 ;
// iceCream >=80 ? console.log("valid") : console.log("invalid");


// ?? this one which is either this or that :-  

// let val1;

// val1 = null ?? 20 
// console.log(val1);


// while loop : - 

// let myArray = ["solo leveling", "one piece" , "one punch man" , "winland saga"];
// let print = 0;

// while (print < myArray.length) {
//     if (myArray[print] === "solo leveling") {
//         console.log(`one of the best anime ${myArray[print]}`);
//         continue;     
//     }
//     console.log(`anime : ${myArray[print]}`)
//     print ++ ; 

// }


// const obj = {
//     name : "samnjay" ,
//     age  : 19 ,
//     course : "IT"
// }
// for (const item in obj) {
//  console.log(`${item} : ${obj[item]}`);


// }


// filter method use 

// const students = [
//     { "id": 1, "name": "Aarav", "age": 19, "marks": 85, "city": "Mumbai", "course": "IT", "passed": true },
//     { "id": 2, "name": "Priya", "age": 20, "marks": 72, "city": "Pune", "course": "CS", "passed": true },
//     { "id": 3, "name": "Rohan", "age": 18, "marks": 34, "city": "Mumbai", "course": "IT", "passed": false },
//     { "id": 4, "name": "Sneha", "age": 21, "marks": 91, "city": "Nashik", "course": "CS", "passed": true },
//     { "id": 5, "name": "Karan", "age": 19, "marks": 58, "city": "Thane", "course": "IT", "passed": true },
//     { "id": 6, "name": "Neha", "age": 22, "marks": 28, "city": "Pune", "course": "IT", "passed": false },
//     { "id": 7, "name": "Vikram", "age": 20, "marks": 66, "city": "Mumbai", "course": "CS", "passed": true },
//     { "id": 8, "name": "Ananya", "age": 18, "marks": 95, "city": "Thane", "course": "IT", "passed": true },
//     { "id": 9, "name": "Siddhi", "age": 21, "marks": 45, "city": "Nashik", "course": "CS", "passed": true },
//     { "id": 10, "name": "Amit", "age": 23, "marks": 39, "city": "Mumbai", "course": "IT", "passed": false }
// ];

// let userChoice = students.filter((std) => {
//     // for (const key in std.name) {
//     //    return std.name[key] == "A"
//     // }
//     //  OR  
//     // return std.name.startsWith("A")

//     // IT students from Mumbai with marks below 50

//     return std.course === "IT" && std.city === "Mumbai" && std.marks < 50 ;

// })
// console.log(userChoice);



// -------------------------------------------------------------Advance topic part-2 of lecture-----------------------------------------------------------------------------------------

// alert("hey anime world")
 
// const hText = document.querySelector("h1");
// const bodyMod = document.querySelector("body");

// bodyMod.style.backgroundColor="black";
// bodyMod.style.color = "white";

// bodyMod.style.display="flex flex-colomn justify-center align-items-center"

// hText.style.color = "white";




// const languageEdit = (lang) => {
//     const li = document.createElement("li");
//     li.textContent = lang;
//     const languages = document.querySelector(".languages");
//     languages.appendChild(li);
// };

// languageEdit("sanjay");
// languageEdit("python");

//hey 



