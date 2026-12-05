const assert = require("node:assert/strict");
const primeChecker = require("./index");

assert.strictEqual(
    primeChecker.isPrime(-6),
    false,
);

assert.strictEqual(
    primeChecker.isPrime(0),
    false,
);

assert.strictEqual(
    primeChecker.isPrime(1),
    false,
);

assert.strictEqual(
    primeChecker.isPrime(2),
    true,
);

assert.strictEqual(
    primeChecker.isPrime(17),
    true,
);


assert.strictEqual(
    primeChecker.isPrime(45),
    false,
);
console.log("All assertions passed!");
