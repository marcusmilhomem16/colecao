# Minha Coleção de Álbuns

## Sobre o projeto

Aplicação para cadastrar e visualizar álbuns musicais. O sistema apresenta a quantidade de álbuns, a média das avaliações, o álbum com maior avaliação e permite pesquisar pelo título.

## Integrantes

- Yago Gabriel Sales Martins – 11261105813 
- Marcus Victor Milhomem Silva – 11261105432 
- Riquelme Vital da Silva Rocha – 11261104641

## Variante

Coleção de álbuns musicais.

## Tecnologias utilizadas

- Python
- Django
- django-cors-headers
- React
- Vite
- JavaScript
- CSS

## Banco de dados

O backend usa o **SQLite**, um banco de dados relacional que já vem com o Django. Não precisa instalar nada: os dados ficam no arquivo `db.sqlite3`, e a configuração está no bloco `DATABASES` do `config/settings.py`.

O model `Album` vira a tabela `albuns_album`, com as colunas `id`, `titulo`, `artista`, `ano` e `avaliacao`. As tabelas são criadas pelo comando `python manage.py migrate`.

## Estrutura do projeto

```text
colecao/
├── albuns/
│   ├── migrations/
│   ├── admin.py
│   ├── models.py
│   └── views.py
├── config/
│   ├── settings.py
│   └── urls.py
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Formulario.jsx
│   │   │   ├── Lista.jsx
│   │   │   └── Resumo.jsx
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
├── manage.py
└── requirements.txt
```

## Como executar o backend

No terminal, entre na pasta `colecao`:

```bash
cd colecao
```

Crie e ative um ambiente virtual (Windows PowerShell):

```powershell
python -m venv venv
.\venv\Scripts\Activate
```

Instale as dependências e prepare o banco local:

```bash
pip install -r requirements.txt
python manage.py migrate
```

Crie um usuário para acessar o admin:

```bash
python manage.py createsuperuser
```

Inicie o Django:

```bash
python manage.py runserver
```

O painel administrativo ficará em `http://127.0.0.1:8000/admin/`.

Cadastre pelo menos 8 álbuns reais pelo painel administrativo, conforme solicitado na atividade.

## Como executar o frontend

Abra outro terminal e entre na pasta do frontend:

```bash
cd colecao/frontend
npm install
npm run dev
```

O Vite ficará disponível em `http://localhost:5173/`.

## Endpoints da API

- `GET /api/albuns/`: lista os álbuns.
- `POST /api/albuns/`: cadastra um álbum.
- `GET /api/albuns/resumo/`: retorna o total, a média das avaliações e o melhor álbum.

O CORS está configurado para permitir a origem `http://localhost:5173`.

## Funcionalidades

- Cadastro de álbum, artista, avaliação e ano.
- Listagem dos álbuns cadastrados.
- Resumo da coleção.
- Pesquisa local pelo título, sem nova requisição ao Django.
- Exibição de mensagens de erro retornadas pela API.
