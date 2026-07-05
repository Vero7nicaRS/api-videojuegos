CREATE DATABASE IF NOT EXISTS bd_tarea01_backend_avanzado;

USE bd_tarea01_backend_avanzado;

CREATE TABLE users (
	id INT AUTO_INCREMENT,
    username VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_h VARCHAR(255) NOT NULL,
    PRIMARY KEY (id)
    
);

CREATE TABLE studios (
	id INT AUTO_INCREMENT,
    name VARCHAR(50) UNIQUE NOT NULL,
    PRIMARY KEY (id)
);

CREATE TABLE games (
	id INT AUTO_INCREMENT,
    name VARCHAR(50) UNIQUE NOT NULL,
    release_date DATE,
    studio_id INT NOT NULL,
    FOREIGN KEY (studio_id) REFERENCES studios (id),
    PRIMARY KEY (id)
);

INSERT INTO studios (name)
VALUES
('Nintendo'),
('Rockstar Games'),
('Ubisoft');

INSERT INTO games (name, release_date, studio_id)
VALUES
('Super Mario Bros', '1985-09-13', 1),
('Grand Theft Auto V', '2013-09-17', 2),
('Assassin''s Creed', '2007-11-13', 3);