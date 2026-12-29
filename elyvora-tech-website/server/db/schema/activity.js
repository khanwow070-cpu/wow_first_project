export const adminActivityTable = `
  CREATE TABLE IF NOT EXISTS admin_activity (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    admin_id INT UNSIGNED NULL,
    admin_name VARCHAR(255) NOT NULL DEFAULT '',
    action VARCHAR(50) NOT NULL,
    module VARCHAR(50) NOT NULL DEFAULT '',
    detail VARCHAR(500) NOT NULL DEFAULT '',
    is_alert TINYINT(1) NOT NULL DEFAULT 0,
    is_read TINYINT(1) NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_created (created_at),
    INDEX idx_alert_read (is_alert, is_read)
  )
`;
