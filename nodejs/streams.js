const fs = require("fs")

/* Readable Stream */
const stream = fs.createReadStream("nodejs/temp.txt")

stream.on("data",(chunk) => {
    console.log(chunk.toString())
})

stream.on("end",() => {
    console.log("end")
})

/* Writable Steam */
const writable = fs.createWriteStream("output.txt");

writable.write("Hello ");
writable.write("Ashish!");

writable.end();

/* PIPE connects readable stream to writeable stream */

const readable = fs.createReadStream("input.txt");

const writable2 = fs.createWriteStream("output.txt");

readable.pipe(writable);