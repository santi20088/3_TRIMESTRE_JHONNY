import express from 'express';
const app = express();
const PORT = 3030;

app.get("/", (_, res) => {
  res.send('Hola, estamos aprendiendo express con la ficha 3407184');
});

app.listen(PORT, () => {
  console.log(`Servidor en funcionamiento en el puerto: ${PORT}`);
});