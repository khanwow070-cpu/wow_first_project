export const jobsTable = `
  CREATE TABLE IF NOT EXISTS jobs (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    department VARCHAR(150) NULL,
    location VARCHAR(150) NULL,
    employment_type VARCHAR(100) NULL,
    experience VARCHAR(100) NULL,
    salary_range VARCHAR(150) NULL,
    description TEXT NULL,
    requirements JSON NULL,
    required_skills JSON NULL,
    benefits JSON NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'Published',
    featured BOOLEAN NOT NULL DEFAULT FALSE,
    display_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  )
`;

export const applicationsTable = `
  CREATE TABLE IF NOT EXISTS job_applications (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    job_id VARCHAR(100) NULL,
    job_title VARCHAR(255) NULL,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NULL,
    resume_url VARCHAR(1000) NULL,
    resume_file VARCHAR(1000) NULL,
    resume_mime VARCHAR(150) NULL,
    resume_data LONGBLOB NULL,
    cover_letter TEXT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'New',
    is_read TINYINT(1) NOT NULL DEFAULT 0,
    notes TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uniq_job_applications_job_email (job_id, email)
  )
`;

export const messagesTable = `
  CREATE TABLE IF NOT EXISTS contact_messages (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NULL,
    company VARCHAR(255) NULL,
    service VARCHAR(255) NULL,
    budget VARCHAR(100) NULL,
    subject VARCHAR(255) NULL,
    message TEXT NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'New',
    notes TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  )
`;

export const quotesTable = `
  CREATE TABLE IF NOT EXISTS quote_requests (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NULL,
    company VARCHAR(255) NULL,
    service VARCHAR(255) NULL,
    project_type VARCHAR(100) NULL,
    budget VARCHAR(100) NULL,
    deadline VARCHAR(100) NULL,
    attachment VARCHAR(1000) NULL,
    message TEXT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'New',
    is_read TINYINT(1) NOT NULL DEFAULT 0,
    notes TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  )
`;
