-- CHROMA
-- Migracao 007: Avaliacao das conversas com IA

ALTER TABLE conversation_feedback
ADD COLUMN score INT DEFAULT NULL,
ADD COLUMN summary TEXT DEFAULT NULL;