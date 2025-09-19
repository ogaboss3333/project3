// variable-variable are container that can store values(those values are called data-types)-in javascript 
// we have three types of variable eg. var, let, constant
// (i)(declare means create) why to declare a variable before is using a var
// we refer "=" as assignment operator
// there are two forms of datatype: primitive and non-primitive datatype
// primitive datatype is when we assign the value direct to variable eg. string, number, boolean, null, undefined
// non-primitive when we don't assign the value direct to the variable. 
// We get the value of the datatype by reference eg. array, object, function.
// We can reassign our value with "let"
// what not to do when giving a varibale name
// (i) Don't give a variable name as existing content in javascript eg. 
// giving a variable name like string or boolean etc 
// (ii) Don't give a space when giving a variable name, if there two words write together in one word 
// eg. in capital letters(HOUSEKEEPER) small letter(housekeeper) 
// or make use of "_" to seperate the words eg. house_keeper, HOUSE_KEEPER
// we identify string with the quote sign ("")
// Operators are signs we use to perform some logic or calculations 
// Addition operator can be indicate using the plus sign (+) 
// Subtraction opertaor can be indicate using the minus sign (-)
// Multiplication operator can be indicate using the assterisk sign (*)
// Division operator can be indicate using the back-slash sign (/)
// Double assterisk sign refers to raise to power (**)
// Modulo operator gives you the remainder of the value when you divide (%)
// JavaScript Funtion: They are block of code that contain a logic and run the logic any time the function is called
// Parameter gives more flexibility to the function.
// Return comes last after your logic to get the value of your logic. 
// We can only have one return in a function which comes last.
// Any expression decleared in a function cannot be assessed outside the function
// We have two concept(scope) of variables 
// (i) Local variable (ii) Global variable
// Local variable are decleared inside a function. This cannot be assessed outside of its function.
// Global variable are decleared outside a function. This can be assessed anywhere.
// Comparison operator checks if two sides are met. 
// We have the  greater than (>) operator, lesser than (<) operator, equals to (==) operator, 
// greater than or equals to operator (>=), lesser than or equals to operator (<=), 
// strickly equals to operator (===), not equals to operator (!=), strictly not equals to operator (!==)
// Condition rendering display a concept based on the situation
// OR operator (||), AND operator (&&) these are used to combine multiple conditions.
// OR operator; when using the OR operator both condition has to be FALSE for a FALSE result
// AND operator; when using the AND operator both condition has to be true for a TRUE result
// Non-primitive datatype can be assessed by refrences, in refrence to get a value eg. array, object
// array are variables with more than one value.
// Object are collection of key value pairs. 
// Loop method: this is used to through array or object and bring out what is stored there. 
// we have the four loop: this is the old way of going through array or object.
// es6 means (2016) this is the new way or updated way of writing array or object
// Map loop method: This give us a copy or clone of the existing array or object
// Filter method: This is to filter information or data in array or object
//
//
//
//
//
//
//
//
//
//
//
//
//
// 
// 

// number datatype
let home = 3
var house = 20
console.log(home)
console.log(house)

// string sequence of characters eg.
let words = "life"
console.log(words)

// boolean means the variable has true or false
const istrue = false
console.log(istrue)

// null means the variable has no value
let lorem = null
console.log(lorem)

// undefined means no present value but value will change later on
var game;
console.log(game)
game = "xbox"
console.log(game)

// addition operator eg.
let plus1 = 1+1
console.log(plus1)

// subtraction operator eg.
let subract2 = 5-2
console.log(subract2)

// multiplication operator eg.
let multiply3 = 2*2
console.log(multiply3)

// division operator eg.
let divide4 = 10/2
console.log(divide4)

// declare a variable assign the value 100 to it. declare a second variable and assign the value of 5 to it.
// declare a third variable run the logic of dividing your first variable to second variable. 
// then print result of third variable on the console

let add1 = 100
let subtract2 = 5
let divide3 = add1 / subract2
console.log(divide3)

// declare a variable assign the value 20. declare a second variable assign the value 50. 
// declare a variable run the logic of first variable multiply second variable.
// declare a variable assign the third variable divided by 5. print result in console

