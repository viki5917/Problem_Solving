
const findIntersection = require("./solution");

const testCases = [
    {
        arr1: [1, 2, 3, 4],
        arr2: [3, 4, 5, 6],
        expected: [3, 4]
    },
    {
        arr1: [1, 2, 2, 3],
        arr2: [2, 2, 4],
        expected: [2]
    },

    {
        arr1: [1, 2, 3],
        arr2: [4, 5, 6],
        expected: []
    },



];

testCases.forEach((test, index) => {
    const start = performance.now();
    const result = findIntersection(test.arr1, test.arr2);
    const end = performance.now();
    console.log(`Time Taken: ${(end - start)?.toFixed(4)} ms`);

    console.log(`Test Case ${index + 1}`);
    console.log("arr1:", test.arr1, "arr2", test.arr2);
    console.log("Expected:", test.expected);
    console.log("Actual:", result);

    console.log(JSON.stringify(result) === JSON.stringify(test.expected) ? "PASS" : "FAIL"
    );

    console.log("----------------------");
});