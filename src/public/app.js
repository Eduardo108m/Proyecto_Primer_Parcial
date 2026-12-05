/* global document, fetch */
const form = document.getElementById('form-producto');
const lista = document.getElementById('lista-productos');
const msg = document.getElementById('mensaje');
const soloBajo = document.getElementById('solo-bajo');
const umbralInput = document.getElementById('umbral');

async function cargarProductos() {
  msg.textContent = '';
  const url = soloBajo.checked
    ? `/productos/stock-bajo?umbral=${encodeURIComponent(umbralInput.value)}`
    : '/productos';
  const res = await fetch(url);
  const data = await res.json();
  if (!res.ok) { msg.textContent = data.error || 'Error al consultar'; return; }
  lista.innerHTML = data.map((p) => `<li><span>${p.nombre}</span><strong>Stock: ${p.stock}</strong></li>`).join('');
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  msg.textContent = '';
  const nombre = document.getElementById('nombre').value;
  const stock = Number(document.getElementById('stock').value);
  const res = await fetch('/productos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nombre, stock }),
  });
  const data = await res.json();
  if (!res.ok) { msg.textContent = data.error || 'Error al registrar'; return; }
  form.reset();
  await cargarProductos();
});

document.getElementById('btn-consultar').addEventListener('click', cargarProductos);
cargarProductos();
