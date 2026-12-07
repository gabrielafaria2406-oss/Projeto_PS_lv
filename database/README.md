
# CHROMA — Base de Dados

## 1. Objetivo

A base de dados CHROMA foi desenvolvida para armazenar
e gerir os dados da plataforma de aprendizagem e
desenvolvimento de competências de comunicação.

Utiliza MySQL e está integrada com o backend
desenvolvido em Python e FastAPI.

## 2. Tecnologias

- MySQL 
- XAMPP
- phpMyAdmin
- SQL
- Git e GitHub

## 3. Estrutura da base de dados

A versão atual contém:

- 17 tabelas
- 18 chaves estrangeiras
- 35 perguntas
- 140 opções de resposta
- 5 categorias
- 4 estilos de comunicação
- 15 perfis de comunicação
- 375 conteúdos dos perfis
- 4 cenários de treino

## 4. Organização dos ficheiros

- chroma.sql: instalação completa da base de dados.
- migrations/: scripts de atualização.
- tests/: scripts de validação e integridade.
- README.md: documentação da base de dados.

## 5. Instalação de raiz

1. Iniciar o MySQL através do XAMPP.
2. Abrir o phpMyAdmin.
3. Criar uma base de dados vazia chamada chroma.
4. Selecionar o agrupamento utf8mb4_general_ci.
5. Selecionar a opção Importar.
6. Escolher o ficheiro database/chroma.sql.
7. Executar a importação.

IMPORTANTE:

Não importar sobre uma base de dados existente.

O ficheiro chroma.sql já inclui as oito migrações.
Numa instalação nova, não executar novamente
os scripts da pasta migrations.

## 6. Atualização de instalações existentes

Antes de realizar qualquer atualização:

1. Criar uma cópia de segurança da base de dados.
2. Verificar quais as migrações já aplicadas.
3. Executar apenas as migrações em falta,
   seguindo a ordem numérica.

### Migrações

001 - Restrições de integridade.
002 - Uniformização das cores.
003 - Coluna section_order.
004 - Organização dos conteúdos existentes.
005 - Conteúdos completos dos 15 perfis.
006 - Descrições dos cenários.
007 - Pontuação e resumo do feedback.
008 - Preferências dos utilizadores.

## 7. Identidade visual

| Estilo   | Código HEX |
|----------|------------|
| Vermelho | #EF393E    |
| Amarelo  | #F8DD3F    |
| Verde    | #5AC846    |
| Azul     | #3F85E5    |

## 8. Testes SQL

Os ficheiros de testes encontram-se na pasta tests:

- 001_validacao_geral.sql
- 002_integridade.sql

Executar os testes no phpMyAdmin depois da instalação.

O nome padrão da base de dados é chroma.
Caso seja utilizado outro nome, adaptar as referências
nos ficheiros de testes.

Todos os testes deverão apresentar o estado OK.

## 9. Segurança e privacidade

O ficheiro chroma.sql não contém registos de:

- Contas de utilizadores.
- Palavras-passe ou respetivos hashes.
- Tentativas e respostas de utilizadores.
- Resultados de testes realizados.
- Conversas e mensagens privadas.
- Tokens de autenticação.
- Preferências pessoais.

As cópias de segurança com dados privados não devem
ser publicadas no GitHub.

## 10. Estado da validação

- Oito migrações aplicadas na base de desenvolvimento.
- Nove verificações gerais aprovadas.
- Nove verificações de integridade aprovadas.
- Importação limpa realizada com sucesso.
- Doze verificações da nova instalação aprovadas.

## 11. Integração com o backend

A comunicação com a base de dados é efetuada
através do backend FastAPI.

O frontend não deve aceder diretamente ao MySQL.

A compatibilidade das novas funcionalidades com
o backend deverá ser validada antes da entrega final.

A escala da pontuação do feedback e a utilização
das preferências deverão ser confirmadas pela equipa.

O evento automático de limpeza de tokens não está
incluído nesta exportação e deverá ser revisto.

## 12. Nota sobre os perfis

Os perfis de comunicação e respetivos conteúdos
possuem uma finalidade educativa.

Não constituem diagnósticos psicológicos nem
avaliações científicas da personalidade.

## 13. Projeto

CHROMA — Projeto académico desenvolvido em equipa.

Responsabilidade desta branch:
Base de dados e testes de integração.

Branch: database/melhorias
