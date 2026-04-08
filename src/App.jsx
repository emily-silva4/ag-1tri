import { useState } from 'react'
import './App.css'

export default function App() {

  const CATEGORIAS = [
  { nome: "Pães", emoji: "🍞"},
  { nome: "Doces", emoji: "🍰"},
];
  const [categoria, setCategoria] = useState(CATEGORIAS[0]);
  const [carrinho, setCarrinho] = useState(0);
  const [nomeCliente, setNomeCliente] = useState("");
  const [aberto, setAberto] = useState(true);

  const PRODUTOS = {
  "Pães": ["Pão francês", "Baguete"],
  "Doces": ["Sonho", "Brigadeiro"]
};

  const adicionarItem = (item) => {
  setCarrinho(carrinho + 1);
  }

  const limpar = () => {
  setCarrinho(0);
  }

  const statusCarrinho = carrinho > 0;

  return (
    <>
      <main>
        <h1 className="Titulo">Padaria Brasileira</h1>

        <div id="icon">{categoria.emoji}</div>

        <input type="text" 
         placeholder="Seu nome" 
         value={nomeCliente}
         onChange={(e) => setNomeCliente(e.target.value)}
        />

        <div id="status">
        <h2>Carrinho</h2>
        <h2>Quantidade</h2>
        <p>{statusCarrinho ? "COM ITENS" : "VAZIO"}</p>
        <p>{carrinho} itens</p>
        </div>

        <p id="pontos">Categoria: <span>{categoria.nome}</span></p>


        <button className="acao" onClick={() => adicionarItem()}>➕ Adicionar</button>
        <button className="acao" onClick={limpar}>🗑️ Limpar</button>

        <p id="classeHeroi">Categorias</p>
        <button className="heroi" onClick={() => setCategoria(CATEGORIAS[0])}>🍞 Pães</button>
        <button className="heroi" onClick={() => setCategoria(CATEGORIAS[1])}>🍰 Doces</button>

        {PRODUTOS[categoria.nome].map((item, index) => (
        <button key={index} className="heroi" onClick={() => adicionarItem(item)}>🛒 {item} </button>
        ))}
        
      </main>
    </>
  )
}
