import { getCourses, addCourse, deleteCourse } from './api.js';
import { renderCourses } from './ui.js';

let allCourses = [];

function showError(message) {
    const list = document.getElementById("course-list");
    if (list) {
        list.innerHTML = `<p style="color: red; padding: 20px; border: 1px solid red; text-align: center;"><strong>Fel:</strong> ${message}</p>`;
    }
}

async function init() {
    if (localStorage.getItem('isAdmin') === 'true') {
        document.body.classList.add('admin-mode');
        const adminBtn = document.getElementById('admin-login-btn');
        if (adminBtn) adminBtn.textContent = 'Logga ut (Elev-vy)';
    }

    try {
        allCourses = await getCourses();
        renderFilteredCourses();
    } catch (error) {
        showError("Servern svarar inte. Kontrollera att json-server körs.");
    }
}

function handleBooking(title) {
    const name = prompt(`Ange ditt namn för att boka kursen: ${title}`);
    if (name) {
        alert(`Tack ${name}! Din bokning för ${title} är registrerad.`);
    }
}

function renderFilteredCourses() {
    const searchInput = document.getElementById('search-bar');
    const searchTerm = searchInput ? searchInput.value.toLowerCase() : "";
    
    const filtered = allCourses.filter(c => 
        c.title.toLowerCase().includes(searchTerm)
    );
    
    renderCourses(
        filtered, 
        async (id) => {
            try {
                await deleteCourse(id);
                allCourses = await getCourses();
                renderFilteredCourses();
            } catch (error) {
                showError("Kunde inte ta bort kursen. Försök igen.");
            }
        },
        handleBooking
    );
}

const adminBtn = document.getElementById('admin-login-btn');
if (adminBtn) {
    adminBtn.addEventListener('click', () => {
        document.body.classList.toggle('admin-mode');
        const isAdmin = document.body.classList.contains('admin-mode');
        
        localStorage.setItem('isAdmin', isAdmin);
        adminBtn.textContent = isAdmin ? 'Logga ut (Elev-vy)' : 'Logga in som Admin';
    });
}

const searchBar = document.getElementById('search-bar');
if (searchBar) {
    searchBar.addEventListener('input', renderFilteredCourses);
}

const form = document.getElementById('course-form');
if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        try {
            const newCourse = {
                title: document.getElementById('title').value,
                courseNumber: document.getElementById('courseNumber').value,
                days: parseInt(document.getElementById('days').value),
                cost: parseInt(document.getElementById('cost').value),
                teacher: document.getElementById('teacher').value,
                rating: 0,
                format: "Klassrum",
                date: new Date().toISOString().split('T')[0],
                description: "Ny kurs"
            };
            await addCourse(newCourse);
            form.reset();
            allCourses = await getCourses();
            renderFilteredCourses();
        } catch (error) {
            showError("Kunde inte lägga till kursen.");
        }
    });
}

init();