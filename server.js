const http = require('http');
const fs = require('fs');
const {Transform, pipeline} = require('stream');

const server = http.createServer((req, res)=>{
    // request is a readable stream and response is a writable stream
    console.log('Request received');

    // Downloading big files from the server
    // // not recommended for large files as it will load the entire file into memory
    // const file = fs.readFileSync('100mb.mp4');
    // res.writeHead(200, {'Content-Type': 'video/mp4'});
    // return res.end(file);

    // // recommended way to serve large files using streams
    // const readableStream = fs.createReadStream('100mb.mp4');
    // res.writeHead(200, {'Content-Type': 'video/mp4'});
    // // we can pipe the readable stream directly to the response object, which is a writable stream
    // readableStream.pipe(res);


    // Copy files on file systems
    // // not recommended for large files as it will load the entire file into memory
    // const file = fs.readFileSync('100mb.mp4');
    // fs.writeFileSync('copy.mp4', file);

    // // recommended way to copy large files using streams
    // const readableStream = fs.createReadStream('100mb.mp4');
    // const writableStream = fs.createWriteStream('copy.mp4');
    // // we can pipe the readable stream directly to the writable stream
    // readableStream.pipe(writableStream);

    // // copy big file good way
    // const readStream = fs.createReadStream('100mb.mp4');
    // const writeStream = fs.createWriteStream('copy.mp4');

    // readStream.on('data', (chunk) => {
    //     // console.log('chunk received');
    //     // console.log(chunk); // this will print the buffer data, which is not human-readable
    //     // console.log(chunk.toString()); // this will convert the buffer data to a string, but it will still not be human-readable as it's a video file but for text files, it will be human-readable
    //     writeStream.write(chunk);
    // });
    // res.end();

    const transformStream = new Transform({
        transform(chunk, encoding, callback) {
            // example of processing: converting to uppercase
            const processedChunk = chunk.toString().toUpperCase();
            const finalChunk = processedChunk.replaceAll(/Hello/gi, 'Hi');
            this.push(finalChunk);
            callback();
        }
    });

    const replaceWordProcessing = new Transform({
        transform(chunk, encoding, callback) {
            const processedChunk = chunk.toString().replaceAll(/Hello/gi, 'Hi');
            // this.push(processedChunk);
            callback(null, processedChunk); 
        }   
    });


    // string processing
    const sampleFileStream = fs.createReadStream('sample.txt');
    const outputWritableStream = fs.createWriteStream('output.txt');

    // sampleFileStream.on('data', (chunk) => {
    //     console.log('chunk received');
    //     console.log(chunk.toString()); // this will convert the buffer data to a string, which is human-readable as
    //     const processedChunk = chunk.toString().toUpperCase(); // example of processing: converting to uppercase
    //     const finalChunk = processedChunk.replaceAll(/Hello/gi, 'Hi');
    //     console.log('processed chunk:', finalChunk);
    //     outputWritableStream.write(finalChunk);
    // });
    // alternatively, we can pipe the readable stream to the transform stream and then pipe the transform stream to the writable stream
    pipeline(
        sampleFileStream,
        replaceWordProcessing,
        outputWritableStream,
        (err) => {
            if (err) {
                console.error('Error occurred:', err);
            } else {
                console.log('File processed successfully');
            }
        }
    );
    // left side of the pipe is the readable stream and right side of the pipe is the writable stream, so the data flows from left to right
    res.end();



    // if(req.url === '/'){
    //     res.writeHead(200, {'Content-Type': 'text/plain'});
    //     res.end('Hello, World!');
    // } else {
    //     res.writeHead(404, {'Content-Type': 'text/plain'});
    //     res.end('Not Found');
    // }
}) 

const PORT = process.env.PORT || 8001;

server.listen(PORT, ()=> {
    console.log(`Server is listening on port ${PORT}`);
})