import dayjs from 'dayjs'
import './style.css'

const form = document.getElementById('birthdayForm')
const dialog = document.getElementById('resultDialog')
const dialogMessage = document.getElementById('dialogMessage')
const closeButton = document.getElementById('closeDialog')

form.addEventListener('submit', (event) => {
  event.preventDefault()

  const birthday = dayjs(document.getElementById('birthday').value)
  const today = dayjs()
  const days = today.diff(birthday, 'day')

  dialogMessage.textContent = `Minęło ${days} dni.`

  if (today.month() === birthday.month() && today.date() === birthday.date()) {
    dialogMessage.textContent += ' Wszystkiego najlepszego!'
  }

  dialog.showModal()
})

closeButton.addEventListener('click', () => dialog.close())