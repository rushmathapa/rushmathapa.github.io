-- ============================================================
-- FitTrack MySQL Setup Script
-- Run this as root / admin user before starting the application
-- ============================================================

-- 1. Create database
CREATE DATABASE IF NOT EXISTS fittrack
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

-- 2. Create dedicated user
CREATE USER IF NOT EXISTS 'fittrack_user'@'localhost' IDENTIFIED BY 'fittrack_pass';

-- 3. Grant permissions
GRANT ALL PRIVILEGES ON fittrack.* TO 'fittrack_user'@'localhost';
FLUSH PRIVILEGES;

-- 4. Switch to database
USE fittrack;

-- ============================================================
-- Tables (Hibernate ddl-auto=update will also create these,
-- but here for reference / manual setup)
-- ============================================================

CREATE TABLE IF NOT EXISTS exercises (
    id            BIGINT AUTO_INCREMENT PRIMARY KEY,
    date          DATE         NOT NULL,
    exercise_type VARCHAR(100) NOT NULL,
    duration      INT          NOT NULL COMMENT 'Duration in minutes',
    notes         VARCHAR(500)
);

CREATE TABLE IF NOT EXISTS goals (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    exercise_type   VARCHAR(100) NOT NULL,
    target_duration INT          NOT NULL COMMENT 'Target duration in minutes',
    period          ENUM('WEEKLY','MONTHLY') NOT NULL,
    UNIQUE KEY uq_goal_type_period (exercise_type, period)
);

-- ============================================================
-- Sample data (optional)
-- ============================================================
INSERT INTO exercises (date, exercise_type, duration, notes) VALUES
  (CURDATE(), 'Running',       30, 'Morning run'),
  (CURDATE(), 'Yoga',          45, 'Evening yoga'),
  (DATE_SUB(CURDATE(),INTERVAL 1 DAY), 'Cycling', 60, 'Road bike'),
  (DATE_SUB(CURDATE(),INTERVAL 2 DAY), 'Running', 25, 'Easy jog');

INSERT INTO goals (exercise_type, target_duration, period) VALUES
  ('Running', 150, 'WEEKLY'),
  ('Yoga',    200, 'MONTHLY');
