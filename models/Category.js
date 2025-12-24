// models/Category.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Category = sequelize.define('Category', {
  // Define model attributes based on your database schema
  CategoryID: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  CategoryName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  Description: {
    type: DataTypes.STRING,
    allowNull: true
  }
}, {
  // Define additional model options here
  tableName: 'Categories', // Specify the actual table name if different from model name
  timestamps: false // Disable timestamps (createdAt, updatedAt)
});

module.exports = Category;
