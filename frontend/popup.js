const btn = document.getElementById('toggleBtn');
const statusText = document.getElementById('status');

// Verifica o estado atual ao abrir o popup
chrome.storage.local.get(['isCapturing'], (res) => {
  updateUI(res.isCapturing);
});

btn.addEventListener('click', () => {
  chrome.storage.local.get(['isCapturing'], (res) => {
    const newState = !res.isCapturing;
    chrome.storage.local.set({ isCapturing: newState });
    updateUI(newState);
  });
});

function updateUI(active) {
  statusText.innerText = `Status: ${active ? 'Ativado' : 'Desativado'}`;
  btn.innerText = active ? 'Desativar Captura' : 'Habilitar Captura';
}