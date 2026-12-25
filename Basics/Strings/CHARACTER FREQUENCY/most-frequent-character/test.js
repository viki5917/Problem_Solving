
const mostFrequentCharacter = require("./solution");
const benchmark = require("../../../../performance");
const testCases = [
    {
        input: "javascript",
        expected: "a"
    },
    {
        input: "aabbccc",
        expected: "c"
    },
    {
        input: "aaabbccc",
        expected: "a"
    },
    {
        input: "hello",
        expected: "l"
    },
    {
        input: "abcd",
        expected: "a"
    },
    {
        input: '',
        expected: null
    }

];

testCases.forEach((test, index) => {
    const result = benchmark("Time Taken:", mostFrequentCharacter, test.input);

    console.log(`Test Case ${index + 1}`);
    console.log("Input:", test.input);
    console.log("Expected:", test.expected);
    console.log("Actual:", result);

    console.log(result === test.expected ? "PASS" : "FAIL"
    );

    console.log("----------------------");
});