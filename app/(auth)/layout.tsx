// app/(auth)/layout.tsx

/*
  This layout will wrap all our auth pages (SignIn, SignUp).
  It's a Server Component that provides a simple centered layout.
*/
import '../globals.css';
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-muted min-h-screen flex items-center justify-center">
        {children}
      </body>
    </html>
  );
}
