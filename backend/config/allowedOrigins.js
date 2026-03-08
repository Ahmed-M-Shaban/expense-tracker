const allowedOrigins = [
  process.env.CLIENT_URL,
  "http://localhost:5173",
  "http://192.168.1.10:5173",
  "https://badly-valued-marmot.ngrok-free.app",
  "https://expense-tracker-backend-production-00fe.up.railway.app",
];

module.exports = allowedOrigins;
