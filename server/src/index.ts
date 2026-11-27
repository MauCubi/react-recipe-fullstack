
import { dbConnection } from './database/config'
import cors from 'cors'

const express = require('express')

const app = express()

app.use(cors())
app.use(express.json())

// Health check
app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'Backend funcionando'
    })
})

// Base de datos
dbConnection().catch(console.error)

export default app