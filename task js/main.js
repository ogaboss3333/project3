// Question 1
let age = 25
console.log(age)

// Question 2
let surname = "Osita"
console.log(surname)

// Question 3
let isStudent = 25
let isChild = isStudent > 20
console.log(isChild)

// Question 4
let vary = null
console.log(vary)

// Question 5
let varry;
console.log(vary)
vary = "home"
console.log(vary)

// Question 6
let add = 6
let add1 = 10
let ad = add + add1
console.log(ad)

// Question 7
let sub = 15
let sub1 = 5
let subb = sub - sub1
console.log(subb)

// Question 8
let mul = 5
let mult = 5
let multi = mul * mult
console.log(multi)

// Question 9
let div = 50
let div1 = 10
let divi = div / div1
console.log(divi)

// Question 10
let rem = 27 % 4
console.log(rem)

// Question 11
let find = 2 ** 5
console.log(find)

// Question 12
let exp = 20
let expp = 10
let express = ((exp * 5) - expp) / 2
console.log(express)

// Question 13
let l = 5
let w = 10
let area = l * w
console.log(area)

// Question 14
let side = 7
let peri = 4 * 7
console.log(peri)

// Question 15
let area1 = 7 ** 2
console.log(area1)

// Question 16
let print = () =>{
    return "Hello World"
}
console.log(print())

// Question 17
let mu = () =>{
    first = 2
    second = 5
    return first * second
}
console.log(mu())

// Question 18
let di = () =>{
    first = 5
    second = 10
    return first / second / 15
}
console.log(di())

// Question 19
let ret = () =>{
    return 2 ** 2
}
console.log(ret())

// Question 20
let weather = () =>{
    celsius = 100
    return (celsius * 9 / 5) + 32
}
console.log(weather())

// Question 21
let sum = () =>{
    return 6 + 9
}
console.log(sum())

// Question 22
let mut = () =>{
    return 3 * 3
}
console.log(mut())

// Question 23
let subt = () =>{
    return 10 - 5
}
console.log(subt())

// Question 24
let check = 2
if (check === 0){
    console.log("zero")
} else if (check % 2 === 0){
    console.log("even number")
} else {
    console.log("odd number")
}
// Question 25
let ave = (length) =>{
    para = length * 10
    return para
}
console.log(ave(2))
console.log(ave(5))

// Question 26
let globe = 10
let globe1 = () =>{
    return globe + 10
}
console.log(globe1())

// Question 27
let loc = () =>{
    let loca = 5
    return loca * 5
}
console.log(loc())

// Question 28

// Question 29
let co = 20
let co1 = co > 10
console.log(co1)

// Question 30
let com = 15
let com1 = co < 8
console.log(com1)

// Question 31
let comp = 10
let comp1 = comp == 10
console.log(comp1)

// Question 32
let compa = 10
let compa1 = compa === 10
console.log(compa1)

// Question 33
let compar = 5
let compar1 = compar != 6
console.log(compar1)

// Question 34
let compare = 5
let compare1 = compare !== 5
console.log(compare1)

// Question 35
let age1 = 30
let age2 = age1 >= 18? "your age is greater than 18": "your age is lesser than 18"
console.log(age2)

// Question 36
let num = 20
let num1 = num <= 50? "number is lesser than 50": "number is greater than 50"
console.log(num1)

// Question 37
let isStudent1 = true
let isStudent2 = false

if (isStudent1 && isStudent2){
    console.log("has paid fees")
} else {
    console.log("registered")
}

// Question 38
let isSomeone = false
let isSomeone1 = true

if (isSomeone || isSomeone1){
    console.log("has a ticket")
} else {
    console.log("is a VIP")
}

// Question 39
let numA = 2
let numAA = numA > 10? "positive number":
            numA < 5? "negative number": "zero"
console.log(numAA)

// Question 40
let numZ = 10
let numZZ = numZ % 2 === 0? "even number": "odd number"
console.log(numZZ)

// Question 41
let ageGrade = 10
let age10 = ageGrade <= 12? "child": 
            ageGrade <= 19? "teenager": "adult"
console.log(age10)

// Question 42
let scoreG = 75
let scoregrade = scoreG >= 90? "A":
                 scoreG >= 80? "B":
                 scoreG >= 70? "C": "Fail"
console.log(scoregrade)

// Question 43
let time = 11
let day = time <= 11? "morning":
          time <= 18? "afternoon": "evening"
console.log(day)

// Question 44
let speed = 150
let average = speed <= 70? "slow":
              speed <= 120? "moderate": "fast"
console.log(average)

// Question 45
let numC = 8
let numCC = numC <= 9? "small":
            numC <= 99? "medium": "large"
console.log(numCC)

// Question 46
let names = "Osita"
let greeting = names === "osita"? "Hello Jude":
               names === "victor"? "Hello Victor": "Hello User"
console.log(greeting)

// Question 47
let temp = 80
let temperature = temp <= 20? "cold":
                  temp <= 65? "warm": "hot"
