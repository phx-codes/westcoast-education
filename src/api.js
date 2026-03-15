const BASE_URL = 'http://localhost:3000/courses';

export async function getCourses() {
    try {
        const res = await fetch(BASE_URL);
        if (!res.ok) throw new Error("Kunde inte hämta kurser från servern.");
        return await res.json();
    } catch (error) {
        throw error;
    }
}

export async function addCourse(course) {
    try {
        const res = await fetch(BASE_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(course)
        });
        if (!res.ok) throw new Error("Kunde inte spara kursen.");
    } catch (error) {
        throw error;
    }
}

export async function deleteCourse(id) {
    try {
        const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error("Kunde inte radera kursen.");
    } catch (error) {
        throw error;
    }
}