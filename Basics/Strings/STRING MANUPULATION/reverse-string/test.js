
const reverseString = require("./solution");
const benchmark = require("../../../../performance");
const testCases = [
    {
        input: "hello",
        expected: "olleh"
    },
    {
        input: "javascript",
        expected: "tpircsavaj"
    },
    {
        input: "12345",
        expected: "54321"
    },
    {
        input: "a",
        expected: "a"
    },


];

testCases.forEach((test, index) => {
    const result = benchmark("Time Taken:", reverseString, test.input);

    console.log(`Test Case ${index + 1}`);
    console.log("Input:", test.input);
    console.log("Expected:", test.expected);
    console.log("Actual:", result);

    console.log(result === test.expected ? "PASS" : "FAIL"
    );

    console.log("----------------------");
});