const {Worker} = require("worker_threads")
const worker = new Worker("./nodejs/worker_threads/worker.js")

worker.on("message", (result) => {
    console.log("Result:", result);
});

worker.on("error", (error) => {
    console.log("Worker error:", error);
});

console.log("Main thread is free!");