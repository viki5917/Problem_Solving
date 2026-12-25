function firstNonRepeatingWord(str) {

    if (!str || typeof str !== 'string') {
        return null;
    }

    let cleanString = str.trim()
    let start = 0;
    let end = cleanString.length
    let splitWords = []
    let tempWord = ''

    while (start < end) {
        tempWord += cleanString[start].trim()
        if ((cleanString[start] === ' ' || (start === end - 1)) && tempWord !== '') {
            splitWords.push(tempWord)
            tempWord = ''
        }
        start++
    }

    const countWords = {}
    for (let i = 0; i < splitWords.length; i++) {
        const word = splitWords[i].toLowerCase();
        countWords[word] = (countWords[word] || 0) + 1

    }

    for (const key in countWords) {
        if (countWords[key] === 1) {
            return key
        }
    }
    return null;



}

module.exports = firstNonRepeatingWord;