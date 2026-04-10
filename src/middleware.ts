export { default } from "next-auth/middleware";

// Protect the /dashboard route — unauthenticated users will be
// redirected to the sign-in page configured in authOptions.pages.
export const config = {
  matcher: ["/dashboard/:path*"],
};
