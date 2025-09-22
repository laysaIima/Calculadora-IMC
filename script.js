function calcularIMC() {
    //Entrada
    //Pegar os valores que o usuário digitou
    let peso = document.getElementById("peso").value;
    let altura = document.getElementById("altura").value;
    
    
    //Processamento
    //Calcular o IMC
    //Validação campos vazios
    if (peso === "" || altura === "") {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    //Converter para números
    peso = parseFloat(peso);
    altura = parseFloat(altura);

    //Validação valores inválidos
    if (peso <= 0 || altura <= 0) {
        alert("Peso e altura devem ser maiores que zero!");
        return;
    }

    //Validação limite de valores digitados
    if (peso > 500 || altura > 3) {
        alert("Verifique os valores digitatos!");
        return;
    }
    
    let imc = peso / (altura * altura);
    let classificacao = classificarIMC(imc);
    let faixaIdeal = calcularFaixaIdeal(altura);

    //Saída
    //Mostrar o resultado
    document.getElementById("resultado").innerHTML = "Seu IMC é: " + imc.toFixed(1);
    document.getElementById("classificacao").innerHTML = "Classificação: " + classificacao;
    document.getElementById("faixa-ideal").innerHTML = faixaIdeal;

    aplicarCorClassificacao(classificacao);
}

function aplicarCorClassificacao(classificacao) {
    let elemento = document.getElementById("classificacao");

    elemento.className = "";

    if (classificacao === "Abaixo do peso") {
        elemento.className = "abaixo-peso";
    } else if (classificacao === "Peso normal") {
        elemento.className = "peso-normal";
    } else if (classificacao === "Sobrepeso") {
        elemento.className = "sobrepeso";
    } else if (classificacao === "Obesidade") {
        elemento.className = "obesidade";
    }

     console.log("Classificação recebida:", classificacao);
     console.log("Classe aplicada:", elemento.className);

}

 //Funções auxiliares (classificação e faixa ideal)
function classificarIMC(imc) {
        if (imc < 18.5){
            return "Abaixo do peso";
        } else if (imc < 25){
            return "Peso normal";
        } else if (imc < 30) {
            return "Sobrepeso";
        } else {
            return "Obesidade";
        }
}

function calcularFaixaIdeal(altura) {
        let pesoMin = 18.5 * (altura * altura);
        let pesoMax = 24.9 * (altura * altura);

        return `Faixa ideal: ${pesoMin.toFixed(1)}kg a ${pesoMax.toFixed(1)}kg`;
}
