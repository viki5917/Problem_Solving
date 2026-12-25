function areAnagrams(str1, str2) {

    if (typeof str1 !== "string" || typeof str2 !== "string") {
        return false;
    }

    if (str1.length !== str2.length) {
        return false;
    }

    function countLetters(string) {
        const countingObject = {};
        for (let i = 0; i < string.length; i++) {
            const char = string[i]
            countingObject[char] = (countingObject[char] || 0) + 1
        }
        return countingObject;

    }

    const str1Count = countLetters(str1)
    const str2Count = countLetters(str2)


    if (Object.keys(str1Count).length !== Object.keys(str2Count).length) {
        return false;
    }

    for (const key in str1Count) {
        if (!Object.hasOwn(str2Count, key) || str1Count[key] !== str2Count[key]) {
            return false;
        }
    }
    return true

}

module.exports = areAnagrams;