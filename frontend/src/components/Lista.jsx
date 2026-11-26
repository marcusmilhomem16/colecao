function Lista({ colecao, busca, setBusca }) {

  const filtrados = colecao.filter((album) =>
    String(album.nome || "")
      .toLowerCase()
      .includes(busca.toLowerCase())
  );

  return (
    <section className="lista">

      <h2>Minha coleção</h2>

      <input
        type="text"
        placeholder="Pesquisar álbum..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />

      {filtrados.length === 0 ? (

        <p>Nenhum item encontrado</p>

      ) : (

        filtrados.map((album) => (

          <div className="album" key={album.id}>

            <h3>{album.nome}</h3>

            <p>Artista: {album.artista}</p>

            <p>Avaliação: {album.avaliacao}</p>

            <p>Ano: {album.ano}</p>

          </div>

        ))

      )}

    </section>
  );
}

export default Lista;
