// Seleccionamos todos los elementos del formulario
const npsRating = document.querySelectorAll('input[name="nps-rating"]');
const redesCheckboxes = document.querySelectorAll('input[name="medio"]');
const gustosCheckboxes = document.querySelectorAll('input[name="gustos"]');
const mejorasCheckboxes = document.querySelectorAll('input[name="mejoras"]');

const otroMedioCheckbox = document.querySelector('#otroMedio');
const otroMedioTexto = document.querySelector('#otro-medio-texto');
const otroGustosCheckbox = document.querySelector('#otroGustosCheckbox');
const otroGustosTexto = document.querySelector('#otro-servicio-texto');
const otroMejoraCheckbox = document.querySelector('#otroMejoraCheckbox');
const otroMejoraTexto = document.querySelector('#otro-mejora-texto');

const recomendacion = document.querySelector('#recomendacion-texto');
const admisionista = document.querySelector("#admisionistaSelectInput");

// Elementos de la interfaz
const buscarBtn = document.getElementById("buscarBtn");
const numeroDocumentoInput = document.getElementById("numeroDocumento");
const resultadoDiv = document.getElementById("resultado");
const satisfactionSurveyForm = document.querySelector('#satisfaction-survey-form');
const pregunta3A = document.getElementById("pregunta3A");
const calificacionMedicoSection = document.getElementById("calificacionMedico");
const preguntaMejoras = document.getElementById("pregunta4");

const imagenModalInsalud = document.getElementById("imagenModalInsalud");
const imagenModalInsalud_img = document.querySelector(".imagenModalInsalud");


// Objeto para almacenar los datos del formulario.
const dataSend = {
    numeroDocumento: '',
    npsRating: null,
    redes: [],
    gustos: [],
    mejoras: [],
    calificaciones: [],
    comentarioAdicional: '',
    admisionista: admisionista.value,
    id_especialidad: 1,
}

// Inicialización de la UI y lógica para los campos "Otra"
function initializeFormState() {
    otroMedioTexto.disabled = true;
    otroGustosTexto.disabled = true;
    otroMejoraTexto.disabled = true;


    pregunta3A.style.display = "none";
    calificacionMedicoSection.style.display = "none";
    preguntaMejoras.style.display = "block";
    resetearPrimeraPregunta();
    resetearFormulario();
    actualizarNumerosPreguntas();
}

initializeFormState();

// Lógica para habilitar/deshabilitar los campos de texto "Otra"
otroMedioCheckbox.addEventListener('change', () => {
    otroMedioTexto.disabled = !otroMedioCheckbox.checked;
    if (!otroMedioCheckbox.checked) {
        otroMedioTexto.value = '';
        actualizarCheckboxData(); // Refresca los datos para eliminar el valor si el checkbox se desmarca
    } else {
        otroMedioTexto.focus();
    }
});

otroGustosCheckbox.addEventListener('change', () => {
    otroGustosTexto.disabled = !otroGustosCheckbox.checked;
    if (!otroGustosCheckbox.checked) {
        otroGustosTexto.value = '';
        actualizarCheckboxData();
    } else {
        otroGustosTexto.focus();
    }
});

otroMejoraCheckbox.addEventListener('change', () => {
    otroMejoraTexto.disabled = !otroMejoraCheckbox.checked;
    if (!otroMejoraCheckbox.checked) {
        otroMejoraTexto.value = '';
        actualizarCheckboxData();
    } else {
        otroMejoraTexto.focus();
    }
});

// Lógica para mostrar/ocultar las preguntas 3A y 4
npsRating.forEach((radio) => {
    radio.addEventListener("change", () => {
        const valorSeleccionado = radio.value;
        const seDebeMostrarPregunta3A = (valorSeleccionado === "4" || valorSeleccionado === "5");

        if (seDebeMostrarPregunta3A) {
            pregunta3A.style.display = "block";
            preguntaMejoras.style.display = "none";
            document.querySelectorAll('input[name="mejoras"]').forEach(cb => cb.checked = false);
            otroMejoraTexto.value = '';
            otroMejoraCheckbox.checked = false;
            otroMejoraTexto.disabled = true;
            dataSend.mejoras = [];
        } else {
            pregunta3A.style.display = "none";
            preguntaMejoras.style.display = "block";
            document.querySelectorAll('input[name="gustos"]').forEach(cb => cb.checked = false);
            otroGustosTexto.value = '';
            otroGustosCheckbox.checked = false;
            otroGustosTexto.disabled = true;
            dataSend.gustos = [];
        }

        dataSend.npsRating = valorSeleccionado;
        actualizarNumerosPreguntas();
    });
});

