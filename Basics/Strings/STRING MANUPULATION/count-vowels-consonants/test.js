
const countVowelsAndConsonants = require("./solution");
const benchmark = require("../../../../performance");
const testCases = [
    {
        input: "hello",
        expected: { vowels: 2, consonants: 3 }
    },
    {
        input: "javascript",
        expected: { vowels: 3, consonants: 7 }
    },
    {
        input: "Hello World",
        expected: { vowels: 3, consonants: 7 }
    },
    {
        input: "123 abc!",
        expected: { vowels: 1, consonants: 2 }
    },


];

testCases.forEach((test, index) => {
    const result = benchmark("Time Taken:", countVowelsAndConsonants, test.input);

    console.log(`Test Case ${index + 1}`);
    console.log("Input:", test.input);
    console.log("Expected:", test.expected);
    console.log("Actual:", result);

    const isPassed =
        result.vowels === test.expected.vowels &&
        result.consonants === test.expected.consonants;

    console.log(isPassed ? "PASS" : "FAIL");

    console.log("----------------------");
});