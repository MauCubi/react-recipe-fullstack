
import { dbConnection } from './database/config'
import cors from 'cors'

const express = require('express')

const app = express()

// Base de datos
dbConnection().catch(console.error)

// Middlewares
app.use(cors())
app.use(express.json())

// Health check
app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'Backend funcionando'
    })
})

// Rutas
app.use('/api/auth', require('./routes/auth'))
// app.use('/api/recipes', require('./routes/recipes'))
// app.use('/api/categories', require('./routes/categories'))
// app.use('/api/reviews', require('./routes/reviews'))
// app.use('/api/users', require('./routes/users'))

export default app