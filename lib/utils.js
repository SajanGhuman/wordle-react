export function arrGenerator(start, end, step = 1) {
  if (end === undefined) {
    end = start;
    start = 0;
  }

  let arr = [];

  for (let i = start; i < end; i += step) {
    const obj = {key: crypto.randomUUID(), value:i }
    arr.push(obj);
  }
  return arr;
}

console.log(arrGenerator(5));

// it loop over an array, then takes the first argument and last argument
//  to create a array from those index. if end is undefined, we define end
//  as start. so, if (1,2, 1). means loop from 1 to 2, with 1 step.
//  if (1) means loop from 0 to 1, with 1 step.
