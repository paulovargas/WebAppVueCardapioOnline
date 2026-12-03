# Cardápio Online

Uma aplicação web para apresentar o cardápio de um restaurante, receber pedidos de reserva e organizar a operação em uma área administrativa.

## Demonstração online

[Acessar o Cardápio Online](https://paulovargas.github.io/WebAppVueCardapioOnline/)

## Experiência do cliente

- Consulta de pratos, descrições, categorias, preços e imagens.
- Navegação pública adaptada para desktop e dispositivos móveis.
- Formulário para solicitar uma reserva.
- Acesso à tela de login da equipe.

## Área administrativa

- Visualização de reservas cadastradas.
- Consulta e cadastro de itens do cardápio.
- Cadastro e manutenção de categorias e usuários.

## Cardápio de demonstração

Quando a API estiver indisponível ou retornar um cardápio vazio, as páginas de cardápio exibem produtos de demonstração com imagens locais: hambúrguer, batata frita, pastel e bebidas. Assim, a interface pode ser explorada mesmo sem o backend.

Login, reservas e operações administrativas dependem da API e não gravam dados no modo de demonstração.

## Tecnologias

- Vue 3 e Vue Router
- Vite
- Axios
- Sass
- Docker e Nginx

## Executar localmente

Requisitos: Node.js 20 ou superior e npm.

```bash
npm ci
npm run dev
```

O Vite informa o endereço local no terminal, normalmente `http://localhost:5173`. A aplicação espera a API em `http://localhost:8000/api` para as funções que dependem do backend.

## Build e Docker

Para gerar os arquivos de produção em `dist/`:

```bash
npm run build
```

Para iniciar a aplicação em um container:

```bash
docker compose up --build
```

Depois, acesse `http://localhost:8080`.
