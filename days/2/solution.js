import read from "../../utils/read.js";

const solution = (data) => {
  const WAYPOINTS = "roygbvroygbv";

  for (const line of data) {
    let currentIndex = 0;
    let distance = 0;
    for (const char of line) {
      const next = WAYPOINTS.slice(currentIndex + 1).indexOf(char);
      distance += next + 1;
      currentIndex = WAYPOINTS.indexOf(char);
    }
    console.log(distance);
  }
};

const main = () => {
  const data = read("string", false);
  console.log(data);
  console.log(solution(data));
};
main();
