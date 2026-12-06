// Problem 9: Capitalize First Letter of Each Word  [Easy]
// Description: Write a function titleCase(str) that capitalizes the first letter of every word in a string.
// Example:
// Input: 'hello world'  → Output: 'Hello World'
// Hint: Use split(' '), map(), and join(' ').

const titleCase = (str: string) => {
  const split = str
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
  return split;
};

// console.log(titleCase("hello world"));

// const titleCase2 = (str: string) => {
//   const split = str.split(" ");
//   const arr = [];

//   for (let i = 0; (i = split.length); i++) {
//     const word = split[i];
//     console.log(word);
//     const value = word.charAt(0).toUpperCase() + word?.slice(1);
//     console.log(value);
//     arr.push(value);
//   }
//   return arr.join(" ");
// };

// console.log(titleCase2("hello world"));

const titleCase2 = (str: string): string => {
  const split = str.split(" ");
  const arr: string[] = [];

  for (let i = 0; i < split.length; i++) {
    const word = split[i] ?? "";
    const value = word.charAt(0).toUpperCase() + word.slice(1);
    arr.push(value);
  }

  return arr.join(" ");
};

console.log(titleCase2("hello world")); // "Hello World"