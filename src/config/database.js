const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  logging: false, // set to console.log to see the raw SQL queries
  dialectOptions: process.env.DATABASE_URL && (process.env.DATABASE_URL.includes('localhost') || process.env.DATABASE_URL.includes('db:')) ? {} : {
    ssl: {
      require: true,
      rejectUnauthorized: false // Supabase requires SSL, but often doesn't use CA certificates
    }
  }
});

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Connection to PostgreSQL (Docker) has been established successfully.');
    
    // In code-first, we use migrations to manage the schema
    // await sequelize.sync({ alter: true }); 
    // console.log('✅ All models were synchronized successfully.');
  } catch (error) {
    console.error('❌ Unable to connect to the database:', error);
    throw error;
  }
};

module.exports = { sequelize, connectDB };