let add2 = 20
let subract3 = 50
let multiply1 = add2 * subract3
let divide1 = multiply1 / 5
console.log(divide1)

// declare a variable assign the value 18. second variable assign value 20. third variable assign value 59. 
// declare variable run the logic of first variable multiply second variable subrtact third variable. 
// declare variable run the logic of fourth variable divide by 5
// declare variable run the logic of fifth variable multiply by 2. 
// then print result of last variable on the console


let add3 = 18
let add4 = 20
let add5 = 59
let add6 = add3 * add4 - add5
let add7 = add6 / 5
let add8 = add7 * 2
console.log(add8)

// double assterisk for raise to power eg.
let add9 = 3 ** 4
console.log(add9)

let subtract3 = 5 ** 2
console.log(subtract3)

// modulo (%) eg.
let divide5 = add3 % 5
console.log(divide5)

// declear variable assign add4 % 3. print result on the console
// declear variable assign add5 % 5. print result on the console
let divide6 = add4 % 3
console.log(divide6)

let divide7 = add5 % 5
console.log(divide7)

// JS funtion eg. old way
// to declear a funtion use the function keyword
function add25(){
        let circle = 60 % 25
        console.log(circle)
}

add25()

function subtract50(){
    let triangle = 20 / 2
    console.log(triangle) 
}

subtract50()

// Parameter eg. old way
function add31(para){
    let square = para * 20
    console.log(square)
}

add31(22)
add31(10)
add31(50)

// Passing two parameter
function add40(para1, para2){
    let rectangle = para1 * para2
    console.log(rectangle)
}

add40(20, 1000)
add40(60, 3)

// to do-- we are expecting three parameter, the first parameter multiply second parameter divide third parameter
function add45(meter1, meter2, meter3){
    let circle1 = meter1 * meter2 / meter3
    console.log(circle1)
}

add45(10, 10, 2)
add45(10, 10, 10)

function add50(meter4, meter5, meter6, meter7){
    let circle2 = meter4 + meter5 / meter6 - meter7
    console.log(circle2)
}

add50(5, 15, 20, 4)

// first structure old way
function add51(para3, para4){
    let circle3 = para3 + para4
    return circle3 
}
console.log(add51(20, 10))

function add52(para5, para6, para7, para8){
    let circle4 = para5 + para6 + para7 / para8
    return circle4
}
console.log(add52(10, 5, 15, 3))

let add55 = (para5, para6, para7, para8) =>{
    let circle4 = para5 + para6 + para7 / para8
    return circle4
}
console.log(add55(10, 5, 15, 3))


console.log(add52(15, 10, 50, 2))

// Arrow function: this is new way of writing function code eg.
const newway = () =>{
    return "life"
}
console.log(newway())

const oldway = () =>{
    return 3 + 3
}
console.log(oldway())

const modern = () =>{
    const old = 7
    return old * 7
}
console.log(modern())

// declear arrow function (i) declare 3 variable inside the function. 
// first value = 29, second value = 5, third value = 2
// return the logic of first variable multiply by second variable divide by third variable

let task1 = () =>{
    let task2 = 29
    let task3 = 5
    let task4 = 2
    return task2 * task3 / task4
}
console.log(task1())

// declear a arrow function, declare two variables with first value = 20, second value = 30,
//  third variable to have the value of first variable * second variable 
// fourth variable to have the value of third variable / 2
// fifth variable with value of fourth variable ** 2
// sixth variable with value of fifth variable % 2 then return.

let solution = () =>{
    let solve1 = 20
    let solve2 = 30
    let solve3 = solve1 * solve2
    let solve4 = solve3 / 2
    let solve5 = solve4 ** 2
    let solve6 = solve5 % 2
    return solve6
}
console.log(solution())

// Parameter in arrow function eg.
const solution2 = (para) =>{
    let multi1 = para * 5
    return multi1
}
console.log(solution2(10))
console.log(solution2(20))

//  Global scope eg. 
let num125 = 5
let num120 = () =>{
    return num125 * 6
}

console.log(num120())

