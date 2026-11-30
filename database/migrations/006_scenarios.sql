-- CHROMA
-- Migracao 006: Descricoes dos cenarios de treino

START TRANSACTION;

UPDATE scenarios
SET description = 'Pratica a forma de pedir ajuda a um colega, explicando as tuas dificuldades e adaptando a comunicacao ao estilo da outra pessoa.'
WHERE id = 1;

UPDATE scenarios
SET description = 'Aprende a transmitir feedback construtivo, destacando aspetos positivos e oportunidades de melhoria de forma clara e respeitosa.'
WHERE id = 2;

UPDATE scenarios
SET description = 'Pratica a gestao de desacordos, compreendendo diferentes perspetivas e procurando uma solucao equilibrada.'
WHERE id = 3;

UPDATE scenarios
SET description = 'Desenvolve competencias de colaboracao, distribuicao de tarefas e comunicacao com pessoas de diferentes estilos.'
WHERE id = 4;

COMMIT;