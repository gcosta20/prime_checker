# Prime Checker
This package is used to verify prime numbers.
## Installation
```bash
npm install prime_checker
```
## Usage
```js
const primeChecker = require("./index");
const arrayNumbers = [-1,0,2,6,7,17,45];
console.log(primeChecker.isPrime(arrayNumbers[0])); // false
console.log(primeChecker.isPrime(arrayNumbers[1])); // false
console.log(primeChecker.isPrime(arrayNumbers[2])); // true
console.log(primeChecker.isPrime(arrayNumbers[3])); // false
console.log(primeChecker.isPrime(arrayNumbers[4])); // true
console.log(primeChecker.isPrime(arrayNumbers[5])); // true
console.log(primeChecker.isPrime(arrayNumbers[6])); // false
```
## License
MIT License
