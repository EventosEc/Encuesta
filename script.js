document.getElementById('encuestaForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita que la página se recargue

    const form = event.target;
    const formData = new FormData(form);
    const codigo = generarCodigoDescuento();
    
    // Añadimos el código al envío para que quede registrado en tu base de datos
    formData.append('codigo_descuento', codigo);

    // Feedback visual en el botón
    const btn = form.querySelector('button');
    btn.innerText = "Enviando...";
    btn.disabled = true;

    // URL de tu Google Apps Script (la obtendrás en el paso 2)
    const scriptURL = 'https://script.google.com/macros/s/AKfycbxyJWLwPrkWvlTC1WUIcpPrXKKH_wfCgah9qwWoSIk-TqqFswQgTqoywtNZotFOicohtQ/exec';

    fetch(scriptURL, { 
        method: 'POST', 
        mode: 'no-cors', // Importante para evitar errores de CORS
        body: new URLSearchParams(formData) // Convierte los datos a un formato compatible
    })
        .then(response => {
            enviarEncuesta(codigo);
        })
        .catch(error => {
            console.error('Error!', error.message);
            alert('Error al enviar. Verifica tu conexión.');
            btn.innerText = "Enviar Encuesta";
            btn.disabled = false;
        });
});

function generarCodigoDescuento() {
    const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let codigo = 'EC-';
    for (let i = 0; i < 6; i++) {
        codigo += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
    }
    return codigo;
}

function enviarEncuesta(codigo) {
    const form = document.getElementById('encuestaForm');
    
    // Ocultar el formulario y mostrar un mensaje de éxito
    form.innerHTML = `
        <div class="success-message">
            <p>¡Muchas gracias! Tu encuesta ha sido enviada con éxito.</p>
            <p>Tu código de descuento exclusivo del 20% es:</p>
            <div class="discount-code">${codigo}</div>
            <p>Toma una captura de pantalla o guarda este código y preséntalo en tu próximo envío.</p>
            <div class="disclaimer-box">* El descuento del 20% será válido con encomiendas a pesos mayores a 20kg de oficina a oficina.</div>
            <p style="margin-top: 20px; font-weight: normal;">Gracias por su tiempo. Su opinión nos ayuda a mejorar y brindarle un mejor servicio.</p>
        </div>
    `;
}