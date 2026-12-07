-- CHROMA
-- Teste 002: Integridade dos dados
-- Alterar chroma caso a base tenha outro nome

SELECT
    teste,
    problemas,
    IF(problemas = 0, 'OK', 'ERRO') AS estado
FROM (

    -- Perguntas com opcoes ou estilos incorretos
    SELECT
        'Perguntas invalidas' AS teste,
        COUNT(*) AS problemas
    FROM (
        SELECT q.id
        FROM chroma.quiz_questions q
        LEFT JOIN chroma.quiz_options o
            ON q.id = o.question_id
        GROUP BY q.id
        HAVING COUNT(o.id) <> 4
            OR COUNT(DISTINCT o.style_id) <> 4
    ) AS t1

    UNION ALL

    -- Respostas duplicadas
    SELECT 'Respostas duplicadas', COUNT(*)
    FROM (
        SELECT attempt_id, question_id
        FROM chroma.user_answers
        GROUP BY attempt_id, question_id
        HAVING COUNT(*) > 1
    ) AS t2

    UNION ALL

    -- Resultados duplicados
    SELECT 'Resultados duplicados', COUNT(*)
    FROM (
        SELECT attempt_id
        FROM chroma.quiz_results
        GROUP BY attempt_id
        HAVING COUNT(*) > 1
    ) AS t3

    UNION ALL

    -- Feedback duplicado
    SELECT 'Feedback duplicado', COUNT(*)
    FROM (
        SELECT conversation_id
        FROM chroma.conversation_feedback
        GROUP BY conversation_id
        HAVING COUNT(*) > 1
    ) AS t4

    UNION ALL

    -- Perfis com seccoes em falta ou repetidas
    SELECT 'Perfis incompletos', COUNT(*)
    FROM (
        SELECT p.id
        FROM chroma.communication_profiles p
        LEFT JOIN chroma.profile_content pc
            ON p.id = pc.profile_id
        GROUP BY p.id
        HAVING COUNT(pc.id) <> 25
            OR COUNT(DISTINCT pc.section_order) <> 25
            OR MIN(pc.section_order) <> 1
            OR MAX(pc.section_order) <> 25
    ) AS t5

    UNION ALL

    -- Conteudos vazios
    SELECT 'Conteudos vazios', COUNT(*)
    FROM chroma.profile_content
    WHERE content IS NULL
        OR TRIM(content) = ''
        OR section_name IS NULL
        OR TRIM(section_name) = ''

    UNION ALL

    -- Cenarios sem descricao
    SELECT 'Cenarios sem descricao', COUNT(*)
    FROM chroma.scenarios
    WHERE description IS NULL
        OR TRIM(description) = ''

    UNION ALL

    -- Codigos HEX invalidos
    SELECT 'Cores invalidas', COUNT(*)
    FROM chroma.communication_styles
    WHERE color_hex IS NULL
        OR color_hex NOT REGEXP '^#[0-9A-Fa-f]{6}$'

    UNION ALL

    -- Respostas associadas a opcoes de outra pergunta
    SELECT 'Respostas inconsistentes', COUNT(*)
    FROM chroma.user_answers ua
    LEFT JOIN chroma.quiz_options qo
        ON ua.option_id = qo.id
    WHERE qo.id IS NULL
        OR NOT (ua.question_id <=> qo.question_id)

) AS integridade;