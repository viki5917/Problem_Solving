
const moveZerosToEnd = require("./solution");
const benchmark = require("../../../../performance");

const testCases = [
    {
        input: [0, 1, 0, 3, 12],
        expected: [1, 3, 12, 0, 0]
    },
    {
        input: [0, 0, 1],
        expected: [1, 0, 0]
    },
    {
        input: [1, 2, 3],
        expected: [1, 2, 3]
    },
    {
        input: [0, 0, 0],
        expected: [0, 0, 0]
    },

];

testCases.forEach((test, index) => {
    const result = benchmark("Time Taken:", moveZerosToEnd, test.input);

    console.log(`Test Case ${index + 1}`);
    console.log("Input:", test.input);
    console.log("Expected:", test.expected);
    console.log("Actual:", result);

    console.log(JSON.stringify(result) === JSON.stringify(test.expected) ? "PASS" : "FAIL"
    );

    console.log("----------------------");
});