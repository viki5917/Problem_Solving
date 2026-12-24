function findDuplicates(arr) {
    if (!Array.isArray(arr) || arr?.length === 0) {
        return []
    }
    let duplicates = []
    for (let i = 0; i < arr.length; i++) {
        for (let k = i + 1; k < arr.length; k++) {
            if (arr[i] === arr[k] && !duplicates?.includes(arr[i])) {
                duplicates.push(arr[i])
            }
        }
    }
    return duplicates;
}

module.exports = findDuplicates;