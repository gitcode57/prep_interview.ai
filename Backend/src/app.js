const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require("cors");
const path = require('path');

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: 'https://prep-interview-ai.onrender.com',
    credentials: true
}));

const _dirname = path.resolve();

/* Routes */
const authRouter = require('./routes/auth.routes');
const interviewRouter = require('./routes/interview.routes');

app.use('/api/auth', authRouter);
app.use('/api/interview', interviewRouter);

app.use(express.static(path.join(_dirname, "/Frontend/dist")));

// ✅ Fixed wildcard route
app.get('/{*splat}', function (req, res) {
    res.sendFile(path.resolve(_dirname, 'Frontend', 'dist', 'index.html'));
});

module.exports = app;