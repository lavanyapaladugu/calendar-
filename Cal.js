const selectedDates = new Set(); // To track selected dates

function generateCalendar() {
  const year = parseInt(document.getElementById('yearInput').value);
  const month = parseInt(document.getElementById('monthInput').value);

  if (!year || !month || month < 1 || month > 12 || year < 1900 || year > 2100) {
    alert("Please enter a valid year (1900-2100) and month (1-12).");
    return;
  }

  const calendarGrid = document.getElementById('calendarGrid');
  const dateDropdown = document.getElementById('dateDropdown');
  const calendarSection = document.getElementById('calendarSection');

  calendarGrid.innerHTML = "";
  dateDropdown.innerHTML = "";
  calendarSection.style.display = 'block';
  selectedDates.clear(); // clear previous selected dates

  const daysInMonth = new Date(year, month, 0).getDate();

  for (let i = 1; i <= daysInMonth; i++) {
    // Create calendar box
    const dayDiv = document.createElement('div');
    dayDiv.classList.add('day');
    dayDiv.textContent = i;
    dayDiv.id = `day-${i}`;

    // Click to toggle green
    dayDiv.addEventListener('click', () => {
      if (selectedDates.has(i)) {
        dayDiv.classList.remove('selected');
        selectedDates.delete(i);
      } else {
        dayDiv.classList.add('selected');
        selectedDates.add(i);
      }
    });

    calendarGrid.appendChild(dayDiv);

    // Add to dropdown
    const option = document.createElement('option');
    option.value = i;
    option.textContent = i;
    dateDropdown.appendChild(option);
  }
}

function selectFromDropdown(value) {
  const i = parseInt(value);
  const selectedDay = document.getElementById(`day-${i}`);

  if (selectedDay) {
    if (!selectedDates.has(i)) {
      selectedDay.classList.add('selected');
      selectedDates.add(i);
    } else {
      // Toggle off if already selected (optional)
      selectedDay.classList.remove('selected');
      selectedDates.delete(i);
    }
  }
}

function clearCalendar() {
  document.getElementById('yearInput').value = "";
  document.getElementById('monthInput').value = "";
  document.getElementById('calendarGrid').innerHTML = "";
  document.getElementById('dateDropdown').innerHTML = "";
  document.getElementById('calendarSection').style.display = "none";
  selectedDates.clear();
}
