// js/clientes.js

// 📌 Estrutura de clientes simulada
const clientes = {
  "Maria da Silva": [
    { idade: 62, sistolica: 130, diastolica: 85, data: "20/09/2025" },
    { idade: 62, sistolica: 128, diastolica: 84, data: "22/09/2025" },
  ],
  "João Oliveira": [
    { idade: 45, sistolica: 140, diastolica: 90, data: "21/09/2025" },
  ],
  "Ana Souza": [
    { idade: 37, sistolica: 120, diastolica: 80, data: "22/09/2025" },
  ],
};

// Salva no localStorage (se ainda não existir)
if (!localStorage.getItem("clientes")) {
  localStorage.setItem("clientes", JSON.stringify(clientes));
}

// Funções de utilidade
function getClientes() {
  return JSON.parse(localStorage.getItem("clientes")) || {};
}

function salvarClientes(novosDados) {
  localStorage.setItem("clientes", JSON.stringify(novosDados));
}