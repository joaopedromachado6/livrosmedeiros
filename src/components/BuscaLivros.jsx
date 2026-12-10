export function BuscaLivros({ busca, setBusca }) {
  return (
    <form className="busca" onSubmit={(e) => e.preventDefault()}>
      <input
        type="text"
        placeholder="Digite o título do livro..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />
    </form>
  );
}
