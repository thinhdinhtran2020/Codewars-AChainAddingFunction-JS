function add(n){
  function inner(m) {
    return add(n + m);
  }
  inner.valueOf = function() {
    return n;
  };
  return inner;
}
