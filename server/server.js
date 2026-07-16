const app = require('./app');
const connectDB = require('./config/database');

const PORT = process.env.PORT || 5000;

// Connect to Database and start Server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`PropertyEase server is running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode.`);
  });
});
