
const findLongestWord = require("./solution");
const benchmark = require("../../../../performance");
const testCases = [
    {
        input: "I love JavaScript programming",
        expected: "programming"
    },
    {
        input: "Welcome to the coding world",
        expected: "Welcome"
    },
    {
        input: "I am learning MERN stack",
        expected: "learning"
    },
    {
        input: "Hello",
        expected: "Hello"
    },



];

testCases.forEach((test, index) => {
    const result = benchmark("Time Taken:", findLongestWord, test.input);

    console.log(`Test Case ${index + 1}`);
    console.log("Input:", test.input);
    console.log("Expected:", test.expected);
    console.log("Actual:", result);


    console.log(result === test.expected ? "PASS" : "FAIL"
    );

    console.log("----------------------");
});