-- [E6-format-entitati] PASUL 2: se ruleaza in pgAdmin, conectat la baza "ceainarie" (Query Tool deschis pe ea)

DROP TABLE IF EXISTS produse;
DROP TYPE IF EXISTS categorii_ceai;
DROP TYPE IF EXISTS forme_ceai;

-- categoria mare (apare in meniu); valorile nu au spatii, ca sa poata fi folosite drept clase in HTML
CREATE TYPE categorii_ceai AS ENUM ('ceai_verde', 'ceai_negru', 'ceai_de_plante', 'ceai_de_fructe');

-- categoria mai putin importanta: forma in care se vinde ceaiul
CREATE TYPE forme_ceai AS ENUM ('vrac', 'plicuri', 'cutie_cadou');

CREATE TABLE IF NOT EXISTS produse (
    id SERIAL PRIMARY KEY,                              -- a. id numeric
    nume VARCHAR(50) UNIQUE NOT NULL,                   -- b. nume
    descriere TEXT,                                     -- c. descriere
    imagine VARCHAR(300),                               -- d. doar numele fisierului imaginii
    categorie categorii_ceai NOT NULL,                  -- e. categoria mare (enumeratie)
    forma forme_ceai NOT NULL DEFAULT 'vrac',           -- f. categoria mai putin importanta
    pret NUMERIC(8, 2) NOT NULL CHECK (pret >= 0),      -- g. pretul, in lei
    gramaj INT NOT NULL CHECK (gramaj > 0),             -- h. a doua caracteristica numerica, in grame
    data_adaugare TIMESTAMP DEFAULT current_timestamp,  -- i. de cand e produsul in oferta magazinului
    tara_origine VARCHAR(30) NOT NULL,                  -- j. o singura valoare dintr-un set
    ingrediente VARCHAR[],                              -- k. mai multe valori, intr-un singur camp
    bio BOOLEAN NOT NULL DEFAULT FALSE,                 -- l. caracteristica booleana
    temperatura_apa INT,                                -- detalii doar pentru pagina produsului (grade Celsius)
    timp_infuzare INT                                   -- detalii doar pentru pagina produsului (minute)
);

