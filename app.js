const express = require('express');
const connectDB = require('./config/db');
const methodOverride = require('method-override');
const studentRoutes = require('./routes/studentRoutes');
const errorHandler = require('./middleware/errorHandler');

connectDB();

const app = express();

app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: false }));
app.use(methodOverride('_method'));
app.use(express.static('public'));

app.use('/', studentRoutes);
app.use(errorHandler);

app.listen(3000, () => console.log("Server running on port 3000"));