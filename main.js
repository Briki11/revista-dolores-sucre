const especialidadesData = {
    informatica: {
        titulo: "Bachillerato Técnico en Informática",
        descripcion: "Orientada al desarrollo de competencias tecnológicas, manejo de sistemas informáticos, ofimática avanzada, soporte técnico y lógica de programación.",
        puntos: [
            "Aplicación de herramientas digitales y resolución de problemas técnicos.",
            "Base práctica para estudios superiores en tecnología, ingeniería o sistemas.",
            "Apoyo en proyectos escolares y gestión de información."
        ]
    },
    contabilidad: {
        titulo: "Bachillerato Técnico en Contabilidad",
        descripcion: "Enfocada en el registro contable, control financiero, tributación básica y administración de recursos para organizaciones y emprendimientos.",
        puntos: [
            "Elaboración de registros contables y comprensión de procesos administrativos.",
            "Apoyo a proyectos socioeconómicos y gestión responsable de recursos.",
            "Base sólida para carreras en contabilidad, economía, auditoría o administración."
        ]
    },
    ciencias: {
        titulo: "Bachillerato en Ciencias",
        descripcion: "Centrada en una formación científica, humanística y analítica sólida que prepara a los estudiantes para diversas carreras universitarias.",
        puntos: [
            "Fortalecimiento del pensamiento crítico, investigación y método científico.",
            "Base amplia en áreas como matemáticas, ciencias naturales, sociales y lengua.",
            "Preparación integral para educación superior en múltiples ramas."
        ]
    }
};

const galeriaOlimpiadas = [
    {
        src: "media/Olimpiadas.png.jpeg",
        pie: "Jornadas deportivas y compañerismo exclusivamente de Bachillerato en las Olimpiadas 2026."
    },
    {
        src: "media/Olimpiadas2.png.jpeg",
        pie: "Encuentros y espíritu deportivo de los estudiantes de Bachillerato en las Olimpiadas 2026."
    }
];

const galeriaJuramento = [
    {
        src: "media/Juramento1.png.jpeg",
        pie: "Ceremonia cívica de compromiso patrio y honor estudiantil 2026 (Foto 1 de 5)."
    },
    {
        src: "media/Juramento2.png.jpeg",
        pie: "Momentos destacados del Juramento de la Bandera 2026 (Foto 2 de 5)."
    },
    {
        src: "media/Juramento3.png.jpeg",
        pie: "Participación estudiantil durante el Juramento de la Bandera 2026 (Foto 3 de 5)."
    },
    {
        src: "media/Juramento4.png.jpeg",
        pie: "Acompañamiento institucional y orgullo patrio en el acto 2026 (Foto 4 de 5)."
    },
    {
        src: "media/Juramento5.png.jpeg",
        pie: "Cierre de la ceremonia del Juramento de la Bandera 2026 (Foto 5 de 5)."
    }
];

const galeriaExpoplaza = [
    {
        src: "media/Expoplaza.png.jpeg",
        pie: "Recorrido por las instalaciones de Expoplaza en el Centro de Convenciones de Guayaquil (Foto 1 de 7)."
    },
    {
        src: "media/Expoplaza2.png.jpeg",
        pie: "Delegación estudiantil compartiendo junto a varios colegios invitados (Foto 2 de 7)."
    },
    {
        src: "media/Expoplaza3.png.jpeg",
        pie: "Exploración de stands educativos y muestras académicas en Expoplaza (Foto 3 de 7)."
    },
    {
        src: "media/Expoplaza4.png.jpeg",
        pie: "Actividades interactivas durante la jornada en el Centro de Convenciones (Foto 4 de 7)."
    },
    {
        src: "media/Expoplaza5.png.jpeg",
        pie: "Integración intercolegial y aprendizaje fuera del aula (Foto 5 de 7)."
    },
    {
        src: "media/Expoplaza6.png.jpeg",
        pie: "Momentos destacados de nuestros estudiantes en la exposición (Foto 6 de 7)."
    },
    {
        src: "media/Expoplaza7.png.jpeg",
        pie: "Cierre de la visita institucional a Expoplaza Guayaquil (Foto 7 de 7)."
    }
];

