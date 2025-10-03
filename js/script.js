const botaoAlternar = document.getElementById("botaoAlternar");

const icone =document.getElementById("iconeModo")

botaoAlternar.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');

    if(document.body.classList.contains('dark-mode')){

        botaoAlternar.textContent='Modo Light';
    }else{
        botaoAlternar.textContent='Modo Dark';
    }
});