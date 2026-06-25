import { NextResponse } from 'next/server';

export function middleware(request) {
  // We now let the dashboard page handle the lock screen directly instead of redirecting here.
  return NextResponse.next();
}

export const config = {
  matcher: '/dashboard/:path*',
};
