export function renderCourses(courses, onDelete, onBook) {
    const list = document.getElementById("course-list");
    if (!list) return;
    list.innerHTML = "";

    if (courses.length === 0) {
        list.innerHTML = '<div class="no-results">Tyvärr, vi hittade inga kurser som matchar din sökning.</div>';
        return;
    }

    courses.forEach(course => {
        const formatClass = course.format === 'Distans' ? 'badge-distans' : 
                            course.format === 'Hybrid' ? 'badge-hybrid' : 'badge-klassrum';

        const div = document.createElement("div");
        div.className = "course-card";

        div.innerHTML = `
            <span class="badge ${formatClass}">${course.format || 'Ej angivet'}</span>
            <h3>${course.title}</h3>
            <p><strong>Kursnummer:</strong> ${course.courseNumber}</p>
            <p><strong>Längd:</strong> ${course.days} dagar</p>
            <button class="toggle-btn">Visa detaljer</button>
            <button class="book-btn" data-id="${course.id}">Boka denna kurs</button>

            <div class="details" style="display:none; margin-top: 10px; border-top: 1px solid #ccc; padding-top: 10px;">
                <p><strong>Lärare:</strong> ${course.teacher}</p>
                <p><strong>Betyg:</strong> ${course.rating}</p>
                <p><strong>Kostnad:</strong> ${course.cost} kr</p>
                <p><strong>Format:</strong> ${course.format}</p>
                <p><strong>Datum:</strong> ${course.date}</p>
                <p><strong>Beskrivning:</strong> ${course.description}</p>
                <button class="delete-btn admin-only" data-id="${course.id}">Ta bort kurs</button>
            </div>
        `;

        const toggleBtn = div.querySelector('.toggle-btn');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                const details = div.querySelector('.details');
                if (details) {
                    details.style.display = details.style.display === 'none' ? 'block' : 'none';
                }
            });
        }

        const deleteBtn = div.querySelector('.delete-btn');
        if (deleteBtn) {
            deleteBtn.addEventListener('click', () => {
                onDelete(course.id);
            });
        }

        const bookBtn = div.querySelector('.book-btn');
        bookBtn.addEventListener('click', (e) => {
            if (e.target.textContent === "Boka denna kurs") {
                onBook(course.title);
                e.target.textContent = "Avboka";
                e.target.style.backgroundColor = "#ff4d4d";
            } else {
                alert("Bokning avbokad för: " + course.title);
                e.target.textContent = "Boka denna kurs";
                e.target.style.backgroundColor = "";
            }
        });

        list.appendChild(div);
    });
}