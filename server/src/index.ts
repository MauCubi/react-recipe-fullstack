const express = require('express')

const app = express()

app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'Backend funcionando'
    })
})

export default app