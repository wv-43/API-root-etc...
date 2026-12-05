import express from 'express';

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(express.json());
app.use(express.static('public'));

const scores = [
  { idJoueur: 1, idJeu: 1, score: 1500 },
  { idJoueur: 2, idJeu: 1, score: 900 },
  { idJoueur: 1, idJeu: 2, score: 320 },
];

app.get('/scores', (req, res) => {
  res.json({ scores });
});

app.post('/scores', (req, res) => {
  const { idJoueur, idJeu, score } = req.body ?? {};

  if (![idJoueur, idJeu, score].every(Number.isInteger)) {
    return res.status(400).json({ erreur: 'idJoueur, idJeu et score doivent être des entiers' });
  }

  const nouveau = { idJoueur, idJeu, score };
  scores.push(nouveau);
  res.status(201).json(nouveau);
});

app.listen(PORT, '127.0.0.1', (erreur) => {
  if (erreur) throw erreur;
  console.log(`API Classement : http://127.0.0.1:${PORT}`);
});