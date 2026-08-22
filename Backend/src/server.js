require('dotenv').config();
const app = require('./app');
const { testConnection } = require('./db');

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await testConnection();
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Server startup aborted due to database connection error');
    process.exit(1);
  }
};

startServer();
