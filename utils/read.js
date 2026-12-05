import fs from "fs";
import path from "path";
const read = (type = "string", example = false) => {
  const dir = path.dirname(process.argv[1]);
  console.log(dir);
  const content = fs
    .readFileSync(dir + (example ? "/example" : "/input") + ".txt", "utf-8")
    .split("\n");
  if (type === "number") {
    return content.map((value) => parseInt(value));
  } else if (type === "string") {
    return content;
  }
};
export default read;
