import cors from 'cors';

const express = require('express');

const app = express();

// CORS
app.use(cors());

// Parseo de body
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Backend funcionando',
  });
});

export default app;
