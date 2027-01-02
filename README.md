<p align="center">
  <img src="assets/icon.png" alt="Logo Python Project Creator API Master" width="128">
</p>

<h1 align="center">Python Project Creator API Master</h1>

<p align="center">Cria projetos Python prontos: Flask, dados, IA e DevOps.</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=EstevamSouza.pp-ai-api"><img alt="Visual Studio Marketplace" src="https://img.shields.io/badge/Marketplace-0.0.12-0078D4"></a>
  <a href="https://github.com/estevam5s/pp-ai-api/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/estevam5s/pp-ai-api/actions/workflows/ci.yml/badge.svg"></a>
  <img alt="VS Code" src="https://img.shields.io/badge/VS%20Code-1.46.0%2B-2C2C32">
  <img alt="Licença MIT" src="https://img.shields.io/badge/licen%C3%A7a-MIT-2C2C32">
</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=EstevamSouza.pp-ai-api">Marketplace</a> ·
  <a href="https://lojaextensoes.sysresearch.com.br/itens/EstevamSouza.pp-ai-api">Encaixe</a> ·
  <a href="CHANGELOG.md">Mudanças</a> ·
  <a href="https://github.com/estevam5s/pp-ai-api/issues">Problemas</a>
</p>

Um comando, uma lista de modelos e o projeto aparece montado na pasta aberta, com Docker, testes e dependências onde fazem sentido.

## Índice

