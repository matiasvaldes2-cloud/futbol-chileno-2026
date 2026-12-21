document.getElementById('openGame').addEventListener('click', () => {
  if (typeof chrome !== 'undefined' && chrome.tabs && chrome.runtime) {
    chrome.tabs.create({ url: chrome.runtime.getURL('index.html') });
    window.close();
  } else {
    window.open('index.html', '_blank');
  }
});
