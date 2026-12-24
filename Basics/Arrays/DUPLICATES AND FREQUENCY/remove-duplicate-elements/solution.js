function removeDuplicates(arr) {

    // if (!Array.isArray(arr) || arr?.length === 0) {
    //     return [];
    // }

    //without using any inbuilt methos

    if (!arr || typeof arr !== "object" || !(arr instanceof Array) || arr.length === 0) {
        return [];
    }

    let result = []
    for (let i = 0; i < arr.length; i++) {
        let isDuplicate = false;
        for (let j = 0; j < result.length; j++) {
            if (result[j] === arr[i] || (result[j] !== result[j] && arr[i] !== arr[i])) {
                isDuplicate = true;
                break;
            }
        }
        if (!isDuplicate) {
            result[result.length] = arr[i]
        }

    }
    return result;
}

module.exports = removeDuplicates;