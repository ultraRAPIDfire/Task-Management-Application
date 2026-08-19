import 'dotenv/config';
import app from './app.js';
import { testDbConnection } from './config/database.js';

const PORT = process.env.PORT || 5000;

async function startServer() {
  // Test PostgreSQL connection
  await testDbConnection();

  const server = app.listen(PORT, () => {
    console.log(`🚀 TaskFlow Backend API is running on http://localhost:${PORT}`);
    console.log(`📡 Healthcheck available at http://localhost:${PORT}/api/health`);
    console.log(`📋 Tasks API available at http://localhost:${PORT}/api/tasks`);
  });

  // Graceful shutdown
  const shutdown = () => {
    console.log('Shutting down server gracefully...');
    server.close(() => {
      console.log('HTTP server closed.');
      process.exit(0);
    });
  };

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

startServer();
