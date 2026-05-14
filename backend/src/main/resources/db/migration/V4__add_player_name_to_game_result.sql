ALTER TABLE game_result
ADD COLUMN player_name VARCHAR(50) NOT NULL DEFAULT 'Anonymous' AFTER session_id;

ALTER TABLE game_result
ALTER COLUMN player_name DROP DEFAULT;
