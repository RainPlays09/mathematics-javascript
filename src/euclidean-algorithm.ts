type EuclideanAlgorithm = {
  gcd: number;
  euclidean_process: string[];
};

type AlgorithmMethod = "recursive" | "iterative";

const toEuclideanEquation = (dividend: number, divisor: number): string => {
  if (divisor === 0) {
    throw new Error("Divisor cannot be zero.");
  }

  const quotient = Math.floor(dividend / divisor);
  const remainder = dividend % divisor;

  return `${dividend} = ${divisor}(${quotient}) + ${remainder}`;
};

const euclideanProcessRecursive = (
  a: number,
  b: number,
  equations: string[],
): number => {
  const dividend = Math.abs(a);
  const divisor = Math.abs(b);

  if (divisor === 0) return dividend;

  const remainder = dividend % divisor;

  equations.push(toEuclideanEquation(dividend, divisor));

  return euclideanProcessRecursive(divisor, remainder, equations);
};

const euclideanProcessIterative = (
  a: number,
  b: number,
  equations: string[],
): number => {
  let dividend = Math.abs(a),
    divisor = Math.abs(b);

  while (divisor !== 0) {
    const remainder = dividend % divisor;
    equations.push(toEuclideanEquation(dividend, divisor));

    dividend = divisor;
    divisor = remainder;
  }

  return dividend;
};

const euclideanAlgorithm = (
  a: number,
  b: number,
  algorithmMethod: AlgorithmMethod = "iterative",
): EuclideanAlgorithm => {
  if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b)) {
    throw new Error("Invalid input: a and b must be safe integers.");
  }

  let gcd: number;
  const equations: string[] = [];

  switch (algorithmMethod) {
    case "iterative":
      gcd = euclideanProcessIterative(a, b, equations);
      break;
    case "recursive":
      gcd = euclideanProcessRecursive(a, b, equations);
      break;
    default:
      const exhaustiveCheck: never = algorithmMethod;
      throw new Error(`Unsupported algorithm: ${exhaustiveCheck}`);
  }

  return {
    gcd,
    euclidean_process: equations,
  };
};

export { euclideanAlgorithm };
