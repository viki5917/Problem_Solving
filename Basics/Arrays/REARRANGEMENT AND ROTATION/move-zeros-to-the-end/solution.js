function moveZerosToEnd(arr) {

    if (!Array.isArray(arr) || arr.length === 0) {
        return [];
    }

    let slow = 0;
    let result = [...arr];
    //    input: [0, 1, 0, 3, 12],
    //         expected: [1, 3, 12, 0, 0]
    for (let fast = 0; fast < result.length; fast++) {
        if (result[fast] !== 0) {
            let temp = result[slow];
            result[slow] = result[fast]
            result[fast] = temp
            slow++
        }
    }
    return result

}

module.exports = moveZerosToEnd;