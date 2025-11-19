
const express = require('express')
const app = express()
const port = 3000

const router = express.Router();

// app.get('/', (req, res) => {
//   res.send('Hello World! ')
// })

app.use(express.json());

app.get('/hossain', (req, response) => {
    response.status(201).send({"data": "Ruhul"});
});

app.use('/users', require('./routes/users.js'));

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