// Local scope eg.
let num200 = () =>{
    let num201 = 7
    return num201 * 10
}
console.log(num200())

// Comparison operator 
// greater than > eg.
let h = 20 > 50
console.log(h)

// lesser than < eg.
let m = 45 < 200
console.log(m)

// equals to, == check if the two value match
let mm = 20 == 10
console.log(mm)

// strictly equals to, === check if datatype match if yes then check value
let yy = 1 === 1
console.log(yy)

// greater than or equals to, >= check if the right side is greater than or equals to left side
let ab = 10 >= 9
console.log(ab)

// lesser than or equals to, <= check if the right side is lesser than or equals to left side
let bb = 20 <= 10
console.log(bb)

// not equals to, != check if the two values dont match
let cc = 30 != 30
console.log(cc)

// strictly not equals to, !== check if datatype or value dont match
let dd = 10 !== 10
console.log(dd)

// Condition rendering eg.
let age = 21
if(age>18){
    console.log("your age is greater than 18")
}

let age10 = 30
if(age10<40){
    console.log("your age is lesser than 40")
}

let teamNumber = 13
if(teamNumber >= 12){
    console.log("you are set to play")
} else{
    console.log("your team is small to play the match")
}

let teamPlay = 22
if(teamPlay <= 22){
    console.log("you are set to play")
} else{
    console.log("your team is too much to play")
}

let teamPlay1 = 12
if (teamPlay1 != 11){
    console.log("your team is small to play")
} else {
    console.log("you are set to play")
}

let username = "jude"

if (username === "victor"){
    console.log("hello victor")
} else if(username === "michael"){
    console.log("hello michael")
} else if(username === "jude"){
    console.log("hello jude")
} else {
    console.log("hello user")
}

let numA = 0

if (numA > 0){
    console.log("positive number")
} else if(numA < 0){
    console.log("negative number")
} else {
    console.log("zero")
}

let numB = 0

if (numB === 0){
    console.log("zero")
} else if(numB % 2 === 0){
    console.log("even number")
} else {
    console.log("odd number")
}

let age1 = 25

if (age1 <= 12){
    console.log("child")
} else if(age1 <= 19){
    console.log("teenager")
} else {
    console.log("adult")
}

let score = 75

if (score >= 90){
    console.log("A")
} else if (score >= 80){
    console.log("B")
} else if (score >= 70){
    console.log("C")
} else {
    console.log("zero")
}

let day = 14

if (day <= 11){
    console.log("morning")
} else if (day <= 17){
    console.log("afternoon")
} else if (day >= 18){
    console.log("evening")
} else {
    console.log("zero")
}

let temp = 30

if (temp >= 30){
    console.log("hot")
} else if (temp >= 20){
    console.log("warm")
} else if (temp <= 19){
    console.log("cold")
} else {
    console.log("zero")
}

let height = 175

if (height <= 149){
    console.log("short")
} else if (height <= 170){
    console.log("average")
} else {
    console.log("tall")
}

let days = 1

if (days <= 5){
    console.log("weekday")
} else if (days === 6){
    console.log("Saturday")
}else {
    console.log("Sunday")
}

let speed = 109

if (speed <= 59){
    console.log("slow")
} else if (speed <= 100){
    console.log("moderate")
} else {
    console.log("fast")
}

let numZ = 100

if (numZ <= 9){
    console.log("small")
} else if (numZ <= 99){
    console.log("medium")
} else {
    console.log("large")
}

// Switch operator or statement eg.
let daynumber = 1
let dayname;
switch(daynumber){
    case 1:
        dayname = "monday"
        break;
    case 2:
        dayname = "tuesday"
        break;
    case 3:
        dayname = "wednesday"
        break;
    case 4:
        dayname = "thursday"
        break;
    case 5:
        dayname = "Friday"
        break;
    case 6:
        dayname = "saturday"
        break;
    case 7:
        dayname = "sunday"
        break;
    default:
        dayname = "invalid day"
}
console.log(dayname)

// 3 positions first, second & third. any position above these three is invalid
let position1 = 2
let medal;

