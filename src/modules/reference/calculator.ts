/** Parse only bounded arithmetic. No eval, Function, identifiers or code execution. */
export function calculate(input: string): number {
  if (
    input.length > 80 ||
    !/^[\d\s.+\-*/()%]+$/.test(input) ||
    /[\d.]\s+[\d.]/.test(input)
  )
    throw new Error("Use numbers and arithmetic operators only.");
  const text = input.replace(/\s/g, "");
  let position = 0;
  function factor(): number {
    let value: number;
    if (text[position] === "+" || text[position] === "-") {
      const sign = text[position++];
      value = factor() * (sign === "-" ? -1 : 1);
    } else if (text[position] === "(") {
      position++;
      value = expression();
      if (text[position++] !== ")") throw new Error("Close the parentheses.");
    } else {
      const match = /^(?:\d+(?:\.\d*)?|\.\d+)/.exec(text.slice(position));
      if (!match) throw new Error("Complete the expression.");
      position += match[0].length;
      value = Number(match[0]);
    }
    while (text[position] === "%") {
      position++;
      value /= 100;
    }
    return value;
  }
  function term(): number {
    let value = factor();
    while (text[position] === "*" || text[position] === "/") {
      const operator = text[position++];
      const right = factor();
      if (operator === "/" && right === 0)
        throw new Error("Cannot divide by zero.");
      value = operator === "*" ? value * right : value / right;
    }
    return value;
  }
  function expression(): number {
    let value = term();
    while (text[position] === "+" || text[position] === "-") {
      const operator = text[position++];
      const right = term();
      value = operator === "+" ? value + right : value - right;
    }
    return value;
  }
  const result = expression();
  if (position !== text.length || !Number.isFinite(result))
    throw new Error("Check the expression.");
  return Number(result.toPrecision(12));
}
