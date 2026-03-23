function anagrams(str1, str2) {
  let numberOne = [];
  for (const one of str1) {
    numberOne.push(one);
  }
  let numberTwo = [];
  for (const two of str2) {
    numberTwo.push(two);
  }
  console.log(numberOne)
  console.log(numberTwo)

  if (numberOne === numberTwo) {
    console.log("hello");
  } else {
    console.log("gelo");
  }
}

anagrams("heart", "earth");