INSERT INTO produse (nume, descriere, imagine, categorie, forma, pret, gramaj, data_adaugare, tara_origine, ingrediente, bio, temperatura_apa, timp_infuzare) VALUES
('Matcha ceremonial', 'Pudră fină din frunze de ceai verde umbrite înainte de recoltare. Se bate cu tel de bambus până face spumă.', 'zi-7.jpg', 'ceai_verde', 'cutie_cadou', 89.00, 30, '2024-03-12 10:00', 'Japonia', '{"matcha"}', TRUE, 80, 1),
('Sencha Fukamushi', 'Ceai verde japonez aburit mai mult timp, cu gust dulce și culoare verde intensă.', 'zi-11.jpg', 'ceai_verde', 'vrac', 32.50, 100, '2023-09-02 12:30', 'Japonia', '{"ceai verde"}', FALSE, 75, 2),
('Ceai verde cu trandafir', 'Ceai verde chinezesc amestecat cu petale de trandafir, pentru o aromă florală delicată.', 'zi-6.jpg', 'ceai_verde', 'vrac', 27.00, 100, '2025-05-20 09:15', 'China', '{"ceai verde","petale de trandafir"}', TRUE, 80, 3),
('Ceai verde cu lămâie', 'Plicuri de ceai verde cu lămâie și mentă, bune și reci, cu gheață.', 'zi-5.jpg', 'ceai_verde', 'plicuri', 14.50, 40, '2025-11-03 16:40', 'China', '{"ceai verde","lămâie","mentă"}', FALSE, 80, 3),
('Earl Grey clasic', 'Ceai negru aromat cu ulei de bergamotă și petale de gălbenele.', 'noapte-10.jpg', 'ceai_negru', 'vrac', 24.00, 100, '2022-10-18 11:00', 'Sri Lanka', '{"ceai negru","bergamotă","petale de gălbenele"}', FALSE, 95, 4),
('Earl Grey la plic', 'Varianta la plic a ceaiului Earl Grey, pentru o ceașcă rapidă la birou.', 'dimineata-10.jpg', 'ceai_negru', 'plicuri', 15.90, 50, '2023-01-25 08:20', 'Sri Lanka', '{"ceai negru","bergamotă"}', FALSE, 95, 3),
('English Breakfast', 'Amestec puternic de ceaiuri negre, potrivit cu lapte la micul dejun.', 'dimineata-1.jpg', 'ceai_negru', 'plicuri', 13.50, 50, '2022-06-07 07:45', 'India', '{"ceai negru"}', FALSE, 100, 4),
('Assam', 'Ceai negru din nord-estul Indiei, cu gust puternic și note de malț.', 'noapte-7.jpg', 'ceai_negru', 'vrac', 26.00, 125, '2024-08-14 13:10', 'India', '{"ceai negru"}', TRUE, 100, 4),
('Masala chai', 'Ceai negru cu condimente indiene, care se fierbe cu lapte și se îndulcește după gust.', 'dimineata-6.jpg', 'ceai_negru', 'vrac', 29.90, 100, '2025-01-30 17:00', 'India', '{"ceai negru","scorțișoară","cardamom","ghimbir","cuișoare"}', TRUE, 100, 5),
('Chai latte cu vanilie', 'Amestec instant de ceai negru, lapte praf și vanilie, într-o cutie de cadou.', 'dimineata-8.jpg', 'ceai_negru', 'cutie_cadou', 45.00, 150, '2025-12-01 10:30', 'India', '{"ceai negru","vanilie","scorțișoară","lapte praf"}', FALSE, 90, 2),
('Ceai negru cu lămâie', 'Plicuri de ceai negru cu coajă de lămâie, pentru zilele reci.', 'dimineata-2.jpg', 'ceai_negru', 'plicuri', 12.90, 40, '2023-12-11 15:25', 'Sri Lanka', '{"ceai negru","lămâie"}', FALSE, 95, 3),
('Pu''er învechit', 'Ceai fermentat din provincia Yunnan, păstrat ani de zile, cu gust de pământ și lemn.', 'noapte-6.jpg', 'ceai_negru', 'cutie_cadou', 64.00, 200, '2024-11-22 19:00', 'China', '{"ceai pu-erh"}', TRUE, 100, 4),
('Mentă', 'Frunze de mentă din Carpați, uscate natural. Răcoritoare și fără cofeină.', 'noapte-3.jpg', 'ceai_de_plante', 'vrac', 11.50, 50, '2022-04-19 14:00', 'Romania', '{"mentă"}', TRUE, 100, 6),
('Mentă marocană', 'Mentă cu ceai verde gunpowder, după rețeta servită în ceainăriile din Maroc.', 'noapte-5.jpg', 'ceai_de_plante', 'vrac', 18.00, 80, '2024-06-03 18:30', 'Maroc', '{"mentă","ceai verde"}', FALSE, 90, 4),
('Mușețel', 'Flori de mușețel la plic, liniștitoare înainte de somn.', 'noapte-9.jpg', 'ceai_de_plante', 'plicuri', 9.90, 30, '2023-03-08 20:15', 'Romania', '{"mușețel"}', TRUE, 100, 5),
('Tei și melisă', 'Flori de tei și frunze de melisă, un ceai blând pentru seară.', 'noapte-4.jpg', 'ceai_de_plante', 'plicuri', 10.50, 30, '2025-09-15 21:00', 'Romania', '{"flori de tei","melisă"}', TRUE, 100, 6),
('Hibiscus', 'Flori de hibiscus uscate care dau o infuzie roșie și acrișoară, bună și rece.', 'noapte-1.jpg', 'ceai_de_fructe', 'vrac', 16.00, 100, '2023-07-21 12:00', 'Egipt', '{"hibiscus"}', TRUE, 100, 7),
('Hibiscus cu măceșe', 'Plicuri cu hibiscus, măceșe și bucăți de măr, bogate în vitamina C.', 'noapte-2.jpg', 'ceai_de_fructe', 'plicuri', 12.00, 40, '2024-02-02 09:00', 'Egipt', '{"hibiscus","măceșe","măr"}', FALSE, 100, 8),
('Fructe de pădure', 'Amestec de mure, zmeură și afine uscate, cu hibiscus, într-o cutie de cadou.', 'noapte-8.jpg', 'ceai_de_fructe', 'cutie_cadou', 38.00, 150, '2025-10-10 11:45', 'Germania', '{"mure","zmeură","afine","hibiscus","măr"}', TRUE, 100, 8);

-- drepturile utilizatorului programului pe tabel (si pe secventa pentru id)
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO ceainarie_app;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO ceainarie_app;
