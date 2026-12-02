
import { useEffect, useState } from "react";
import Formulario from "./components/Formulario";
import Lista from "./components/Lista";
import Resumo from "./components/Resumo";
import "./App.css";

const API = "http://127.0.0.1:8000/api/albuns/";

function App() {
  const [colecao, setColecao] = useState([]);

  const [resumo, setResumo] = useState({
    total: 0,
    media_avaliacao: 0,
    melhor: "Nenhum"
  });

  const [nome, setNome] = useState("");
  const [artista, setArtista] = useState("");
  const [avaliacao, setAvaliacao] = useState("");
  const [ano, setAno] = useState("");

  const [erro, setErro] = useState("");
  const [busca, setBusca] = useState("");

  // CARREGAR ÁLBUNS
  async function carregarColecao() {
    try {
      const resposta = await fetch(API);

      if (!resposta.ok) {
        throw new Error("Não foi possível carregar os álbuns.");
      }

      const dados = await resposta.json();
      setColecao(dados);
    } catch (error) {
      console.error(error);
    }
  }

  // CARREGAR RESUMO
  async function carregarResumo() {
    try {
      const resposta = await fetch(`${API}resumo/`);

      if (!resposta.ok) {
        throw new Error("Não foi possível carregar o resumo.");
      }

      const dados = await resposta.json();
      setResumo(dados);
    } catch (error) {
      console.error(error);
    }
  }

  // ATUALIZAR LISTA E RESUMO
  async function atualizarDados() {
    await Promise.all([
      carregarColecao(),
      carregarResumo()
    ]);
  }

  // CARREGAR DADOS AO ABRIR A PÁGINA
  useEffect(() => {
    atualizarDados();
  }, []);

  // CADASTRAR ÁLBUM
  async function cadastrar(event) {
    event.preventDefault();

    setErro("");

    try {
      const resposta = await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          titulo: nome,
          artista,
          avaliacao: Number(avaliacao),
          ano: Number(ano)
        })
      });

      const dados = await resposta.json();

      // MOSTRAR ERRO NA TELA
      if (!resposta.ok) {
        setErro(dados.erro || "Erro ao cadastrar álbum.");
        return;
      }

      // LIMPAR CAMPOS APÓS CADASTRO
      setErro("");
      setNome("");
      setArtista("");
      setAvaliacao("");
      setAno("");

      // ATUALIZAR INFORMAÇÕES
      await atualizarDados();

    } catch (error) {
      setErro("Não foi possível conectar ao servidor.");
      console.error(error);
    }
  }

  return (
    <main className="container">

      <h1>Minha Coleção de Álbuns</h1>

      <Resumo resumo={resumo} />

      <Formulario
        nome={nome}
        setNome={setNome}
        artista={artista}
        setArtista={setArtista}
        avaliacao={avaliacao}
        setAvaliacao={setAvaliacao}
        ano={ano}
        setAno={setAno}
        cadastrar={cadastrar}
        erro={erro}
      />

      <Lista
        colecao={colecao}
        busca={busca}
        setBusca={setBusca}
      />

    </main>
  );
}

export default App;
