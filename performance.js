function benchmark(name, fn, data) {
    const start = performance.now();
    const result = fn(data);
    const end = performance.now();
    console.log(`${name}: ${(end - start)?.toFixed(4)} ms`);
    return result
}

module.exports = benchmark;