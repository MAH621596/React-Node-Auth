const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const app = express();
const secretKey = 'G&^%&^YBHFYGIHJKed23';

app.use(cors());
app.use(express.json());

app.post('/login-mart', (req, res) => {
    var token = null;
    const { email, password } = req.body; 
    if(email == 'gemma@hotmail.com' && password == 'gemm@234') {
        token = jwt.sign({email, password}, secretKey, { expiresIn: '6m'});
        res.json({ token })
    }
}).listen(3007);