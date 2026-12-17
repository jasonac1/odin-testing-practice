export default function (plain, key) {
    const alphabet = "abcdefghijklmnopqrstuvwxyz";
    const alphabetMap = {};
    alphabet.split("").forEach((char, index) => {
        alphabetMap[char] = index;
    });

    const cipher = plain
        .split("")
        .map((char) => {
            const charIndex = alphabetMap[char.toLowerCase()];
            if (charIndex === undefined) return char;

            const cipherChar = alphabet[(charIndex + key).mod(26)];
            if (isUppercase(char)) return cipherChar.toUpperCase();
            return cipherChar;
        })
        .join("");

    return cipher;
}

Number.prototype.mod = function (n) {
    return ((this % n) + n) % n;
};

function isUppercase(str) {
    return str.toUpperCase() === str;
}
