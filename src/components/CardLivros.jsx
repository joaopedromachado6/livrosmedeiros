export function CardLivros({ livros, onSelecionarLivro }) {
  return (
    <div className="lista-livros">
      {livros.map((livro) => (
        <div key={livro.id} className="card-livro">
          <img src={livro.imagem} alt={livro.titulo} />
          <h3 onClick={() => onSelecionarLivro(livro)}>{livro.titulo}</h3>
          <p>{livro.autor}</p>
        </div>
      ))}
    </div>
  );
}
