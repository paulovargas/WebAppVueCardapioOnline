# Cardápio Online

Aplicação web para consultar o cardápio de um restaurante, fazer reservas e administrar produtos, categorias, usuários e reservas.

## Tecnologias

- Vue 3 e Vue Router
- Vite
- Axios
- Sass
- Docker e Nginx
- GitHub Actions para publicação no GitHub Pages

## Executar localmente

Requisitos: Node.js 20 ou superior e npm.

```bash
npm ci
npm run dev
```

O Vite informa no terminal o endereço local, normalmente `http://localhost:5173`.

## API

A aplicação usa a API em `http://localhost:8000/api`, definida em `src/api.js`. Inicie o backend nesse endereço para usar login, reservas e operações administrativas.

As páginas pública e administrativa do cardápio exibem produtos de demonstração com imagens locais quando a API não responde ou retorna uma lista vazia. Esses dados são apenas para exibição: operações que gravam ou consultam outros recursos ainda dependem do backend.

## Build de produção

Build padrão:

```bash
npm run build
npm run preview
```

Os arquivos de produção são gerados em `dist/`.

## Docker

Para construir a imagem e iniciar a aplicação:

```bash
docker compose up --build
```

A interface fica disponível em `http://localhost:8080`.

## Publicar no GitHub Pages

O workflow `.github/workflows/deploy-pages.yml` executa `npm ci`, gera o build com o caminho do repositório e publica `dist/` quando há push para `main`. Também pode ser iniciado manualmente pela aba **Actions** do GitHub.

Na primeira publicação, configure o repositório em **Settings → Pages → Build and deployment → Source → GitHub Actions**. A URL do projeto é:

`https://paulovargas.github.io/WebAppVueCardapioOnline/`

No build do Pages, o Vue Router usa URLs com `#` para que rotas como login e reserva funcionem sem configuração adicional do servidor. O cardápio de demonstração funciona sem a API; login, reservas e administração continuam dependendo do backend e do acesso do navegador a ele.

Para gerar esse build localmente:

```bash
npm run build:github-pages
```
