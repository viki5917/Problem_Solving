
const removeDuplicates = require("./solution");
const benchmark = require("../../../../performance");

const testCases = [
    {
        input: [1, 2, 2, 3, 1, 4],
        expected: [1, 2, 3, 4]
    },
    {
        input: ["a", "b", "a", "c", "b"],
        expected: ["a", "b", "c"]
    },
    {
        input: [5, 5, 5, 5],
        expected: [5]
    },
    {
        input: [10, 20, 30],
        expected: [10, 20, 30]
    },
    {
        input: [],
        expected: []
    },
    {
        // Large array: 100,000 items repeating 0..999 one hundred times
        input: Array.from({ length: 100000 }, (_, i) => i % 1000),
        expected: Array.from({ length: 1000 }, (_, i) => i)
    }
];

testCases.forEach((test, index) => {
    const result = benchmark("Time Taken:", removeDuplicates, test.input);

    console.log(`Test Case ${index + 1}`);
    console.log("Input:", test.input);
    console.log("Expected:", test.expected);
    console.log("Actual:", result);

    console.log(
        JSON.stringify(result) === JSON.stringify(test.expected) ? "PASS" : "FAIL"
    );

    console.log("----------------------");
});