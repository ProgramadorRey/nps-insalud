let botonSelected = "";
let botonAtenderSelected = "";
const botones = Array.from(document.querySelectorAll("[id^='boton-']"));

const btnEnviar = document.querySelector("#btn-enviar");
const botonSi = document.querySelector("#botonSi");
const botonNo = document.querySelector("#botonNo");
const procedimientoDiv = document.querySelector("#procedimiento");
const numeroDocumento = document.getElementById("numeroDocumento");
const pregunta3A = document.getElementById("pregunta3A");

pregunta3A.style.display = "none";

const ratingOptions = document.querySelectorAll('input[name="nps-rating"]');

// En caso elija 3 o 5 aparece el formulario 3
ratingOptions.forEach((radio) => {
    radio.addEventListener("change", () => {
        // Verificamos el valor del radio button que se acaba de seleccionar
        const valorSeleccionado = radio.value;

        // Si el valor es '4' (satisfied) o '5' (extremely happy), mostramos la pregunta 3A
        if (valorSeleccionado === "4" || valorSeleccionado === "5") {
            pregunta3A.style.display = "block"; // O 'grid', 'flex', dependiendo de tu diseño
        } else {
            // Si es cualquier otro valor, la ocultamos
            pregunta3A.style.display = "none";
        }
    });
});

const buscarBtn = document.getElementById("buscarBtn");
const numeroDocumentoInput = document.getElementById("numeroDocumento");
const resultadoDiv = document.getElementById("resultado");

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
            resultadoDiv.innerHTML = data.data.map((item) => `
           <style>img{width: 250px; height: 300px;}</style>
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
                <div class="procedimientos-realizados-container ml-5 pb-9 align-top">
                    <legend class="font-bold text-xl">¿Qué te pareció mi atención?<span>*</span></legend>
                    <p class="font-semibold text-gray-700">Procedimiento realizado:</p>
                    <ul class="list-disc list-inside ">
                        <li class="text-xs">${item.procedimiento}</li>
                    </ul>
                </div>
            `).join("");

            procedimientoDiv.innerHTML = procedimientosHTML;
        } else {
            resultadoDiv.innerHTML = `
        <p class="text-blue-600 italic mt-4">No se encontraron resultados para el DNI ingresado.</p>
      `;
            procedimientoDiv.innerHTML= "";
        }
    } catch (error) {
        console.error("Error al obtener los datos:", error);
        resultadoDiv.innerHTML = `
        <p class="text-red-600 font-semibold mt-4">Ocurrió un error al buscar el DNI. Intente nuevamente.</p>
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

numeroDocumento.addEventListener("input", function (e) {
    //previene escribir letras
    let valor = e.target.value;
    const newValue = valor.replace(/[^0-9]/g, "");
    e.target.value = newValue;
});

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