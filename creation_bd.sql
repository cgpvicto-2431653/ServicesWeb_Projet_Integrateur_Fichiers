DROP TABLE IF EXISTS prets;
DROP TABLE IF EXISTS livres;
DROP TABLE IF EXISTS bibliotheque;

CREATE TABLE bibliotheque (
    id SERIAL PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    courriel VARCHAR(255) NOT NULL UNIQUE,
    cle_api VARCHAR(30) NOT NULL,
    password VARCHAR(100) NOT NULL
);

CREATE TABLE livres (
    id SERIAL PRIMARY KEY,
    bibliotheque_id INTEGER NOT NULL,
    titre VARCHAR(100) NOT NULL,
    auteur VARCHAR(100) NOT NULL,
    isbn VARCHAR(20) NOT NULL,
    date_ajout DATE DEFAULT CURRENT_DATE,
    disponible BOOLEAN DEFAULT TRUE,
    description TEXT,
    CONSTRAINT fk_bibliotheque
        FOREIGN KEY(bibliotheque_id) 
        REFERENCES bibliotheque(id)
        ON DELETE CASCADE
);

CREATE TABLE prets (
    id SERIAL PRIMARY KEY,
    livre_id INTEGER NOT NULL,
    emprunteur VARCHAR(100) NOT NULL,
    date_debut DATE DEFAULT CURRENT_DATE,
    date_retour DATE NOT NULL,
    CONSTRAINT fk_livre
        FOREIGN KEY(livre_id) 
        REFERENCES livres(id)
        ON DELETE CASCADE
);