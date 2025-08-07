let botonSelected = "";
let botonAtenderSelected = "";
const botones = Array.from(document.querySelectorAll("[id^='boton-']"));

const btnEnviar = document.querySelector("#btn-enviar");
const botonSi = document.querySelector("#botonSi");
const botonNo = document.querySelector("#botonNo");
const procedimientoDiv = document.querySelector("#procedimiento");
const numeroDocumento = document.getElementById("numeroDocumento");
const pregunta3A = document.getElementById("pregunta3A");
const buscarBtn = document.getElementById("buscarBtn");
const numeroDocumentoInput = document.getElementById("numeroDocumento");
const resultadoDiv = document.getElementById("resultado");


pregunta3A.style.display = "none";
document.getElementById("calificacionMedico").style.display = "none";
resetearPrimeraPregunta(); //limpia el color de las caritas
resetearCalificacionMedico(); // limpia el color de las caritas del medico

const ratingOptions = document.querySelectorAll('input[name="nps-rating"]');

// En caso elija 3 o 5 aparece el formulario 3
ratingOptions.forEach((radio) => {
    radio.addEventListener("change", () => {
        const valorSeleccionado = radio.value;

        const seDebeMostrarPregunta3A = (valorSeleccionado === "4" || valorSeleccionado === "5");

        pregunta3A.style.display = seDebeMostrarPregunta3A ? "block" : "none";

        actualizarNumerosPreguntas(seDebeMostrarPregunta3A);
    });
});

//funcion para buscar médico por dni
buscarBtn.addEventListener("click", async () => {
    const dni = numeroDocumentoInput.value.trim();
    if (dni === "") {
        resultadoDiv.innerHTML = `
      <p class="text-red-600 font-semibold mt-4">Por favor, ingrese un número de documento.</p>
    `;
        procedimientoDiv.innerHTML= "";
        return;
    }

    resultadoDiv.innerHTML = `
    <span class="text-gray-500 italic mt-4 block">Cargando...</span>
  `;
    procedimientoDiv.innerHTML= "";
    try {
        const response = await fetch(
            `http://localhost:8000/api/v1/encuesta/satisfaccion/jesus/maria/${dni}`
        );

        if (!response.ok) {
            throw new Error(`Error en la petición: ${response.status}`);
        }

        const data = await response.json();

        if (data.data.length > 0) {
            document.getElementById("calificacionMedico").style.display = "block";

            resultadoDiv.innerHTML = data.data.map((item) => `
           <style>img{width: 150px; height: 200px;}</style>
           <div class="flex flex-col md:flex-row items-center mb-4 bg-white gap-1">
             <div class="flex flex-col items-center bg-white">
                  <img src="img/placeholder-doctor.jpg" alt="Foto del Dr. ${item.trabajador}" class="mb-1 border-gray-200 rounded-lg"/>

                  <div class="text-center mb-4">
                    <p class="text-xl font-bold text-green-800">Dr. ${item.trabajador}</p>
                    <p class="text-base font-semibold text-blue-600 mt-1">${item.rol}</p>
                  </div>
                  
                
                </div>
            </div>
            `
                )
                .join("");
            // Generamos el HTML para los procedimientos y lo insertamos en 'procedimientoDiv'
            const procedimientosHTML = data.data.map((item) => `
                <div class="procedimientos-realizados-container ml-5 align-top">
                    <legend class="font-bold text-xl">¿Qué te pareció mi atención?<span>*</span></legend>
                    <p class="font-semibold text-gray-700">Procedimiento realizado:</p>
                    <ul class="list-disc list-inside ">
                        <li class="text-xs">${item.procedimiento}</li>
                    </ul>
                </div>
            `).join("");

            procedimientoDiv.innerHTML = procedimientosHTML;
            resetearCalificacionMedico();
            actualizarNumerosPreguntas();
        } else {
            document.getElementById("calificacionMedico").style.display = "none";

            resultadoDiv.innerHTML = ``;
            procedimientoDiv.innerHTML= "";
            resetearCalificacionMedico();
            actualizarNumerosPreguntas();
        }
    } catch (error) {
        document.getElementById("calificacionMedico").style.display = "none";

        console.error("Error al obtener los datos:", error);
        resultadoDiv.innerHTML = `
       
      `;
        procedimientoDiv.innerHTML= "";
    }
});

botones.forEach((boton, index) => {
    boton.addEventListener("click", function () {
        // Remueve la clase de borde distintivo de todos los botones
        botones.forEach((btn) => btn.classList.remove("selected-button"));

        // Establece el índice del botón seleccionado
        botonSelected = index;

        // Agrega la clase de borde distintivo al botón seleccionado
        boton.classList.add("selected-button");
    });
});

//funcion para prevenir ingresar datos no váidos en el dni
numeroDocumento.addEventListener("input", function (e) {
    //previene escribir letras
    let valor = e.target.value;
    const newValue = valor.replace(/[^0-9]/g, "");
    e.target.value = newValue;
});