switch(position1){
    case 1: 
        medal = "gold"
        break;
    case 2: 
        medal = "silver"
        break;
    case 3: 
        medal = "bronze"
        break;
    default:
        medal = "invalid position"
}
console.log(medal)

let traffic = "green"
let action;

switch(traffic){
    case "green":
        action = "go"
        break;
    case "yellow":
        action = "slow down"
        break;
    case "red":
        action = "stop"
        break;
    default:
        action = "invalid colour"
}
console.log(action)

let rating = 3
let feedback;

switch(rating){
    case 4:
        feedback = "excellent"
        break;
    case 3:
        feedback = "good"
        break;
    case 2:
    case 1:
        feedback = "poor"
        break;
    default:
        feedback = "invalid"
}
console.log(feedback)

// month between 1-12 if not then invalid. declear 2 variables month with number, season with summer etc 
// 1, 2, 12 for winter, 3 4 5 for spring, 6 7 8 for summer, 9 10 11 for fall

let calendar = 10
let season;

switch(calendar){
    case 1:
    case 2:
    case 12:
        season = "winter"
        break;
    case 3:
    case 4:
    case 5:
        season = "spring"
        break;
    case 6:
    case 7:
    case 8:
        season = "summer"
        break;
    case 9:
    case 10:
    case 11:
        season = "fall"
        break;
    default:
        season = "invalid"
}
console.log(season)

// 0803, 0703, 0903, 0806, 0706, 0813, 0810, 0814, 0816, 0903, 0906, 0913, 091 -- mtn
// 0805, 0807, 0705, 0811, 0815, 0905, 0915 -- glo
// 0802, 0808, 0708, 0701, 0812, 0901, 0902, 0904, 0907, 0912 -- airtel
// 0809, 0817, 0818, 0908, 0909 -- 9mobile
let sim = "0803"
let network;

switch(sim){
    case "0803":
    case "0703":
    case "0903":
    case "0806":
    case "0706":
    case "0813":
    case "0810":
    case "0814":
    case "0816":
    case "0903":
    case "0906":
    case "0913":
    case "091":
        network = "mtn"
        break;
    case "0805":
    case "0807":
    case "0705":
    case "0811":
    case "0815":
    case "0905":
    case "0915":
        network = "glo"
        break;
    case "0802":
    case "0808":
    case "0708":
    case "0701":
    case "0812":
    case "0901":
    case "0902":
    case "0904":
    case "0907":
    case "0912":
        network = "airtel"
        break;
    case "0809":
    case "0817":
    case "0818":
    case "0908":
    case "0909":
        network = "9mobile"
        break;
    default:
        network = "invalid network"
}
console.log(network)

// 0-12 child, 13-17 teenager, 18 - above adult
let agegrade = 90
let stage;

switch(true){
    case agegrade <= 12:
        stage = "child"
        break;
    case agegrade <= 19:
        stage = "teenager"
        break;
    case agegrade <= 100:
        stage = "adult"
        break;
    default:
        stage = "invalid stage"
}
console.log(stage)

// let days = 1

// if (days <= 5){
//     console.log("weekday")
// } else if (days === 6){
//     console.log("Saturday")
// }else {
//     console.log("Sunday")
// }

let dayss = 30
let weekdays;

switch(true){
    case dayss <= 5:
        weekdays = "weekday"
        break;
    case dayss === 6:
        weekdays = "saturday"
        break;
    default:
        weekdays = "sunday" 
}
console.log(weekdays)

// Ternary operator: shortcut for else if
let scoregradeclass = 80
let scoregrade = scoregradeclass >= 90? "a": scoregradeclass >= 80? "b": "c"
console.log(scoregrade)

let day1 = 6
let week1 = day1 <= 5? "weekday": day1 === 6? "saturday": "sunday"
console.log(week1)

// let username = "jude"

// if (username === "victor"){
//     console.log("hello victor")
// } else if(username === "michael"){
//     console.log("hello michael")
// } else if(username === "jude"){
//     console.log("hello jude")
// } else {
//     console.log("hello user")
// }

