
const findShortestWord = require("./solution");
const benchmark = require("../../../../performance");
const testCases = [
    {
        input: "I love JavaScript programming",
        expected: "I"
    },
    {
        input: "Welcome to the coding world",
        expected: "to"
    },
    {
        input: "I am learning MERN stack",
        expected: "I"
    },
    {
        input: "elephant cat dog",
        expected: "cat"
    },
    {
        input: "Hello",
        expected: "Hello"
    },



];

testCases.forEach((test, index) => {
    const result = benchmark("Time Taken:", findShortestWord, test.input);

    console.log(`Test Case ${index + 1}`);
    console.log("Input:", test.input);
    console.log("Expected:", test.expected);
    console.log("Actual:", result);


    console.log(result === test.expected ? "PASS" : "FAIL"
    );

    console.log("----------------------");
});