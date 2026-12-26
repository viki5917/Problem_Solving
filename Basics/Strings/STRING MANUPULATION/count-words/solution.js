function countWords(str) {

    if (typeof str !== 'string') {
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
                words.push(currentWord)
                currentWord = ''
            }
        }
        if (currentWord.length > 0) {
            words.push(currentWord)
        }

        return words;

    }

    let splitedWords = splitWords(str);
    let result = splitedWords.length;
    return result

}

module.exports = countWords;