let usernames = "jude"
let surname = usernames === "victor"? "hello victor": 
              usernames === "michael"? "hello michael": 
              usernames === "jude"? "hello jude": "hello user"
console.log(surname) 

// let day = 14

// if (day <= 11){
//     console.log("morning")
// } else if (day <= 17){
//     console.log("afternoon")
// } else if (day >= 18){
//     console.log("evening")
// } else {
//     console.log("zero")
// }

let days1 = 14
let year = days1 <= 11? "morning":
           days1 <= 17? "afternoon": 
           days1 >= 18? "evening": "zero"
console.log(year)

// OR operator eg.
let osita = 50
let chidera = (osita < 0 || osita > 100)? "invalid data":
              (osita === 0 || osita === 1 || osita === 2)? "baby":
              (osita >= 13 || osita <= 18)? "young": "adult"
console.log(chidera)

let hasAticket = false
let vip = true

if (hasAticket || vip){
    console.log("welcome to the vip section")
} else {
    console.log("vip only")
}

let isStudent = false
let isSenior = true

if (isStudent){
    console.log("student discount")
} else if (isStudent || isSenior){
    console.log("you get a discount")
} else {
    console.log("pay full price")
}

let isChild = true
let isMember = false

if (isChild){
    console.log("child discount")
} else if (isChild || isMember){
    console.log("you get a discount")
} else {
    console.log("regular price")
}

let hasTicket = true
let isVIP = false

if (hasTicket){
    console.log("free entry for kids")
} else if (hasTicket || isVIP){
    console.log("you get entry")
} else {
    console.log("no entry")
}

let hasCard = true
let isRegistered = false

if (isRegistered && hasCard){
    console.log("access special class")
} else {
    console.log("no access")
} 

// array are variables with more than one values. This is called bracket quotation eg.
let studentA = ["victor", "osita", 16, 15, "mike", "james"]
console.log(studentA)

// Bracket quotation eg.
console.log(studentA[0])
console.log(studentA[1])
console.log(studentA[3])
console.log(studentA[4])

// array push method helps to push a method to the end of array eg.
console.log(studentA.push("house"))
console.log(studentA)
console.log(studentA.push(55))
console.log(studentA)

// array unshift method: this is to add item at the beginning of array eg.
studentA.unshift(200)
console.log(studentA)

studentA.unshift("mary")
studentA.unshift("count")
studentA.unshift("jones")
console.log(studentA)

// array pop method: this is to remove item at the the end of array eg.
console.log(studentA)
studentA.pop()
studentA.pop()
studentA.pop()
console.log(studentA)

// array shift method: this is to remove item at the beginning of array eg.
studentA.shift()
console.log(studentA)

// how to change a value of item based on the position eg.
studentA[0] = 32
console.log(studentA)

studentA[5] = "lagos"
studentA[6] = "abuja"
console.log(studentA)

// array concat method: this is to merge two array as one eg.
let fruits = ["apple", "banana"]
let moreFruits = ["cashew", "mango"]

let allFruits = fruits.concat(moreFruits)
console.log(allFruits)

allFruits[2] = "pineapple"
console.log(allFruits)

// array includes method: this is to check if array has a certain value to return true or false eg.
let colors1 = ["red", "blue", "green"]
console.log(colors1.includes(2))

// array indexOf method tells the position(index) of a value eg.
console.log(colors1.indexOf("blue")) 

let anyliving = [10, 20, 30, 40, 50]
console.log(anyliving.indexOf(50))
console.log(anyliving.includes(20))
console.log(anyliving.indexOf(60))

