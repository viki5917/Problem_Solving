function rotateArray(arr, k) {

    if (!Array.isArray(arr) || arr.length === 0) {
        return [];
    }
    if (!Number.isInteger(k) || k < 0) {
        return [];
    }

    let n = arr.length;
    if (n <= 1) return arr;

    let result = [...arr];
    k = k % n;

    if (k === 0) {
        return result;
    }



    function reverseAnArray(arr, start, end) {
        while (start < end) {
            let temp = arr[start];
            arr[start] = arr[end]
            arr[end] = temp;
            start++
            end--
        }
        return arr;
    }

    //method 1 
    //step 1 reversing the whole array
    //step 2 reversing the first intex to the k -1 index array
    //step 3 reversing the remaining elements of the array, from k to the last index of array

    // reverseAnArray(result, 0, n - 1)
    // reverseAnArray(result, 0, k - 1)
    // reverseAnArray(result, k, n - 1)

    //method 2
    //using (i + k) % n formula
    for (let i = 0; i < n; i++) {
        let newIndex = (i + k) % n;
        result[newIndex] = arr[i]
    }
    return result

}

module.exports = rotateArray;