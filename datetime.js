const datetimeEl = document.getElementById('datetime');

function updateDateTime() {
    const now = new Date();
    const date = now.toLocaleDateString();
    const time = now.toLocaleTimeString();
    datetimeEl.textContent = `${date} | ${time}`;
}

setInterval(updateDateTime, 1000);
updateDateTime();
