function Formulario({
  nome,
  setNome,
  artista,
  setArtista,
  avaliacao,
  setAvaliacao,
  ano,
  setAno,
  cadastrar,
  erro
}) {
  return (
    <section className="formulario">

      <h2>Cadastrar álbum</h2>

      <form onSubmit={cadastrar} noValidate>

        <input
          type="text"
          placeholder="Nome do álbum"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Artista"
          value={artista}
          onChange={(e) => setArtista(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Avaliação de 0 a 10"
          min="0"
          max="10"
          step="0.01"
          value={avaliacao}
          onChange={(e) => setAvaliacao(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Ano"
          min="1900"
          max="2026"
          value={ano}
          onChange={(e) => setAno(e.target.value)}
          required
        />

        <button type="submit">
          Cadastrar álbum
        </button>

      </form>

      {erro && (
        <div className="erro">
          ⚠ {erro}
        </div>
      )}

    </section>
  );
}

export default Formulario;
