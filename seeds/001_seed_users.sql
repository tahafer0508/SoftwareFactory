INSERT INTO users (username, password_hash, role) VALUES
('admin', '$2b$10$somehashedpassword', 'admin'),
('user1', '$2b$10$somehashedpassword', 'user')
ON CONFLICT (username) DO NOTHING;
