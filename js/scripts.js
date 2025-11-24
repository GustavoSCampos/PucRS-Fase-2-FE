
// scripts.js - funções JavaScript para WebPet (Fase 2)
// Comentários explicam a finalidade de cada função

// Exibe uma mensagem com a data atual no elemento com id 'welcome-msg'
function showWelcomeDate() {
  const el = document.getElementById('welcome-msg');
  if (!el) return;
  const now = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  el.textContent = 'Bem-vindo! Hoje é ' + now.toLocaleDateString('pt-BR', options) + '.';
}

// Validação simples do formulário de cadastro usando constraint validation API
function validateCadastroForm(event) {
  const form = document.getElementById('cadastro-form');
  if (!form) return;
  // Exemplo: validação de CPF (apenas formato basico: 11 dígitos)
  const cpf = form.cpf.value.replace(/\D/g, '');
  if (cpf.length !== 11) {
    alert('Por favor, insira um CPF válido com 11 dígitos.');
    form.cpf.focus();
    event.preventDefault();
    return false;
  }
  // Validação de telefone (mínimo simples)
  const tel = form.telefone.value.replace(/\D/g, '');
  if (tel.length < 10) {
    alert('Por favor, insira um telefone válido.');
    form.telefone.focus();
    event.preventDefault();
    return false;
  }
  // Verifica se a data e hora do agendamento estão preenchidas quando serviço selecionado
  const servico = form.servico.value;
  if (servico && servico !== '') {
    if (!form.data_agendamento.value || !form.horario_agendamento.value) {
      alert('Por favor, selecione data e horário para o agendamento.');
      event.preventDefault();
      return false;
    }
  }
  // Se chegou aqui, permite o envio (neste projeto não há backend, então apenas previne envio real)
  alert('Formulário validado com sucesso! (Envio simulado)');
  event.preventDefault(); // prevenir envio real já que não há backend
  return true;
}

// Máscaras simples para telefone e CPF
function maskInput(o, type) {
  let v = o.value.replace(/\D/g, '');
  if (type === 'cpf') {
    v = v.slice(0,11);
    v = v.replace(/(\d{3})(\d)/, '$1.$2');
    v = v.replace(/(\d{3})(\d)/, '$1.$2');
    v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  } else if (type === 'tel') {
    v = v.slice(0,11);
    v = v.replace(/(\d{2})(\d)/, '($1) $2');
    v = v.replace(/(\d{5})(\d)/, '$1-$2');
  }
  o.value = v;
}

// Inicialização ao carregar a página
document.addEventListener('DOMContentLoaded', function() {
  showWelcomeDate();
  const form = document.getElementById('cadastro-form');
  if (form) form.addEventListener('submit', validateCadastroForm);
});
