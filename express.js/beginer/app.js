const express = require('express');
const { get } = require('https');
const morgan = require('morgan');

const tourRouter = require('./routers/tourRouters');
const userRouter = require('./routers/userRouters');

const app = express();
app.set('query parser', 'extended');

// 1) Middlaware

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

app.use(express.json());
app.use(express.static(`${__dirname}/public`));

app.use((req, res, next) => {
  console.log(`Hello from the middlaware `);
  next();
});

app.use((req, res, next) => {
  req.requestTime = new Date().toISOString();
  req.name = 'Muhamad Rayhan';
  next();
});

// 2) Route Handlers

// 3) Routes

app.use('/api/v1/tours', tourRouter);
app.use('/api/v1/users', userRouter);

module.exports = app;
