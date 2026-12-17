const formularioLogin = document.getElementById('formLogin');
const mensagemLogin = document.getElementById('mensagemLogin');

const validarLogin = () => {
    // Pega os dados digitados nos campos de login.
    const emailDigitado = document.getElementById('inputLogin').value.trim().toLowerCase();
    const senhaDigitada = document.getElementById('inputSenha').value;

    // 1. Recupera a lista de usuários salva no localStorage.
    const usuariosSalvos = JSON.parse(localStorage.getItem('usuarios') || '[]');

    // 2. Procura um usuário com o mesmo e-mail e senha.
    const usuarioEncontrado = usuariosSalvos.find(
        (user) => user.email === emailDigitado && user.senha === senhaDigitada
    );

    // 3. Se encontrar, salva a sessão e redireciona para a página principal.
    if (usuarioEncontrado) {
        const dadosSessao = {
            nome: usuarioEncontrado.nome,
            sobrenome: usuarioEncontrado.sobrenome,
            email: usuarioEncontrado.email
        };

        localStorage.setItem('usuarioLogado', JSON.stringify(dadosSessao));
        window.location.href = 'principal.html';
    } else {
        mensagemLogin.textContent = 'E-mail ou senha incorretos. Verifique os dados e tente novamente.';
        mensagemLogin.style.color = '#b42318';
    }
};

// Conecta o envio do formulário à função de validação.
formularioLogin.addEventListener('submit', (event) => {
    event.preventDefault();
    validarLogin();
});
