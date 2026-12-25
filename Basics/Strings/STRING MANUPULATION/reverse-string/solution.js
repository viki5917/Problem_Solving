function reverseString(str) {

    if (typeof str !== 'string') {
        return null
    }

    let reverse = ''
    for (let i = str.length - 1; i >= 0; i--) {
        reverse += str[i]
    }
    return reverse;

}

module.exports = reverseString;