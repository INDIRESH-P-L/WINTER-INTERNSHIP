// function hello(){
//     console.log("Hiii...")
// }

// hello()


// const greet = (name) =>
// {
//     return "Hello " + name;
// }

// console.log(greet("Keshav"))


// console.log(5+13);

// const marks = 63;
// if(marks>80){
//     console.log("Mark is greater");
// }
// else if(marks>60 && marks<70){
//     console.log("Mark is between 60 and 70");
// }
// else{
//     console.log("Mark is lower");
// }

// const name = 'Keshav'
// const message = `Hello ${name}`;
// console.log(message)

// function total(a, b, c) {
//     return a + b + c;
// }

// function average(a, b, c) {
//     return total(a, b, c) / 3
// }

// function result(avg) {
//     if (avg > 50) {
//         return "Pass"
//     }
//     else {
//         return "Fail"
//     }
// }

// const tot = total(10, 20, 30);
// const avg = average(30, 40, 60);
// const res = result();

// console.log(tot);
// console.log(avg);
// console.log(res);

// const student = {
//     name : "Keshav",
//     age : 18,
//     department:"AIDS"
// }

// student.name = "Keerthi"
// console.log(student)

// const fruits = ['apple','banana','orange']

// console.log(fruits[0])
// console.log(fruits)
// fruits.pop()
// console.log(fruits)
// fruits.push("grapes")
// console.log(fruits)


// //forEach
// fruits.forEach((fruit) => {
//     console.log(fruit)
// })


//map(Similar to python map() function)
/*const numbers = [1,2,3,4]

const doubledNumbers = numbers.map((number) => {
    return number*2;
})

console.log(doubledNumbers)
const numbers=[10,20,30,40];
const result=numbers.map((num)=>num+5);
console.log(result);

//object destructing

const cars={
  name:" audi",
  engine:1200,
  year:2024
};
console.log("Cars:",cars);

//array destructing

const colors=["red","blue","orange"];
const [first,seceond,third]=colors;
console.log(third)

//spread operator
const first=[1,2,3]
const second=[4,5,6]
const combined=[...first,...second];
console.log(combined)

//synchronous

console.log("1");

//Asynchronous

setTimeout(()=>)

//call back

function greet(){
  console.log("Hi greet");
}
function welcome(a,b,callback){
  console.log("Hi Welcome");
  console.log(a+b);
  callback();
}
welcome(20,30,greet)

const delayedPromise= new Promise((resolve,reject)=>{
  console.log("Place order");
  setTimeout(()=>{
    console.log("Promise resolved")
  },2000)
});

const delayedPromise = new Promise((resolve, reject) => {
    const paymentStatus = true;
    if (paymentStatus) {
        resolve("Payment success");
        console.log("Promise resolved")
    }
    else {
        reject("Payment reject");
        console.log("Promise reject")
    }
});*/
const title = document.querySelector("title");
const message = document.querySelector(".message");
const paragraph = document.querySelector("p");

title.textContent = "MERN Stack";

const box = document.getElementById("mybox");
box.innerHTML = ("<h2>Welcome to MERN Stack</h2>")

const button = document.getElementById("mybutton");

``