//funcion para enviar datos
document
    .getElementById("btn-enviar")
    .addEventListener("click", async function () {
        // Agrupación de selectores para optimizar
        const divNosConocio = document.querySelector(".divNosConocio");
        const divMejorarServicio = document.querySelector(".divMejorarServicio");
        const divMasGustoServicio = document.querySelector(".divMasGustoServicio");
        const otroMedio = document.querySelector("#otroMedio");
        const otroTextoMedio = document.querySelector("#otro-medio-texto").value;
        const numeroDocumentoValue = document.querySelector("#numeroDocumento").value;
        const otroTextoRecomendacion = document.querySelector("#recomendacion-texto").value;
        const admisionista = document.querySelector("#admisionistaSelectInput");

        // Lógica para obtener los valores de los checkboxes
        const getCheckedValues = (container) =>
            Array.from(container.querySelectorAll('input[type="checkbox"]:checked')).map(
                (checkbox) => checkbox.value
            );

        const selectedValuesNosConocio = getCheckedValues(divNosConocio);
        const selectedValuesMejorarServicio = getCheckedValues(divMejorarServicio);
        const selectedValuesMasGustoServicio = getCheckedValues(divMasGustoServicio);

        // Validaciones
        if (botonSelected === "") {
            alert("Debe responder la pregunta número 1");
            return;
        }
        if (selectedValuesNosConocio.length === 0) {
            alert("Debe responder la pregunta número 2");
            return;
        }
        if (selectedValuesMejorarServicio.length === 0) {
            alert("Debe responder la pregunta número 3");
            return;
        }
        if (selectedValuesMasGustoServicio.length === 0) {
            alert("Debe responder la pregunta número 4");
            return;
        }
        if (otroMedio.checked && otroTextoMedio.trim() === "") {
            alert("Debe comentarnos por cual otro medio nos conoció");
            return;
        }
        if (numeroDocumentoValue.trim() === "") {
            alert("Debe agregar el numero de documento");
            return;
        }
        if (botonAtenderSelected === "") {
            alert("Debe responder la pregunta número 6");
            return;
        }
        //Aquí empieza a tomar los valores
        // Creación del objeto de datos a enviar
        let dataSend = {
            primeraPregunta: {
                puntuacionRecomendacion: botonSelected,
            },
            segundaPregunta: {
                selectedValuesNosConocio,
                otroTexto: otroTextoMedio.trim(),
            },
            terceraPregunta: {
                selectedValuesMejorarServicio,
                otroTexto: "",
            },
            cuartaPregunta: {
                selectedValuesMasGustoServicio,
                otroTexto: "",
            },
            quitaPregunta: {
                otroTextoRecomendacion: otroTextoRecomendacion.trim(),
            },
            sextaPregunta: {
                optionAdmisionista: admisionista.value,
            },
            especialidad_id: 1,
            setptimaPregunta: {
                volerAtender: botonAtenderSelected,
            },
            numeroDocumento: numeroDocumentoValue,
        };

        console.log(dataSend)

        try {
            btnEnviar.setAttribute("disabled", "true");
            btnEnviar.style.opacity = "0.4";
            btnEnviar.style.cursor = "not-allowed";

            const response = await fetch(
                "http://localhost:8000/api/v1/encuesta/satisfaccion/jesus/maria",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(dataSend),
                }
            );

            if (response.ok) {
                alert("Encuesta enviada exitosamente");
                if (parseInt(botonSelected) >= 8) {
                    window.open("/insalud_image.png", "_blank");
                }
                window.location.reload();
            } else {
                const errorData = await response.json();
                console.error("Error del servidor:", errorData);
                alert(`Ocurrió un error al enviar la encuesta: ${errorData.message || response.statusText}`);
            }
        } catch (error) {
            console.error("Error fetching data:", error);
            alert("Ocurrió un error al enviar la encuesta. Intente nuevamente.");
        } finally {
            btnEnviar.removeAttribute("disabled");
            btnEnviar.style.opacity = "1";
            btnEnviar.style.cursor = "pointer";
        }
    });

// En caso elija 4 o 5 aparece la pregunta 3A
function actualizarNumerosPreguntas() {
    const preguntasVisibles = document.querySelectorAll(".pregunta:not([style*='display: none'])");
    // Selecciona todos los fieldsets visibles que tengan un legend con clase 'section-title'
    const fieldsets = Array.from(document.querySelectorAll("fieldset"))
        .filter(fs => fs.style.display !== "none");

    let contador = 1;

    fieldsets.forEach((fieldset) => {
        const legend = fieldset.querySelector("legend.section-title");
        if (!legend) return;

        let texto = legend.textContent.trim();
        const esUltima = texto.includes("Gracias por su visita");

        if (!esUltima) {
            // Remueve la numeración anterior si la hubiera
            const textoSinNumero = texto.replace(/^\d+\.\s*/, "");
            legend.innerHTML = `${contador}. ${textoSinNumero}`;
            contador++;
        } else {
            legend.innerHTML = `${contador}. <strong>Gracias por su visita👋</strong> ¿Tienes alguna recomendación o comentario adicional?`;
        }
    });

    preguntasVisibles.forEach((pregunta, index) => {
        const numeroPregunta = pregunta.querySelector("h3 span");
        if (numeroPregunta) {
            numeroPregunta.textContent = `${index + 1}.`;
        }
    });
}
//reset
function resetearPrimeraPregunta() {
    const radiosPrimeraPregunta = document.querySelectorAll('input[name="nps-rating"]');
    radiosPrimeraPregunta.forEach((radio) => {
        radio.checked = false;
    });
}
function resetearCalificacionMedico() {
    const radiosMedico = document.querySelectorAll('input[name="nps-rating-medico"]');
    radiosMedico.forEach((radio) => {
        radio.checked = false;
    });
}
