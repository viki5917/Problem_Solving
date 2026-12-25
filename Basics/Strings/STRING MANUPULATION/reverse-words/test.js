
const reverseWords = require("./solution");
const benchmark = require("../../../../performance");
const testCases = [
    {
        input: "hello  world",
        expected: "world hello"
    },
    {
        input: "I love JavaScript",
        expected: "JavaScript love I"
    },
    {
        input: "one two three four",
        expected: "four three two one"
    },



];

testCases.forEach((test, index) => {
    const result = benchmark("Time Taken:", reverseWords, test.input);

    console.log(`Test Case ${index + 1}`);
    console.log("Input:", test.input);
    console.log("Expected:", test.expected);
    console.log("Actual:", result);


    console.log(result === test.expected ? "PASS" : "FAIL"
    );

    console.log("----------------------");
});