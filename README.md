<p align="center">
  <img src="client/public/images/logo_luana_chaves_256.jpg" alt="Logo Luana Chaves" width="150">
</p>

<h1 align="center">Luana Chaves · Consultora Agro</h1>

<p align="center">
  <strong>Página de links e cartão de visita digital para vendas no agro.</strong><br>
  Do Instagram ao orçamento no WhatsApp em poucos toques.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5">
  <img src="https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 7">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/Netlify-no_ar-00C7B7?style=for-the-badge&logo=netlify&logoColor=white" alt="No ar na Netlify">
</p>

<p align="center">
  <a href="https://luana-chaves.netlify.app/"><strong>🌐 Acessar o site</strong></a>
</p>

<p align="center">
  <a href="#-prévia">Prévia</a> •
  <a href="#-funcionalidades">Funcionalidades</a> •
  <a href="#-tecnologias">Tecnologias</a> •
  <a href="#-como-usar">Como usar</a> •
  <a href="#-estrutura">Estrutura</a> •
  <a href="#%E2%80%8D-autor">Autor</a>
</p>

---

## 📸 Prévia

![Página aberta no celular: apresentação, linhas de produto e localização](docs/print.png)

---

## ✨ Funcionalidades

| Recurso | O que faz |
|---|---|
| 💬 **Orçamento no WhatsApp** | Botão principal que abre a conversa com a mensagem já escrita |
| 🛢️ **Linhas de produto** | Filtros, lubrificantes e aditivos, cada um com as marcas e uma mensagem própria |
| 👤 **Salvar contato** | Baixa um cartão `.vcf` para adicionar à agenda do celular |
| 🕒 **Horário de atendimento** | Mostra se a loja está aberta agora, pelo horário de Brasília |
| 🗺️ **Como chegar** | Mapa da loja e rotas no Google Maps, Waze e Uber |
| 📞 **Atalhos** | Ligação, e-mail e Instagram com um toque |
| 🔎 **SEO e compartilhamento** | Dados estruturados `Store`, sitemap e imagem para o link compartilhado |
| 📊 **Análise de acessos** | Eventos de clique prontos para o Umami (opcional) |

---

## 🛠 Tecnologias

- **Interface:** React 19, TypeScript, Tailwind CSS 4 e ícones Lucide
- **Navegação:** Wouter
- **Build:** Vite 7 e esbuild
- **Servidor (opcional):** Express, para servir os arquivos do build
- **Hospedagem:** Netlify, com configuração também para a Vercel

---

## 🚀 Como usar

### Pré-requisitos

- [Node.js](https://nodejs.org) 20.19 ou superior
- [pnpm](https://pnpm.io) 10

### Rodar no computador

```bash
git clone https://github.com/Salasfernando/Link-Luana.git
cd Link-Luana
pnpm install
pnpm dev
```

Abra **http://localhost:3000** no navegador.

### Comandos

| Comando | Para que serve |
|---|---|
| `pnpm dev` | Inicia o ambiente de desenvolvimento |
| `pnpm build:vercel` | Gera o site em `dist/public` (usado na Netlify e na Vercel) |
| `pnpm build` | Gera o site e o servidor Express |
| `pnpm preview` | Abre o site gerado para conferência |
| `pnpm check` | Verifica os tipos do TypeScript |
| `pnpm format` | Formata o código com o Prettier |

### Análise de acessos (opcional)

Copie o `.env.example` para `.env` e preencha:

| Variável | Conteúdo |
|---|---|
| `VITE_ANALYTICS_ENDPOINT` | Endereço do servidor de análise |
| `VITE_ANALYTICS_WEBSITE_ID` | Identificador do site |

### Onde editar o conteúdo

Telefone, e-mail, endereço, horários e produtos ficam no início de `client/src/pages/Home.tsx`. Ao mudar algum deles, atualize também os dados estruturados em `client/index.html`.

---

## 📁 Estrutura

```text
Link-Luana/
├── client/
│   ├── index.html          # Metadados e dados estruturados
│   ├── public/             # Imagens, sitemap e robots.txt
│   └── src/
│       ├── pages/Home.tsx  # Página principal e dados de contato
│       ├── components/     # Componentes de interface
│       └── App.tsx         # Rotas
├── server/                 # Servidor Express
├── shared/                 # Constantes compartilhadas
├── docs/                   # Imagem deste README
├── netlify.toml            # Configuração da Netlify
└── vercel.json             # Configuração da Vercel
```

---

## 👨‍💻 Autor

**Fernando Salas Ferreira**
*Desenvolvedor Full-Stack e fundador da Salas Tech*

- 🌐 Site: [salastech.com.br](https://www.salastech.com.br)
- 💼 LinkedIn: [salas-fernando](https://www.linkedin.com/in/salas-fernando/)
- 🐙 GitHub: [@Salasfernando](https://github.com/Salasfernando)

---

## 📄 Licença

Licença **MIT**, conforme o `package.json`. As fotos, as logos e as marcas exibidas pertencem aos seus donos.

---

<p align="center">Desenvolvido com 💻 e ☕ por <strong>Salas Tech</strong>.</p>
