// Recupera as informações do usuário que realizou o login.
const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado') || 'null');

if (!usuarioLogado) {
    // Impede o acesso à página principal sem realizar login.
    window.location.href = 'login.html';
} else {
    document.getElementById('boasVindas').textContent =
        `Olá, ${usuarioLogado.nome} ${usuarioLogado.sobrenome}! Login realizado com sucesso.`;
}

// Finaliza a sessão e retorna para a tela de login.
document.getElementById('btnSair').addEventListener('click', () => {
    localStorage.removeItem('usuarioLogado');
    window.location.href = 'login.html';
});
