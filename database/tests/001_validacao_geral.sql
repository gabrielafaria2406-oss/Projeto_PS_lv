-- CHROMA
-- Teste 001: Validacao geral da base de dados
-- Alterar chroma2 caso a base tenha outro nome

-- CHROMA
-- Teste 001: Validacao geral da base de dados
-- Alterar chroma para o nome da base de dados utilizada.

SELECT
    teste,
    encontrado,
    esperado,
    IF(encontrado = esperado, 'OK', 'ERRO') AS estado
FROM (
    SELECT 'Tabelas' AS teste,
        COUNT(*) AS encontrado,
        17 AS esperado
    FROM information_schema.TABLES
    WHERE TABLE_SCHEMA = 'chroma'
    AND TABLE_TYPE = 'BASE TABLE'

    UNION ALL

    SELECT 'Perguntas', COUNT(*), 35
    FROM chroma.quiz_questions

    UNION ALL

    SELECT 'Opcoes de resposta', COUNT(*), 140
    FROM chroma.quiz_options

    UNION ALL

    SELECT 'Categorias', COUNT(*), 5
    FROM chroma.quiz_categories

    UNION ALL

    SELECT 'Estilos de comunicacao', COUNT(*), 4
    FROM chroma.communication_styles

    UNION ALL

    SELECT 'Perfis de comunicacao', COUNT(*), 15
    FROM chroma.communication_profiles

    UNION ALL

    SELECT 'Conteudos dos perfis', COUNT(*), 375
    FROM chroma.profile_content

    UNION ALL

    SELECT 'Cenarios de treino', COUNT(*), 4
    FROM chroma.scenarios

    UNION ALL

    SELECT 'Chaves estrangeiras', COUNT(*), 18
    FROM information_schema.REFERENTIAL_CONSTRAINTS
    WHERE CONSTRAINT_SCHEMA = 'chroma'
) AS validacao;