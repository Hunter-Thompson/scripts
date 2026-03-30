const cache = new Map();

function fastDouble(n) {
  if (n === 0n) return [0n, 1n];
  const [a, b] = fastDouble(n >> 1n);
  const c = a * (2n * b - a);
  const d = a * a + b * b;
  return (n & 1n) === 0n ? [c, d] : [d, c + d];
}

function fib(n) {
  if (!Number.isInteger(n)) throw new TypeError('n must be an integer');
  if (n < 0) throw new RangeError('n must be non-negative');
  if (cache.has(n)) return cache.get(n);
  const result = fastDouble(BigInt(n))[0];
  cache.set(n, result);
  return result;
}

module.exports = { fib };
