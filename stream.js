const {Readable, Writable} = require('stream');

const readableStream = new Readable({
    objectMode: true, // this allows us to push any type of data into the stream, not just strings or buffers
    highWaterMark: 16, // this is the maximum amount of data that can be stored in the internal buffer before it stops reading more data, default is 16KB for strings and 16 objects for object mode
    // we need to implement the _read method, which is called when the stream wants to read data
    read() {}
});

// to add listener for the 'data' event, we can use the "on" method of the readable stream
readableStream.on('data', (chunk) => {
    console.log('Data coming as buffer:', chunk);
    console.log('converted as string:', chunk.toString());
    writableStream.write(chunk);
});

readableStream.push('Hello, World!');
readableStream.push('Welcome to Node.js Streams');
// if we push more data than the highWaterMark, it will stop reading more data until the buffer is drained
console.log(readableStream.push('This is a readable stream example')); // this will return false, which means the buffer is full and it will stop reading more data until the buffer is drained
readableStream.push(null); // this indicates the end of the stream, and it will trigger the 'end' event

readableStream.on('end', () => {
    console.log('No more data to read');
});

const writableStream = new Writable({
    // we need to implement the _write method, which is called when the stream wants to write data
    write(s) {
        console.log('Writing data:', s.toString());
    }
});