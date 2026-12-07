-- CHROMA
-- Migracao 004: Organizacao dos conteudos existentes

START TRANSACTION;

UPDATE profile_content
SET section_order = 1
WHERE section_name = 'Sobre Ti';

UPDATE profile_content
SET section_order = 3
WHERE section_name = 'Pontos Fortes';

UPDATE profile_content
SET section_name = 'Pontos a Melhorar',
    section_order = 4
WHERE section_name = 'Aspetos a Desenvolver';

UPDATE profile_content
SET section_name = 'Conselho Personalizado',
    section_order = 25
WHERE section_name = 'Recomendações';

COMMIT;