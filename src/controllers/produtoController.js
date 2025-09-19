const produtos = [
  { id: 1, nome: 'Sabão', preco: 5.0 },
  { id: 2, nome: 'Detergente', preco: 3.5 }
];
export const listProdutos = (req, res) => res.json(produtos);
export const createProduto = (req, res) => {
  const { nome, preco } = req.body;
  if (!nome || typeof preco !== 'number') return res.status(400).json({ message: 'Dados inválidos' });
  const novo = { id: produtos.length + 1, nome, preco };
  produtos.push(novo);
  res.status(201).json(novo);
};
