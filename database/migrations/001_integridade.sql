-- CHROMA
-- Migracao 001: Restricoes de integridade

-- Impedir respostas duplicadas
ALTER TABLE user_answers
ADD CONSTRAINT uq_attempt_question
UNIQUE (attempt_id, question_id);

-- Impedir resultados duplicados
ALTER TABLE quiz_results
ADD CONSTRAINT uq_quiz_attempt
UNIQUE (attempt_id);

-- Impedir feedback duplicado
ALTER TABLE conversation_feedback
ADD CONSTRAINT uq_conversation_feedback
UNIQUE (conversation_id);