// array AT method: this is to find an element at a particular position(index) eg.
let fruits2 = [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
  11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
  21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
  31, 32, 33, 34, 35, 36, 37, 38, 39, 40,
  41, 42, 43, 44, 45, 46, 47, 48, 49, 50,
  51, 52, 53, 54, 55, 56, 57, 58, 59, 60,
  61, 62, 63, 64, 65, 66, 67, 68, 69, 70,
  71, 72, 73, 74, 75, 76, 77, 78, 79, 80,
  81, 82, 83, 84, 85, 86, 87, 88, 89, 90,
  91, 92, 93, 94, 95, 96, 97, 98, 99, 100,
  101, 102, 103, 104, 105, 106, 107, 108, 109, 110,
  111, 112, 113, 114, 115, 116, 117, 118, 119, 120,
  121, 122, 123, 124, 125, 126, 127, 128, 129, 130,
  131, 132, 133, 134, 135, 136, 137, 138, 139, 140,
  141, 142, 143, 144, 145, 146, 147, 148, 149, 150,
  151, 152, 153, 154, 155, 156, 157, 158, 159, 160,
  161, 162, 163, 164, 165, 166, 167, 168, 169, 170,
  171, 172, 173, 174, 175, 176, 177, 178, 179, 180,
  181, 182, 183, 184, 185, 186, 187, 188, 189, 190,
  191, 192, 193, 194, 195, 196, 197, 198, 199, 200
]
console.log(fruits2.at(50))
console.log(fruits2.at(-1)) // this is to get the last item

// array reverse method: this flips the array order eg.
console.log(fruits2.reverse())

// array sort method: this to arrange item in order eg.
let fruit3 = ["banana", "apple", "orange"]
console.log(fruit3.sort())

// note:
// in a situation where the first alphabet is sorted then array sort checks the second, third alphabet
let fruit4 = ["abakpa", "abakiliki", "aa", "ac", "ak", "az", "aj"]
console.log(fruit4.sort())

let numb1 = [3, 4, 1, 5, 2, 6, 9, 7, 8]
console.log(numb1.sort())

// array join method: this combines array item into a string eg.
let wordA = ["hello", "osita"]
console.log(wordA.join(", "))

// array slice method: this cuts out array and gives a new array result with the original array unchanged eg.
let fruit5 = ["banana", "apple", "pear", "orange"]
console.log(fruit5.slice(1, 3))

// array splice method: this removes and adds item in the array eg.
fruit5.splice(2, 4, "corn", "udara")
console.log(fruit5)


// object eg.
let person = {
    names: "victor",
    age: 25,
    career: "software developer",
    word: function(){
        console.log("house")
    },
    build: ()=>{
        console.log("architect")
    }

}
console.log(person)

// dotted quotation is used to get a particular value from object eg.
console.log(person.age)
console.log(person.career)
console.log(person.names)

console.log(person.word())
console.log(person.build())

// to override the value of object
console.log(person.names = "mike")

// object methods: display
// to display all the keys of object eg
console.log(Object.keys(person))

// to display all the values of object eg
console.log(Object.values(person))

// delete operator eg.
let laptop = {
    brand: "Dell",
    price : 800
}
delete laptop.price
console.log(laptop)

// concatenation in variable: this is to combine two or more variable or string together to one eg.
// (this is the old way)
let airtel = "my"
let mtn = "line"
console.log("my life" + " " + airtel +"-" + mtn) 

// this is the new way called template literals eg.
let glo = `my life ${airtel}-${mtn}`
console.log(glo)

// for loop method: this is the old way of going through array or object eg.
let fruitt = ["apple", "banana", "orange", "watermelon"]
console.log(fruitt)

// expression is the first logic
for(let i = 0; i < fruitt.length; i++){
    console.log(fruitt[i])
}

// to filter an array or object based on the index eg:
for(let i = 0; i < fruitt.length; i++){
    if(fruitt[i] === "orange"){
        fruitt.splice(i, 1)
    }
}
console.log(fruitt)

// adding new items to an empty array or object eg.
let numm = [1, 2, 3, 4, 5]
let double = []
for(let i = 0; i < numm.length; i++){
    double.push(numm[i] * 2)
}
console.log(double)

// to remove item from an array or object eg.
let numm1 = [2, 4, 6, 8, 10]
let big = []
for(let i = 0; i < numm1.length; i++){
    if(numm1[i] > 5){
        big.push(numm1[i])
    }
}
console.log(big)

// to update item directly in array or object eg.
let numF = [1, 3, 5, 7, 9]
for(let i = 0; i < numm.length; i++){
    numF[i] = numF[i] + 2
} 
console.log(numF)

