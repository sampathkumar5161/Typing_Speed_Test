const typingArea = document.querySelector('.typing-area');
typingArea.textContent = 'Start typing here...';
async function fetchText() {
  try{
    const response = await fetch("https://en.wikipedia.org/api/rest_v1/page/random/summary");
    const data = await response.json();
    typingArea.textContent = data.extract;
  } catch (error) {
    console.error('Error fetching text:', error);
  }

  }
  fetchText();