const estrofasHimno = {
    coro: {
        titulo: "CORO",
        letra: "¡SURSUM CORDA! ¡Es la vida! ¡Es la Aurora!\n¡Luz de Dios! ¡Plenitud del Ideal!\nLa sublime emoción redentora\n¡Fluye... vibra... resuena triunfal!"
    },
    i: {
        titulo: "ESTROFA I",
        letra: "Se hace música ardiente, impetuosa,\nQue tiene algo de heroico creador\nY nos habla con lengua gloriosa\nDe la Patria y un mundo mejor..."
    },
    ii: {
        titulo: "ESTROFA II",
        letra: "Una sed entrañable sentimos\nDe saber, de verdad, de virtud;\nY a este noble atributo rendimos,\nTodo el fuego de la juventud.\nNos conforta e inspira Atenea,\nY en el diario y solemne ritual,\nSon el libro, el estudio y la idea\nPan eterno y azul manantial."
    },
    iii: {
        titulo: "ESTROFA III",
        letra: "En redor de la sacra bandera\nDe la Patria-sangre, oro y zafir;\nPor amor a esa Patria que espera,\nPor su pueblo, por su porvenir;\nNuestro anhelo de luz rubriquemos,\nY con cívica fe y decisión.\nLa conciencia y el alma formemos,\nPara la obra de restauración."
    },
    iv: {
        titulo: "ESTROFA IV",
        letra: "Hoy que acecha el odio y la guerra\nY sucumbe la fraternidad,\nSeamos nuncio de paz en la tierra\nY reducto de gracia y bondad.\nAltruismo es cultura suprema,\nLa más cierta civilización.\nQue realce su limpio emblema,\nLa presencia de nuestro blasón."
    },
    v: {
        titulo: "ESTROFA V",
        letra: "La mujer es sonrisa y blandura;\nHay en ella de nido y de flor;\nY su ingenua y sutil contextura\nPor instinto es urdimbre de amor...\nBien está su bregar, su conquista\nDe derechos, de acción, de equidad...\nBien está la mujer feminista,\nPero plena de feminidad."
    },
    vi: {
        titulo: "ESTROFA VI",
        letra: "Culto ansioso rendimos al Arte,\nQue es belleza, armonía, emoción...\nY flamea nuestro azul estandarte.\nY se eleva nuestra alma en canción.\nPreeminencia inefable, conjuro\nBienhechor, que nos hace sentir\nLa frente alta y el paso seguro\n¡Y más honda la fe de vivir!"
    },
    vii: {
        titulo: "ESTROFA VII",
        letra: "Adentrarse en nuestra alma, inculcarnos\nPostulados de honor, exaltar,\nNuestro yo femenil, prepararnos\nPara el mundo, la vida, el hogar;\nTal la obra, patriótica, humana,\nDel colegio. Sembrar promisor\nDe vendimias de un claro mañana\n¡Y de un grande y soñado Ecuador!"
    },
    viii: {
        titulo: "ESTROFA VIII",
        letra: "El hogar es el trono y el huerto\nY el santuario de toda mujer.\nSu destino supremo y más cierto\nEstá allí, y su grandeza y poder.\nDignamente lo rija, templada\nPara el noble y fecundo vivir,\nPara la ardua labor encumbrada:\nFijar rumbos, fijar porvenir.\nContemplamos el Alba. Ya avanza\nSu fulgor de gloriosa verdad.\nSomos ricas de idea y esperanza;\nSomos fuertes de fe y voluntad.\n¡SURSUM CORDA! Hondo aliento divino\nNos impulsa. ¡Al estudio! ¡Al deber!\nProsigamos el largo camino...\nEn la vida hay que \"ser o no Ser\"."
    }
};

const modales = {
    datos: {
        titulo: "Ficha Institucional - U.E. Fiscal \"Dolores Sucre\"",
        texto: "Fecha de creación: 5 de julio de 1950 (Decreto N.º 1.108). Niveles: 8.º Año de Básica a 3.º de Bachillerato. Ubicación: Av. Martha Bucaram de Roldós, Km. 5 ½, Vía a Daule. Correo: c_dsucre@yahoo.es."
    },
    especialidadesInfo: {
        titulo: "Oferta Académica - U.E. Fiscal \"Dolores Sucre\"",
        texto: "La institución cuenta con cursos desde 8.º año de Básica hasta 3.º de Bachillerato, ofreciendo las especialidades de Informática, Contabilidad y Ciencias."
    },
    olimpiadas2026: {
        titulo: "Crónica - Olimpiadas 2026 (Bachillerato)",
        texto: "Las Olimpiadas 2026 se desarrollaron exclusivamente con los estudiantes de Bachillerato de la Unidad Educativa Fiscal \"Dolores Sucre\", fomentando el deporte, el trabajo en equipo y la sana competencia."
    },
    juramento2026: {
        titulo: "Reseña - Juramento de la Bandera 2026",
        texto: "Ceremonia cívica de 2026 en la que los estudiantes reafirmaron su compromiso con el Ecuador y los valores de la institución."
    },
    expoplaza2026: {
        titulo: "Visita a Expoplaza – Centro de Convenciones de Guayaquil",
        texto: "Una delegación de la Unidad Educativa Fiscal \"Dolores Sucre\" asistió a la jornada realizada en Expoplaza (Centro de Convenciones de Guayaquil), evento al que fueron invitados varios colegios de la ciudad para compartir experiencias educativas, orientación vocacional y muestras culturales."
    },
    himnoInfo: {
        titulo: "Autoría del Himno",
        texto: "La letra del himno pertenece al poeta guayaquileño Enrique Segovia y la música fue compuesta por Tadeo Jakubonsky."
    }
};