console.log(temperature)

// Question 48
let students = 50
let student = students >= 75? "eligible": "not eligible"
console.log(student)

// Question 49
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

// Question 50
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

// Question 51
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

// Question 52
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

// Question 53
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

// Question 54
let sim = "0803"
let network;

switch(sim){
    case "0803":
    case "0703":
    case "0903":
    case "0806":
    case "0706":
        network = "mtn"
        break;
    case "0805":
    case "0807":
    case "0705":
    case "0811":
        network = "glo"
        break;
    case "0802":
    case "0808":
    case "0708":
    case "0701":
        network = "airtel"
        break;
    case "0809":
    case "0817":
    case "0818":
    case "0908":
        network = "9mobile"
        break;
    default:
        network = "invalid network"
}
console.log(network)

// Question 55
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

// Question 56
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

// Question 57
let numD = 10
let numZA = numD % 2 === 0? "even number": "odd number"
console.log(numZA)

// Question 58
let grade = 50
let grades = grade >= 50? "Pass": "Fail"
console.log(grades)

// Question 59
let dayy = 4
let dayz = day <= 5? "Weekday": "Weekend"
console.log(dayz)

// Question 60
let usernames = "jude"
let surnames = usernames === "victor"? "hello victor":  
               usernames === "jude"? "hello jude": "hello user"
console.log(surnames)

///////////// Task 2 ////////////////
//Question 1
let person = {
    name: "victor",
    age: 25
}
console.log(person.age)

//Question 2
console.log(person.name = "mike")

//Question 3
delete person.age
console.log(person)

//Question 4
console.log(Object.keys(person))

//Question 5
console.log(Object.values(person))

//Question 6
let combine = "my life"
let join = "line"
let both = combine + " " + join
console.log(both)

//Question 7
let joinBoth = `${combine} ${join}`
console.log(joinBoth)

//Question 8
let name = "Victor"
console.log(`Hello, my name is ${name}`)

//Question 9
let numS = [1, 2, 3, 4, 5]
for(let i = 0; i < numS.length; i++){
    console.log(numS[i])
}

//Question 10
let fruitz = ["apple", "banana", "orange"]
for(let i = 0; i < fruitz.length; i++){
    console.log(fruitz[i])
}

//Question 11
for(let i = 0; i < fruitz.length; i++){
    if(fruitz[i] === "orange"){
        fruitz.splice(i, 1)
    }
}
console.log(fruitz)

//Question 12
let numbA = [1, 2, 3, 4, 5]
let numbB = []
for(let i = 0; i < numbA.length; i++){
    numbB.push(numbA[i] * 2)
}
console.log(numbB)

//Question 13
let nummA = [2, 4, 6, 8, 10]
let nummB = []
for(let i = 0; i < nummA.length; i++){
    if(nummA[i] > 5){
        nummB.push(nummA[i])
    }
}
console.log(nummB)

//Question 14
let arr = [1, 3, 5]
for(let i = 0; i < arr.length; i++){
    arr[i] = arr[i] * 2
}
console.log(arr)

//Question 15
let namez = ["victor", "elvis", "osita"]
let sur = false
for(let i = 0; i < namez.length; i++){
    if(namez[i] === "mike"){
        sur = true;
        break;
    }
}
console.log(sur)

//Question 16
let numE = [10, 20, 30]
numE.forEach((num)=>{
    console.log(num)
})

//Question 17
let are = [1, 2, 3, 4]
let arra = []
are.forEach((at)=>{
    if(at > 2){
        arra.push(at)
    }
})
console.log(arra)

//Question 18
let namess = ["victor", "elvis"]
let nameA = []
namess.forEach((ok)=>{
    nameA.push(ok.toUpperCase())
})
console.log(nameA)

//Question 19
let numH = [2, 4]
let numHH = numH.map((cc)=>{
    return cc * 2
})
console.log(numHH)

//Question 20
let animals = ["dog", "cat"]
let ani = animals.map((aa)=>{
    return aa.toUpperCase()
})
console.log(ani)

//Question 21
let numI = [-2, -1, 0, 1, 2]
let numII = numI.map(to => to > 0)
console.log(numII)

//Question 22
let disp = [{
    name: "Victor",
    age: 25
}]
let agee = disp.map((bb)=>{
    return `Hello my name is ${bb.name} and my age is ${bb.age}`
})
console.log(agee)

//Question 23
let numb0 = [2, 4, 6, 8]
let numb00 = numb0.filter((dd)=>{
    return dd > 4
})
console.log(numb00)

//Question 24
let numA1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
let evens = numA1.filter((eve)=>{
    return eve % 2 === 0
})
console.log(evens)

//Question 25
let persons = [
    {
        name: "Victor",
        age: 28
    },
    {
        name: "Elvis",
        age: 20
    }
]
let personz = persons.filter((ff)=>{
    return ff.age > 25
})
console.log(personz)