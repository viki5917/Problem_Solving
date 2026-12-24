
const rotateArray = require("./solution");

const testCases = [
    {
        input: [1, 2, 3, 4, 5],
        rotation: 2,
        expected: [4, 5, 1, 2, 3]
    },
    {
        input: [1, 2, 3],
        rotation: 1,
        expected: [3, 1, 2]
    },
    {
        input: [1, 2, 3],
        rotation: 3,
        expected: [1, 2, 3]
    },
    {
        input: [1, 2, 3],
        rotation: 4,
        expected: [3, 1, 2]
    },
    {
        input: [],
        rotation: 4,
        expected: []
    },
    {
        input: [10, 20, 30, 40, 50, 60, 70],
        rotation: 3,
        expected: [50, 60, 70, 10, 20, 30, 40]
    },
    {
        input: Array.from({ length: 500000 }, (_, i) => i),
        rotation: 250000,
        expected: Array.from({ length: 500000 }, (_, i) => (i + 250000) % 500000)
    },

];

testCases.forEach((test, index) => {
    const start = performance.now();
    const result = rotateArray(test.input, test.rotation);
    const end = performance.now();
    console.log(`Time Taken: ${(end - start)?.toFixed(4)} ms`);

    console.log(`Test Case ${index + 1}`);
    console.log("Input:", test.input, "k=", test.rotation);
    console.log("Expected:", test.expected);
    console.log("Actual:", result);

    console.log(JSON.stringify(result) === JSON.stringify(test.expected) ? "PASS" : "FAIL"
    );

    console.log("----------------------");
});