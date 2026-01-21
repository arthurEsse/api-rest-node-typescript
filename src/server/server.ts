import express from 'express';

const server = express();
server.get('/',(req, res) => {
    return res.send('Cê vai conseguer, meu dog.')
})
export {server};