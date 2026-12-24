
const firstNonRepeatingCharacter = require("./solution");
const benchmark = require("../../../../performance");
const testCases = [
    {
        input: "aabbcdd",
        expected: "c"
    },
    {
        input: "javascript",
        expected: "j"
    },
    {
        input: "aabbcc",
        expected: null
    },
    {
        input: "programming",
        expected: "p"
    }

];

testCases.forEach((test, index) => {
    const result = benchmark("Time Taken:", firstNonRepeatingCharacter, test.input);

    console.log(`Test Case ${index + 1}`);
    console.log("Input:", test.input);
    console.log("Expected:", test.expected);
    console.log("Actual:", result);

    console.log(result === test.expected ? "PASS" : "FAIL"
    );

    console.log("----------------------");
});