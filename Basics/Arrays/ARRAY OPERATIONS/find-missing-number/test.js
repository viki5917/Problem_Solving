
const findMissingNumber = require("./solution");
const benchmark = require("../../../../performance");

const testCases = [
    {
        input: [1, 2, 4, 5],
        expected: 3
    },
    {
        input: [1, 3, 4, 5, 6],
        expected: 2
    },
    {
        input: [2, 3, 4, 5],
        expected: 1
    },
    {
        input: [1],
        expected: 2
    },
    {
        input: [1, 2, 3, 4, 5, 6, 8],
        expected: 7
    },
    {
        input: [1, 3, 4, 5],
        expected: 2
    },
    {
        input: [2, 3, 4, 5],
        expected: 1
    },
    {
        input: [1, 2, 3, 4, 5],
        expected: 6
    },
];

testCases.forEach((test, index) => {
    const result = benchmark("Time Taken:", findMissingNumber, test.input);

    console.log(`Test Case ${index + 1}`);
    console.log("Input:", test.input);
    console.log("Expected:", test.expected);
    console.log("Actual:", result);

    console.log(result === test.expected ? "PASS" : "FAIL"
    );

    console.log("----------------------");
});