const findDuplicates = require("./solution");
const benchmark = require("../../../../performance");

const testCases = [
    { input: [1, 2, 3, 2, 4, 1], expected: [1, 2] },
    { input: [5, 5, 5, 5], expected: [5] },
    { input: [1, 2, 3, 4], expected: [] },
    { input: [10, 20, 10, 30, 20], expected: [10, 20] },
    { input: [10, 20, 10, 30, 20, 40, 10], expected: [10, 20] },

];

testCases.forEach((test, index) => {

    const result = benchmark("Time Taken:", findDuplicates, test.input);
    console.log(`Test Case ${index + 1}`);
    console.log("Input:", test.input);
    console.log("Expected:", test.expected);
    console.log("Actual:", result);

    console.log(
        JSON.stringify(result) === JSON.stringify(test.expected) ? "PASS" : "FAIL"
    );

    console.log("----------------------");

});