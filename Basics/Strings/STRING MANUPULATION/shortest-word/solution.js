function findShortestWord(str) {

    if (!str || typeof str !== 'string') {
        return null
    }

    function splitWords(str) {
        let currentWord = ''
        let splitedWords = []
        for (let i = 0; i < str.length; i++) {
            const char = str[i];
            if (char !== ' ') {
                currentWord += char
            } else if (currentWord.length > 0) {
                splitedWords[splitedWords.length] = currentWord;
                currentWord = ''
            }
        }
        if (currentWord.length > 0) {
            splitedWords[splitedWords.length] = currentWord;
        }
        return splitedWords;
    }

    const splitedWords = splitWords(str);
    if (splitedWords.length === 0) return null

    let smallWord = splitedWords[0]
    let smallWordLength = splitedWords[0].length
    for (let i = 0; i < splitedWords.length; i++) {
        let currentWord = splitedWords[i]
        let currentWordLength = currentWord.length
        if (currentWordLength < smallWordLength) {
            smallWord = currentWord;
            smallWordLength = currentWordLength;
        }
    }
    return smallWord

}

module.exports = findShortestWord;