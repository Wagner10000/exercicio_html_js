

const form = document.getElementById("soma_numeros");

form.addEventListener('submit' , function (e) {
    e.preventDefault();
})

console.log(form);





document.getElementById("soma_numeros").addEventListener("submit", function (event) {
  event.preventDefault();

  const campoA = parseFloat(document.getElementById("campoA").value);
  const campoB = parseFloat(document.getElementById("campoB").value);
  const mensagem = document.getElementById("mensagem");

  if (campoB > campoA) {
    mensagem.textContent = "✅ Sucesso! O número B é maior que o número A.";
    mensagem.style.color = "green";
  } else {
    mensagem.textContent = "❌ Erro: O número B deve ser maior que o número A.";
    mensagem.style.color = "red";
  }
});
