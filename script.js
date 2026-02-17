function reverseString(word){
  let seperate = word.split("");
  let reverse = seperate.reverse();
  return reverse;
}

console.log(reverseString("Happy"));
console.log(reverseString("Dev and Design"));