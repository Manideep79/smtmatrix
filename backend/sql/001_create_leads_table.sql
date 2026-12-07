CREATE DATABASE IF NOT EXISTS smtmatrix_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE smtmatrix_db;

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
