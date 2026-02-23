// menggunakan console log
function fizzBuzz(numbers) {
  for (let i = 1; i <= numbers; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("FizzBuzz");
    } else if (i % 3 === 0) {
      console.log("Fizz");
    } else if (i % 5 === 0) {
      console.log("Buzz");
    } else {
      console.log(`${i}`);
    }
  }
}

//menggunakan array
function fizzBuzz2(numbers) {
  let result = [];
  for (let i = 1; i <= numbers; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      result.push("FizzBuzz");
    } else if (i % 3 === 0) {
      result.push("Fizz");
    } else if (i % 5 === 0) {
      result.push("Buzz");
    } else {
      result.push(i.toString());
    }
  }
  return result;
}

fizzBuzz(15);

const fizzBuzzArray = fizzBuzz2(15);
console.log(fizzBuzzArray);
