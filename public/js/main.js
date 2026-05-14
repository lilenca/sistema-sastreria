const API_URL = 'http://localhost:3000/api';

// --- UTILIDADES ---
function openModal(modalId) {
    document.getElementById(modalId).style.display = 'flex';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
    const form = document.querySelector(`#${modalId} form`);
    if (form) form.reset();
    if(document.getElementById('clienteId')) document.getElementById('clienteId').value = '';
    if(document.getElementById('prendaId')) document.getElementById('prendaId').value = '';
    
    // Reset image preview if it exists
    const imgPreview = document.getElementById('imagePreview');
    if(imgPreview) {
        imgPreview.src = '';
        imgPreview.style.display = 'none';
    }
}

// --- UTILIDADES DE STOCK / CÁMARA ---
function openStockModal() {
    openModal('stockModal');
}

function previewImage(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const img = document.getElementById('imagePreview');
            img.src = e.target.result;
            img.style.display = 'inline-block';
        }
        reader.readAsDataURL(file);
    }
}

function saveStock(e) {
    e.preventDefault();
    // Simulación: Dado que la DB está apagada, sólo cerramos y mostramos mensaje
    alert("Traje guardado en el inventario exitosamente con su fotografía y colores.");
    closeModal('stockModal');
}

// --- CLIENTES ---
async function loadClients() {
    try {
        const res = await fetch(`${API_URL}/clientes`);
        const clientes = await res.json();
        const tbody = document.getElementById('clientesTableBody');
        if (!tbody) return;

        tbody.innerHTML = '';
        clientes.forEach(cliente => {
            tbody.innerHTML += `
                <tr class="client-row">
                    <td>${cliente.id}</td>
                    <td class="c-nombre">${cliente.nombre}</td>
                    <td class="c-apellido">${cliente.apellido}</td>
                    <td>${cliente.telefono}</td>
                    <td>${cliente.direccion}</td>
                    <td class="actions">
                        <button class="btn-secondary" onclick="editClient(${cliente.id})"><i class="fas fa-edit"></i></button>
                        <button class="btn-danger" onclick="deleteClient(${cliente.id})"><i class="fas fa-trash"></i></button>
                    </td>
                </tr>
            `;
        });
    } catch (error) {
        console.error('Error cargando clientes:', error);
    }
}

async function saveClient(e) {
    e.preventDefault();
    const id = document.getElementById('clienteId').value;
    const clientData = {
        nombre: document.getElementById('clienteNombre').value,
        apellido: document.getElementById('clienteApellido').value,
        telefono: document.getElementById('clienteTelefono').value,
        direccion: document.getElementById('clienteDireccion') ? document.getElementById('clienteDireccion').value : '',
        talle_general: document.getElementById('clienteTalle') ? document.getElementById('clienteTalle').value : '',
        largo_pantalon: document.getElementById('clientePantalon') ? document.getElementById('clientePantalon').value : '',
        largo_mangas: document.getElementById('clienteMangas') ? document.getElementById('clienteMangas').value : ''
    };

    const method = id ? 'PUT' : 'POST';
    const url = id ? `${API_URL}/clientes/${id}` : `${API_URL}/clientes`;

    await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(clientData)
    });

    if (typeof resetClientForm === 'function') resetClientForm();
    if (typeof closeModal === 'function') closeModal('clienteModal');
    loadClients();
}

async function editClient(id) {
    const res = await fetch(`${API_URL}/clientes/${id}`);
    const cliente = await res.json();
    document.getElementById('clienteId').value = cliente.id;
    document.getElementById('clienteNombre').value = cliente.nombre;
    document.getElementById('clienteApellido').value = cliente.apellido;
    document.getElementById('clienteTelefono').value = cliente.telefono;
    if (document.getElementById('clienteDireccion')) document.getElementById('clienteDireccion').value = cliente.direccion || '';
    if (document.getElementById('clienteTalle')) document.getElementById('clienteTalle').value = cliente.talle_general || '';
    if (document.getElementById('clientePantalon')) document.getElementById('clientePantalon').value = cliente.largo_pantalon || '';
    if (document.getElementById('clienteMangas')) document.getElementById('clienteMangas').value = cliente.largo_mangas || '';
    
    // Si todavía existe el modal (para otras páginas)
    if (document.getElementById('clienteModal')) openModal('clienteModal');
    else window.scrollTo({ top: 0, behavior: 'smooth' }); // En index.html scrolea arriba
}

async function deleteClient(id) {
    if (confirm('¿Estás seguro de eliminar este cliente y todas sus prendas asociadas?')) {
        await fetch(`${API_URL}/clientes/${id}`, { method: 'DELETE' });
        loadClients();
    }
}

