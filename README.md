# Portfolio Website Backend

This is the backend service for the portfolio website's contact form functionality. Built with Node.js and Express, it handles email sending using Nodemailer.

## 🚀 Features

- Contact form email handling
- Secure email sending using Nodemailer
- CORS enabled for frontend integration
- Environment variable configuration
- Error handling middleware

## 🛠️ Technologies

- Node.js
- Express.js
- Nodemailer
- CORS
- dotenv

## 📋 Prerequisites

- Node.js (>=14.0.0)
- npm or yarn
- Email service account (Gmail, etc.)

## ⚙️ Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
PORT=9000
SENDER_EMAIL=your-email@example.com
SENDER_PASSWORD=your-email-app-password
RECEIVER_EMAIL=your-receiving-email@example.com
```

> Note: If using Gmail, you'll need to use an App Password instead of your regular password. [Learn more about App Passwords](https://support.google.com/accounts/answer/185833?hl=en)

## 🚀 Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables (see above)
4. Start the development server:
   ```bash
   npm run dev
   ```

## 📝 Available Scripts

- `npm start` - Starts the production server
- `npm run dev` - Starts the development server with hot-reload

## 🌐 API Endpoints

### POST /api/contact

Handles contact form submissions.

**Request Body:**

```json
{
  "name": "string",
  "email": "string",
  "message": "string"
}
```

**Response:**

- Success (200): Email sent successfully
- Error (400): Invalid request body
- Error (500): Server error

## 🔒 Security

- CORS is configured to accept requests only from the frontend origin
- Environment variables are used for sensitive data
- Input validation for contact form data

## 📁 Project Structure

```
backend/
├── src/
│   ├── app.js              # Express app configuration
│   ├── config/             # Configuration files
│   ├── controllers/        # Request handlers
│   ├── middleware/         # Custom middleware
│   ├── routes/            # API routes
│   ├── services/          # Business logic
│   └── templates/         # Email templates
├── server.js              # Server entry point
├── .env                   # Environment variables
└── package.json           # Project dependencies
```

## 👤 Author

Mihir Poojara

## 📄 License

MIT
