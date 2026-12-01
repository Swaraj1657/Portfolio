export const initialValues = [3, 9, 7, 1, 2, 5, 8, 4];

type Frame = {
  values: number[];
  phase: "ready" | "compare" | "swap" | "done";
  pair?: [number, number];
  sortedFrom: number;
  caption: string;
};

export function shuffleValues() {
  const values = [...initialValues];
  for (let index = values.length - 1; index > 0; index--) {
    const target = Math.floor(Math.random() * (index + 1));
    [values[index], values[target]] = [values[target], values[index]];
  }
  if (values.every((value, index) => index === 0 || values[index - 1] < value)) {
    [values[0], values[1]] = [values[1], values[0]];
  }
  return values;
}

export function bubbleSortFrames(input: number[]): Frame[] {
  const values = [...input];
  const frames: Frame[] = [
    { values: input, phase: "ready", sortedFrom: input.length, caption: "Compare neighbors. Swap if the left number is bigger." },
  ];

  for (let end = values.length - 1; end > 0; end--) {
    let swapped = false;
    for (let index = 0; index < end; index++) {
      const left = values[index];
      const right = values[index + 1];
      const pair: [number, number] = [left, right];
      frames.push({ values: [...values], phase: "compare", pair, sortedFrom: end + 1, caption: `Compare ${left} and ${right}` });
      if (left > right) {
        [values[index], values[index + 1]] = [right, left];
        swapped = true;
        frames.push({ values: [...values], phase: "swap", pair, sortedFrom: end + 1, caption: `Swap ${left} and ${right}` });
      }
    }
    if (!swapped) break;
  }

  frames.push({ values, phase: "done", sortedFrom: 0, caption: "Sorted from smallest to largest." });
  return frames;
}
