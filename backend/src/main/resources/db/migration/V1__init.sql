-- Initial migration for local environment setup
-- Domain tables will be added in subsequent migrations.

CREATE TABLE IF NOT EXISTS app_bootstrap (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