- [Em números](#em-números)
- [Instalação](#instalação)
- [Como usar](#como-usar)
- [Modelos de projeto](#modelos-de-projeto)
- [Comandos](#comandos)
- [Extensão irmã](#extensão-irmã)
- [Como funciona](#como-funciona)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Problemas comuns](#problemas-comuns)
- [Perguntas frequentes](#perguntas-frequentes)
- [Desenvolvimento](#desenvolvimento)
- [Publicação e CI](#publicação-e-ci)
- [Outras extensões do autor](#outras-extensões-do-autor)
- [Problemas e sugestões](#problemas-e-sugestões)
- [Licença](#licença)

## Em números

| | |
|---|---|
| Comandos | 1 |
| Bibliotecas de terceiros | nenhuma |
| Roda código no editor | sim |
| VS Code mínimo | 1.46.0 |
| Versão | 0.0.12 |

## Instalação

No VS Code, abra o painel de extensões (`Ctrl+Shift+X`), procure por **Python Project Creator API Master** e clique em **Instalar**. Pelo terminal:

```bash
code --install-extension EstevamSouza.pp-ai-api
```

Também dá para baixar o `.vsix` nas [releases](https://github.com/estevam5s/pp-ai-api/releases) ou na [página da extensão na Encaixe](https://lojaextensoes.sysresearch.com.br/itens/EstevamSouza.pp-ai-api) e usar **Instalar do VSIX** no menu do painel de extensões.

## Como usar

1. Abra a pasta do projeto.
2. Abra a paleta de comandos com `Ctrl+Shift+P` (no Mac, `Cmd+Shift+P`).
3. Rode `Create Python Project`, escolha o modelo e digite o nome.

## Modelos de projeto

- Basic
- Installable Package
- Python Scientific Calculator
- Calculadora em Python com BD
- Flask-App: Basic
- Flask-App: Advanced
- Flask-App: Big Data Initial
- CPP and Flask
- Projeto em Python com DevOPS
- Calculadora Científica
- Autenticação de Usuário
- Biblioteca API Restful
- Restaurante API Restful
- Senior Project: Senior Flask
- Data Scientist Pro
- Automatização de Tarefas com Ciência de Dados e Docker
- Projeto em análise de dados
- Sistema de Gestão de Dados Utilizando Estrutura de Dados Flexível com DevOps e Machine Learning
- API de Gerenciamento de Dados com FastAPI e DevOps

## Comandos

| Comando | Identificador |
|---|---|
| Create Python Project | `pp-ai-api.createPythonProject` |

## Extensão irmã

[Python Project API](https://github.com/estevam5s/generate-python-project): Cria a estrutura completa de um projeto Python, do script simples à API Flask com Docker.

## Como funciona

A extensão só liga quando é usada, e conversa com o editor pela API do VS Code.

```mermaid
flowchart LR
  A[Comando, atalho ou menu] --> B[extension.js]
  B --> C[API do VS Code]
  C --> D[Editor, avisos e painéis]
```

## Estrutura do repositório

```text
pp-ai-api/
├── .github/               integração e publicação (4 arquivos)
├── assets/                imagens (1 arquivo)
├── scripts/               conferência antes de publicar (4 arquivos)
├── extension.js           código da extensão
├── CHANGELOG.md           o que mudou em cada versão
├── LICENSE                licença MIT
└── package.json           manifesto: nome, versão e o que a extensão oferece
```

## Problemas comuns

| O que acontece | O que fazer |
|---|---|
| O comando não aparece na paleta | Confira se o VS Code é 1.46.0 ou mais novo e recarregue a janela (**Developer: Reload Window**). |
| O comando dá erro | Abra **Ajuda, Alternar Ferramentas do Desenvolvedor**, aba Console, copie a mensagem e mande numa issue. |

## Perguntas frequentes

**Funciona no Cursor, Windsurf ou VSCodium?**

Esses editores usam outra loja. Baixe o `.vsix` nas [releases](https://github.com/estevam5s/pp-ai-api/releases) e use **Instalar do VSIX**. Não é testada neles.

**Como atualizo?**

O VS Code atualiza sozinho. Para forçar, abra a extensão no painel e clique em **Atualizar**.

**Como removo?**

`code --uninstall-extension EstevamSouza.pp-ai-api`

## Desenvolvimento

```bash
git clone https://github.com/estevam5s/pp-ai-api.git
cd pp-ai-api
node scripts/verificar.mjs   # confere arquivos, JSON, comandos e chaves esquecidas
npm run empacotar             # gera o .vsix
```

Para testar no editor, abra a pasta no VS Code e aperte `F5`, ou instale o `.vsix` gerado com `code --install-extension pp-ai-api-0.0.12.vsix`.

## Publicação e CI

Cada envio para a `main` passa pelo [GitHub Actions](.github/workflows/ci.yml): confere a extensão e gera o pacote.

Uma tag de versão publica:

```bash
npm version patch            # sobe a versão e cria a tag
git push --follow-tags
```

Se a versão do `package.json` ainda não saiu, crie só a tag: `git tag v0.0.12 && git push origin v0.0.12`.

O fluxo envia o `.vsix` e o código para a [Encaixe](https://lojaextensoes.sysresearch.com.br), que publica no Visual Studio Marketplace, e cria a release aqui com o pacote anexado. O repositório não guarda senha: a loja confere a identidade que o próprio GitHub assina em cada execução e só aceita a extensão deste repositório. Antes de criar a tag, escreva a versão nova no [CHANGELOG.md](CHANGELOG.md).

## Outras extensões do autor

| Grupo | Extensões |
|---|---|
| Atalhos de código | [NestJS Snippets](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.nestjs-snippets-for-vscode) · [Fastify Snippets](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.fastify-snippets-for-vscode) · [Apollo Snippets](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.apollo-snippets) · [Ultimate Snippets](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.js-ultimate-snippets) · [CodeCraft C/C++ Snippets](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.codecraftcplusplussnippets) · [C and C++ Snippets](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.csnippetsforvscode) · [Emoji Programming Languages Badges](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.emoji-programming-languages-badges) |
| Temas e ícones | [The Best Themes for Programmers](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.the-best-themes-for-programmers) · [NestJS Full Color Theme](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.nestjs-codes-vscode-theme) · [Slick Icon Theme](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.slick-icon-theme) · [PyTrack Themes](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.pytrack-themes) |
| Python | [Python Project API](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.generate-python-project) · [PyTrack para VS Code](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.pytrack) · [PyTrack Autocomplete](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.pytrack-autocomplete) |
| Pacotes | [Nest Essentials](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.nest-essentials) · [Pack Essentials](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.pack-extension-essentials) · [Node.js Full Pack](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.nodejs-full-pack) |
| Ferramentas | [Algorithm Complexity Analyzer Pro](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.algorithm-complexity-analyzer-pro) · [Emoji Commits](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.the-best-commited-for-vscode) · [TypeScript Docstrings](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.snippets-ts-docstrings) · [JavaScript Docstrings](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.snippets-js-docstrings) · [Barreira ._](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.barreira-appledouble) · [DataForge para VS Code](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.dataforge-language) |

## Problemas e sugestões

Abra uma [issue](https://github.com/estevam5s/pp-ai-api/issues) com a versão do VS Code, o que você fez e o que esperava ver. O que mudou em cada versão está no [CHANGELOG.md](CHANGELOG.md).

## Licença

[MIT](LICENSE). O gerador parte de um projeto MIT de Abhishek Kumar. O aviso original está no arquivo de licença.
