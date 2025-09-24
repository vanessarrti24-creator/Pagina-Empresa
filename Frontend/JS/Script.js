const formulario = document.getElementById("formulario") //Busca el formulario por su id="formulario" para poder trabajar con él.

formulario.addEventListener("submit", async function(event) { //Cuando el usuario hace clic en “Calcular”, se dispara esta función.
    event.preventDefault() //Esto evita que el navegador recargue la página como lo haría normalmente al enviar un formulario.

    const nombre = document.getElementById("nombre").value
    const meses = document.getElementById("meses").value
    const salario = document.getElementById("salario").value //Extrae lo que el usuario escribió en los campos de nombre, meses trabajados y salario base.
    const respuesta = document.getElementById("respuesta")

    if (nombre !== "" && meses !== "" && salario !== "") { //Verifica que los campos no estén vacíos
        try {
            const res = await fetch(`http://localhost:3000/comparacion?meses=${meses}&salario=${salario}`)
            const data = await res.json() //Envía los datos al servidor Express usando una URL con parámetros (GET) y espera la respuesta en formato JSON.

            // Inserta los resultados en el formulario
            document.getElementById("nombreEm").value = nombre
            document.getElementById("totalA").value = data.aguinaldo.toFixed(2)
            document.getElementById("totalP").value = data.resultado.toFixed(2) //Llena los campos de salida con los datos calculados por el servidor.

            // Muestra el desglose en el div #respuesta
            respuesta.innerHTML = `
                <strong>${nombre}</strong><br>
                Años completos: ${data.años}<br>
                Meses sobrantes: ${data.sobrantes}<br>
                Extras por años: $${data.extras.toFixed(2)}<br>
                Pago por sobrantes: $${data.pagsobrante.toFixed(2)}<br>
                Aguinaldo total: $${data.aguinaldo.toFixed(2)}<br>
                <b>Total a pagar: $${data.resultado.toFixed(2)}</b>
            `
        } catch (error) {
            respuesta.innerHTML = `<span style="color:red">Error al conectar con el servidor.</span>`
            console.error("Error:", error)
        }
    } else {
        respuesta.innerHTML = `<span style="color:red">Por favor, completa todos los campos.</span>`
    }
})
