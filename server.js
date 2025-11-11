const express = require('express');
const cors = require('cors');
const path = require('path');
const https = require('https');
const http = require('http');

const app = express();
const port = process.env.PORT || 3000;

// URL da API externa
const apiExternaUrl = 'http://172.31.0.129/pmbc-intranet/igor.vettorello/public/ouvidoria/api/enviar';

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Rota principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Servidor rodando' });
});

// Proxy para a API externa (resolve problema de CORS)
app.post('/api/enviar', async (req, res) => {
  const dadosFormulario = req.body;

  // Validação básica
  if (!dadosFormulario.titulo || !dadosFormulario.tipo || !dadosFormulario.descricao) {
    return res.status(400).json({
      erro: true,
      mensagem: 'Campos obrigatórios faltando'
    });
  }

  const dadosJson = JSON.stringify(dadosFormulario);

  const options = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(dadosJson)
    }
  };

  console.log(`📤 Enviando para API externa: ${apiExternaUrl}`);
  console.log('📦 Dados:', dadosFormulario);

  // Fazer requisição para a API externa
  const requisicao = http.request(apiExternaUrl, options, (response) => {
    let dados = '';

    response.on('data', (chunk) => {
      dados += chunk;
    });

    response.on('end', () => {
      console.log(`✅ Resposta da API (${response.statusCode}):`, dados);

      // Repassar status e resposta para o cliente
      res.status(response.statusCode);

      // Tentar enviar como JSON
      try {
        const jsonResposta = JSON.parse(dados);
        res.json(jsonResposta);
      } catch (e) {
        // Se não for JSON, enviar como texto
        res.send(dados);
      }
    });
  });

  requisicao.on('error', (erro) => {
    console.error('❌ Erro ao conectar com API externa:', erro.message);
    res.status(500).json({
      erro: true,
      mensagem: 'Erro ao conectar com o servidor de ouvidoria',
      detalhes: erro.message
    });
  });

  // Enviar dados
  requisicao.write(dadosJson);
  requisicao.end();
});

// Inicialização do servidor
app.listen(port, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${port}`);
  console.log(`📝 Acesse a interface em http://localhost:${port}`);
});

