
const countWords = require("./solution");
const benchmark = require("../../../../performance");
const testCases = [
    {
        input: "I love JavaScript programming",
        expected: 4
    },
    {
        input: "Welcome to the coding world",
        expected: 5
    },
    {
        input: "I am learning MERN stack",
        expected: 5
    },
    {
        input: "elephant cat dog",
        expected: 3
    },
    {
        input: "Hello",
        expected: 1
    },
    {
        input: "  ",
        expected: 0
    },



];

testCases.forEach((test, index) => {
    const result = benchmark("Time Taken:", countWords, test.input);

    console.log(`Test Case ${index + 1}`);
    console.log("Input:", test.input);
    console.log("Expected:", test.expected);
    console.log("Actual:", result);


    console.log(result === test.expected ? "PASS" : "FAIL"
    );

    console.log("----------------------");
});