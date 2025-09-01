// var a=Number(prompt("enter num"))
// var b=Number(prompt("enter num"))

// if(a==b){
//     console.log( " equal")
// }
// else{
//     console.log("not equal")
// }

// var a=Number(prompt("enter ur age"))
// if(a>=18){
//     console.log("eglible")
// }
// else{
//     console.log("not eglible")
// }

// var marks=Number(prompt("enter ur marks"))

// if(marks >=80 && marks<=100){
//     console.log("A")
// }
// else if(marks >=60 && marks<=79){
// console.log("B")
// }
// else if(marks >=40 && marks<=59){
// console.log("C")
// }
// else if(marks<40){
// console.log("fail")
// }
// else{
//     console.log("u are absent")
// }

// var marks=Number(prompt("enter ur score"))

// if(marks >90 && marks<=100){
//     console.log("excllent")
// }
// else if(marks >70 && marks<90){
// console.log("exculsive")
// }
// else if(marks >=70){
// console.log("need improve")
// }

// var a=["apple " , "banana" , "mango" , "pineapple" , "watermelon"]
// console.log("First fruit:", a[0]);

// console.log("Last fruit:", a[a.length - 1]);

// // dusra tareeqa array method

// console.log("First fruit:", a.shift());

// console.log("Last fruit:", a.pop())

// var a=["apple " , "banana" , "mango" , "pineapple" , "watermelon"]
// a.push("peanut")
// console.log(a)

// var a=["apple " , "banana" , "mango" , "pineapple" , "watermelon"]
// a.pop()
// console.log(a)

// var a=["apple " , "banana" , "mango" , "pineapple" , "watermelon"]
// a.unshift("pineapple")
// console.log(a)

// var a=["apple " , "banana" , "mango" , "pineapple" , "watermelon"]
// a.shift()
// console.log(a)

// var a=["apple " , "banana" , "mango" , "pineapple" , "watermelon"]
// a.splice(3,0,"orange")
// console.log(a)

//  var a=["apple " , "banana" , "mango" , "pineapple" , "watermelon"]
// var b=a.slice(0,2)
// console.log(a)
// console.log(b)

// for(var i=10;i>=1;i--){
// console.log(5 * i)
// }

// var numbers = [10, 20, 30, 40, 50];
// var search = 30;   
// var flag = false;  

// for (var i = 0; i < numbers.length; i++) {
//     if (numbers[i] === search) {
//         flag = true;
//         console.log("Found");
//         break;
//     }
// }

// if (!flag) {
//     console.log("Not Found");
// }

var a=[1,2,3,4,5,6,7,8,9]

for(var i=0; i< a.length;i++){
    if(a[i]===5){
        console.log("found 5")
 break;
   }
   console.log(a[i])
}