export function Livro({ livro, onVoltar }) {
  return (
    <div className="livro-box">
      <button onClick={onVoltar}>← Voltar para a lista</button>

      <div className="livro-detalhes">
        <img src={livro.imagem} alt={livro.titulo} />
        <div className="livro-info">
          <h2>{livro.titulo}</h2>
          <p><strong>Autor:</strong> {livro.autor}</p>
          <p><strong>Ano:</strong> {livro.ano}</p>
          <p><strong>Sinopse:</strong> {livro.sinopse}</p>
        </div>
      </div>
    </div>
  );
}
