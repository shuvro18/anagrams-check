function anagramsCheck(str1, str2) {
  const a = str1.split(" ").join("").split("").sort().join("");
  const b = str2.split(" ").join("").split("").sort().join("");
  if (a === b) {
    return true;
  } else {
    return false;
  }
}
const isAnagram = anagramsCheck("heart", "earth");
console.log(isAnagram);

const c = "kire vai";
const d = c.split(" ").join("").split("").sort().join("");
console.log(d);
