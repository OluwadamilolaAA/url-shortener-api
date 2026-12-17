# URL Shortener API

A REST API for creating short URLs, redirecting visitors, and tracking click counts. Built with Node.js, Express, TypeScript, and MongoDB.

## Features

- Create HTTP and HTTPS short links
- Redirect short links to their original URLs
- Track total clicks per link
- Retrieve link statistics
- Validate incoming URLs
- Serve links for a configurable host and port

## Tech Stack

- Node.js
- TypeScript
- Express 5
- MongoDB with Mongoose
- Zod
- nanoid
- dotenv

## Prerequisites

- Node.js 18 or newer
- npm
- A MongoDB database

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/OluwadamilolaAA/url-shortener-api.git
   cd url-shortener-api
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root:

   ```env
   PORT=3000
   MONGODB_URI=your-mongodb-connection-string
   BASE_URL=http://localhost:3000
   ```

   - `PORT` sets the HTTP server port.
   - `MONGODB_URI` is the MongoDB connection string.
   - `BASE_URL` is the public base URL used in returned short URLs.

## Running the API

Start the development server with hot reloading:

```bash
npm run dev
```

Build the TypeScript source:

```bash
npm run build
```

Run the compiled server:

```bash
npm start
```

The API is available at `http://localhost:3000` by default.

## API Endpoints

### Check API status

```http
GET /
```

Response:

```json
{
  "message": "URL Shortener API is running!"
}
```

### Create a short URL

```http
POST /shorten
Content-Type: application/json

{
  "url": "https://example.com/page"
}
```

Success response:

```json
{
  "shortUrl": "http://localhost:3000/Ab12Cd3",
  "code": "Ab12Cd3"
}
```

Only valid HTTP and HTTPS URLs are accepted.

### Redirect to the original URL

```http
GET /:code
```

This endpoint increments the link's click count and redirects with HTTP status `302`.

Examples:

```bash
curl -I http://localhost:3000/Ab12Cd3
```

If the code does not exist or the link is no longer active, the API responds with `404`.

### Get link statistics

```http
GET /stats/:code
```

Response:

```json
{
  "code": "Ab12Cd3",
  "url": "https://example.com/page",
  "clicks": 12,
  "createdAt": "2026-01-01T12:00:00.000Z"
}
```

## Error Responses

Invalid request data:

```json
{
  "error": "Please provide a valid URL"
}
```

Unknown link:

```json
{
  "error": "Link not found"
}
```

Unexpected server errors return:

```json
{
  "error": "Internal server error"
}
```

## Project Structure

```text
src/
├── config/
│   └── db.ts                 # MongoDB connection
├── links/
│   ├── link.controller.ts    # HTTP handlers
│   ├── link.model.ts         # Mongoose model
│   ├── link.route.ts         # API routes
│   ├── link.services.ts      # Database operations
│   └── link.validator.ts     # Request validation
├── middleware/
│   ├── error.middleware.ts   # Central error handler
│   └── validate.middleware.ts
├── utils/
│   └── generate-code.ts      # Short-code generation
├── app.ts                    # Express application setup
└── server.ts                 # Server startup
```

## License

ISC
