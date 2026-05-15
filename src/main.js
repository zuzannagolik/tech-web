import './style.css';
import dayjs from 'dayjs';

// Pobieramy elementy z HTML
const form = document.getElementById('birthday-form');
const input = document.getElementById('bday-input');
const dialog = document.getElementById('result-dialog');
const closeBtn = document.getElementById('close-dialog');
const content = document.getElementById('dialog-content');

// Nasłuchujemy na wysłanie formularza
form.addEventListener('submit', (e) => {
  e.preventDefault(); // Zatrzymuje przeładowanie strony

  // Wczytujemy daty do Day.js
  const bday = dayjs(input.value);
  const today = dayjs();

  // Wymóg: obliczenie różnicy w dniach
  const diffDays = today.diff(bday, 'days');

  // Wymóg: wyświetlenie informacji o ilości dni w dialogu
  let message = `Od Twojej daty urodzenia minęło dokładnie <strong>${diffDays}</strong> dni.`;

  // Wymóg: sprawdzenie, czy urodziny są dzisiaj (ten sam dzień i miesiąc)
  if (bday.date() === today.date() && bday.month() === today.month()) {
    message += '<br><br>🎂 <strong>Wszystkiego najlepszego!</strong> 🎉';
  }

  // Wrzucamy tekst i otwieramy dialog
  content.innerHTML = message;
  dialog.showModal();
});

// Zamykanie dialogu po kliknięciu "x"
closeBtn.addEventListener('click', () => {
  dialog.close();
});