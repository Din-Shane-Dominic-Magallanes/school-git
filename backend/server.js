const cors = require('cors')
const express = require('express')
const app = express()

app.use(cors({
    origin: ['http://localhost:5500', 'http://127.0.0.1:5500'] //Change this soon
}))

app.get('/', (req, res) => {
    res.send('Hello from Express')
})

app.post('/message', (req, res ) => {
    const {name, message} = req.body

    console.log('New Message')
    res.json({ message : 'Thank you for the message' })
})

app.get('/about', (req, res) => {
    res.send('This is the about page')
})

app.listen(3000, () => {
    console.log('The server is running');
    });