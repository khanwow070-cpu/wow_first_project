export const teamTable = `
  CREATE TABLE IF NOT EXISTS team_members (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(180) NOT NULL,
    department VARCHAR(180) NULL,
    location VARCHAR(255) NOT NULL DEFAULT 'Hazara University',
    email VARCHAR(255) NULL,
    phone VARCHAR(100) NULL,
    portfolio_url VARCHAR(500) NULL,
    linkedin_url VARCHAR(500) NULL,
    github_url VARCHAR(500) NULL,
    bio TEXT NULL,
    image MEDIUMTEXT NULL,
    skills JSON NULL,
    social_links JSON NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'Active',
    display_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  )
`;
