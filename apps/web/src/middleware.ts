'use server'
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
    console.log("Middleware triggered for:", request.nextUrl.pathname);
  
    const token = request.cookies.get("accessToken")?.value;
    const userRole = request.cookies.get("userRole")?.value;
  
    console.log("Token:", token, "UserRole:", userRole);
  
    if (!token || !userRole) {
      console.log("Redirecting to /sign-in: Missing token or userRole");
      return NextResponse.redirect(new URL("/sign-in", request.url));
    }
  
    const path = request.nextUrl.pathname;
  
    if (path.startsWith("/superadmin") && userRole === "SUPERADMIN") {
      console.log("Access granted for SUPERADMIN");
      return NextResponse.next();
    }
  
    if (path.startsWith("/lender") && userRole === "LENDER") {
      console.log("Access granted for LENDER");
      return NextResponse.next();
    }
  
    if (path.startsWith("/borrower") && userRole === "BORROWER") {
      console.log("Access granted for BORROWER");
      return NextResponse.next();
    }
  
    console.log("Redirecting to /access-denied: Role mismatch");
    return NextResponse.redirect(new URL("/access-denied", request.url));
  }
  

export const config = { 
     matcher: ["/superadmin/:path*", "/lender/:path*", "/borrower/:path*", "/superadmin", "/lender", "/borrower"],
};
