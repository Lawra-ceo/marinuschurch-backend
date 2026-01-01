const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

const Emailrouter = require('./router/Emailrouter');
const frontrouter = require('./router/frontrouter/Landingroute');
const AnbiyamRoute = require('./router/frontrouter/AnbiyamRoute');
const ServicesRoute = require('./router/frontrouter/ServicesRoute');
const PiousRoute = require('./router/frontrouter/PiousRoute');
const GalleryRoute = require('./router/frontrouter/GalleryRoute');
const adminrouter = require('./router/frontrouter/adminRoutes');


const app = express();

dotenv.config();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', Emailrouter);
app.use('/land', frontrouter);
app.use('/anbiyam', AnbiyamRoute);
app.use('/serv', ServicesRoute);
app.use('/pious', PiousRoute);
app.use('/gallery', GalleryRoute);
app.use('/church', adminrouter);

// Database connection
// Database connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected successfully');
  })
  .catch((error) => {
    console.error('Database connection error:', error);
  });

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
