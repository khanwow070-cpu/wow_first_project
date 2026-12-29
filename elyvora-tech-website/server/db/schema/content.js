export const servicesTable = `
  CREATE TABLE IF NOT EXISTS services (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(180) NOT NULL UNIQUE,
    category VARCHAR(120) NULL,
    short_description TEXT NULL,
    description LONGTEXT NULL,
    long_description LONGTEXT NULL,
    icon VARCHAR(100) NULL,
    image MEDIUMTEXT NULL,
    features JSON NULL,
    benefits JSON NULL,
    technologies JSON NULL,
    deliverables JSON NULL,
    delivery_time VARCHAR(120) NULL,
    pricing_type VARCHAR(50) NULL,
    price DECIMAL(12,2) NULL,
    currency VARCHAR(10) DEFAULT 'PKR',
    cta_text VARCHAR(100) NULL,
    cta_link VARCHAR(1000) NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'Published',
    visibility VARCHAR(50) NOT NULL DEFAULT 'Published',
    active BOOLEAN NOT NULL DEFAULT TRUE,
    featured BOOLEAN NOT NULL DEFAULT FALSE,
    display_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  )
`;

export const testimonialsTable = `
  CREATE TABLE IF NOT EXISTS testimonials (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(150) NULL,
    company VARCHAR(255) NULL,
    content TEXT NOT NULL,
    image MEDIUMTEXT NULL,
    rating DECIMAL(3,1) DEFAULT 5,
    status VARCHAR(50) NOT NULL DEFAULT 'Active',
    featured BOOLEAN NOT NULL DEFAULT FALSE,
    display_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  )
`;

export const blogTable = `
  CREATE TABLE IF NOT EXISTS blog_posts (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(180) NOT NULL UNIQUE,
    category VARCHAR(120) NULL,
    author VARCHAR(180) NULL,
    author_role VARCHAR(180) NULL,
    excerpt TEXT NULL,
    content LONGTEXT NULL,
    content_blocks JSON NULL,
    image MEDIUMTEXT NULL,
    tags JSON NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'Draft',
    published_at DATETIME NULL,
    featured BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  )
`;
