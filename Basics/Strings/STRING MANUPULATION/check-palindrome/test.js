
const reverseWords = require("./solution");
const benchmark = require("../../../../performance");
const testCases = [
    { input: "madam", expected: true },
    { input: "hello", expected: false },
    { input: "level", expected: true },
    { input: "racecar", expected: true },
    { input: "JavaScript", expected: false },
    { input: "Race Car", expected: true },
    { input: "nurses run", expected: true },
    // Edge cases that catch single-step space bugs:
    { input: "a bca", expected: false },
    { input: "nurses   run", expected: true },
    { input: "   ", expected: true },
    { input: "", expected: null },
    { input: 12321, expected: null }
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