function isPalindrome(str) {

    if (!str || typeof str !== 'string') {
        return null;
    }

    let cleanString = str.trim().toLowerCase()

    let start = 0
    let end = cleanString.length - 1;
    while (start < end) {
        if (cleanString[start] !== cleanString[end] && cleanString[start] !== ' ' && cleanString[end] !== ' ') {
            return false;
        }
        if (cleanString[start] === ' ') {
            start++
        } else if (cleanString[end] === ' ') {
            end--
        } else {
            start++
            end--
        }

    }
    return true;

}

module.exports = isPalindrome;