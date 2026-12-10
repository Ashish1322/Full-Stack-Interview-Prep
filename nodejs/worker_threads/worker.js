const {parentPort} = require("worker_threads")


// CPU-intensive operation
let sum = 0;

for (let i = 0; i < 1000000000; i++) {
    sum += i;
}

parentPort.postMessage(sum)