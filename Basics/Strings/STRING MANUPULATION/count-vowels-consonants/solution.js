function countVowelsAndConsonants(str) {

    if (!str || typeof str !== 'string') {
        return null
    }

    let cleanString = str.toLowerCase()

    const vowels = ['a', 'e', 'i', 'o', 'u'];
    let result = { vowels: 0, consonants: 0 }
    for (let i = 0; i < cleanString.length; i++) {
        if (vowels.includes(cleanString[i])) {
            result.vowels += 1;
        } else if (cleanString[i] >= "a" && cleanString[i] <= 'z') {
            result.consonants += 1; 1
        }
    }

    return result;

}

module.exports = countVowelsAndConsonants;