// Given a positive integer millis, write an asynchronous function that sleeps for millis milliseconds. It can resolve any value.

// Note that minor deviation from millis in the actual sleep duration is acceptable.

// Example 1:

// Input: millis = 100
// Output: 100
// Explanation: It should return a promise that resolves after 100ms.
// let t = Date.now();
// sleep(100).then(() => {
//   console.log(Date.now() - t); // 100
// });
// Example 2:

// Input: millis = 200
// Output: 200
// Explanation: It should return a promise that resolves after 200ms.

/**
 * @param {number} millis
 * @return {Promise}
 */
async function sleep(millis: number) {
  return new Promise<void>((resolve, reject) => {
    setTimeout(() => {
      resolve();
    }, millis);
  });
}

const run = async () => {
  console.log("loading..");
  await sleep(5000);
  console.log("hello now it's running");
};

run();

console.log(sleep(2900));

/**
 * let t = Date.now()
 * sleep(100).then(() => console.log(Date.now() - t)) // 100
 */

const fetchData = (success: boolean): Promise<string> => {
  return new Promise<string>((resolve, reject) => {
    setTimeout(() => {
      if (success) {
        resolve("kag hoye gece");
      } else {
        reject("kire bhai kag toh hoy na");
      }
    }, 1000);
  });
};

const hello = async()=>{
    const data = await fetchData(true);
    console.log(data);
}

hello()