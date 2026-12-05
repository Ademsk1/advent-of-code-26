import read from "../../utils/read.js";

const solution = (data, part) => {
  const counter = {};
  for (const value of data) {
    counter[value] = counter[value] ?? 0;
    counter[value]++;
  }
  return Object.entries(counter)
    .sort((a, b) => (a[1] < b[1] ? -1 : 1))
    .slice(-3) // change this to .slice(0, 3) for part 2
    .map((entry) => parseInt(entry[0]))
    .reduce((acc, current) => {
      return acc * current;
    }, 1);
};

const main = () => {
  const data = read("number");
  console.log(solution(data, 1));
};

main();
