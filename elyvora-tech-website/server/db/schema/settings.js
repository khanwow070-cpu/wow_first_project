export const settingsTable = `
  CREATE TABLE IF NOT EXISTS settings (
    id INT UNSIGNED PRIMARY KEY,
    site_name VARCHAR(120) NOT NULL DEFAULT 'ElyvoraTech',
    contact_email VARCHAR(160) NOT NULL DEFAULT '',
    phone VARCHAR(60) NOT NULL DEFAULT '',
    address VARCHAR(255) NOT NULL DEFAULT '',
    linkedin_url VARCHAR(500) NOT NULL DEFAULT '',
    github_url VARCHAR(500) NOT NULL DEFAULT '',
    facebook_url VARCHAR(500) NOT NULL DEFAULT '',
    instagram_url VARCHAR(500) NOT NULL DEFAULT '',
    x_url VARCHAR(500) NOT NULL DEFAULT '',
    timezone VARCHAR(60) NOT NULL DEFAULT 'Asia/Karachi',
    currency VARCHAR(10) NOT NULL DEFAULT 'PKR',
    notify_messages TINYINT(1) NOT NULL DEFAULT 1,
    notify_quotes TINYINT(1) NOT NULL DEFAULT 1,
    notify_applications TINYINT(1) NOT NULL DEFAULT 0,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  )
`;
