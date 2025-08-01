let amigos = [];

function adicionarAmigo() {
    let amigoInput = document.getElementById("amigo");
    let amigo = amigoInput.value;
    if (amigo === ''){
        window.alert("Por favor, insira um nome.");
    } else {
        if (existeAmigo(amigo)){
            window.alert("Amigo já adicionado a lista.");
        } else {
            amigos.push(amigo);
            amigoInput.value="";
            listarAmigos();
        }
    }
}

function existeAmigo(nome) {
    return amigos.some(a => a.toLowerCase() === nome.toLowerCase());
}

function listarAmigos() {
    let listaAmigos = document.getElementById("listaAmigos");
    listaAmigos.innerHTML = "";
    console.log(amigos);
    for (let i = 0; i < amigos.length; i++) {
        listaAmigos.innerHTML += `<li>${amigos[i]}</li>`;    
    }
}

function sortearAmigo() {
    let tamanhoLista = amigos.length

    if ( tamanhoLista <= 0){
        window.alert("Adicione amigos na lista antes de sortear!");
    } else {
        let numSorteado = Math.floor(Math.random() * tamanhoLista);
        let resultado = document.getElementById("resultado");
        resultado.innerHTML = amigos[numSorteado];
    }
}