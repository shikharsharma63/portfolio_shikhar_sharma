-- ===================================================
--  Portfolio Database Schema — MySQL / PostgreSQL
--  Author: Shikhar Sharma
--  Alternative to MongoDB — use either one
-- ===================================================

-- Create database
CREATE DATABASE IF NOT EXISTS portfolio_db;
USE portfolio_db;

-- ===== PROJECTS TABLE =====
CREATE TABLE projects (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  title       VARCHAR(255) NOT NULL,
  description TEXT         NOT NULL,
  stack       VARCHAR(500),        -- Comma-separated: "React,Node.js,MongoDB"
  live_url    VARCHAR(500) DEFAULT '#',
  github_url  VARCHAR(500) DEFAULT '#',
  featured    BOOLEAN DEFAULT FALSE,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ===== CONTACT MESSAGES TABLE =====
CREATE TABLE contact_messages (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  email      VARCHAR(255) NOT NULL,
  message    TEXT         NOT NULL,
  is_read    BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ===== SEED SAMPLE PROJECTS =====
INSERT INTO projects (title, description, stack, live_url, github_url, featured)
VALUES
  (
    'Personal Portfolio Website',
    'Full-stack portfolio with HTML/CSS/JS frontend, Express backend, and MySQL database. Deployed on Vercel + Render.',
    'HTML,CSS,JavaScript,Node.js,Express,MySQL',
    'https://shikhar.vercel.app',
    'https://github.com/shikhar/portfolio',
    TRUE
  ),
  (
    'DSA Problem Tracker',
    'Track solved DSA problems with tags, difficulty, and notes. Full CRUD with C++/Python solutions.',
    'React,Express,MongoDB',
    '#',
    'https://github.com/shikhar/dsa-tracker',
    FALSE
  ),
  (
    'OS Scheduler Simulator',
    'Visualize CPU scheduling algorithms — FCFS, SJF, Round Robin, Priority Scheduling.',
    'HTML,CSS,JavaScript',
    '#',
    'https://github.com/shikhar/os-scheduler',
    FALSE
  ),
  (
    'Study Notes Generator',
    'Generates formatted Word/PDF study docs from structured JSON for exam preparation.',
    'Python,python-docx,Flask',
    '#',
    'https://github.com/shikhar/notes-generator',
    FALSE
  );

-- ===== USEFUL QUERIES =====
-- Get all projects (featured first)
-- SELECT * FROM projects ORDER BY featured DESC, created_at DESC;

-- Get unread messages
-- SELECT * FROM contact_messages WHERE is_read = FALSE ORDER BY created_at DESC;

-- Mark message as read
-- UPDATE contact_messages SET is_read = TRUE WHERE id = 1;
