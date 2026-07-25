const mixedArray = [10, "apple", 25, "banana", 40, "cherry"];
const numbers = [];
const strings = [];
mixedArray.forEach(item => {
    if(typeof item === 'number') {
        numbers.push(item);
    }else if(typeof item === 'string'){
        strings.push(item);
    }
});
console.log(numbers);
console.log(strings);