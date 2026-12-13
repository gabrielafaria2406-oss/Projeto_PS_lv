<div align="center">

# CHROMA

### Compreender o teu estilo. Adaptar a tua comunicação.

🔴 🟡 🟢 🔵

**Aplicação web de autoconhecimento e desenvolvimento da comunicação**

[Release](https://github.com/gabrielafaria2406-oss/Projeto_PS_lv/releases/tag/v0.1-mvp) · [Trello](https://trello.com/b/ncO7JL7F/chroma) · [Protótipo](https://www.figma.com/proto/GVPy8F5zsEDzOhReFkULxn/ChromaNewVersion?node-id=1-1083)

**Grupo 3 · Projeto de Software · 2026/2027**

</div>

---

## Sobre o projeto

O Chroma ajuda a compreender diferentes formas de comunicar. Através de um quiz, apresenta tendências associadas a quatro cores e disponibiliza conteúdos sobre os estilos, os seus pontos fortes e formas de adaptar a comunicação.

O projeto prevê também treino de conversas com inteligência artificial e feedback em situações do quotidiano académico e profissional.

> Os resultados têm uma finalidade educativa e de reflexão. Não constituem diagnósticos ou avaliações psicológicas.

## Os quatro estilos

| Cor | Estilo | Características |
|---|---|---|
| 🔴 Vermelho | Dominante | Ação, objetividade e resultados |
| 🟡 Amarelo | Influente | Expressividade, entusiasmo e interação |
| 🟢 Verde | Estável | Cooperação, estabilidade e escuta |
| 🔵 Azul | Analítico | Análise, precisão e atenção ao detalhe |

O resultado apresenta as percentagens das quatro cores e pode identificar um perfil predominante, misto ou equilibrado.

## Release · v0.1-mvp

Primeiro incremento, publicado como **pré-lançamento** a partir da branch `chroma-atualizado`, no commit `91afcfb`.

[**Consultar a release e descarregar o código**](https://github.com/gabrielafaria2406-oss/Projeto_PS_lv/releases/tag/v0.1-mvp)

| Funcionalidade | Estado nesta versão |
|---|---|
| Registo, login e logout | Implementados; API testada com MariaDB |
| Quiz de 35 perguntas | Implementado; gravação e conclusão testadas pela API |
| Pontuações e perfis | Cálculo e persistência testados; recuperação do último resultado pendente |
| Conteúdos dos perfis | Estrutura SQL e devolução pela API verificadas |
| Histórico de quizzes | Disponível e testado no backend |
| Treino com IA e feedback | Parcialmente implementados |
| Histórico de conversas e evolução | Dependem de serviços ainda em falta |

A integração com Ollama está numa branch separada e não está incluída nesta release. A versão ainda não cobre todo o âmbito previsto para o MVP do produto.

## Tecnologias

| Camada | Tecnologias |
|---|---|
| Frontend | React · JavaScript/JSX · Vite · Tailwind CSS · TanStack Router |
| Backend | Python · FastAPI · SQLAlchemy · PyMySQL |
| Base de dados | MySQL / MariaDB |
| Autenticação | JWT · Argon2 |

## Organização do projeto

| Localização | Conteúdo |
|---|---|
| `frontend/` | Páginas, componentes, estilos e ligação à API |
| `backend/` | Autenticação, regras do quiz e acesso aos dados |
| `database/chroma.sql` | Esquema completo e dados iniciais |
| `database/migrations/` | Scripts de atualização |
| `database/tests/` | Verificações gerais e de integridade |

## Instalação e execução

### Requisitos

- Node.js compatível com Vite 8: `^20.19.0` ou `>=22.12.0`.
- npm.
- Python 3.10 ou superior.
- MySQL/MariaDB, com possibilidade de utilizar XAMPP e phpMyAdmin.
- Git, se for utilizada a opção de clonagem.

### 1 · Obter o projeto

Descarregar **Source code (zip)** na página da release e extrair o conteúdo.

Em alternativa:

```bash
git clone --branch v0.1-mvp --depth 1 https://github.com/gabrielafaria2406-oss/Projeto_PS_lv.git
cd Projeto_PS_lv
```

Os passos seguintes partem da pasta principal, que contém `frontend`, `backend` e `database`.

### 2 · Preparar a base de dados

1. Iniciar MySQL/MariaDB.
2. Criar uma base de dados **vazia** chamada `chroma`, com agrupamento `utf8mb4_general_ci`.
3. No phpMyAdmin, selecionar essa base e abrir **Importar**.
4. Importar o ficheiro `database/chroma.sql`.

O SQL inclui:

| Elemento | Quantidade |
|---|---|
| Tabelas | 17 |
| Perguntas | 35 |
| Opções de resposta | 140 |
| Categorias | 5 |
| Estilos | 4 |
| Perfis | 15 |
| Conteúdos dos perfis | 375 |
| Cenários | 4 |

> Numa instalação nova, não executar novamente as migrações: já estão incluídas no SQL completo. Para atualizar uma instalação anterior, fazer uma cópia de segurança e aplicar apenas as migrações em falta.

O nome `chroma2` no comentário do cabeçalho indica a origem da exportação; não existe um comando `USE` que imponha esse nome.

### 3 · Preparar o backend

**Windows — PowerShell:**

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
Copy-Item .env.example .env
```

**Linux/macOS:**

```bash
cd backend
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
cp .env.example .env
```

Adicionar ao ficheiro `backend/.env`:

```dotenv
JWT_SECRET_KEY=SUBSTITUIR_POR_UMA_CHAVE_ALEATORIA
FRONTEND_ORIGIN=http://localhost:5173
```

Para gerar uma chave, executar no Python do ambiente virtual:

```python
import secrets
print(secrets.token_hex(32))
```

Copiar o resultado para `JWT_SECRET_KEY`.

**Ligação à base de dados:** nesta release, `backend/app/database.py` utiliza uma ligação fixa a `127.0.0.1:3306/chroma`, com utilizador `root` e sem palavra-passe.

Se o ambiente local tiver outras credenciais, ajustar essa configuração antes de iniciar. Alterar apenas `DATABASE_URL` no `.env` ainda não modifica o engine; essa centralização está pendente.

### 4 · Iniciar o backend

Na pasta `backend`, executar:

**Windows:**

```powershell
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload
```

**Linux/macOS:**

```bash
.venv/bin/python -m uvicorn app.main:app --reload
```
### Verificar o funcionamento

Com o backend em execução, abrir no mesmo computador:

| Verificação | Acesso |
|---|---|
| Consultar e testar as operações da API | [Documentação interativa](http://127.0.0.1:8000/docs) |
| Confirmar que o backend está ativo | [Estado da API](http://127.0.0.1:8000/api/health) |
| Confirmar a ligação à base de dados | [Ligação à base de dados](http://127.0.0.1:8000/api/test-db) |

> Estes acessos funcionam apenas no computador onde o backend está em execução.

### 5 · Iniciar o frontend

Abrir **outro terminal** na pasta principal:

```bash
cd frontend
npm ci
```

Criar o ficheiro `frontend/.env` com:

```dotenv
VITE_API_URL=http://127.0.0.1:8000/api
```

Executar:

```bash
npm run dev
```

Abrir o endereço indicado pelo terminal, normalmente **http://localhost:5173**.

Manter o backend em execução enquanto se utiliza a aplicação.

> Após alterar variáveis de ambiente, reiniciar o Vite. O CORS desta versão admite `localhost` e `127.0.0.1` nas portas 5173 e 5174; outra porta exige ajustar o backend.

### Compilação do frontend

Na pasta `frontend`:

```bash
npm run build
npm run preview
```

A compilação gera a pasta `dist/`.

## Validação realizada

| Verificação | Resultado |
|---|---|
| Compilação do frontend | Aprovada |
| Instalação e arranque da API | Aprovados |
| Importação do SQL numa base vazia | Aprovada |
| Nove verificações gerais e nove de integridade SQL | Aprovadas |
| Registo, login e logout pela API | Aprovados |
| Sete quizzes completos e respetivos perfis | Aprovados |
| Persistência de 245 respostas e sete resultados | Confirmada |

Os testes incluíram os quatro perfis puros, um misto de duas cores, um misto de três cores e um equilibrado.

Foram também verificadas rejeições de email duplicado, credenciais inválidas, acesso sem token, quiz incompleto, opção de outra pergunta e alteração de tentativa já concluída.

**Ambiente de teste:** Node.js 24.24.0 · npm 11.21.3 · Python 3.12.16 · MariaDB 10.11.18.

> Esta validação abrange a API e a base de dados. A interface no navegador, os testes com utilizadores, o isolamento entre utilizadores e a IA ainda não foram validados. A aceitação das histórias e a revisão por pares seguem a Definition of Done da equipa.

## Trabalho em curso

- Integrar o treino com IA, as conversas e o feedback.
- Completar a recuperação do último resultado do quiz.
- Implementar os serviços de histórico de conversas, dashboard e evolução.
- Completar a consulta autónoma dos conteúdos dos perfis.
- Implementar recuperação de palavra-passe.
- Validar os percursos completos na interface e realizar testes com utilizadores.

## Equipa · Grupo 3

| Estudante | Número | Papel |
|---|---|---|
| Ignez Barros | 28315 | Product Owner |
| Gabriela Faria | 36425 | Scrum Master |
| Eduarda Cardoso | 35630 | Developer |
| Pedro Borges | 36456 | Developer |

**Docente:** Marta Martinho  
**Curso:** CTeSP em Tecnologia e Inovação Informática  
**Ano letivo:** 2026/2027

---

<div align="center">

**CHROMA · Diferentes estilos, melhores conversas.**

</div>
