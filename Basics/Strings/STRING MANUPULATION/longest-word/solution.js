function findLongestWord(str) {

    if (!str || typeof str !== 'string') {
        return null
    }

    function splitWords(str) {
        let words = [];
        let currentWord = ''
        for (let i = 0; i < str.length; i++) {
            let char = str[i];
            if (char !== ' ') {
                currentWord += char
            } else if (currentWord.length > 0) {
                words[words.length] = currentWord;
                currentWord = ''
            }
        }

        if (currentWord?.length > 0) {
            words[words.length] = currentWord;
        }

        return words
    }

    const splitedWords = splitWords(str)
    if (splitedWords.length < 0) return null;
    let largestWord = splitedWords[0]
    let largestWordLength = splitedWords[0].length
    for (let i = 0; i < splitedWords.length; i++) {
        const word = splitedWords[i];
        const wordLength = word.length;

        if (wordLength > largestWordLength) {
            largestWord = word
            largestWordLength = wordLength
        }
    }
    return largestWord
}

module.exports = findLongestWord;