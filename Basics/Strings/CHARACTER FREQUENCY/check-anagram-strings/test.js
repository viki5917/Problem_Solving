
const areAnagrams = require("./solution");
const testCases = [
    {
        str1: "listen",
        str2: "silent",
        expected: true
    },
    {
        str1: "hello",
        str2: "world",
        expected: false
    },
    {
        str1: "aabb",
        str2: "bbaa",
        expected: true
    },
    {
        str1: "rat",
        str2: "car",
        expected: false
    },
    {
        str1: "anagram",
        str2: "Nagaram",
        expected: true
    },
    {
        str1: "allergy",
        str2: "allergyy",
        expected: false
    },
    {
        str1: "rat",
        str2: "tars",
        expected: false
    },
    {
        str1: "debit card",
        str2: "bad credit",
        expected: true
    },

];

testCases.forEach((test, index) => {

    const start = performance.now();
    const result = areAnagrams(test.str1, test.str2);
    const end = performance.now();
    console.log(`Time Taken: ${(end - start)?.toFixed(4)} ms`);
    console.log(`Test Case ${index + 1}`);
    console.log("Input Str 1:", test.str1);
    console.log("Input Str 2:", test.str2);
    console.log("Expected:", test.expected);
    console.log("Actual:", result);

    console.log(result === test.expected ? "PASS" : "FAIL"
    );

    console.log("----------------------");
});