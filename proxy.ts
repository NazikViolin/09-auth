import { NextRequest, NextResponse } from "next/server";
import { parseSetCookie } from "cookie";
import { checkSession } from "./lib/api/serverApi";

const privateRoutes = ["/profile", "/notes"];
const publicRoutes = ["/sign-in", "/sign-up"];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const accessToken = request.cookies.get("accessToken")?.value;
  const refreshToken = request.cookies.get("refreshToken")?.value;

  const isPublicRoute = publicRoutes.some((route) =>
    pathname.startsWith(route),
  );
  const isPrivateRoute = privateRoutes.some((route) =>
    pathname.startsWith(route),
  );

  if (accessToken) {
    if (isPublicRoute) {
      return NextResponse.redirect(new URL("/profile", request.url));
    }
    return NextResponse.next();
  }

  if (refreshToken) {
    try {
      const sessionRes = await checkSession();
      const setCookie = sessionRes.headers["set-cookie"];

      if (setCookie) {
        const cookieArray = Array.isArray(setCookie) ? setCookie : [setCookie];

        const cookiesMap = new Map(
          request.cookies.getAll().map((c) => [c.name, c.value]),
        );
        for (const cookieStr of cookieArray) {
          const parsed = parseSetCookie(cookieStr);
          if (parsed.value) {
            cookiesMap.set(parsed.name, parsed.value);
          }
        }
        const cookieHeader = Array.from(
          cookiesMap,
          ([name, value]) => `${name}=${value}`,
        ).join("; ");

        const requestHeaders = new Headers(request.headers);
        requestHeaders.set("cookie", cookieHeader);

        const response = isPublicRoute
          ? NextResponse.redirect(new URL("/profile", request.url))
          : NextResponse.next({ request: { headers: requestHeaders } });

        for (const cookieStr of cookieArray) {
          response.headers.append("set-cookie", cookieStr);
        }
        return response;
      }
    } catch {
      // сесію не вдалося оновити, вважаємо користувача неавторизованим
    }
  }

  if (isPrivateRoute) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/profile/:path*", "/notes/:path*", "/sign-in", "/sign-up"],
};
