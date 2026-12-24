const assert = require("assert");
const countFrequency = require("./solution");
const benchmark = require("../../../../performance");

const testCases = [
    {
        input: [1, 2, 2, 3, 1, 1],
        expected: { 1: 3, 2: 2, 3: 1 }
    },
    {
        input: ["a", "b", "a", "c"],
        expected: { a: 2, b: 1, c: 1 }
    },
    {
        input: [5, 5, 5, 5],
        expected: { 5: 4 }
    },
    {
        input: [10, 20, 30],
        expected: { 10: 1, 20: 1, 30: 1 }
    },
    {
        input: [],
        expected: {}
    }
];

testCases.forEach((test, index) => {
    const result = benchmark("Time Taken:", countFrequency, test.input);

    console.log(`Test Case ${index + 1}`);
    console.log("Input:", test.input);
    console.log("Expected:", test.expected);
    console.log("Actual:", result);

    try {
        assert.deepStrictEqual(result, test.expected);
        console.log("PASS");
    } catch (error) {
        console.log("FAIL");
    }

    console.log("----------------------");
});