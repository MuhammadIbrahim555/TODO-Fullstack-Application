// Simple script to test if the server is running properly
const http = require('http');

const options = {
  host: 'localhost',
  port: 3000,
  path: '/',
  timeout: 5000
};

const request = http.request(options, (res) => {
  console.log(`STATUS: ${res.statusCode}`);
  res.on('data', (chunk) => {
    console.log(`BODY: ${chunk}`);
  });
  res.on('end', () => {
    console.log('No more data in response.');
  });
});

request.on('error', (err) => {
  console.error('ERROR:', err.message);
});

request.on('timeout', () => {
  console.log('TIMEOUT: Server did not respond in time');
  request.destroy();
});

request.end();