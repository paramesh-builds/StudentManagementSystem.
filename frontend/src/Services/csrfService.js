let csrfToken = null;

export function setCsrfToken(token) {
    csrfToken = token;
}
export function getCsrfToken(){
    // First use the token received from the backend
    if (csrfToken) {
        return csrfToken;
    }

    // Fallback for local development
    const cookies = document.cookie.split(";");
    const csrfCookie = cookies.find( cookie =>
        cookie.trim().startsWith("XSRF-TOKEN=")
    )

    //decocde the spaces like %20 and back to _ space
    // XSRF-TOKEN=ABC123
    return csrfCookie
           ? decodeURIComponent(csrfCookie.split("=")[1])
           : null
}