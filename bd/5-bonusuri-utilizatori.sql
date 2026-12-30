-- [E8-bonus] PASUL 5: se ruleaza in pgAdmin, conectat la baza "ceainarie" (tot fisierul odata)
-- adauga coloane noi in tabelul utilizatori; utilizatorii existenti raman neschimbati
ALTER TABLE utilizatori ADD COLUMN IF NOT EXISTS ultima_logare TIMESTAMP;
ALTER TABLE utilizatori ADD COLUMN IF NOT EXISTS ramane_logat BOOLEAN NOT NULL DEFAULT FALSE;  -- sesiunea nu expira
ALTER TABLE utilizatori ADD COLUMN IF NOT EXISTS cod_resetare VARCHAR(100);                    -- codul din linkul "parola uitata", criptat
ALTER TABLE utilizatori ADD COLUMN IF NOT EXISTS expirare_resetare TIMESTAMP;                  -- pana cand e valabil linkul
