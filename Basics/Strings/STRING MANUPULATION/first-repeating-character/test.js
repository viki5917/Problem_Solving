
const firstRepeatingCharacter = require("./solution");
const benchmark = require("../../../../performance");
const testCases = [
    {
        input: "programming",
        expected: "r"
    },
    {
        input: "javascript",
        expected: "a"
    },
    {
        input: "abcdef",
        expected: null
    },
    {
        input: "hello",
        expected: "l"
    }

];

testCases.forEach((test, index) => {
    const result = benchmark("Time Taken:", firstRepeatingCharacter, test.input);

    console.log(`Test Case ${index + 1}`);
    console.log("Input:", test.input);
    console.log("Expected:", test.expected);
    console.log("Actual:", result);

    console.log(result === test.expected ? "PASS" : "FAIL"
    );

    console.log("----------------------");
});