
export function getCsrfToken(){
    // XSRF-TOKEN=ABC123; theme=dark; language=en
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