import { useState, useEffect } from 'react';
import { Cabecalho } from './components/Cabecalho';
import { BuscaLivros } from './components/BuscaLivros';
import { CardLivros } from './components/CardLivros';
import { Livro } from './components/Livro';
import { Rodape } from './components/Rodape';
import './App.css';

export default function App() {
  const [livros, setLivros] = useState([]);
  const [busca, setBusca] = useState('');
  const [livroSelecionado, setLivroSelecionado] = useState(null);

  useEffect(() => {
    fetch('/livros.json')
      .then((res) => res.json())
      .then((dados) => setLivros(dados));
  }, []);

  const livrosFiltrados = livros.filter((livro) =>
    livro.titulo.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="app">
      <Cabecalho />

      <main className="principal">
        {livroSelecionado ? (
          <Livro
            livro={livroSelecionado}
            onVoltar={() => setLivroSelecionado(null)}
          />
        ) : (
          <>
            <BuscaLivros busca={busca} setBusca={setBusca} />
            <CardLivros
              livros={livrosFiltrados}
              onSelecionarLivro={(livro) => setLivroSelecionado(livro)}
            />
          </>
        )}
      </main>

      <Rodape />
    </div>
  );
}
