import './style.css';
import dayjs from 'dayjs';

const form = document.getElementById('birthday-form');
const input = document.getElementById('bday-input');
const dialog = document.getElementById('result-dialog');
const closeBtn = document.getElementById('close-dialog');
const content = document.getElementById('dialog-content');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const bday = dayjs(input.value);
  const today = dayjs().startOf('day'); 

  const diffDays = today.diff(bday, 'days');
  let message = `Od Twojej daty urodzenia minęło dokładnie <strong>${diffDays}</strong> dni.`;

  const isToday = bday.date() === today.date() && bday.month() === today.month();

  if (isToday) {
    message += '<br><br> <strong>Wszystkiego najlepszego!</strong> ';
  } else {
    let nextBirthday = dayjs().year(today.year()).month(bday.month()).date(bday.date()).startOf('day');
    
    if (nextBirthday.isBefore(today)) {
      nextBirthday = nextBirthday.add(1, 'year');
    }

    const daysToBirthday = nextBirthday.diff(today, 'day');
    const weeksToBirthday = Math.floor(daysToBirthday / 7);

    if (weeksToBirthday === 0) {
      message += '<br><br> <strong>Masz urodziny w tym tygodniu!</strong>';
    } else {
      message += `<br><br> Do Twoich najbliższych urodzin pozostało tygodni: <strong>${weeksToBirthday}</strong>.`;
    }
  }

  content.innerHTML = message;
  dialog.showModal();
});

closeBtn.addEventListener('click', () => {
  dialog.close();
});