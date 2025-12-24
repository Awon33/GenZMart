const express = require('express');
const queryDatabase = require('./db');
 // Import Sequelize
 const { Sequelize } = require('sequelize');

 // Create a Sequelize instance
 const sequelize = new Sequelize({
   dialect: 'mssql',
   dialectOptions: {
     options: {
       instanceName: 'DESKTOP-LNNAM2U',
       trustedConnection: true // Use Windows Authentication
     }
   },
   host: 'localhost',
   database: 'GenZMart' // Replace with your database name
 });

const categoriesRouter = require('./routes/categories');
const productsRouter = require('./routes/products');
const customersRouter = require('./routes/customers');
const orderitemsRouter = require('./routes/orderitems');
const ordersRouter = require('./routes/orders');
const paymentsRouter = require('./routes/payments');
const shippingRouter = require('./routes/shipping');

const app = express();
const port = 3000;

app.use(express.json());

app.use('/categories', categoriesRouter);
app.use('/products', productsRouter);
app.use('/customers', customersRouter);
app.use('/orderitems', orderitemsRouter);
app.use('/orders', ordersRouter);
app.use('/payments', paymentsRouter);
app.use('/shipping', shippingRouter);

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

sequelize.sync({ force: false })
  .then(() => {
    console.log('Database synchronized');
    // Start the server
    app.listen(port, () => {
      console.log(`Server is running at http://localhost:${port}`);
    });
  })
  .catch(error => {
    console.error('Database synchronization error:', error);
  });


// Test the database connection
sequelize.authenticate()
  .then(() => {
    console.log('Database connection has been established successfully.');
  })
  .catch(err => {
    console.error('Unable to connect to the database:', err);
  });

// Use sequelize variable throughout your server.js file and pass it to your models or routes as needed
