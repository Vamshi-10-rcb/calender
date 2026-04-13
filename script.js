const monthDisplay = document.getElementById('month-display');
const yearDisplay = document.getElementById('year-display');
const daysGrid = document.getElementById('days-grid');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

let currentDate = new Date(); // Active month being viewed
const today = new Date();     // Actual today's date

const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

function renderCalendar() {
    daysGrid.innerHTML = '';
    
    // Trigger reflow for animation reset
    daysGrid.classList.remove('fade-in');
    void daysGrid.offsetWidth; 
    daysGrid.classList.add('fade-in');

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    monthDisplay.textContent = monthNames[month];
    yearDisplay.textContent = year;

    // First day of the current month (0-6)
    const firstDayIndex = new Date(year, month, 1).getDay();
    
    // Total days in current month
    const lastDay = new Date(year, month + 1, 0).getDate();
    
    // Total days in previous month
    const prevLastDay = new Date(year, month, 0).getDate();

    // Determine grid rows to ensure it fills exactly
    // e.g. Some months take 5 rows, some take 6 rows. 
    // Standardizing to 6 rows (42 cells) keeps the grid perfectly stable across months
    const totalCells = 42; 

    const fragment = document.createDocumentFragment();

    // Fill previous month's trailing days
    for (let x = firstDayIndex; x > 0; x--) {
        const div = document.createElement('div');
        div.classList.add('day-cell', 'prev-month');
        div.innerHTML = `<span class="day-number">${prevLastDay - x + 1}</span>`;
        fragment.appendChild(div);
    }

    // Fill current month's days
    for (let i = 1; i <= lastDay; i++) {
        const div = document.createElement('div');
        div.classList.add('day-cell');
        
        // Check if this date is today
        if (
            i === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        ) {
            div.classList.add('today');
        }

        div.innerHTML = `<span class="day-number">${i}</span>`;
        fragment.appendChild(div);
    }

    // Fill next month's leading days to complete the 42 cells grid
    const nextDaysCount = totalCells - (firstDayIndex + lastDay);
    for (let j = 1; j <= nextDaysCount; j++) {
        const div = document.createElement('div');
        div.classList.add('day-cell', 'next-month');
        div.innerHTML = `<span class="day-number">${j}</span>`;
        fragment.appendChild(div);
    }

    daysGrid.appendChild(fragment);
}

prevBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
});

nextBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
});

// Initialize on load
renderCalendar();
