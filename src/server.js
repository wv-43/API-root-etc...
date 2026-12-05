import express from 'express';

const app = express();
const PORT = process.env.PORT ?? 3000;

// Permet de lire le JSON envoyé par le client (utile dès l'étape 2).
app.use(express.json());

// Route d'exemple : vérifie que le serveur répond.
app.get('/', (req, res) => {
  res.json({ message: 'API Classement en marche' });
});

// Étape 1 : écris ta route GET /scores ici.

// 127.0.0.1 : seul ce PC peut appeler l'API.
app.listen(PORT, '127.0.0.1', (erreur) => {
  if (erreur) throw erreur;
  console.log(`API Classement : http://127.0.0.1:${PORT}`);
});
