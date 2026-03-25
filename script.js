// Variables globales
let listaNombres = [];
let listaNotas = [];
const MAX_ALUMNOS = 10;

// Referencias al HTML
const formulario = document.getElementById('mi-formulario');
const zonaResultados = document.getElementById('zona-resultados');
const contadorSpan = document.getElementById('contador-alumnos');

// Función para validar
function validar(nombre, n1, n2, n3) {
    let todoBien = true;

    // Limpiar errores anteriores
    document.querySelectorAll('.grupo').forEach(g => g.classList.remove('mal'));

    if (nombre.trim() === "") {
        document.getElementById('nombre').parentElement.classList.add('mal');
        todoBien = false;
    }

    if (n1 === "" || n1 < 0 || n1 > 100) {
        document.getElementById('nota1').parentElement.classList.add('mal');
        todoBien = false;
    }

    if (n2 === "" || n2 < 0 || n2 > 100) {
        document.getElementById('nota2').parentElement.classList.add('mal');
        todoBien = false;
    }

    if (n3 === "" || n3 < 0 || n3 > 100) {
        document.getElementById('nota3').parentElement.classList.add('mal');
        todoBien = false;
    }

    return todoBien;
}

// Calcular promedio simple
function sacarPromedio(notasAlumno) {
    let suma = 0;
    for (let i = 0; i < notasAlumno.length; i++) {
        suma += notasAlumno[i];
    }
    return suma / 3;
}

// Función principal para agregar
formulario.addEventListener('submit', function(e) {
    e.preventDefault(); // Evitar que se recargue la página

    // Sacar valores
    let nombre = document.getElementById('nombre').value;
    let n1 = parseFloat(document.getElementById('nota1').value);
    let n2 = parseFloat(document.getElementById('nota2').value);
    let n3 = parseFloat(document.getElementById('nota3').value);

    // Validar
    if (!validar(nombre, n1, n2, n3)) {
        return;
    }

    // Validar cantidad máxima
    if (listaNombres.length >= MAX_ALUMNOS) {
        alert("Ya llegaste al máximo de 10 alumnos.");
        return;
    }

    // Guardar en arreglos
    listaNombres.push(nombre);
    listaNotas.push([n1, n2, n3]);

    // Actualizar contador visual
    contadorSpan.innerText = listaNombres.length;

    // Limpiar inputs
    formulario.reset();

    // Mostrar resultados automáticamente
    mostrarTodo();
});

// Función para mostrar todo en pantalla
function mostrarTodo() {
    if (listaNombres.length === 0) {
        zonaResultados.innerHTML = '<p class="aviso">Agrega alumnos para ver los resultados aquí.</p>';
        return;
    }

    let html = '<h2 class="titulo-seccion">Lista de Alumnos</h2>';
    html += '<div class="lista-alumnos">';

    // Recorrer alumnos y crear tarjetas
    for (let i = 0; i < listaNombres.length; i++) {
        let promedio = sacarPromedio(listaNotas[i]);
        let estado = promedio >= 55 ? 'aprobado' : 'reprobado';
        let textoEstado = promedio >= 55 ? 'Aprobado' : 'Reprobado';

        html += `
            <div class="tarjeta-alumno ${estado}">
                <div class="nombre-alumno">${listaNombres[i]}</div>
                <div class="dato-nota">C1: ${listaNotas[i][0]}</div>
                <div class="dato-nota">C2: ${listaNotas[i][1]}</div>
                <div class="dato-nota">C3: ${listaNotas[i][2]}</div>
                <div class="promedio-final">Prom: ${promedio.toFixed(2)} (${textoEstado})</div>
            </div>
        `;
    }
    html += '</div>';

    // Calcular estadísticas del curso
    html += '<h2 class="titulo-seccion">Estadísticas del Curso</h2>';
    html += '<div class="caja-estadisticas">';

    // Promedios por certamen
    let sumaC1 = 0, sumaC2 = 0, sumaC3 = 0;
    let aprobados = 0, reprobados = 0;

    for (let i = 0; i < listaNombres.length; i++) {
        sumaC1 += listaNotas[i][0];
        sumaC2 += listaNotas[i][1];
        sumaC3 += listaNotas[i][2];
        
        if (sacarPromedio(listaNotas[i]) >= 55) aprobados++;
        else reprobados++;
    }

    let totalAlumnos = listaNombres.length;

    html += `
        <div class="dato-curso">
            <div>Promedio C1</div>
            <div class="valor-grande">${(sumaC1/totalAlumnos).toFixed(2)}</div>
        </div>
        <div class="dato-curso">
            <div>Promedio C2</div>
            <div class="valor-grande">${(sumaC2/totalAlumnos).toFixed(2)}</div>
        </div>
        <div class="dato-curso">
            <div>Promedio C3</div>
            <div class="valor-grande">${(sumaC3/totalAlumnos).toFixed(2)}</div>
        </div>
        <div class="dato-curso">
            <div>Promedio Curso</div>
            <div class="valor-grande">${((sumaC1+sumaC2+sumaC3)/(totalAlumnos*3)).toFixed(2)}</div>
        </div>
        <div class="dato-curso" style="background:#d4edda; color:#155724;">
            <div>Aprobados</div>
            <div class="valor-grande">${aprobados}</div>
        </div>
        <div class="dato-curso" style="background:#f8d7da; color:#721c24;">
            <div>Reprobados</div>
            <div class="valor-grande">${reprobados}</div>
        </div>
    `;

    html += '</div>';

    zonaResultados.innerHTML = html;
}

// Función para borrar todo
function borrarTodo() {
    if(confirm("¿Seguro que quieres borrar todo?")) {
        listaNombres = [];
        listaNotas = [];
        contadorSpan.innerText = "0";
        formulario.reset();
        mostrarTodo();
    }
}