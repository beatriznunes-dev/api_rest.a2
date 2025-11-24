import Produto from '../models/Produto.js';

export default class ProdutoController {
  constructor() {
    this.produtos = [];
    this.proximoId = 1;
  }

  listarTodos = (req, res) => {
    return res.json(this.produtos);
  }

  buscarPorId = (req, res) => {
    const id = Number(req.params.id);
    const produto = this.produtos.find(p => p.id === id);

    if (!produto) {
      return res.status(404).json({ mensagem: "Produto não encontrado." });
    }

    return res.json(produto);
  }

  criar = (req, res) => {
    const { nome, categoria, preco } = req.body;

    const novoProduto = new Produto(
      this.proximoId++,
      nome,
      categoria,
      preco
    );

    this.produtos.push(novoProduto);

    return res.status(201).json(novoProduto);
  }

  atualizar = (req, res) => {
    const id = Number(req.params.id);
    const produto = this.produtos.find(p => p.id === id);

    if (!produto) {
      return res.status(404).json({ mensagem: "Produto não encontrado." });
    }

    const { nome, categoria, preco } = req.body;

    produto.nome = nome ?? produto.nome;
    produto.categoria = categoria ?? produto.categoria;
    produto.preco = preco ?? produto.preco;

    return res.json(produto);
  }
}
