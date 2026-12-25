function reverseWords(str) {

    if (!str || typeof str !== 'string') {
        return null;
    }

    let cleanSentance = str.trim();
    let wordsArray = []
    let wordsString = ''
    for (let i = 0; i < cleanSentance.length; i++) {

        wordsString += cleanSentance[i].trim()
        if ((cleanSentance[i] === ' ' || i === cleanSentance.length - 1) && wordsString !== '') {
            wordsArray.push(wordsString)
            wordsString = ''

        }
    }
    let reversedSentence = ''
    for (let i = wordsArray?.length - 1; i >= 0; i--) {
        reversedSentence += wordsArray[i] + (i === 0 ? '' : ' ')
    }
    return reversedSentence;

}

module.exports = reverseWords;