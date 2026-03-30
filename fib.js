function matMul(A, B) {
  return [
    A[0]*B[0] + A[1]*B[2], A[0]*B[1] + A[1]*B[3],
    A[2]*B[0] + A[3]*B[2], A[2]*B[1] + A[3]*B[3]
  ];
}

function matPow(M, n) {
  if (n === 1) return M;
  if (n % 2 === 0) {
    var half = matPow(M, n / 2);
    return matMul(half, half);
  }
  return matMul(M, matPow(M, n - 1));
}

function fib(n) {
  if (n <= 1) return n;
  var result = matPow([1, 1, 1, 0], n);
  return result[1];
}

fib(10)
