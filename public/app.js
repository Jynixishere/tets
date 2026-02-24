const starterMessages = {
  general: [
    { author: 'Codex', text: 'Welcome to #general. This is a Discord-inspired desktop mockup.' },
    { author: 'Designer', text: 'Install this on Windows from Edge/Chrome to run it as an app.' },
  ],
  showcase: [
    { author: 'Designer', text: 'Post your latest UI experiments here.' },
  ],
  support: [
    { author: 'Tester', text: 'Need help? Ask in this channel.' },
  ],
};

const state = {
  activeChannel: 'general',
  messages: structuredClone(starterMessages),
};

const channelTitle = document.getElementById('channelTitle');
const messageList = document.getElementById('messageList');
const composer = document.getElementById('composer');
const messageInput = document.getElementById('messageInput');
const installBtn = document.getElementById('installBtn');

let deferredInstallPrompt = null;

const renderMessages = () => {
  messageList.innerHTML = '';

  state.messages[state.activeChannel].forEach((message) => {
    const row = document.createElement('article');
    row.className = 'message';
    row.innerHTML = `
      <div class="avatar">${message.author[0]}</div>
      <div>
        <strong>${message.author}</strong>
        <p>${message.text}</p>
      </div>
    `;
    messageList.appendChild(row);
  });

  messageList.scrollTop = messageList.scrollHeight;
};

const setChannel = (channelId) => {
  state.activeChannel = channelId;
  channelTitle.textContent = `# ${channelId}`;
  messageInput.placeholder = `Message #${channelId}`;
  document.querySelectorAll('.channel').forEach((button) => {
    button.classList.toggle('active', button.dataset.channel === channelId);
  });
  renderMessages();
};

document.querySelectorAll('.channel').forEach((button) => {
  button.addEventListener('click', () => setChannel(button.dataset.channel));
});

composer.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = messageInput.value.trim();
  if (!text) {
    return;
  }

  state.messages[state.activeChannel].push({ author: 'You', text });
  messageInput.value = '';
  renderMessages();
});

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installBtn.classList.remove('hidden');
});

installBtn.addEventListener('click', async () => {
  if (!deferredInstallPrompt) {
    return;
  }

  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  installBtn.classList.add('hidden');
});

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js');
}

setChannel('general');