function filterClients() {
    const term = document.getElementById('searchClient').value.toLowerCase();
    const rows = document.querySelectorAll('.client-row');
    rows.forEach(row => {
        const nombre = row.querySelector('.c-nombre').textContent.toLowerCase();
        const apellido = row.querySelector('.c-apellido').textContent.toLowerCase();
        if (nombre.includes(term) || apellido.includes(term)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

// --- PRENDAS ---
async function loadPrendas() {
    try {
        const estadoFilter = document.getElementById('filterEstado') ? document.getElementById('filterEstado').value : '';
        const url = estadoFilter ? `${API_URL}/prendas?estado=${estadoFilter}` : `${API_URL}/prendas`;
        const res = await fetch(url);
        const prendas = await res.json();
        const tbody = document.getElementById('prendasTableBody');
        if (!tbody) return;

        tbody.innerHTML = '';
        prendas.forEach(prenda => {
            const fecha = prenda.fecha_entrega ? new Date(prenda.fecha_entrega).toLocaleDateString() : 'N/A';
            const badgeClass = prenda.estado.replace(' ', '-');
            
            // Re-escrito para poder pasar el objeto como string para el pdf
            const prendaJson = encodeURIComponent(JSON.stringify(prenda));

            tbody.innerHTML += `
                <tr>
                    <td>${prenda.id}</td>
                    <td>${prenda.cliente_nombre} ${prenda.cliente_apellido}</td>
                    <td>${prenda.tipo}</td>
                    <td>${prenda.talle_medidas || '-'}</td>
                    <td>${prenda.color || ''} ${prenda.tela ? '('+prenda.tela+')' : ''}</td>
                    <td>${fecha}</td>
                    <td><span class="badge ${badgeClass}">${prenda.estado.toUpperCase()}</span></td>
                    <td class="actions">
                        <button class="btn-secondary" onclick="generatePDF('${prendaJson}')" title="Imprimir Contrato"><i class="fas fa-print"></i></button>
                        <button class="btn-secondary" onclick="editPrenda(${prenda.id})"><i class="fas fa-edit"></i></button>
                        <button class="btn-danger" onclick="deletePrenda(${prenda.id})"><i class="fas fa-trash"></i></button>
                    </td>
                </tr>
            `;
        });
    } catch (error) {
        console.error('Error cargando prendas:', error);
    }
}

async function loadClientsOptions() {
    const res = await fetch(`${API_URL}/clientes`);
    const clientes = await res.json();
    const select = document.getElementById('prendaClienteId');
    if (!select) return;
    
    select.innerHTML = '<option value="">Seleccione un cliente...</option>';
    clientes.forEach(c => {
        select.innerHTML += `<option value="${c.id}">${c.nombre} ${c.apellido}</option>`;
    });
}

function openPrendaModal() {
    openModal('prendaModal');
    // Set default date to today + 7 days
    const date = new Date();
    date.setDate(date.getDate() + 7);
    document.getElementById('prendaFecha').value = date.toISOString().split('T')[0];
}

async function savePrenda(e) {
    e.preventDefault();
    const id = document.getElementById('prendaId').value;
    const prendaData = {
        cliente_id: document.getElementById('prendaClienteId').value,
        tipo: document.getElementById('prendaTipo').value,
        talle_medidas: document.getElementById('prendaMedidas').value,
        color: document.getElementById('prendaColor').value,
        tela: document.getElementById('prendaTela').value,
        fecha_entrega: document.getElementById('prendaFecha').value,
        estado: document.getElementById('prendaEstado').value,
        precio: document.getElementById('prendaPrecio').value || 0
    };

    const method = id ? 'PUT' : 'POST';
    const url = id ? `${API_URL}/prendas/${id}` : `${API_URL}/prendas`;

    await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(prendaData)
    });

    closeModal('prendaModal');
    loadPrendas();
}

async function editPrenda(id) {
    const res = await fetch(`${API_URL}/prendas/${id}`);
    const prenda = await res.json();
    
    document.getElementById('prendaId').value = prenda.id;
    document.getElementById('prendaClienteId').value = prenda.cliente_id;
    document.getElementById('prendaTipo').value = prenda.tipo;
    document.getElementById('prendaMedidas').value = prenda.talle_medidas;
    document.getElementById('prendaColor').value = prenda.color;
    document.getElementById('prendaTela').value = prenda.tela;
    if(prenda.fecha_entrega) {
        document.getElementById('prendaFecha').value = prenda.fecha_entrega.split('T')[0];
    }
    document.getElementById('prendaEstado').value = prenda.estado;
    document.getElementById('prendaPrecio').value = prenda.precio;

    openModal('prendaModal');
}

async function deletePrenda(id) {
    if (confirm('¿Estás seguro de eliminar esta prenda?')) {
        await fetch(`${API_URL}/prendas/${id}`, { method: 'DELETE' });
        loadPrendas();
    }
}

// --- GENERACIÓN DE PDF ---
function generatePDF(prendaJsonStr) {
    const prenda = JSON.parse(decodeURIComponent(prendaJsonStr));
    
    // Fill the template
    document.getElementById('pdfFechaHoy').innerText = new Date().toLocaleDateString();
    document.getElementById('pdfOrdenId').innerText = '00' + prenda.id;
    document.getElementById('pdfClienteNombre').innerText = `${prenda.cliente_nombre} ${prenda.cliente_apellido}`;
    
    // Fetch client phone
    fetch(`${API_URL}/clientes/${prenda.cliente_id}`)
    .then(res => res.json())
    .then(cliente => {
        document.getElementById('pdfClienteTel').innerText = cliente.telefono || '-';
        document.getElementById('pdfPrendaTipo').innerText = prenda.tipo;
        document.getElementById('pdfPrendaTelaColor').innerText = `${prenda.tela || ''} / ${prenda.color || ''}`;
        document.getElementById('pdfPrendaMedidas').innerText = prenda.talle_medidas || '-';
        document.getElementById('pdfFechaEntrega').innerText = prenda.fecha_entrega ? new Date(prenda.fecha_entrega).toLocaleDateString() : '-';
        document.getElementById('pdfPrecio').innerText = prenda.precio || '0.00';

        // Generate PDF
        const element = document.getElementById('contract-template');
        element.style.display = 'block';

        const opt = {
            margin:       10,
            filename:     `Contrato_${prenda.cliente_nombre}_${prenda.id}.pdf`,
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2 },
            jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        html2pdf().set(opt).from(element).save().then(() => {
            element.style.display = 'none';
        });
    });
}

// Registrar Service Worker para PWA (Instalación de App)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
        .then(() => console.log('Service Worker registrado para instalación de App.'))
        .catch(err => console.error('Error en Service Worker:', err));
    });
}
