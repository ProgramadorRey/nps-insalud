let botonSelected = "";
let botonAtenderSelected = "";
const botones = Array.from(document.querySelectorAll("[id^='boton-']"));
const btnEnviar = document.querySelector("#btn-enviar");
const botonSi = document.querySelector("#botonSi");
const botonNo = document.querySelector("#botonNo");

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

botonSi.addEventListener("click", function () {
  // Remueve la clase de borde distintivo de todos los botones
  botonNo.classList.remove("selected-button");
  botonAtenderSelected = 1;
  // Agrega la clase de borde distintivo al botón seleccionado
  botonSi.classList.add("selected-button");
});

botonNo.addEventListener("click", function () {
  // Remueve la clase de borde distintivo de todos los botones
  botonSi.classList.remove("selected-button");
  botonAtenderSelected = 0;
  // Agrega la clase de borde distintivo al botón seleccionado
  botonNo.classList.add("selected-button");
});

document
  .getElementById("btn-enviar")
  .addEventListener("click", async function () {
    //respuestas pregunta 1
    const divNosConocio = document.querySelector(".divNosConocio");
    const checkboxesNosConocio = divNosConocio.querySelectorAll(
      'input[type="checkbox"]'
    );
    const selectedCheckboxesNosConocio = Array.from(
      checkboxesNosConocio
    ).filter((checkbox) => checkbox.checked);
    const selectedValuesNosConocio = selectedCheckboxesNosConocio.map(
      (checkbox) => checkbox.value
    );
    /*     console.log(selectedValuesNosConocio); */

    //respuestas pregunta 2
    const divMejorarServicio = document.querySelector(".divMejorarServicio");
    const checkboxesMejorarServicio = divMejorarServicio.querySelectorAll(
      'input[type="checkbox"]'
    );
    const selectedCheckboxesMejorarServicio = Array.from(
      checkboxesMejorarServicio
    ).filter((checkbox) => checkbox.checked);
    const selectedValuesMejorarServicio = selectedCheckboxesMejorarServicio.map(
      (checkbox) => checkbox.value
    );
    /*    console.log(selectedValuesMejorarServicio); */

    //respuestas pregunta 3
    const divMasGustoServicio = document.querySelector(".divMasGustoServicio");
    const checkboxesMasGustoServicio = divMasGustoServicio.querySelectorAll(
      'input[type="checkbox"]'
    );
    const selectedCheckboxesMasGustoServicio = Array.from(
      checkboxesMasGustoServicio
    ).filter((checkbox) => checkbox.checked);
    const selectedValuesMasGustoServicio =
      selectedCheckboxesMasGustoServicio.map((checkbox) => checkbox.value);
    /* console.log(selectedValuesMasGustoServicio);
     */

    /* return */
    /*  const checkboxes = document.querySelectorAll("input[name='medio']:checked"); */
    /*  const otroMejorar = document.querySelector("#otroMejorar") */
    const otroMedio = document.querySelector("#otroMedio");
    /*     const otroMasGusto = document.querySelector("#otroMasGusto") */
    /*   const otroTextoMejorar = document.querySelector("#otro-texto-mejorar").value; */
    const otroTextoMedio = document.querySelector("#otro-medio-texto").value;
    const numeroDocumento = document.querySelector("#numeroDocumento").value;
    /* const otroTextoMasGusto = document.querySelector("#otro-texto-mas-gusto").value; */
    const otroTextoRecomendacion = document.querySelector(
      "#recomendacion-texto"
    ).value;
    /*  const otroTexto = document.querySelector("#otro-texto").value; */
    const adminicionista = document.querySelector("#admisionistaSelectInput");
    /* const selectedValuesMejorarServicio = []; */

    /*  console.log(selectedValuesMejorarServicio);
     console.log(selectedValuesMejorarServicio.length);
     console.log(otroMejorar.checked); */
    if (botonSelected === "") {
      alert("Debe responder la pregunta número 1");
      return;
    }
    if (selectedValuesNosConocio.length == 0) {
      alert("Debe responder la pregunta número 2");
      return;
    }
    if (selectedValuesMejorarServicio.length == 0) {
      alert("Debe responder la pregunta número 3");
      return;
    }
    if (selectedValuesMasGustoServicio.length == 0) {
      alert("Debe responder la pregunta número 4");
      return;
    }

    if (otroMedio.checked && otroTextoMedio.trim() == "") {
      alert("Debe comentarnos por cual otro medio nos conoció");
      return;
    }
    if (numeroDocumento.trim() == "") {
      alert("Debe agregar el numero de documento");
      return;
    }

    /*  if (otroTextoRecomendacion.trim() == "") {
      alert(
        "Debe recomendarnos que podríamos hacer para que su proxima visita sea excelente"
      );
      return;
    } */
    if (botonAtenderSelected === "") {
      alert("Debe responder la pregunta número 6");
      return;
    }
    /*  if (otroMejorar.checked && otroTextoMejorar.trim() == '') {
       alert("Debe comentarnos en que podemos mejorar nuestro servicio");
       return;
     }
     if (otroMasGusto.checked && otroTextoMasGusto.trim() == '') {
       alert("Debe comentarnos que otra cosa fue lo que mas le gustó");
       return;
     } */

    const primeraPregunta = {
      puntuacionRecomendacion: botonSelected,
    };
    const segundaPregunta = {
      selectedValuesNosConocio,
      otroTexto: otroTextoMedio.trim(),
    };
    const terceraPregunta = {
      selectedValuesMejorarServicio,
      otroTexto: "",
    };

    const cuartaPregunta = { selectedValuesMasGustoServicio, otroTexto: "" };
    const quitaPregunta = {
      otroTextoRecomendacion: otroTextoRecomendacion.trim(),
    };
    const sextaPregunta = {
      optionAdmicionista: adminicionista.value,
    };

    const setptimaPregunta = {
      volerAtender: botonAtenderSelected,
    };

    let dataSend = {
      primeraPregunta,
      segundaPregunta,
      terceraPregunta,
      cuartaPregunta,
      quitaPregunta,
      sextaPregunta,
      especialidad_id: 1,
      setptimaPregunta,
      numeroDocumento
    };

    /*  console.log(dataSend);
    return; */
    /*   console.log(dataSend);
    return */
    /*https://sistema.insalud.pe/api/v1/encuesta/satisfaccion/jesus/maria*/
    try {
      btnEnviar.setAttribute("disabled", "true");
      btnEnviar.style.opacity = "0.4";
      btnEnviar.style.cursor = "not-allowed";
      // Hacer la solicitud POST con fetch y esperar la respuesta
      const response = await fetch(
        "https://sistema.insalud.pe/api/v1/encuesta/satisfaccion/jesus/maria",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            // Agrega aquí cualquier otra cabecera necesaria
          },
          body: JSON.stringify(dataSend), // Convierte los datos a JSON
        }
      );

      if (response.status === 200) {
        alert("Encuesta enviada exitosamente");
        if (parseInt(botonSelected) >= 8) {
          window.open("/insalud_image.png", "_blank");
        }
        
        window.location.reload();
        return;
      }
      // Verificar si la solicitud fue exitosa
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Convertir la respuesta a JSON
      const responseData = await response.json();
      console.log(responseData);

      // Manejar los datos obtenidos
      console.log("Response data:", responseData);
    } catch (error) {
      // Manejar cualquier error que ocurra durante la solicitud
      console.error("Error fetching data:", error);
      alert("Ocurrio un error");
      return;
    }
  });
