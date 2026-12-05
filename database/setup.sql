-- CareerConnect database schema used by the automated tests.
--
-- The CareerConnect application repository only ships sample data
-- (database/careerconnect.sql), not the table definitions, so this file
-- recreates the schema of the application's development database
-- (phpMyAdmin export, MariaDB 10.4) in MySQL 8 compatible syntax.
-- Keep it in step with the application's database: if a column, type,
-- default or key changes there, change it here too.
--
-- Note: MariaDB stores JSON columns as LONGTEXT with a json_valid() check;
-- the JSON type below is the equivalent on MySQL 8.

CREATE DATABASE IF NOT EXISTS careerconnect
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE careerconnect;

CREATE TABLE IF NOT EXISTS users (
  id INT NOT NULL AUTO_INCREMENT,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('student', 'company') NOT NULL DEFAULT 'student',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS profiles (
  user_id INT NOT NULL,
  phone VARCHAR(40) DEFAULT NULL,
  location VARCHAR(120) DEFAULT NULL,
  university VARCHAR(180) DEFAULT NULL,
  degree VARCHAR(180) DEFAULT NULL,
  graduation_year VARCHAR(10) DEFAULT NULL,
  career_interest VARCHAR(100) DEFAULT NULL,
  summary TEXT DEFAULT NULL,
  skills JSON DEFAULT NULL,
  github_url VARCHAR(255) DEFAULT NULL,
  portfolio_url VARCHAR(255) DEFAULT NULL,
  PRIMARY KEY (user_id),
  CONSTRAINT profiles_ibfk_1 FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS jobs (
  id INT NOT NULL AUTO_INCREMENT,
  company_id INT NOT NULL,
  title VARCHAR(180) NOT NULL,
  company_name VARCHAR(180) NOT NULL,
  category VARCHAR(100) NOT NULL,
  location VARCHAR(120) NOT NULL,
  work_type ENUM('Remote', 'Hybrid', 'On-site') DEFAULT 'On-site',
  description TEXT NOT NULL,
  requirements TEXT DEFAULT NULL,
  skills JSON DEFAULT NULL,
  stipend VARCHAR(100) DEFAULT NULL,
  deadline DATE DEFAULT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY company_id (company_id),
  CONSTRAINT jobs_ibfk_1 FOREIGN KEY (company_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS saved_jobs (
  user_id INT NOT NULL,
  job_id INT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, job_id),
  KEY job_id (job_id),
  CONSTRAINT saved_jobs_ibfk_1 FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT saved_jobs_ibfk_2 FOREIGN KEY (job_id) REFERENCES jobs (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS applications (
  id INT NOT NULL AUTO_INCREMENT,
  user_id INT NOT NULL,
  job_id INT NOT NULL,
  cover_note TEXT DEFAULT NULL,
  status ENUM('Submitted', 'Under Review', 'Shortlisted', 'Rejected', 'Accepted') DEFAULT 'Submitted',
  applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY unique_application (user_id, job_id),
  KEY job_id (job_id),
  CONSTRAINT applications_ibfk_1 FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT applications_ibfk_2 FOREIGN KEY (job_id) REFERENCES jobs (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
