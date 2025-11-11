const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');


dotenv.config();


const app = express();
app.use(cors());
app.use(express.json());


// connect DB
connectDB(process.env.MONGO_URI);


// routes
app.use('/api/auth', require('./routes/auth'));


app.get('/', (req, res) => res.send('E-commerce backend running'));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));