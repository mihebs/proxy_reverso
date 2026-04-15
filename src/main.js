document.querySelector('#app').innerHTML = `
  <h1>Frontend funcionando 🎉</h1>
  <button id="btn">Testar backend</button>
`;

document.getElementById('btn').addEventListener('click', async () => {
  const res = await fetch('/api');
  const data = await res.json();
  alert(data.mensagem);
});