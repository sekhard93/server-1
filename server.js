const express = require('express')
const mongoose = require('mongoose');
const app = express()
const port = 3000
//connect to mongodb
const mongodbURL='mongodb+srv://sekhardash733:<KEqVkfOWBjTS4f5Q>@cluster0.r9kqnmx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';
mongoose.connect(mongodbURL);
const db =mongoose.connection;
db.on('error', console.error.bind(console,'connection error:'));
db.once('open', function(){
  console.log("Connected successfully");
});

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})