-- CHROMA
-- Migracao 003: Ordenacao dos conteudos dos perfis

ALTER TABLE profile_content
ADD COLUMN section_order INT DEFAULT NULL
AFTER section_name;