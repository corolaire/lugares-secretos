const listaLugares = document.getElementById('listaLugares');
const form = document.getElementById('lugarForm');
const input = document.getElementById('nombreLugar');

// Función para mostrar los lugares
function mostrarLugares(lugares) {
    listaLugares.innerHTML = '';
    lugares.forEach(lugar => {
        const li = document.createElement('li');
        li.textContent = lugar.nombre;
        listaLugares.appendChild(li);
    });
}

// Cargar los lugares al inicio
async function cargarLugares() {
    try {
        const res = await fetch('/api/lugares/');
        if (!res.ok) throw new Error(`Error en la solicitud: ${res.status}`);
        const data = await res.json();
        mostrarLugares(data);
    } catch (error) {
        console.error("No se pudieron cargar los lugares:", error);
        alert("Error al cargar los lugares. Revisa la consola para más detalles.");
    }
}

// Agregar nuevo lugar
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nombre = input.value.trim();
    if (!nombre) return;

    try {
        const res = await fetch('/api/lugares/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': CSRF_TOKEN
            },
            body: JSON.stringify({ nombre })
        });

        if (res.ok) {
            input.value = '';
            cargarLugares();
        } else {
            const errorData = await res.json();
            alert('Error al agregar el lugar: ' + (errorData.detail || 'Revisa la consola.'));
        }
    } catch (error) {
        console.error(error);
        alert('Error al agregar el lugar. Revisa la consola.');
    }
});

// Inicializar la lista al cargar la página
cargarLugares();
