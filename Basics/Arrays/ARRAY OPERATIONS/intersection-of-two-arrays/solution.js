function findIntersection(arr1, arr2) {
    if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
        return [];
    }
    let result = [];
    for (let i = 0; i < arr1.length; i++) {
        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i] === arr2[j]) {
                let isDuplicate = false;
                for (let k = 0; k < result.length; k++) {
                    if (result[k] === arr1[i]) {
                        isDuplicate = true;
                        break
                    }

                }
                if (!isDuplicate) {
                    result.push(arr1[i]);
                }
            }
        }

    }
    return result
}

module.exports = findIntersection;