const findSecondLargest = require("./solution");
const benchmark = require("../../../../performance");

const testCases = [
    { input: [0, -1], expected: -1 },
    { input: [-5, -10, -20], expected: -10 },
    { input: [-10, -20, -5, -30], expected: -10 },
    { input: [10, 10, 5], expected: 5 },
    { input: [5, 5, 5], expected: null },
    { input: [100, 50], expected: 50 }
];

testCases.forEach((test, index) => {

    const result = benchmark("Time Taken:", findSecondLargest, test.input);
    console.log(`Test Case ${index + 1}`);
    console.log("Input:", test.input);
    console.log("Expected:", test.expected);
    console.log("Actual:", result);

    console.log(
        result === test.expected ? "PASS" : "FAIL"
    );

    console.log("----------------------");

});