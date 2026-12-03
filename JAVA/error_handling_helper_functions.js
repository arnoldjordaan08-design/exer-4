// TODO: Create a function that validates user input
function validateUserInput(type, value) {
    switch (type) {
        case 'name':
           return value.trim() !== '';
        case 'email':
            return value !== '';
        case 'password':
            return value !== '';
        default:
            throw new Error("Invalid input type");
    }
}
console.log(validateUserInput('name', 'Jacob')); 
console.log(validateUserInput('email', '')); 
console.log(validateUserInput('password', ''));
// TODO: Create a function that demonstrates multiple error types
function demonstrateErrorTypes(name) {
    try {
        if (name == "jacob"){
            throw new TypeError("Name cannot be 'jacob'");
        }
        if (typeof name !== 'string') {
            throw new TypeError("Name must be a string");
        }
        if (name.length <= 4) {
            throw new RangeError("Name must be longer than 4 characters");
        }
     return name
    }catch (error) {
        if (error instanceof TypeError) {
        console.error(error.message);
        }else if (error instanceof RangeError) {
            console.error(error.message);
        }
        return;
    }
}
console.log(demonstrateErrorTypes("Markel"));
// TODO: Create a collection of helper functions for string manipulation
function capitalizeFirstLetter(string) {
    if (typeof string !== 'string') {
        throw new TypeError("Input must be a string");
    }
    return string.charAt(0).toUpperCase() + string.slice(1);

}
function reverseString(string) {
    if (typeof string !== 'string') {
        throw new TypeError("Input must be a string");
    }
    return string.split('').reverse().join('');
}
console.log(capitalizeFirstLetter("hi, there"));
console.log(reverseString("hello"));
// TODO: Create helper functions for array operations

function findMax(array) {
    if (array.length === 0) {
        throw new Error("Array is empty");
    }
    return Math.max(...array);
}
console.log(findMax([1, 2, 3, 4, 5, 6])); 

function findMid(array) {
    if (array.length === 0) {
        throw new Error("Array is empty");
    }
    const sorted = [...array].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
}
console.log(findMid([1, 2, 3, 4, 5,])); 


