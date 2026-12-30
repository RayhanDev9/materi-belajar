const mongoose = require('mongoose');

const dotenv = require('dotenv');

process.on('uncaughtException', (err) => {
  console.info(err.name, err.message);
  console.info('unhandlerRejected shuting donw');
});

dotenv.config({ path: './config.env' });

const app = require('./app');

const DB = process.env.DATABASE.replace(
  '<PASSWORD>',
  process.env.DATABASE_PASSWORD,
);
mongoose.connect(DB).then((con) => {
  console.log('DB conection succesfull');
});

// console.log(app.get('env'));

const port = process.env.PORT || 3000;
const server = app.listen(port, () => {
  console.info(`app running port ${port}`);
});
//Test
// npm i eslint prettier eslint-config-prettier eslint-plugin-prettier eslint-config-airbnb eslint-plugin-node eslint-plugin-import eslint-plugin-jsx-a11y eslint-plugin-react --save-dev

process.on('unhandledRejection', (err) => {
  console.info(err.name, err.message);
  console.info('unhandlerRejected shuting donw');
  server.close(() => {
    process.exit(1);
  });
});

