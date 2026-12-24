function findMissingNumber(arr) {

    if (!Array.isArray(arr) || arr.length === 0) {
        return null;
    }

    for (let i = 0; i < arr.length; i++) {
        let count = i + 1;
        if (arr[i] !== count) {
            return i + 1;
        }
    }
    return arr.length + 1;

}

module.exports = findMissingNumber;