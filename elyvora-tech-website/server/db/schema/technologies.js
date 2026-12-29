export const technologiesTable = `
  CREATE TABLE IF NOT EXISTS technologies (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NULL UNIQUE,
    category VARCHAR(100) NOT NULL,
    description TEXT NULL,
    overview TEXT NULL,
    how_we_use TEXT NULL,
    how_we_deliver JSON NULL,
    use_cases JSON NULL,
    related_services JSON NULL,
    features JSON NULL,
    level INT NOT NULL DEFAULT 0,
    status VARCHAR(50) NOT NULL DEFAULT 'Active',
    display_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  )
`;
