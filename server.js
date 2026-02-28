const mongoose = require('mongoose');
const express = require('express');
const dotenv=require('dotenv')
dotenv.config();
const app = express();
app.use(express.json());

const db_url = process.env.DB_URL;

mongoose.connect(db_url)
  .then(() => console.log("connected to database"))
  .catch(err => console.log(err));

const userRoutes = require('./routes/userRoutes');

app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
  res.send("testing server");
});

app.listen(3000, () => {
  console.log("server started");
});