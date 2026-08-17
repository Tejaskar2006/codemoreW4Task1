const express = require('express');
const rateLimit = require('express-rate-limit');

const app = express();
const port = 3000;

// Set up rate limiter: maximum of 100 requests per 15 minutes
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes)
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  message: {
    status: 429,
    message: 'Too many requests from this IP, please try again after 15 minutes'
  }
});

// Apply the rate limiting middleware to all API calls
app.use('/api/', apiLimiter);

app.get('/', (req, res) => {
  res.send('Welcome to the API! Try accessing /api/data');
});

app.get('/api/data', (req, res) => {
  res.json({ message: 'This is protected data.', success: true });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
