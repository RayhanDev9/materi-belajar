const dotenv = require('dotenv');
dotenv.config({ path: './config.env' });

const app = require('./app');

// console.log(app.get('env'));
console.log(process.env);
console.log(process.env.NODE_ENV);
console.log(process.env.x);

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.info(`app running port ${port}`);
});
