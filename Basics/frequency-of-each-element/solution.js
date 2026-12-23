function countFrequency(arr) {

    if (!Array.isArray(arr) || arr?.length === 0) {
        return {};
    }

    let result = {};
    for (let i = 0; i < arr.length; i++) {
        const dynamicKey = arr[i];
        if (Object.hasOwn(result, arr[i])) {

            result[dynamicKey] += 1
        } else {
            result[dynamicKey] = 1
        }
    }
    return result;
}

module.exports = countFrequency;