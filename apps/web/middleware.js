// import { withAuth } from "next-auth/middleware"

// export default withAuth(
//     () => {},
//     {
//         callbacks: {
//             // devuelve true si hay token (usuario autenticado)
//             authorized: ({ token }) => !!token,
//         },
//         // página de login
//         pages: {
//             signIn: "/login",
//         },
//     }
// )

// export const config = {
//     // matcher: [
//     //     // protege todo excepto _next, /login y archivos estáticos
//     //     '/((?!_next|login|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
//     //     '/(api|trpc)(.*)',
//     // ],
// }
export { default } from "next-auth/middleware"

export const config = { matcher: ["/example"] }