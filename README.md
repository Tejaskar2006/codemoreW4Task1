# API Rate Limiting Implementation

This repository demonstrates the implementation of rate limiting middleware for an API using Node.js, Express, and `express-rate-limit`. 

## Why Rate Limiting?
Rate limiting is a crucial API security best practice. It helps to:
1. **Prevent Abuse**: Protects the API against brute-force attacks and Denial of Service (DoS) attacks.
2. **Ensure Fair Usage**: Prevents a single user or IP address from consuming all available resources, ensuring availability for everyone.
3. **Control Costs**: Avoids unexpected spikes in resource usage, which can lead to higher infrastructure costs.

## Implementation Details

The rate limiting middleware is applied to the `/api/` routes using the `express-rate-limit` package.

### Configuration
```javascript
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes window
  max: 100, // Limit each IP to 100 requests per window
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  message: {
    status: 429,
    message: 'Too many requests from this IP, please try again after 15 minutes'
  }
});
```

- **windowMs**: Defines the time frame for which requests are checked (15 minutes).
- **max**: The maximum number of requests allowed from a single IP within the given time frame.
- **Headers**: Automatically manages RateLimit headers so clients know their limits.
- **message**: Custom JSON response sent back when a user exceeds the limit.

### Usage
Run the following commands to start the API:
```bash
npm install
node index.js
```
The server will start on `http://localhost:3000`. You can test the rate limiting by making more than 100 requests to `http://localhost:3000/api/data` within 15 minutes.
