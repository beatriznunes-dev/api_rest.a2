import express from 'express';
import produtoRoutes from './routes/produtoRouter.js';

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Bem-vindo à API do Catálogo!');
});

// ⬇️ REGISTRA AS ROTAS DE PRODUTOS
app.use('/produtos', produtoRoutes);

app.listen(PORT, () => {
  console.log(`O servidor está rodando na porta ${PORT}`);
});

