const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const userRouter = require('./routes/user.routes');
const bookRouter = require('./routes/book.routes');
const issuedBookRouter = require('./routes/issuedBook.routes');
const requestRouter = require('./routes/request.routes');

const PORT = process.env.PORT || 4000; 

const app = express();

connectDB();

app.use(express.json());
app.use(cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:3000',
    optionsSuccessStatus: 200
}));

app.use('/user', userRouter);
app.use('/book', bookRouter);
app.use('/issuedBook', issuedBookRouter);
app.use('/requests', requestRouter);

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}...`);
});
