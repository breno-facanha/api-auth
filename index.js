require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000
const cors = require('cors');
const userRoutes = require('./src/routes/user');
const authRoutes = require('./src/routes/auth');
require('./src/models');

app.use(cors());
app.use(express.json());

app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
