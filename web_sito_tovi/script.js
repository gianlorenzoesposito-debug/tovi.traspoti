document.addEventListener("DOMContentLoaded", function () {
// ================================
// ANIMAZIONE CONTATORI NUMERICI
// ================================

// Seleziona tutti gli elementi con classe "counter"
const counters = document.querySelectorAll('.counter');

// Variabile per evitare animazioni multiple
let countersStarted = false;

// Funzione per avviare l’animazione dei contatori
function animateCounters() {
  counters.forEach(counter => {
    const target = +counter.getAttribute('data-target'); // Valore finale del numero
    let count = 0; // Numero iniziale
    const increment = target / 200; // Velocità dell’incremento

    // Funzione ricorsiva per aggiornare il numero
    const updateCounter = () => {
      if (count < target) {
        count += increment; // Aumenta il contatore
        counter.innerText = Math.ceil(count); // Mostra il numero arrotondato
        setTimeout(updateCounter, 10); // Aspetta 10ms e ripete
      } else {
        counter.innerText = target.toLocaleString(); // Mostra il numero finale formattato (es. 1.000)
      }
    };

    updateCounter(); // Avvia l’animazione
  });
}

// Funzione per controllare se la sezione è visibile
function isCountersInView() {
  const section = document.querySelector('.counter-section'); // Seleziona il contenitore
  if (!section) return; // Se non esiste, esce

  const rect = section.getBoundingClientRect(); // Ottiene posizione
  const isVisible = rect.top < window.innerHeight && rect.bottom >= 0; // È visibile nello schermo?

  // Se è visibile e non è ancora partita l’animazione
  if (isVisible && !countersStarted) {
    animateCounters(); // Avvia animazione
    countersStarted = true; // Segna che è già iniziata
  }
}

// Controlla se la sezione è visibile mentre l’utente scrolla
window.addEventListener('scroll', isCountersInView);

 
 
  // === MENU HAMBURGER ===
  // Seleziona il bottone hamburger
  const toggleButton = document.querySelector(".menu-toggle");

  // Seleziona il menu di navigazione
  const navMenu = document.querySelector("nav.menu");

  // Aggiunge evento click per aprire/chiudere il menu su mobile
  toggleButton.addEventListener("click", function () {
    navMenu.classList.toggle("active");
  });

  // === SLIDER AUTOMATICO ===
  // Seleziona tutte le immagini dello slider
  const slides = document.querySelectorAll('.slide');

  // Indice dell’immagine attiva
  let currentSlide = 0;

  // Funzione per cambiare immagine nello slider
  function showNextSlide() {
    // Nasconde tutte le immagini
    slides.forEach(slide => slide.classList.remove('active'));

    // Calcola la prossima immagine (ciclo infinito)
    currentSlide = (currentSlide + 1) % slides.length;

    // Mostra la nuova immagine
    slides[currentSlide].classList.add('active');
  }

  // Cambia immagine ogni 4 secondi (4000 ms)
  setInterval(showNextSlide, 5000);

});

// Quando la pagina è caricata completamente
window.addEventListener('load', () => {
  // Cerca l'elemento con la classe 'storia-container'
  const storia = document.querySelector('.storia-container');
  // Se lo trova, aggiunge la classe 'visible' per far partire l'animazione
  if (storia) {
    storia.classList.add('visible');
  }
});

// =======================================
//        ANIMAZIONE DEI CONTATORI
// =======================================

// Seleziona tutti gli elementi con classe 'counter'
const counters = document.querySelectorAll('.counter');

// Variabile per evitare che l'animazione parta più volte
let started = false;

// Funzione per animare i contatori
function animateCounters() {
  counters.forEach(counter => {
    // Funzione ricorsiva per aggiornare il numero
    const updateCount = () => {
      const target = +counter.getAttribute('data-target'); // Numero finale
      const count = +counter.innerText; // Numero attuale
      const increment = target / 200; // Valore da aggiungere ogni volta

      // Se il contatore non ha ancora raggiunto il valore finale
      if (count < target) {
        counter.innerText = Math.ceil(count + increment); // Aggiorna il testo
        setTimeout(updateCount, 10); // Aspetta 10ms e ripete
      } else {
        counter.innerText = target.toLocaleString(); // Numero finale formattato (es. 100.000)
      }
    };

    updateCount(); // Avvia l'animazione per questo counter
  });
}

// Funzione per verificare se un elemento è visibile nello schermo
function isInViewport(el) {
  const rect = el.getBoundingClientRect(); // Ottiene posizione dell'elemento
  return rect.top < window.innerHeight && rect.bottom >= 0; // È visibile?
}