// Función para buscar médico por DNI (consulta FETCH)
buscarBtn.addEventListener("click", async () => {
    const dni = numeroDocumentoInput.value.trim();

    if (dni.trim() === "" || dni.trim() === 0) {
        resultadoDiv.innerHTML = `<p class="text-red-600 font-semibold mt-4">Por favor, ingrese un número de documento.</p>`;
        return;
    }

    try {
        const response = await fetch(`http://localhost:8000/api/v1/encuesta/satisfaccion/jesus/maria/${dni}`);
        if (!response.ok) throw new Error(`Error en la petición: ${response.status}`);
        const data = await response.json();

        if (data.data.length > 0) {
            calificacionMedicoSection.style.display = "block";
            const calificacionesHTML = data.data
                .filter(item => item.trabajador !== null && item.rol !== null)
                .map((item, index) => {
                    const procedimientos = item.procedimiento.split(', ').map(proc => `<li>${proc.trim()}</li>`).join('');
                    return `
                    <style>
                        #rating-medico-${index}-1:checked + .rating-label, #rating-1:checked + .rating-label { background-color: #fca5a5; }
                        #rating-medico-${index}-2:checked + .rating-label, #rating-2:checked + .rating-label { background-color: #fcd34d; }
                        #rating-medico-${index}-3:checked + .rating-label, #rating-3:checked + .rating-label { background-color: #fde047; }
                        #rating-medico-${index}-4:checked + .rating-label, #rating-4:checked + .rating-label { background-color: #d9f991; }
                        #rating-medico-${index}-5:checked + .rating-label, #rating-5:checked + .rating-label { background-color: #86efac; }
                    </style>
                    <div class="flex flex-row p-4 mb-4 bg-white rounded-lg shadow-md items-start">
                        <div class="flex flex-col items-center mr-6" style="min-width: 150px; max-width: 150px;">
                            <img src="img/placeholder-doctor.jpg" alt="Foto del Dr. ${item.trabajador}" class="w-30 h-30 rounded-sm mb-2 border-gray-200"/>
                            <div class="w-full text-center overflow-hidden whitespace-nowrap text-ellipsis" style="max-width: 150px;">
                                <p class="text-base font-bold text-green-800" title="${item.trabajador}">${item.trabajador}</p>
                            </div>
                            <div class="w-full text-center overflow-hidden whitespace-nowrap text-ellipsis" style="max-width: 150px;">
                                <p class="text-sm font-semibold text-blue-600" title="${item.rol}">${item.rol}</p>
                            </div>
                        </div>
                        <div class="flex-1">
                            <legend class="font-bold text-lg mb-1">¿Qué te pareció su atención? </legend>
                            <p class="font-semibold text-gray-700 text-sm">(Procedimiento(s) realizado(s))</p>
                            <div class="procedimientos-realizados-container mb-4 w-full">
                                <ul class="list-disc list-inside text-sm text-gray-600">
                                   <div class="overflow-hidden whitespace-nowrap text-ellipsis" title="${item.procedimiento}">
                                        ${procedimientos}
                                   </div>
                                </ul>
                            </div>
                            <div class="rating-group flex justify-between mt-2">
                                <div class="rating-option">
                                    <input type="radio" id="rating-medico-${index}-1" name="nps-rating-medico-${index}" value="1" data-id_trabajador="${item.id_trabajador}"/>
                                <label for="rating-medico-${index}-1" class="rating-label">
                                    <img src="img/1.png" alt="Muy insatisfecho" class="face_medico"/>
                                </label>
                                </div>
                                <div class="rating-option">
                                    <input type="radio" id="rating-medico-${index}-2" name="nps-rating-medico-${index}" value="2" data-id_trabajador="${item.id_trabajador}"/>
                                    <label for="rating-medico-${index}-2" class="rating-label">
                                        <img src="img/2.png" alt="Insatisfecho" class="face_medico"/>
                                    </label>
                                </div>
                                <div class="rating-option">
                                    <input type="radio" id="rating-medico-${index}-3" name="nps-rating-medico-${index}" value="3" data-id_trabajador="${item.id_trabajador}"/>
                                    <label for="rating-medico-${index}-3" class="rating-label">
                                        <img src="img/3.png" alt="Neutral" class="face_medico"/>
                                    </label>
                                </div>
                                <div class="rating-option">
                                    <input type="radio" id="rating-medico-${index}-4" name="nps-rating-medico-${index}" value="4" data-id_trabajador="${item.id_trabajador}"/>
                                    <label for="rating-medico-${index}-4" class="rating-label">
                                        <img src="img/4.png" alt="Satisfecho" class="face_medico"/>
                                    </label>
                                </div>
                                <div class="rating-option">
                                    <input type="radio" id="rating-medico-${index}-5" name="nps-rating-medico-${index}" value="5" data-id_trabajador="${item.id_trabajador}"/>
                                    <label for="rating-medico-${index}-5" class="rating-label">
                                        <img src="img/5.png" alt="Muy feliz" class="face_medico"/>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>`;
                }).join("");
            resultadoDiv.innerHTML = calificacionesHTML;

            document.querySelectorAll('input[name^="nps-rating-medico-"]').forEach(input => {
                input.addEventListener('change', capturarCalificacionMedico);
            });

            dataSend.calificaciones = [];
            actualizarNumerosPreguntas();
        } else {
            calificacionMedicoSection.style.display = "none";
            resultadoDiv.innerHTML = `<p class="text-red-600 font-semibold mt-4">No se encontraron datos para este documento.</p>`;
            resetearCalificacionMedico();
            actualizarNumerosPreguntas();
        }
    } catch (error) {
        calificacionMedicoSection.style.display = "none";
        console.error("Error al obtener los datos:", error);
        resultadoDiv.innerHTML = `<p class="text-red-600 font-semibold mt-4">Error al obtener los datos. Intente de nuevo.</p>`;
    }
});

