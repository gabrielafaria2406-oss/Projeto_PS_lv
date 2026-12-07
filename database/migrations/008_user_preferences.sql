-- CHROMA
-- Migracao 008: Preferencias do utilizador
-- Proposta sujeita a aprovacao do grupo

CREATE TABLE IF NOT EXISTS user_preferences (
    user_id INT NOT NULL,
    theme ENUM('light', 'dark', 'system')
        NOT NULL DEFAULT 'system',
    language VARCHAR(10)
        NOT NULL DEFAULT 'pt-PT',
    notifications_enabled BOOLEAN
        NOT NULL DEFAULT FALSE,
    updated_at TIMESTAMP
        NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (user_id),

    CONSTRAINT fk_preferences_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_general_ci;