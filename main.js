const pdireita = document.getElementById("direita"); 
const pesquerda = document.getElementById("esquerda");

const personagem = document.getElementById("direita")

let x = 100;

pontos = 0;

document.addEventListener("keydown", function(event) { 
    if (event.key === "ArrowRight") {
        x += 10; 
        personagem.src = "pnd.png";
    }

        if (event.key === "ArrowLeft") {
        x -= 10;
        personagem.src = "pne.png";
    }

    pdireita.style.left = x + "px";
    pesquerda.style.right = x + "px"; 
});


const presentes = document.querySelectorAll(".presente");

function resetarPresente(presente) {
presente.style.top = "-50px";
presente.style.left = Math.random() * (window.innerWidth - 50) + "px";
presente.velocidade = 2 + Math.random() * 3;
}

presentes.forEach(presente => {
    resetarPresente(presente);
});



function cairPresente() {
    presentes.forEach(presente => {
        let topAtual = parseFloat(presente.style.top);
        presente.style.top = topAtual + presente.velocidade + "px";

        if(colidiu(presente, personagem)) {
            pontos++;
            placar.innerText = "pontos: " + pontos;
            resetarPresente(presente);
        }

        if(colidiu(presente, algodao2)) {
            resetarPresente(presente);
        }
    });

    requestAnimationFrame(cairPresente);
}

cairPresente();

function colidiu(a, b) {
    const margin = 40;
    const rectA = a.getBoundingClientRect();
    const rectB = b.getBoundingClientRect();

    return ! (
        rectA.right - margin < rectB.left + margin || 
        rectA.left + margin > rectB.right - margin ||
        rectA.bottom - margin < rectB.top + margin ||
        rectA.top + margin > rectB.bottom - margin
    );
}