# Sistema de Ouvidoria - PMBC

Interface web para envio de manifestações ao sistema de ouvidoria da Prefeitura Municipal de Balneário Camboriú.

## 📋 Descrição

Este projeto é uma aplicação Node.js com Express que fornece uma interface web moderna e responsiva para envio de manifestações (elogios, sugestões, reclamações, etc.) através de um formulário HTML.

## 🚀 Tecnologias

- **Node.js** - Ambiente de execução JavaScript
- **Express** - Framework web minimalista
- **HTML5/CSS3** - Interface moderna e responsiva
- **JavaScript** - Lógica de frontend
- **CORS** - Habilitação de requisições cross-origin

## 📦 Instalação

1. Certifique-se de ter o Node.js instalado (versão 14 ou superior)

2. Instale as dependências:
```bash
npm install
```

## ▶️ Execução

### Modo Produção
```bash
npm start
```

### Modo Desenvolvimento (com auto-reload)
```bash
npm run dev
```

O servidor estará disponível em `http://localhost:3000`

## 📝 Estrutura do Projeto

```
projeto-ouvidoria/
│
├── public/
│   ├── index.html      # Página principal com formulário
│   ├── style.css       # Estilos da aplicação
│   └── script.js       # Lógica de envio dos dados
│
├── server.js           # Servidor Express
├── package.json        # Dependências e scripts
├── .gitignore         # Arquivos ignorados pelo Git
└── README.md          # Este arquivo
```

## 🎯 Funcionalidades

- ✅ Formulário completo com validação
- ✅ Envio de dados via fetch API
- ✅ Feedback visual de sucesso/erro
- ✅ Contador de caracteres
- ✅ Design responsivo
- ✅ Interface moderna e intuitiva
- ✅ Botão de limpar formulário

## 📡 Endpoint

### Arquitetura de Proxy (Solução CORS)

O sistema utiliza um **proxy** para evitar problemas de CORS:

1. **Frontend** → envia para `/api/enviar` (localhost:3000)
2. **Servidor Express (Proxy)** → redireciona para API externa
3. **API Externa** → `http://172.31.0.129/pmbc-intranet/igor.vettorello/public/ouvidoria/api/enviar`

Esta arquitetura resolve o bloqueio de CORS porque:
- O frontend faz requisições para o mesmo domínio (sem CORS)
- O servidor Express (backend) faz a requisição para a API externa (server-to-server, sem restrição CORS)

### Formato dos Dados
```json
{
    "titulo": "string",
    "tipo": "ELOGIO | SUGESTAO | RECLAMACAO | DENUNCIA | SOLICITACAO | INFORMACAO",
    "descricao": "string"
}
```

## 🎨 Tipos de Manifestação

- **Elogio** - Reconhecimento de bom atendimento
- **Sugestão** - Ideias para melhorias
- **Reclamação** - Insatisfação com serviços
- **Denúncia** - Comunicação de irregularidades
- **Solicitação** - Pedidos de serviços
- **Informação** - Consultas gerais

## 🔧 Configuração

Para alterar a porta do servidor, defina a variável de ambiente `PORT`:

```bash
PORT=8080 npm start
```

## 📱 Responsividade

A interface é totalmente responsiva e funciona em:
- 💻 Desktop
- 📱 Tablets
- 📱 Smartphones

## 🤝 Contribuição

Este projeto foi desenvolvido para a Prefeitura Municipal de Balneário Camboriú.

## 📄 Licença

ISC

