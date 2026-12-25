function mostFrequentCharacter(str) {

    if (typeof str !== 'string' || !str) {
        return null;
    }

    const countChar = {}
    for (let i = 0; i < str.length; i++) {
        const char = str[i];
        countChar[char] = (countChar[char] || 0) + 1
    }
    const char = str[0];
    let largest = countChar[char];
    let largestChar = char
    for (const char in countChar) {
        if (countChar[char] > largest) {
            largest = countChar[char];
            largestChar = char;
        }
    }


    return largestChar;

}

module.exports = mostFrequentCharacter;