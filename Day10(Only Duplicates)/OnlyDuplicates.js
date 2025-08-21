function onlyDuplicates(str) {
    const charCount = {};
    for (let char of str) {
        charCount[char] = (charCount[char] || 0) + 1;
    }

    // 2. Conserver uniquement les caractères dont le compte >= 2
    let result = "";
    for (let char of str) {
        if (charCount[char] > 1) {
        result += char;
        }
    }
    return result;
}

let resultat=onlyDuplicates('abccdefee');
console.log(resultat);