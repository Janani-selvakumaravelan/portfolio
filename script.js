// Dark Mode Toggle
const body = document.body;
const toggleButton = document.createElement('button');
toggleButton.textContent = 'Toggle Dark Mode';
toggleButton.style.position = 'fixed';
toggleButton.style.top = '20px';
toggleButton.style.right = '20px';
toggleButton.style.padding = '10px';
toggleButton.style.border = 'none';
toggleButton.style.backgroundColor = '#333';
toggleButton.style.color = 'white';
toggleButton.style.cursor = 'pointer';
document.body.appendChild(toggleButton);

toggleButton.addEventListener('click', () => {
  body.classList.toggle('dark');
  if (body.classList.contains('dark')) {
    body.style.background = '#121212';
    body.style.color = 'white';
    document.querySelectorAll('.project').forEach(p => {
      p.style.background = '#1e1e1e';
    });
  } else {
    body.style.background = '#f4f4f4';
    body.style.color = '#333';
    document.querySelectorAll('.project').forEach(p => {
      p.style.background = '#f8f9fa';
    });
  }
});
