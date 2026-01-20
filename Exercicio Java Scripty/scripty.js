

const botao = document.getElementById('btnAdicionar')

botao.addEventListener('click', function() {
    const Nota1 = Number(document.getElementById('Prova1').value);
    const Nota2 = Number(document.getElementById('Prova2').value);
    const Nota3 = Number(document.getElementById('Prova3').value);

    const novoP = document.createElement('p');

if (Nota1 < 0 || Nota1 > 10) {
    alert('A prova 1 deve ter uma nota entre 0 e 10!');
    return;
}


if (Nota2 < 0 || Nota2 > 20) {
    alert('Aprova 2 deve ter uma nota entre 0 e 20!');
    return;
}

if(Nota3 <0 || Nota2 > 30) {
    alert('A prova 3 deve ter uma nota entre 0 e 30!');
    return;
}

const total = Nota1 + Nota2 + Nota3;

if (total> 36){
    alert('aprovado');
}

else if( total>24){
    alert('recuperação');
}

else {
    alert('reprovado');
}

})