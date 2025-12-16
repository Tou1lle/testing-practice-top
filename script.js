const capitalize = (string) => {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

const reverseString = (string) => {
  return string.split("").reverse().join("");
}

const calculator = (() => {
  const add = (n1, n2) => {
    return n1 + n2;
  }

  const substract = (n1, n2) => {
    return n1 - n2;
  }

  const multiply = (n1, n2) => {
    return n1 * n2;
  }

  const divide = (n1, n2) => {
    return Math.floor(n1 / n2);
  }

  return {
    add,
    substract,
    multiply,
    divide
  }
})();

const ceasarCipher = (string, shifter) => {
  const lowerBoundLC = 97;
  const upperBoundLC = 122;
  const lowerBoundUC = 65;
  const upperBoundUC = 90;
  const cipher = [];

  string.split("").forEach(char => {
    const plainCode = char.charCodeAt();
    if (!(plainCode  >= lowerBoundUC && plainCode <= upperBoundUC ) 
      && !(plainCode >= lowerBoundLC && plainCode <= upperBoundLC)) {
      cipher.push(char);
      return;
    }

    let cipherCode = plainCode;
    for (let i = 0; i < shifter; i++) {
      cipherCode++;
      if (cipherCode > upperBoundLC) cipherCode = lowerBoundLC;
      if ((char === char.toUpperCase()) && (cipherCode > upperBoundUC)) cipherCode = lowerBoundUC;
    }

    cipher.push(String.fromCharCode(cipherCode));
  })

  return cipher.join("");
}

const analyzeArray = (arr) => {
  return {
    average: arr.reduce((prev, curr) => prev + curr) / arr.length,
    min: Math.min(...arr),
    max: Math.max(...arr),
    length: arr.length
  }
}

/*
module.exports = {
  capitalize,
  reverseString,
  calculator,
  ceasarCipher,
  analyzeArray
}
*/

export { capitalize, 
         reverseString,
         calculator,
         ceasarCipher,
         analyzeArray
        }