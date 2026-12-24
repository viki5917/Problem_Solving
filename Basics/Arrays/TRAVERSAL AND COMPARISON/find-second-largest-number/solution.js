function findSecondLargest(arr) {

    if (!Array.isArray(arr) || arr?.length < 2) {
        return null
    }
    let max = arr[0]
    let secondMax = null
    for (let i = 0; i < arr.length; i++) {
        if (max < arr[i]) {
            secondMax = max
            max = arr[i]
        } else if (arr[i] !== max &&
            (secondMax === null || arr[i] > secondMax)) {
            secondMax = arr[i]
        }


    }

    return secondMax;

}

module.exports = findSecondLargest;