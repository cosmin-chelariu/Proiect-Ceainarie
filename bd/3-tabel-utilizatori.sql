-- [E7-utilizator] PASUL 3: se ruleaza in pgAdmin, conectat la baza "ceainarie" (tot fisierul odata)

-- ATENTIE: la o noua rulare, tabelul se sterge cu tot cu utilizatorii inregistrati
DROP TABLE IF EXISTS utilizatori;
DROP TYPE IF EXISTS roluri;

CREATE TYPE roluri AS ENUM ('admin', 'moderator', 'comun');

CREATE TABLE IF NOT EXISTS utilizatori (
    id SERIAL PRIMARY KEY,
    username VARCHAR(10) UNIQUE NOT NULL,
    nume VARCHAR(100) NOT NULL,
    prenume VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    parola VARCHAR(500) NOT NULL,                       -- criptata
    salt VARCHAR(100) NOT NULL,                         -- textul aleator folosit la criptarea parolei
    data_nasterii DATE,
    ocupatie VARCHAR(100),
    data_adaugare TIMESTAMP DEFAULT current_timestamp,  -- data inregistrarii
    culoare_chat VARCHAR(50) NOT NULL DEFAULT 'black',
    rol roluri NOT NULL DEFAULT 'comun',
    tema_site VARCHAR(20) NOT NULL DEFAULT 'light',
    imagine VARCHAR(300),                               -- doar calea pozei
    cod VARCHAR(200),                                   -- tokenul din linkul de confirmare a mailului
    confirmat_mail BOOLEAN NOT NULL DEFAULT FALSE
);

-- drepturile utilizatorului programului
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO ceainarie_app;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO ceainarie_app;
