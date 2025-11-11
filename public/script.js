// URL do endpoint da API (usando proxy local para evitar CORS)
const apiUrl = '/api/enviar';

// Elementos do DOM
const form = document.getElementById('ouvidoriaForm');
const tituloInput = document.getElementById('titulo');
const tipoSelect = document.getElementById('tipo');
const descricaoTextarea = document.getElementById('descricao');
const charCount = document.getElementById('charCount');
const mensagemDiv = document.getElementById('mensagem');
const limparBtn = document.getElementById('limparBtn');
const enviarBtn = document.getElementById('enviarBtn');

// Contador de caracteres
descricaoTextarea.addEventListener('input', () => {
    const count = descricaoTextarea.value.length;
    charCount.textContent = count;
});

// Função para mostrar mensagem
function mostrarMensagem(texto, tipo) {
    mensagemDiv.textContent = texto;
    mensagemDiv.className = `mensagem ${tipo}`;
    mensagemDiv.style.display = 'block';

    // Rolar para a mensagem
    mensagemDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    // Ocultar mensagem após 5 segundos
    setTimeout(() => {
        mensagemDiv.style.display = 'none';
    }, 5000);
}

// Função para limpar o formulário
function limparFormulario() {
    form.reset();
    charCount.textContent = '0';
    mensagemDiv.style.display = 'none';
}

// Event listener para o botão limpar
limparBtn.addEventListener('click', () => {
    if (confirm('Deseja realmente limpar todos os campos?')) {
        limparFormulario();
    }
});

// Event listener para o envio do formulário
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validação básica
    if (!tituloInput.value.trim()) {
        mostrarMensagem('Por favor, preencha o título.', 'erro');
        tituloInput.focus();
        return;
    }

    if (!tipoSelect.value) {
        mostrarMensagem('Por favor, selecione o tipo de manifestação.', 'erro');
        tipoSelect.focus();
        return;
    }

    if (!descricaoTextarea.value.trim()) {
        mostrarMensagem('Por favor, descreva sua manifestação.', 'erro');
        descricaoTextarea.focus();
        return;
    }

    // Preparar dados
    const dadosFormulario = {
        titulo: tituloInput.value.trim(),
        tipo: tipoSelect.value,
        descricao: descricaoTextarea.value.trim()
    };

    // Desabilitar botão durante o envio
    enviarBtn.disabled = true;
    enviarBtn.classList.add('loading');
    const textoOriginal = enviarBtn.textContent;
    enviarBtn.textContent = 'Enviando...';

    try {
        // Enviar requisição
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dadosFormulario)
        });

        if (response.ok) {
            const resultado = await response.json();
            mostrarMensagem('✅ Manifestação enviada com sucesso! Obrigado pela sua participação.', 'sucesso');
            limparFormulario();
        } else {
            const erro = await response.text();
            console.error('Erro na resposta:', erro);
            mostrarMensagem(`❌ Erro ao enviar manifestação. Código: ${response.status}. Tente novamente.`, 'erro');
        }
    } catch (erro) {
        console.error('Erro ao enviar:', erro);
        mostrarMensagem('❌ Erro de conexão. Verifique sua internet e tente novamente.', 'erro');
    } finally {
        // Reabilitar botão
        enviarBtn.disabled = false;
        enviarBtn.classList.remove('loading');
        enviarBtn.textContent = textoOriginal;
    }
});

// Mensagem de boas-vindas no console
console.log('%c🏛️ Sistema de Ouvidoria - PMBC', 'color: #667eea; font-size: 16px; font-weight: bold;');
console.log('%cDesenvolvido para facilitar a comunicação entre cidadão e administração pública.', 'color: #666; font-size: 12px;');

