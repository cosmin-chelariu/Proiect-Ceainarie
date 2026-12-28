-- [E8-online] PASUL 4: se ruleaza in pgAdmin, conectat la baza "ceainarie" (tot fisierul odata)

-- fiecare pagina deschisa pe site; din el se afla utilizatorii online. Randurile mai vechi de o zi se sterg automat
CREATE TABLE IF NOT EXISTS accesari (
    id SERIAL PRIMARY KEY,
    ip VARCHAR(100) NOT NULL,
    user_id INT NULL REFERENCES utilizatori(id) ON DELETE CASCADE,  -- NULL = vizitator nelogat
    pagina VARCHAR(500) NOT NULL,
    data_accesare TIMESTAMP DEFAULT current_timestamp
);

-- drepturile utilizatorului programului
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO ceainarie_app;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO ceainarie_app;
