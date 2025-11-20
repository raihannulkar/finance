import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isProtectedRoute = createRouteMatcher([
  "/dashboard(.*)",
  "/account(.*)",
  "/transaction(.*)", // FIXED spelling
]);

export default clerkMiddleware(async (auth, req) => {
  const { userId } = await auth();

  // Make sign-in and sign-up PUBLIC
  const publicRoutes = ["/sign-in(.*)", "/sign-up(.*)"];

  const isPublic =
    publicRoutes.some((r) => req.nextUrl.pathname.match(r)) ||
    !isProtectedRoute(req);

  if (!userId && !isPublic) {
    const { redirectToSignIn } = await auth();
    return redirectToSignIn();
  }
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
