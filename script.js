function calcularIMC() {
    const idade = parseInt(document.getElementById('idade').value);
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);
    
    const divSketch = document.getElementById('sketch');
    const divResultado = document.getElementById('resultado');

    if (!idade || !peso || !altura || altura <= 0) {
        divResultado.innerHTML = "Por favor, preencha todos os campos corretamente.";
        return;
    }

    const imc = (peso / (altura * altura)).toFixed(1);
    let status = "";
    let emoji = "🧍";
    let classeCor = "status-normal";

    // LÓGICA DE CLASSIFICAÇÃO ADULTA VS INFANTIL (Simplificada para os limites equivalentes)
    if (idade < 20) {
        // Regra aproximada para crianças baseada em curvas médias gerais de percentuais
        if (imc < 14.5) {
            status = "Abaixo do peso (Infantil)";
            emoji = "🏃‍♂️";
            classeCor = "status-abaixo";
        } else if (imc >= 14.5 && imc < 21.5) {
            status = "Peso normal (Infantil)";
            emoji = "🧍";
            classeCor = "status-normal";
        } else if (imc >= 21.5 && imc < 25.0) {
            status = "Sobrepeso (Infantil)";
            emoji = "🚶‍♂️";
            classeCor = "status-alerta";
        } else {
            status = "Obesidade (Infantil)";
            emoji = "🏋️‍♂️";
            classeCor = "status-perigo";
        }
    } else {
        // Regra padrão fixa para adultos
 
    
    if (imc < 18.5) {
        status = "Abaixo do peso";
        emoji = "🪶";
        classeCor = "status-abaixo";
    } else if (imc >= 18.5 && imc <= 24.9) {
        status = "Peso normal";
        emoji = "💪";
        classeCor = "status-normal";
    } else if (imc >= 25.0 && imc <= 29.9) {
        status = "Sobrepeso";
        emoji = "🍕";
        classeCor = "status-alerta";
    } else {
        status = "Obesidade";
        emoji = "🫄"; // Emoji de pessoa barriguda genérica
        classeCor = "status-perigo";
    }
}

    // Atualiza a interface com efeitos visuais e o novo esboço
    divSketch.innerHTML = emoji;
    divSketch.style.transform = "scale(1.3)";
    setTimeout(() => divSketch.style.transform = "scale(1)", 200);

    divResultado.innerHTML = `Idade: ${idade} anos | IMC: <span class="${classeCor}">${imc}</span><br>Resultado: <strong>${status}</strong>`;
}