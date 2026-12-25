function firstRepeatingCharacter(str) {

    if (!str || typeof str !== 'string') {
        return null;
    }

    let left = 0;
    let right = str.length;
    const countLetter = {}
    while (left < right) {
        const currentChar = str[left]
        countLetter[currentChar] = (countLetter[currentChar] || 0) + 1
        if (countLetter[currentChar] > 1) return currentChar
        left++

    }
    return null

}

module.exports = firstRepeatingCharacter;