const findSmallest = require("./solution");
const benchmark = require("../../../../performance");

const testCases = [
    {
        input: [10, 25, 5, 80, 40],
        expected: 5
    },
    {
        input: [-5, -10, -2, -20],
        expected: -20
    },
    {
        input: [100],
        expected: 100
    },
    {
        input: [1, 2, 3, 4, 5],
        expected: 1
    }
];

testCases.forEach((test, index) => {

    const result = benchmark("Time Taken:", findSmallest, test.input);
    console.log(`Test Case ${index + 1}`);
    console.log("Input:", test.input);
    console.log("Expected:", test.expected);
    console.log("Actual:", result);

    console.log(
        result === test.expected ? "PASS" : "FAIL"
    );

    console.log("----------------------");

});