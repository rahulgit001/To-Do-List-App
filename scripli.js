const companydata = [{
  comapnyname: 'tcs',
  name: 'rahul',
  addres: 'aurangabad',
  sallery: '9999',
  exprience: '2 years'
},
 {
  comapnyname: 'wipro',
  name: 'amit',
  addres: 'aurangabad',
  sallery: '95999',
  exprience: '3 years'
},{
  comapnyname: 'infosys',
  name: 'sumit',
  addres: 'pune',
  sallery: '20000',
  exprience: '1 years'
},{
  comapnyname: 'hcl',
  name: 'sachin',
  addres: 'nagpur',
  sallery: '30000',
  exprience: '4 years'
},{
  comapnyname: 'tech mahendra',
  name: 'rahul',
  addres: 'mumbai',
  sallery: '40000',
  exprience: '5 years'
},
{
  comapnyname: 'convergys',
  name: 'rohit',
  addres: 'patna',
  sallery: '50000',
  exprience: '6 years'
},{
  comapnyname: 'naggarro',
  name: 'sudhir',
  addres: 'delhi',
  sallery: '6000000',
  experience: '7 years'
},{
  comapnyname: 'caterpillar',
  name: 'manoj',
  addres: 'goa',
  sallery: '70000',
  experience: '8 years'
},{
  comapnyname: 'ibm',
  name: 'vijay',
  addres: 'banglore',
  sallery: '80000',
  experience: '9 years'
},{
  comapnyname: 'dell',
  name: 'ajay',
  addres: 'hyderabad',
  sallery: '90000',
  experience: '10 years'
},{
  comapnyname: 'genpact',
  name: 'vikes',
  addres: 'chenai',
  sallery: '100000',
  experience: '11 years',
}
];
// const name = companydata.map(emp => emp.name);
// const comapnyname = companydata.map(emp => emp.comapnyname);
// const sallery = companydata.map(emp => emp.sallery);
// console.log(name);
//  console.log(`name: ${name}, companyname: ${comapnyname}, sallery: ${sallery} `);

// const result = companydata.filter(emp => Number(emp.sallery) > 20000);
// console.log(result);

// // for (let index = 0; index < companydata.length; index++) 
// //   if (companydata[index].sallery > 25000){
// //   console.log(companydata[index].name);
// // }

// // const saller = companydata.slice(0, 5);
// // console.log("Top 5 Employees Based on Salary:");
// // console.log(saller);


// // const sort = companydata.sort((a, b) => Number(b.sallery) - Number(a.sallery));
// // const secondHighest = sort[1];
// // console.log(secondHighest);




// let name = "rahul";
// let city = "aurangabad";
// let print = `my name is ${name} i am from ${city}`
// console.log(print)

// let public = {
//   name: "rahul",
//   age: 26,
//   from: "aurangabad"
// };
// console.log(public.age);

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// console.log(arr[2]);

// function myfunction(){
//   let a = 10;
//   let b = 20;
//   let sum = a === b;
//   console.log(sum);
//   console.log("hello world");
// }
// myfunction();



// console.log('hello rahul')
// let x = 5;
// let y = 7;
// let z = x % y;
// console.log(z)

// let name = "Rahul";
// let lastName = "kumar"
// // let FullName = name + " " + lastName;
// let FullName = name += lastName
// console.log(FullName);

// let text = "this is a string ";
// text += "how to add";
// console.log(text)

// let num = 5;
// let num1 = "5";
// let add = num + " " +  num1;
// console.log(add);

// let addi = "hello" + 5;
// console.log(addi)

// let x = 10;
// x += 5
// console.log(x)

// let x = 5
// let y = 10
// // let result = x !== y
// let result = x == y;
// console.log(result)

// let str = "rahul";
// let str1 = "kumar";
// let result = str > str1;
// console.log(result)

// let x = 5;
// console.log(x !== "5")
// let age = 19;
// if (age > 18) {
//   console.log("you con vote")
// }
// let hour = 19;

// if (hour < 18) {
//   console.log("Good day!");
// } else {
//   console.log("Good evening!");
// }

// let age = 15;
// if (age > 18) {
//   console.log("you can drive")
// }else(
//   console.log("you can not drive")
// )

// let age = 14;
// if(age >= 18){
//   console.log("you can vote")
// }else{
//   console.log("you can not vote")
// }

// let country = "india";
// let age = 19;
// if(country == "india"){
//   if(age >= 18){
//     console.log("you can voat")
//   }else{
//   console.log("you can not voat")
// }
// }

// let country = "ind";
// let age = 15;
// let state = "bihar";

// if (country == "ind") {
//   console.log("yes you con vot");
  
//   if (state == "bihar") {
//     console.log("you are elesible");
    
//     if (age >= 18) {
//       console.log("You can vote");
//     } else {
//       console.log("You cannot vote");
//     }
//   } else {
//     console.log("Out of state");
//   }
// } else {
//   console.log("yes you can not voat");
// }

// 

// let age = 18;
// let state = "bihar"
// let dist = "aura"
// let date = "date 10 dec"
// if (state == "bihar" && age >= 18 && dist == "aura" && date == "date 10 dec") {
//   console.log("you can vote")
// }else{
//   console.log("you can not vote")
// }

// let hour = 12;
// if (hour <= 10) {
//   console.log("good morning")
// }else{
//   console.log("good After")
// }

let now = new Date();
let hours = now.getHours();

if (hours < 12) {
  console.log("Good Morning");
} else if (hours < 16) {
  console.log("Good Day");
} else {
  console.log("Good Evening");
}
