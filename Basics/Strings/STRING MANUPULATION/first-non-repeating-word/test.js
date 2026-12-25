
const firstNonRepeatingWord = require("./solution");
const benchmark = require("../../../../performance");
const testCases = [
    {
        input: "apple banana apple orange banana",
        expected: "orange"
    },
    {
        input: "hello world hello javascript",
        expected: "world"
    },
    {
        input: "one two three",
        expected: "one"
    },
    {
        input: "apple apple banana banana",
        expected: null
    },
    {
        input: "Apple apple BANANA banana Orange",
        expected: "orange"
    },
    {
        input: "apple   banana   orange",
        expected: "apple"
    },
    {
        input: "banana apple orange apple banana",
        expected: "orange"
    },
    {
        input: "hello world hello javascript",
        expected: "world"
    },
    {
        input: "one two three",
        expected: "one"
    },
    {
        input: "Apple apple Orange",
        expected: "orange"
    },
    {
        input: " cat   dog   cat ",
        expected: "dog"
    },
    {
        input: "HELLO hello WORLD",
        expected: "world"
    },

];

testCases.forEach((test, index) => {
    const result = benchmark("Time Taken:", firstNonRepeatingWord, test.input);

    console.log(`Test Case ${index + 1}`);
    console.log("Input:", test.input);
    console.log("Expected:", test.expected);
    console.log("Actual:", result);

    console.log(result === test.expected ? "PASS" : "FAIL"
    );

    console.log("----------------------");
});