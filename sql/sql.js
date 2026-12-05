import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync(':memory:'); // buffer delete, in-memory database, will be lost when the process exits

db.exec(`
  CREATE TABLE scores (
    id       INTEGER PRIMARY KEY,
    idJoueur INTEGER NOT NULL,
    idJeu    INTEGER NOT NULL,
    score    INTEGER NOT NULL CHECK (score >= 0) -- refuse les négatifs
  );
  INSERT INTO scores (idJoueur, idJeu, score) VALUES
    (1, 1, 1500),
    (2, 1, 900),
    (1, 2, 320);
`);

console.table(db.prepare('SELECT * FROM scores WHERE idJoueur = ?').all(1));
console.log(db.prepare('SELECT * FROM scores WHERE id = ?').get(1));
db.prepare('INSERT INTO scores (idJoueur, idJeu, score) VALUES (?, ?, ?)').run(3, 1, 2000)

console.table(db.prepare('SELECT * FROM scores').all());