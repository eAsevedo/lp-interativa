// Animação de fade-in para as vantagens ao rolar a página
function revealOnScroll() {
  const vantagens = document.querySelectorAll('.vantagem');
  const triggerBottom = window.innerHeight * 0.85;
  vantagens.forEach(vantagem => {
    const boxTop = vantagem.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      vantagem.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('DOMContentLoaded', revealOnScroll);
document.getElementById('leadForm').addEventListener('submit', function(e) {
  e.preventDefault();
  // Simulação de envio de dados
  document.getElementById('successMsg').style.display = 'block';
  setTimeout(() => {
    document.getElementById('successMsg').style.display = 'none';
    document.getElementById('leadForm').reset();
  }, 3000);
});

// Inicia a simulação de conversa apenas quando a seção de relatos estiver em foco
function isElementInViewport(el) {
  if (!el) return false; // Verifica se o elemento existe
  const rect = el.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

function simulateChatOnFocus() {
  const relatosSection = document.querySelector('.relatos-section');
  if (!relatosSection) return; // Verifica se a seção existe

  let chatStarted = false;

  function checkAndStartChat() {
    if (isElementInViewport(relatosSection) && !chatStarted) {
      chatStarted = true;
      simulateChat();
    }
  }

  window.addEventListener('scroll', checkAndStartChat);
  window.addEventListener('DOMContentLoaded', checkAndStartChat);
}

function simulateChat() {
  const messages = [
    { type: 'in', name: 'Carlos', text: 'Fui atendido super rápido e a proteção valeu muito a pena!' },
    { type: 'out', name: 'Ana', text: 'Recomendo demais! Atendimento excelente e preço justo.' },
    { type: 'in', name: 'João', text: 'Tive um sinistro e resolveram tudo sem dor de cabeça. Muito obrigado!' }
  ];

  const chatContainer = document.querySelector('.whatsapp-chat');

  let index = 0;

  function showTypingIndicator() {
    const typingIndicator = document.createElement('div');
    typingIndicator.classList.add('msg', 'typing');
    typingIndicator.innerHTML = '<div class="bubble">Digitando...</div>';
    chatContainer.appendChild(typingIndicator);
    return typingIndicator;
  }

  function addMessage(message) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('msg', `msg-${message.type}`);
    msgDiv.innerHTML = `
      <img class="avatar" src="https://randomuser.me/api/portraits/${message.type === 'in' ? 'men' : 'women'}/${Math.floor(Math.random() * 50)}.jpg" alt="Avatar" />
      <div class="bubble">
        <span class="nome">${message.name}</span>
        <span class="texto">${message.text}</span>
      </div>
    `;
    chatContainer.appendChild(msgDiv);
  }

  function displayNextMessage() {
    if (index < messages.length) {
      const typingIndicator = showTypingIndicator();

      setTimeout(() => {
        chatContainer.removeChild(typingIndicator);
        addMessage(messages[index]);
        index++;
        setTimeout(displayNextMessage, 3000 + Math.random() * 1000); // Velocidade reduzida
      }, 2000);
    }
  }

  displayNextMessage();
}

simulateChatOnFocus();
