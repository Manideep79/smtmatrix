import mysql from 'mysql2/promise';

let pool = null;

export function getPool() {
  if (pool) {
    return pool;
  }

  const connectionUrl = process.env.DB_URL || process.env.MYSQL_URL;
  const host = process.env.DB_HOST || process.env.MYSQLHOST;
  const port = Number(process.env.DB_PORT || process.env.MYSQLPORT || 3306);
  const socketPath = process.env.DB_SOCKET_PATH || undefined;
  const user = process.env.DB_USER || process.env.MYSQLUSER;
  const password = process.env.DB_PASSWORD ?? process.env.MYSQLPASSWORD ?? '';
  const database = process.env.DB_NAME || process.env.MYSQLDATABASE;

  if (!connectionUrl && ((!host && !socketPath) || !user || !database)) {
    throw new Error('Database environment configuration is incomplete.');
  }

  const commonOptions = {
    waitForConnections: true,
    connectionLimit: 10,
    maxIdle: 5,
    idleTimeout: 60000,
    queueLimit: 0,
    enableKeepAlive: true,
    keepAliveInitialDelay: 0,
  };

  pool = connectionUrl
    ? mysql.createPool({ uri: connectionUrl, ...commonOptions })
    : mysql.createPool({
        ...(socketPath ? { socketPath } : { host, port }),
        user,
        password,
        database,
        ...commonOptions,
      });

  return pool;
}

export async function ensureLeadsTable() {
  const dbPool = getPool();
  await dbPool.query(`
    CREATE TABLE IF NOT EXISTS leads (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
      name VARCHAR(120) NOT NULL,
      email VARCHAR(190) NOT NULL,
      whatsapp VARCHAR(32) NOT NULL,
      trading_experience ENUM('Beginner', 'Intermediate', 'Professional') NOT NULL,
      market_preference ENUM('Forex', 'Crypto', 'Indian Markets', 'Multiple Markets', 'Other') NOT NULL,
      strategy_description TEXT NULL,
      preferred_contact_method ENUM('WhatsApp', 'Email', 'Phone Call') NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (id),
      INDEX idx_leads_email_created (email, created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);
}

export async function testDatabaseConnection() {
  const dbPool = getPool();
  const connection = await dbPool.getConnection();
  try {
    await connection.ping();
  } finally {
    connection.release();
  }
}

export async function closeDatabasePool() {
  if (pool) {
    await pool.end();
    pool = null;
  }
}
