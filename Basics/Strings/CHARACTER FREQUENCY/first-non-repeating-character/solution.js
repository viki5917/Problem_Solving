function firstNonRepeatingCharacter(str) {

    if (!str || typeof str !== 'string') {
        return null;
    }
    const characterCount = {}

    for (let i = 0; i < str.length; i++) {
        const char = str[i]
        characterCount[char] = (characterCount[char] || 0) + 1
    }

    for (let i = 0; i < str.length; i++) {
        const char = str[i]
        if (characterCount[char] === 1) {
            return char
        }
    }

    return null

}

module.exports = firstNonRepeatingCharacter;