// Prevenir que se escriban letras en el DNI
numeroDocumentoInput.addEventListener("input", function (e) {
    let valor = e.target.value;
    const newValue = valor.replace(/[^0-9]/g, ""); // Mantiene solo números
    e.target.value = newValue;
    // Lógica para buscar automáticamente cuando el DNI tiene 8 dígitos
    if (newValue.length === 8) {
        // Dispara la función de búsqueda simulando un clic en el botón
        buscarBtn.click();
    }
});

// Eventos capturando los valores de cada pregunta
numeroDocumentoInput.addEventListener('input', (e) => dataSend.numeroDocumento = e.target.value);
admisionista.addEventListener('change', (e) => dataSend.admisionista = e.target.value);

// >>>>> LÓGICA DE CAPTURA DE CHECKBOXES CORREGIDA <<<<<
function actualizarCheckboxData() {
    // Redes
    dataSend.redes = Array.from(redesCheckboxes)
        .filter(input => input.checked && input.id !== 'otroMedio')
        .map(input => input.value);
    if (otroMedioCheckbox.checked && otroMedioTexto.value.trim() !== '') {
        dataSend.redes.push(otroMedioTexto.value.trim());
    }

    // Gustos
    dataSend.gustos = Array.from(gustosCheckboxes)
        .filter(input => input.checked && input.id !== 'otroGustosCheckbox')
        .map(input => input.value);
    if (otroGustosCheckbox.checked && otroGustosTexto.value.trim() !== '') {
        dataSend.gustos.push(otroGustosTexto.value.trim());
    }

    // Mejoras
    dataSend.mejoras = Array.from(mejorasCheckboxes)
        .filter(input => input.checked && input.id !== 'otroMejoraCheckbox')
        .map(input => input.value);
    if (otroMejoraCheckbox.checked && otroMejoraTexto.value.trim() !== '') {
        dataSend.mejoras.push(otroMejoraTexto.value.trim());
    }
}

// Event listeners para los checkboxes y campos de texto de "Otra"
redesCheckboxes.forEach(i => i.addEventListener('change', actualizarCheckboxData));
gustosCheckboxes.forEach(g => g.addEventListener('change', actualizarCheckboxData));
mejorasCheckboxes.forEach(m => m.addEventListener('change', actualizarCheckboxData));
otroMedioTexto.addEventListener('input', actualizarCheckboxData);
otroGustosTexto.addEventListener('input', actualizarCheckboxData);
otroMejoraTexto.addEventListener('input', actualizarCheckboxData);

// Event listener para el campo de texto de recomendación
recomendacion.addEventListener('input', (e) => dataSend.comentarioAdicional = e.target.value);

// Botón de enviar datos a la API
satisfactionSurveyForm.addEventListener('submit', enviarFormulario);

