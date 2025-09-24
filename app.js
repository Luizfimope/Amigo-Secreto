//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
// app.js

// Estado da aplicação
let amigos = [];

// Referências aos elementos
const input = document.getElementById('amigo');
const lista = document.getElementById('listaAmigos');
const resultado = document.getElementById('resultado');

// ---- Funções de UI ----
function renderLista() {
  lista.innerHTML = '';

  amigos.forEach((nome, index) => {
    const li = document.createElement('li');
    li.className = 'name-item';
    li.innerHTML = `
      <span>${nome}</span>
      <button type="button" class="btn-remove" aria-label="Remover ${nome}" data-index="${index}">
        Remover
      </button>
    `;
    lista.appendChild(li);
  });
}

function renderResultado(nome) {
  resultado.innerHTML = ''; // limpa sorteios anteriores
  const li = document.createElement('li');
  li.className = 'result-item';
  li.textContent = `🎉 Amigo sorteado: ${nome}`;
  resultado.appendChild(li);
}

// ---- Ações principais (chamadas no HTML) ----
function adicionarAmigo() {
  const nome = input.value.trim();

  if (!nome) {
    alert('Por favor, digite um nome válido.');
    input.focus();
    return;
  }

  // (opcional) evitar duplicados — comente as 2 linhas abaixo se não quiser essa regra
  if (amigos.some(n => n.toLowerCase() === nome.toLowerCase())) {
    alert('Esse nome já está na lista.');
    input.select();
    return;
  }

  amigos.push(nome);
  renderLista();
  input.value = '';
  input.focus();
  resultado.innerHTML = ''; // limpa o último resultado ao adicionar novos nomes
}

function sortearAmigo() {
  if (amigos.length === 0) {
    alert('Adicione ao menos um nome antes de sortear.');
    input.focus();
    return;
  }

  const index = Math.floor(Math.random() * amigos.length);
  const escolhido = amigos[index];
  renderResultado(escolhido);
}

// ---- Manipuladores auxiliares ----
// Remoção via delegação de eventos (botão "Remover" dentro da lista)
lista.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-index]');
  if (!btn) return;

  const i = Number(btn.dataset.index);
  amigos.splice(i, 1);
  renderLista();

  if (amigos.length === 0) {
    resultado.innerHTML = ''; // limpa o resultado se a lista esvaziar
  }
});

// Enter para adicionar rapidamente
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    adicionarAmigo();
  }
});

// Expondo as funções globais (usadas no onclick do HTML)
window.adicionarAmigo = adicionarAmigo;
window.sortearAmigo = sortearAmigo;

// Primeira renderização
renderLista();
