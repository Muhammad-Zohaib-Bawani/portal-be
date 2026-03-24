const app = require('./src/app');
const { connectDB } = require('./src/config/database');
require('dotenv').config();

const PORT = process.env.PORT || 5000;

// Connect to Database and start server
const startServer = async () => {
    try {
        await connectDB();
        
        app.listen(PORT, () => {
          console.log(`🚀 Server is running on http://localhost:${PORT} in ${process.env.NODE_ENV || 'development'} mode.`);
        });
    } catch (error) {
        console.error('❌ Failed to start server:', error);
        process.exit(1);
    }
};

startServer();
