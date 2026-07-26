//return all even numbers and then their sum

function evenNumbersAndSum(arr) {
    let evenNumbers = [];

    let sum = 0;

    for (let num of arr) {
        if (num % 2 === 0) {
            evenNumbers.push(num);
            sum += num;
        }   
    }
    return { evenNumbers, sum };
}


const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const result = evenNumbersAndSum(numbers);
console.log(result);



//same task with separate functions

function getEvenNumbers(arr) {  
    let evenNumbers = [];

    for (let num of arr) {
        if (num % 2 === 0) {
            evenNumbers.push(num);
        }   
    }
    return evenNumbers;
}

function calculateSum(arr) {
    let sum = 0;
    for (let num of arr) {
        sum += num;
    }
    return sum;
}

const number2 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const evenNumbers = getEvenNumbers(number2);
const sum = calculateSum(evenNumbers);
console.log("Sum of even numbers:", sum);