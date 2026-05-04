const fs = require('fs');

// writing to a file using streams
const writableStream = fs.createWriteStream('todo.txt');

process.stdin.pipe(writableStream); // this will pipe the standard input (which is a readable stream) to the writable stream, which will write the data to the file

writableStream.on('finish', () => {
    console.log('Data has been written to the file');
});

writableStream.on('error', (err) => {
    console.error('Error writing to file:', err);
});

// to end the writable stream, we can use the "end" method, which will signal that we are done writing data to the stream
// writableStream.end(); // this will end the writable stream and trigger the 'finish' event    