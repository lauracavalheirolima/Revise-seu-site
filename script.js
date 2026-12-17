const formulario = document.getElementById('formCadastro');
const listaUsuarios = document.getElementById('listaUsuarios');
const mensagem = document.getElementById('mensagem');

// Recupera os usuários salvos e mostra os cadastros na tela.
const exibirUsuarios = () => {
    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
    listaUsuarios.innerHTML = '';

    if (usuarios.length === 0) {
        listaUsuarios.innerHTML = '<p class="vazio">Nenhum usuário cadastrado.</p>';
        return;
    }

    usuarios.forEach((usuario) => {
        const cartao = document.createElement('article');
        cartao.classList.add('usuario');

        const titulo = document.createElement('h3');
        titulo.textContent = `${usuario.nome} ${usuario.sobrenome}`;

        const email = document.createElement('p');
        email.textContent = `E-mail: ${usuario.email}`;

        cartao.appendChild(titulo);
        cartao.appendChild(email);
        listaUsuarios.appendChild(cartao);
    });
};

// Cadastra um novo usuário e salva os dados no localStorage.
const cadastrarUsuario = () => {
    // 1. Recupera a lista existente ou utiliza um array vazio.
    const listaRecuperada = JSON.parse(localStorage.getItem('usuarios') || '[]');

    // 2. Pega os dados preenchidos nos campos do formulário.
    const novoUsuario = {
        nome: document.getElementById('nome').value.trim(),
        sobrenome: document.getElementById('sobrenome').value.trim(),
        email: document.getElementById('email').value.trim().toLowerCase(),
        senha: document.getElementById('senha').value
    };

    // Verifica se o e-mail já está cadastrado.
    const emailJaCadastrado = listaRecuperada.some(
        (usuario) => usuario.email === novoUsuario.email
    );

    if (emailJaCadastrado) {
        mensagem.textContent = 'Este e-mail já está cadastrado.';
        mensagem.style.color = '#b42318';
        return;
    }

    // 3. Adiciona o novo usuário à lista anterior.
    const novaLista = [...listaRecuperada, novoUsuario];

    // 4. Salva a lista atualizada no localStorage.
    localStorage.setItem('usuarios', JSON.stringify(novaLista));

    mensagem.textContent = 'Usuário cadastrado com sucesso!';
    mensagem.style.color = '#237447';
    formulario.reset();
    exibirUsuarios();
};

formulario.addEventListener('submit', (event) => {
    event.preventDefault();
    cadastrarUsuario();
});

// Mostra os cadastros já salvos ao abrir a página.
exibirUsuarios();
