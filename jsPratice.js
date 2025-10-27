const digits = [4, 2, 9];
const pins = [];

for (let a of digits) {
  for (let b of digits) {
    for (let c of digits) {
      for (let d of digits) {
        pins.push(`${a}${b}${c}${d}`);
      }
    }
  }
}

console.log(pins);
console.log("Total combinations:", pins.length);
