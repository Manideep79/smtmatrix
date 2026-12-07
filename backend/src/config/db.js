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

async function columnExists(dbPool, table, column) {
  const [rows] = await dbPool.query(
    `SELECT COUNT(*) AS count
     FROM information_schema.COLUMNS
     WHERE TABLE_SCHEMA = DATABASE()
       AND TABLE_NAME = ?
       AND COLUMN_NAME = ?`,
    [table, column]
  );
  return Number(rows[0]?.count || 0) > 0;
}

export async function ensureLeadsTable() {
  const dbPool = getPool();
  await dbPool.query(`
    CREATE TABLE IF NOT EXISTS leads (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
      name VARCHAR(120) NOT NULL,
      email VARCHAR(190) NOT NULL,
      contact_handle VARCHAR(190) NOT NULL,
      trading_experience ENUM('Beginner', 'Intermediate', 'Professional') NOT NULL,
      market_preference ENUM('Forex', 'Crypto', 'Indian Markets', 'Multiple Markets', 'Other') NOT NULL,
      strategy_description TEXT NULL,
      preferred_contact_method ENUM('WhatsApp Message', 'Telegram', 'Email') NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (id),
      INDEX idx_leads_email_created (email, created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  // Migrate legacy schema: whatsapp column -> contact_handle, widen contact method enum
  try {
    const hasWhatsapp = await columnExists(dbPool, 'leads', 'whatsapp');
    const hasContactHandle = await columnExists(dbPool, 'leads', 'contact_handle');
    if (hasWhatsapp && !hasContactHandle) {
      await dbPool.query(
        'ALTER TABLE leads CHANGE COLUMN whatsapp contact_handle VARCHAR(190) NOT NULL'
      );
    }
  } catch (migrationError) {
    console.warn('[SMTMATRIX API] Leads contact_handle migration skipped:', migrationError.message);
  }

  try {
    await dbPool.query(
      `UPDATE leads SET preferred_contact_method = 'WhatsApp Message'
       WHERE preferred_contact_method = 'WhatsApp'`
    );
    await dbPool.query(
      `UPDATE leads SET preferred_contact_method = 'Email'
       WHERE preferred_contact_method = 'Phone Call'`
    );
    await dbPool.query(
      `ALTER TABLE leads
       MODIFY COLUMN preferred_contact_method
       ENUM('WhatsApp Message', 'Telegram', 'Email') NOT NULL`
    );
  } catch (migrationError) {
    console.warn('[SMTMATRIX API] Leads contact method migration skipped:', migrationError.message);
  }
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
