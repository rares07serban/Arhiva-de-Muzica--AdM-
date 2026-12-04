-- Schema Arhiva de Muzică, Etapa 10
SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS arhiva_muzica
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE arhiva_muzica;

DROP TABLE IF EXISTS piese;
DROP TABLE IF EXISTS categorii;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categorii (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE piese (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  categorie_id INT UNSIGNED NULL,
  title VARCHAR(100) NOT NULL,
  done BOOLEAN NOT NULL DEFAULT FALSE,
  isFavorite BOOLEAN NOT NULL DEFAULT FALSE,
  genre ENUM('Electronic', 'Hip-Hop', 'Rock', 'Jazz', 'Ambient') NOT NULL DEFAULT 'Electronic',
  audioFormat ENUM('MP3', 'WAV', 'FLAC') NOT NULL DEFAULT 'MP3',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_piese_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_piese_categorie
    FOREIGN KEY (categorie_id) REFERENCES categorii (id) ON DELETE SET NULL,
  INDEX idx_piese_user (user_id)
);

-- Date inițiale
INSERT INTO categorii (nume) VALUES ('Uploads'), ('Playlists'), ('Saved Tracks');

INSERT INTO users (id, nume, email, parola_hash)
VALUES (1, 'Creator Demo', 'demo@arhiva.local', 'not-set-until-s11');

INSERT INTO piese (user_id, categorie_id, title, done, isFavorite, genre, audioFormat) VALUES
  (1, 1, 'Back From Eternity', FALSE, TRUE, 'Electronic', 'MP3'),
  (1, 2, 'Eleven', TRUE, FALSE, 'Ambient', 'WAV'),
  (1, 3, 'Pet', FALSE, FALSE, 'Rock', 'FLAC'),
  (1, NULL, 'Piesă fără categorie', FALSE, FALSE, 'Jazz', 'MP3');
