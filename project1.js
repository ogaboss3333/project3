// Question 1
let num1 = 12
let num2 = 5
let modulus = num1 / num2
console.log(modulus)

// Question 2
let price = 99.99
let taxRate = 0.07
let totalPrice = price + taxRate
console.log(totalPrice)

// Question 3
let x = 10
let y = 4
let complexCalc = (x + y) * (x - y)
console.log(complexCalc)

//Question 4
let length = 5.5
let width = 3.2
let rectangleArea = length * width
console.log(rectangleArea)

// Question 5
let fahrenheit = 98.6
let celsius = (fahrenheit - 32) * 5 / 9
console.log(celsius)

// Question 6
let distance = 150
let time = 2.5
let speed = (distance / time)
console.log(speed)

// Question 7
let principal = 1000
let rate = 0.05
let timeYears = 2
let interest = (principal * rate * timeYears)
console.log(interest)

// Question 8
let radius = 7
let circleArea = radius ** 2
console.log(circleArea)

// Question 9
let marks1 = 78
let marks2 = 85
let marks3 = 90
let average = (marks1 + marks2 + marks3) / 3
console.log(average)

// Question 10
let a = 25
let b = 10
let c = 5
let calculate = (a + b) / c + a % b
console.log(calculate)

// Question 11
let numA = 2.8
let numB = 3.6
let ceil = (numA + numB)
console.log(ceil)

// Question 12
let totalSeconds = 3672
let hour = Math.floor(totalSeconds / 3600)
console.log(hour)
let minute = Math.floor(totalSeconds / 60)
console.log(minute)
let second = Math.floor(totalSeconds / 60)
console.log(second)

// Question 13
let x1 = 3
let y1 = 4
let hypotenuse = (x1 * 2 + y1 * 2)
console.log(hypotenuse)

// Question 14
let salary = 4500
let bonus = 1200
let annualIncome = (salary + bonus) * 12
console.log(annualIncome)

// Question 15
let base1 = 10
let height1 = 6
let area = (0.5 * base1 * height1)
console.log(area)

// Question 16
let numX = 5
let numY = 3
let numZ = 2
let result = (numX + numY * numZ) ** 2
console.log(result)

// Question 17
let investment = 2000
let growthRate = 1.05
let years = 5
let compoundGrowth = investment * (growthRate ** years)
console.log(compoundGrowth)

// Question 18
let p = 7
let q = 4
let averageSquare = (p * 2 + q * 2) / 2
console.log(averageSquare)

// Question 19
let weight = 68
let heightMeters = 1.75
let BMI = weight / (heightMeters ** 2)
console.log(BMI.toFixed(1))

// Question 20
let applePrice = 2.5
let appleCount = 7
let totalCost = applePrice + appleCount % 5
console.log(totalCost)
console.log(totalCost.toFixed(2))
// Question 21
let numM = 50
let numN = 13
let values = numM / numN
console.log(values)

// Question 22
let start = 15
let end = 45
let midpoint = (start + end) / 2
console.log(midpoint)

// Question 23
let litres = 60
let km = 720
let fuelEfficiency = (km / litres)
console.log(fuelEfficiency)

// Array methods question 1
let car = ["toyota"]
console.log(car.push("honda"))
console.log(car)

// question 2
let numK = [5, 10]
console.log(numK.push(15))
console.log(numK.push(20))
console.log(numK)

// question 3
let pro = []
console.log(pro.push("yellow"))
console.log(pro)

// question 4
let fruit = ["mango", "apple"]
console.log(fruit.push("banana"))
console.log(fruit.push("orange"))
console.log(fruit)

// question 5
let city = ["lagos", "abuja", "enugu"]
city.pop()
console.log(city)

// question 6
let numAA = [100, 200, 300]
numAA.pop()
console.log(numAA)

// question 7
let paper = ["book"]
paper.pop()
console.log(paper)

// question 8
let empty = []
empty.pop()
console.log(empty)

// question 9
let liquid = ["water"]
liquid.unshift("juice")
console.log(liquid)

// question 10
let numBB = [20, 21]
numBB.unshift(18, 19)
console.log(numBB)

// question 11
let animal = ["dog"]
animal.unshift("cat")
console.log(animal)

// question 12
let fruit0 = []
fruit0.unshift("apple")
console.log(fruit0)

// question 13
let multiFruits = ["pear", "grape", "apple"]
multiFruits.shift()
console.log(multiFruits)

// question 14
let numCC = [50, 60, 70]
numCC.shift()
console.log(numCC)

