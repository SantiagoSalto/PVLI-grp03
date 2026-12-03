function mostrarPestana(idPanel, boton) {
  // Ocultar todos los paneles
  var paneles = document.querySelectorAll('.panel');
  for (var i = 0; i < paneles.length; i++) {
    paneles[i].classList.remove('activo');
  }

  // Quitar el color de todos los botones
  var botones = document.querySelectorAll('.pestana');
  for (var j = 0; j < botones.length; j++) {
    botones[j].classList.remove('activa');
  }

  // Mostrar el panel elegido y marcar su botón
  document.getElementById(idPanel).classList.add('activo');
  boton.classList.add('activa');
}

// Abrir el telón con un clic (ese clic tambien deja sonar la musica del juego)
function abrirTelon() {
  var intro = document.getElementById('intro');
  intro.classList.add('abierto');

  // Sonido del telón, con el volumen de efectos de Ajustes
  var sonido = new Audio('./assets/Musicas_Sonidos/sfx_curtain.mp3');
  var ajustes = JSON.parse(localStorage.getItem('ajustes'));
  if (ajustes === null) sonido.volume = 0.5;
  else sonido.volume = ajustes[0] / 100;
  sonido.play();

  // Quitar el telón cuando termina de abrirse
  setTimeout(function () {
    intro.remove();
  }, 2000);
}
