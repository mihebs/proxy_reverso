const express = require('express');
const app = express();

app.get('/api', (req, res) => {
  res.json({ mensagem: 'Backend funcionando' });
});

app.listen(4000, '0.0.0.0', () => {
  console.log('Backend rodando na porta 4000');
});