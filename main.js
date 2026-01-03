// // Increment ++1
// // decrement --1


// // increment1.post increment balance++
// // 2. pre increment ++balance


// // decremnt1. post decrement 
// //  2. pre decrement



// //num++
// // num + 1
// //num = num + 1
// // 2


// // num--
// // num * 2
// // num = num -1 
// //1


// // let num = 1
// // let newNum = ++num
// // console.log(newNum)
// // console.log(num)

// let num = 1
// let newNum = num++
//     console.log(newNum)
// console.log(num)



// //es5 cpmcatenating
// // es6 template literals



// var firstName = 'Hina naseer '


// var currentAge = 35

// console.log(`My name is ${firstName} and my age is ${currentAge}`)



// //alert & prompts

// alert('welcome to JS class ')


// var specs = prompt("Your species ?", "Human");



// Mini Project counter app

let count = 0

// yai function increment karai ga 


function increment() {
    count++; // yai increment operator hay 
    updateDisplay();

}

// yeh function decrement karai ga 

function decrement() {
    count--;
    updateDisplay();

}






function updateDisplay() {
    document.getElementById('count').innerText = count;
}