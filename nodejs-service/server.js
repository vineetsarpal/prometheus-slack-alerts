const express = require('express')
const client = require('prom-client')

const app = express()

const PORT = 8001

// Enable collection of default metrics
client.collectDefaultMetrics();

// Expose metrics at the /metrics endpoint
app.get('/metrics', async (req, res) => {
    res.set('Content-Type', client.register.contentType)
    res.end(await client.register.metrics())
})

app.get('/', (req, res) => {
    res.json({ message: 'Hello from Node.js service!' });
})

app.listen(PORT, () => {
    console.log(`Node.js server running on port ${PORT}`)
})