async function enviarFormulario(e) {
    e.preventDefault();

    // Validaciones básicas antes de enviar
    if (dataSend.numeroDocumento.trim() === '') {
        alert('Por favor, ingrese el número de documento.');
        return;
    }
    if (dataSend.npsRating === null) {
        alert('Por favor, califique su experiencia general.');
        return;
    }
    if (calificacionMedicoSection.style.display !== 'none' && dataSend.calificaciones.length === 0) {
        alert('Por favor, califique la atención de los médicos.');
        return;
    }
    if (dataSend.admisionista.trim() === '') {
        alert('Por favor, seleccione el admisionista.');
        console.log(dataSend.admisionista)
        console.log(dataSend.admisionista);
        return;
    }

    // if (dataSend.admisionista === '') {
    //     dataSend.admisionista = 'Melanny Torrico';
    //     console.log(dataSend.admisionista);
    //     return
    // }

    //console.log("Enviando datos:", dataSend);

    try {
        const respuesta = await fetch('http://localhost:8000/api/v1/encuesta/satisfaccion/jesus/maria/test', {
            method: 'POST',
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(dataSend)
        });

        if (respuesta.ok) {
            console.log('Formulario enviado correctamente');
            // ✅ Lógica modificada: Mostrar el modal solo si el rating es 4 o 5
            if (dataSend.npsRating === '4' || dataSend.npsRating === '5') {
                window.open('./img/insalud_image.png', '_blank'); // Abre la imagen en una nueva pestaña
                alert('¡Gracias por su opinión!'); // Mensaje de agradecimiento
                // mostrarModal();
            } else {
                alert('¡Gracias por su opinión!'); // Mensaje de agradecimiento si no se muestra el modal
                resetearFormulario();
            }
            resetearFormulario();
        } else {
            const errorData = await respuesta.json();
            console.error("Error del servidor:", errorData);
            throw new Error(errorData.message || 'Error al enviar el formulario');
        }
    } catch (e) {
        console.error('Error al enviar el formulario:', e);
        alert(`Ocurrió un error al enviar la encuesta: ${e.message}`);
    }
}

function actualizarNumerosPreguntas() {
    const fieldsets = Array.from(document.querySelectorAll("fieldset")).filter(fs => fs.style.display !== "none");
    let contador = 1;
    fieldsets.forEach((fieldset) => {
        const legend = fieldset.querySelector("legend.section-title");
        if (!legend || legend.textContent.trim().startsWith('Información del Paciente')) return;
        let innerHtml = legend.innerHTML;
        const innerHtmlSinNumero = innerHtml.replace(/^\d+\.\s*/, "").replace(/<strong>Gracias por su visita👋<\/strong>\s*/, "");
        if (legend.id === "comentarios-adicionales") {
            legend.innerHTML = `${contador}. <strong>Gracias por su visita👋</strong>¿Tienes alguna recomendación o comentario adicional?`;
        } else {
            legend.innerHTML = `${contador}. ${innerHtmlSinNumero}`;
        }
        contador++;
    });
}

function resetearPrimeraPregunta() {
    document.querySelectorAll('input[name="nps-rating"]').forEach(radio => radio.checked = false);
}

function resetearCalificacionMedico() {
    document.querySelectorAll('input[name^="nps-rating-medico-"]').forEach(radio => radio.checked = false);
}

function resetearFormulario() {
    satisfactionSurveyForm.reset();
    dataSend.numeroDocumento = '';
    dataSend.npsRating = null;
    dataSend.redes = [];
    dataSend.gustos = [];
    dataSend.mejoras = [];
    dataSend.calificaciones = [];
    dataSend.comentarioAdicional = '';

    pregunta3A.style.display = "none";
    calificacionMedicoSection.style.display = "none";
    resultadoDiv.innerHTML = "";
    // Aseguramos que los campos de texto "Otra" se deshabiliten y limpien
    otroMedioTexto.disabled = true;
    otroGustosTexto.disabled = true;
    otroMejoraTexto.disabled = true;
}

function capturarCalificacionMedico(e) {
    const id_trabajador = e.target.dataset.id_trabajador;
    const valor = e.target.value;
    const calificacionExistente = dataSend.calificaciones.find(c => c.id_trabajador == id_trabajador);
    if (calificacionExistente) {
        calificacionExistente.calificacion = valor;
    } else {
        dataSend.calificaciones.push({id_trabajador: id_trabajador, calificacion: valor});
    }
}

function mostrarModal() {
    imagenModalInsalud.classList.remove('hidden');
    imagenModalInsalud_img.classList.remove('animate__fadeOut');
    imagenModalInsalud_img.classList.add('animate__fadeIn');
}

function mostrarModal() {
    imagenModalInsalud.classList.remove('hidden');
    imagenModalInsalud_img.classList.remove('animate__fadeOut');
    imagenModalInsalud_img.classList.add('animate__fadeIn');
}

function ocultarModal() {
    imagenModalInsalud_img.classList.remove('animate__fadeIn');
    imagenModalInsalud_img.classList.add('animate__fadeOut');
    setTimeout(() => {
        imagenModalInsalud.classList.add('hidden');
        imagenModalInsalud_img.classList.remove('animate__fadeOut');
        resetearFormulario();
    }, 1000);
}

imagenModalInsalud.addEventListener('click', (e) => {
    if (e.target === imagenModalInsalud) {
        ocultarModal();
    }
});