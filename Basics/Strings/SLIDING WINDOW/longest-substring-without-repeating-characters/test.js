
const longestSubstring = require("./solution");
const benchmark = require("../../../../performance");
const testCases = [
    {
        input: "abcabcbb",
        expected: 3
    },
    {
        input: "bbbbb",
        expected: 1
    },
    {
        input: "pwwkew",
        expected: 3
    },
    {
        input: "abcdef",
        expected: 6
    },
    {
        input: "aab",
        expected: 2
    },
    {
        input: "aab",
        expected: 0
    },



];

testCases.forEach((test, index) => {
    const result = benchmark("Time Taken:", longestSubstring, test.input);

    console.log(`Test Case ${index + 1}`);
    console.log("Input:", test.input);
    console.log("Expected:", test.expected);
    console.log("Actual:", result);


    console.log(result === test.expected ? "PASS" : "FAIL"
    );

    console.log("----------------------");
});