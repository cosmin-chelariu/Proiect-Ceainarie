-- [E6-format-entitati] PASUL 1: se ruleaza in pgAdmin, conectat la baza implicita "postgres" (ca superutilizator)

-- ATENTIE: comenzile se ruleaza pe rand (se selecteaza cate una, apoi F5): CREATE DATABASE nu poate rula impreuna cu altele

-- baza de date a proiectului, cu codificare UTF-8 (pentru diacritice)
CREATE DATABASE ceainarie ENCODING 'UTF-8' TEMPLATE template0;

-- utilizatorul folosit de program (index.js) ca sa se conecteze la baza de date
CREATE USER ceainarie_app WITH ENCRYPTED PASSWORD 's9jl6UmCu7UkpMSplPUb';
GRANT ALL PRIVILEGES ON DATABASE ceainarie TO ceainarie_app;
