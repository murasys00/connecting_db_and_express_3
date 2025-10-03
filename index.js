require('dotenv').config();
const express = require('express');
const { resolve } = require('path');
const mongoose = require('mongoose');

const app = express();
const port = 3010;
const uri = process.env.MONGO_URI;

app.use(express.static('static'));

app.get('/', (req, res) => {
  res.sendFile(resolve(__dirname, 'pages/index.html'));
});

mongoose.connect(uri).then(() => console.log("Connected to MongoDB")).catch(err => console.log("Error connecting to MongoDB: ",err));

const db = mongoose.connection;

db.on('error', console.error.bind(console, ' MongoDB connection error:'));
db.once('open', () => {
  console.log('Connected to MongoDB successfully!');
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