// to search if a value exists in array or object eg.
let numG = ["victor", "elvis", "osita"]
let find = false
for(let i = 0; i < numG.length; i++){
    if(numG[i] === "mike"){
        find = true;
        break;
    }
}
console.log(find)

// to change small letters to capital letters in array or object eg.
let numH = []
for(let i = 0; i < numG.length; i++){
    numH.push(numG[i].toUpperCase())
}
console.log(numH)

//  foreach loop: this is the new way to go through array or object eg.
let numI = [10, 20, 30, 40, 50]
numI.forEach((name)=>{
    console.log(name)
})

// to remove item from array or object using foreach (new way) eg.
let numJ = [1, 2, 3, 4, 5]
let numK = []
numJ.forEach((update)=>{
    if(update > 2){
        numK.push(update)
    }
})
console.log(numK)


let numGG = ["victor", "elvis", "osita"]
let finds = false
numGG.forEach((names)=>{
    if(names === "victor"){
        finds = true;
    }
})
console.log(finds)

let numL = []
numGG.forEach((check)=>{
    numL.push(check.toUpperCase())
})
console.log(numL)

// Map loop method eg. this is the preferred method not foreach (complete structure)
let nummA = [2, 4, 6, 8, 10]
let nummC = nummA.map((a)=>{
    return a * 3
})
console.log(nummC)

// Map loop short structure
nummC = nummA.map(a => a * 5)
console.log(nummC)

let animals = ["cat", "dog", "rabbit"]
let animal1 = animals.map(z => `i like ${z}`)
console.log("i am a cat, my name is victor", animal1)

// to display value greater than 0 in array or object eg.
let nummB = [-2, -1, 0, 1, 2]
let nummZ = nummB.map(a => a > 0)
console.log(nummZ)

let animall = animals.map(z => z.toUpperCase())
console.log(animall)

let vary = [
    {
        name: "victor",
        age: 25,

    },
    {
        name: "elvis",
        age: 27
    },
    {
        name: "osita",
        age: 20
    }
]
let varry = vary.map(a => `hello my name is ${a.name} my age is ${a.age}`)
console.log("lets have it", varry)

// filter method eg.
let numba = [2, 4, 6, 8, 10]
let numba1 = numba.filter((az)=>{
    return az > 4
}
)
console.log(numba1)

// how to display even number using filter method eg.
let numBB = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
let numba2 = numBB.filter((cc)=>{
    return cc % 2 === 0
})
console.log(numba2)

// how to display the length of a value in array or object eg.
let fruii = ["banana", "apple", "orange", "guava", "egg", "corn"]
let fruitt1 = fruii.filter((fruit)=>{
    return fruit.length > 5
})
console.log(fruitt1)

// pratical example for cleaning up data
let data = [1, 2, 3, 4, 5, undefined]
console.log(data)

// data[5] = 6
// console.log(data)


let datas = data.filter((item)=>{
    return item != undefined
})
console.log(datas)

// how to use the includes method to check for a word in list of array or object
let namez = ["victor", "osita", "mike"]
let search = "e"
let go = namez.filter((name1)=>{
    return name1.includes(search)
})
console.log(go)

let country = ["USA", "China", "Canada", "Nigeria"]
let country1 = "c"
let contry = country.filter((nation)=>{
    return nation.toLowerCase().startsWith(country1.toLowerCase())
})
console.log(contry)

// to display a particular value in array and object combined
let persons = [
    { name: "victor",
      age: 28,
      job: "software dev",
      sex: "male",
      state: "lagos"
    },
    {
      name: "elvis",
      age: 25,
      job: "web designer",
      sex: "male",
      state: "enugu"
    },
    {
      name: "osita",
      age: 20,
      job: "graphics designer",
      sex: "male",
      state: "enugu"
    },
    {
      name: "mike",
      age: 30,
      job: "fx trader",
      sex: "male",
      state: "benin"
    },
    {
      name: "jude",
      age: 24,
      job: "influencer",
      sex: "male",
      state: "rivers"
    },
]
let abc = persons.filter((dis)=>{
    return dis.age > 25
})
console.log(abc)