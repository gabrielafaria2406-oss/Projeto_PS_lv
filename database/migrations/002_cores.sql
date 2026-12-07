-- CHROMA
-- Migracao 002: Uniformizacao das cores

UPDATE communication_styles
SET color_hex = '#EF393E'
WHERE id = 1;

UPDATE communication_styles
SET color_hex = '#F8DD3F'
WHERE id = 2;

UPDATE communication_styles
SET color_hex = '#5AC846'
WHERE id = 3;

UPDATE communication_styles
SET color_hex = '#3F85E5'
WHERE id = 4;