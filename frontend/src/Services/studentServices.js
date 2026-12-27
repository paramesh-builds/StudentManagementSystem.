
import API_BASE_URL from "./api";
import { fetchCsrfToken } from "./csrfService";

async function getHeaders(includeJson = false, includeCsrf = false) {
    const headers = {};

    if (includeJson) {
        headers["Content-Type"] = "application/json";
    }

    if (includeCsrf) {
        headers["X-XSRF-TOKEN"] = await fetchCsrfToken();
    }

    return headers;
}

async function handleResponse(response) {
    const data = response.status === 204
        ? null
        : await response.json();

    if (!response.ok) {
        throw new Error(data?.message || "Something went wrong");
    }

    return data;
}

// GET: Fetch all students
export async function getAllStudents() {
    const response = await fetch(`${API_BASE_URL}/students`, {
        headers: await getHeaders(),
        credentials: "include"
    });

    return handleResponse(response);
}

// GET: Fetch student by ID
export async function getStudentById(studentId) {
    const response = await fetch(`${API_BASE_URL}/students/${studentId}`, {
        credentials: "include",
        headers: await getHeaders()
    });

    return handleResponse(response);
}

// POST: Add student
export async function addStudent(student) {
    const response = await fetch(`${API_BASE_URL}/students`, {
        credentials: "include",
        method: "POST",
        headers: await getHeaders(true, true),
        body: JSON.stringify(student)
    });

    return handleResponse(response);
}

// PUT: Update student
export async function updateStudent(studentId, student) {
    const response = await fetch(`${API_BASE_URL}/students/${studentId}`, {
        credentials: "include",
        method: "PUT",
        headers: await getHeaders(true, true),
        body: JSON.stringify(student)
    });

    return handleResponse(response);
}

// DELETE: Delete student
export async function deleteStudent(studentId) {
    const response = await fetch(`${API_BASE_URL}/students/${studentId}`, {
        credentials: "include",
        headers: await getHeaders(false, true),
        method: "DELETE"
    });

    return handleResponse(response);
}
