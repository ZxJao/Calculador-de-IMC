let peso = document.getElementById("peso");
let altura = document.getElementById("altura");
let resultado = document.getElementById("resultado");
let situacao = document.getElementById("situacao");

let btnCalcular = document.getElementById("calcular");
let btnLimpar = document.getElementById("limpar");

btnCalcular.addEventListener("click", function () {
  let pesoValue = parseFloat(peso.value);
  let alturaValue = parseFloat(altura.value);

  if (isNaN(pesoValue) || isNaN(alturaValue)) {
    resultado.classList.add("alerta");
    resultado.value = "insira valores válidos";

    setTimeout(() => {
      resultado.classList.remove("alerta");
      resultado.value = "";
    }, 2000);

    return;
  }

  if (pesoValue <= 0 || alturaValue <= 0) {
    resultado.classList.add("alerta");
    resultado.value = "insira valores válidos";

    setTimeout(() => {
      resultado.classList.remove("alerta");
      resultado.value = "";
    }, 2000);
    return;
  }

  let imc = pesoValue / (alturaValue * alturaValue);
  situacao.classList.remove("abaixo", "normal", "acima", "obeso");
  resultado.classList.remove("alerta");
  situacao.value = "";

  if (imc <= 18.5) {
    resultado.classList.remove("normal");
    resultado.classList.remove("acima");
    resultado.classList.remove("obeso");
    resultado.classList.add("abaixo");
    resultado.value = `Seu IMC é: ${imc.toFixed(2)}`;
    situacao.value = "Abaixo do peso";
    situacao.classList.add("abaixo");
  } else if (imc > 18.5 && imc <= 25) {
    resultado.classList.remove("abaixo");
    resultado.classList.remove("acima");
    resultado.classList.remove("obeso");
    resultado.classList.add("normal");
    resultado.value = `Seu IMC é: ${imc.toFixed(2)}`;
    situacao.value = "Peso normal";
    situacao.classList.add("normal");
  } else if (imc > 25 && imc <= 30) {
    resultado.classList.remove("abaixo");
    resultado.classList.remove("normal");
    resultado.classList.remove("obeso");
    resultado.classList.add("acima");
    resultado.value = `Seu IMC é: ${imc.toFixed(2)}`;
    situacao.value = "Acima do peso";
    situacao.classList.add("acima");
  } else {
    resultado.classList.remove("abaixo");
    resultado.classList.remove("normal");
    resultado.classList.remove("acima");
    resultado.classList.add("obeso");
    resultado.value = `Seu IMC é: ${imc.toFixed(2)}`;
    situacao.value = "Obeso";
    situacao.classList.add("obeso");
  }
});

btnLimpar.addEventListener("click", function () {
  peso.value = "";
  altura.value = "";
  resultado.value = "";
  situacao.value = "";
  resultado.classList.remove("abaixo", "normal", "acima", "obeso");
  situacao.classList.remove("abaixo", "normal", "acima", "obeso");
});
