require('dotenv').config()
const express = require('express')
const app = express()

const port = process.env.PORT // from .env

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
  res.send('Orewa namikaze minato.com')
})

app.get('/chai', (req, res) => {
  res.send("<h1>Chai aur code with hitesh jani</h1>")
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