function cambiarFotoOlimpiadas(indice, boton) {
    document.querySelectorAll('.olimp-btn').forEach(b => b.classList.remove('activo'));
    if (boton) boton.classList.add('activo');

    const item = galeriaOlimpiadas[indice];
    const img = document.getElementById('foto-olimpiadas');
    const pie = document.getElementById('pie-olimpiadas');
    if (img && item) img.src = item.src;
    if (pie && item) pie.innerText = item.pie;
}

function cambiarFotoJuramento(indice, boton) {
    document.querySelectorAll('.juramento-btn').forEach(b => b.classList.remove('activo'));
    if (boton) boton.classList.add('activo');

    const item = galeriaJuramento[indice];
    const img = document.getElementById('foto-juramento');
    const pie = document.getElementById('pie-juramento');
    if (img && item) img.src = item.src;
    if (pie && item) pie.innerText = item.pie;
}

function cambiarFotoExpoplaza(indice, boton) {
    document.querySelectorAll('.expoplaza-btn').forEach(b => b.classList.remove('activo'));
    if (boton) boton.classList.add('activo');

    const item = galeriaExpoplaza[indice];
    const img = document.getElementById('foto-expoplaza');
    const pie = document.getElementById('pie-expoplaza');
    if (img && item) img.src = item.src;
    if (pie && item) pie.innerText = item.pie;
}

function mostrarEspecialidad(clave, boton) {
    document.querySelectorAll('.especialidad-btn').forEach(b => b.classList.remove('activo'));
    if (boton) boton.classList.add('activo');

    const esp = especialidadesData[clave];
    const visor = document.getElementById('visor-especialidad');
    if (!visor || !esp) return;

    const listaHtml = esp.puntos.map(punto => `<li>${punto}</li>`).join('');
    visor.innerHTML = `
        <div class="especialidad-detalle">
            <h4>${esp.titulo}</h4>
            <p>${esp.descripcion}</p>
            <ul class="especialidad-puntos">${listaHtml}</ul>
        </div>
    `;
}

function mostrarEstrofa(clave, boton) {
    document.querySelectorAll('.himno-btn').forEach(b => b.classList.remove('activo'));
    if (boton) boton.classList.add('activo');

    const visor = document.getElementById('visor-himno');
    if (!visor) return;

    if (clave === 'todo-himno') {
        visor.innerHTML = Object.values(estrofasHimno)
            .map(item => `<div class="estrofa-item"><h4>${item.titulo}</h4><p>${item.letra}</p></div>`)
            .join('');
    } else {
        const seleccionada = estrofasHimno[clave];
        if (!seleccionada) return;
        visor.innerHTML = `<div class="estrofa-item"><h4>${seleccionada.titulo}</h4><p>${seleccionada.letra}</p></div>`;
    }
}

function abrirModal(clave) {
    const modal = document.getElementById('modal-articulo');
    if (!modal || !modales[clave]) return;
    document.getElementById('modal-titulo').innerText = modales[clave].titulo;
    document.getElementById('modal-texto').innerText = modales[clave].texto;
    modal.style.display = 'flex';
}

function cerrarModal() {
    const modal = document.getElementById('modal-articulo');
    if (modal) modal.style.display = 'none';
}

window.onclick = function(evento) {
    const modal = document.getElementById('modal-articulo');
    if (evento.target === modal) {
        modal.style.display = 'none';
    }
};

function darLike(boton) {
    const contador = boton.querySelector('span');
    if (!contador) return;
    let likes = parseInt(contador.innerText, 10) || 0;

    if (!boton.classList.contains('liked')) {
        contador.innerText = likes + 1;
        boton.classList.add('liked');
        boton.style.background = '#dc2626';
        boton.style.color = 'white';
    } else {
        contador.innerText = likes - 1;
        boton.classList.remove('liked');
        boton.style.background = '#fee2e2';
        boton.style.color = '#dc2626';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const botonesFiltro = document.querySelectorAll('.filtro-btn');
    const tarjetas = document.querySelectorAll('.tarjeta');

    botonesFiltro.forEach(boton => {
        boton.addEventListener('click', () => {
            botonesFiltro.forEach(b => b.classList.remove('activo'));
            boton.classList.add('activo');

            const categoria = boton.getAttribute('data-categoria');

            tarjetas.forEach(tarjeta => {
                if (categoria === 'todo' || tarjeta.getAttribute('data-categoria') === categoria) {
                    tarjeta.style.display = 'block';
                } else {
                    tarjeta.style.display = 'none';
                }
            });
        });
    });

    mostrarEspecialidad('informatica', document.querySelector('.especialidad-btn'));
    mostrarEstrofa('coro', document.querySelector('.himno-btn'));
});