// question 15
let tools = ["hammer"]
tools.shift()
console.log(tools)

// question 16
let empty00 = []
empty00.shift()
console.log(empty00)

// question 17
let numDD = [1, 2]
let numEE = [3, 4]
let num00 = numDD.concat(numEE)
console.log(num00)

// question 18
let color = ["red"]
let moreColor = ["blue", "green"]
let colors = color.concat(moreColor)
console.log(colors)

// question 19
let numZZ = [10]
let numZZZ = [20, 30]
let numZ4 = numZZ.concat(numZZZ)
console.log(numZ4)

// question 20
let numV = [1, 2]
let numV2 = [3]
let numV3 = [4, 5]
let allNum = numV.concat(numV2, numV3)
console.log(allNum)

// Array 2 question1:
let ele = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
console.log(ele.reverse())

// question 2
let elem = ["ann", "charlotte"]
console.log(elem.join("-"))

// question 3
let eleme = ["apple", "banana", "cashew", "guava", "udara", "grape"]
console.log(eleme.splice(3))

// question 4
eleme.unshift("mango", "orange")
console.log(eleme)

// question 5
console.log(eleme.indexOf("apple"))

// question 6
console.log(eleme.includes("banana"))

// question 7
console.log(ele.at(9))

// question 8
console.log(ele.reverse())

// question 9
console.log(ele.reverse())

// question 10
let elem1 = ["victor", "elvis"]
let elem3 = elem1.join(",")
console.log(elem3)

// question 11
let elemn = ["apple", "banana", "orange", "fruit"]
elemn.splice(0, 2, "watermelon")
console.log(elemn)

// question 12
elemn.shift()
console.log(elemn)

// question 13
let vehicles = ["bike", "motocycle"]
vehicles.unshift("car")
console.log(vehicles)

// question 14
console.log(vehicles.includes("bus"))

// question 15
let coloor = ["red", "blue", "green", "yellow", "white", "black"]
console.log(coloor.indexOf("yellow"))

// question 16
console.log(coloor.at(-1))

// question 17
let alpha = ["a", "c", "d", "b"]
console.log(alpha.sort())

// question 18
console.log(alpha.reverse())

// question 19
let gadgets = ["phones", "watch", "laptop", "router"]
console.log(gadgets.indexOf("laptop"))

// question 20
let nummm = [1, 3, 7, 9, 4, 0, 2, 5, 6]
console.log(nummm.slice(4, 7))

// question 21
let animals = ["monkey", "lion", "zebra"]
animals.unshift("dog", "cat")
console.log(animals)

// question 22
console.log(nummm.join(" "))

// question 23
let naming = ["victor", "elvis", "osita"]
console.log(naming.reverse())

// question 24
let items = ["belt", "hat", "shoes", "shirt"]
console.log(items.indexOf("shoes"))

// question 25
let country = ["england", "mexico", "usa", "nigeria", "canada"]
console.log(country.at(-2))

// question 26
console.log(country.includes("nigeria"))

// question 27
let students = ["victor", "elvis", "osita", "peter"]
console.log(students.sort())

// question 28
console.log(students.reverse())

// question 29
let rainbow = ["white", "yellow", "black"]
rainbow.unshift("blue", "green")
console.log(rainbow)

// question 30
nummm.pop()
console.log(nummm)

nummm.pop()
console.log(nummm)

// Objects and dot notation question 1
let dog = {
    name: "Buddy",
    breed: "Golden Retriever",
    age: 3,
}
console.log(dog.name)

// question 2
let book = {
    title: 1984,
    author: "George Orwell",
    pages: 328
}
console.log(book.pages)

// question 3
let student = {
    name: "property",
}
console.log(student.name = "Emma")

// question 4
let carr = {
    brand: "Honda",
    year: 2020,
}
console.log(carr.year = 2022)

// question 5
let phone = {
    brand: "Samsung",
    model: "Galaxy S21",
    sentence: ()=> {
        console.log("My phone is a Samsung")
    }
}
console.log(phone.sentence())

// question 6
let person = {
    name: "Liam",
    age: 30,
    city: ()=> {
        console.log("London")
    }
}
console.log(person.city())

// question 7
let house = {
    type: "Apartment",
    color: "White"
}
console.log(house.color)

// question 8
let movie = {
    title: "Inception",
    year: 2010,
    single: ()=> {
        console.log("Inception 2010")
    }
}
console.log(movie.single())

// question 9
let laptop = {
    brand: "Dell",
    price : 800
}

// question 10
let pet = {
    property: "name"
}
console.log(pet.property = "different name")