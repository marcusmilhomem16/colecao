function Resumo({ resumo }) {
  return (
    <section className="resumo">

      <h2>Resumo da coleção</h2>

      <p>
        Total de álbuns: {resumo.total}
      </p>

      <p>
        Média das avaliações: {
          Number(resumo.media_avaliacao || 0).toFixed(2)
        }
      </p>

      <p>
        Melhor álbum: {resumo.melhor || "Nenhum"}
      </p>

    </section>
  );
}

export default Resumo;
