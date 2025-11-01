// app/(root)/layout.tsx
// Use relative paths to fix alias resolution issues
// Import global styles (Tailwind) so utility classes are applied app-wide
import '../globals.css';
import { AuthProvider } from '../../context/AuthContext';
import NavBar from '../../components/NavBar';
import { Toaster } from 'react-hot-toast';

/*
  This is a Server Component by default, but it wraps Client Components.
  We add our AuthProvider here to provide auth state to all (root) pages.
  We also add the Toaster for notifications and the NavBar.
*/
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <html lang="en">
        <body className="min-h-screen flex flex-col">
          {/* Notification provider */}
          <Toaster position="bottom-right" />
          
          {/* Main navigation */}
          <NavBar />
          
          {/* Page content */}
          <main className="flex-grow container mx-auto px-4 py-8">
            {children}
          </main>
        </body>
      </html>
    </AuthProvider>
  );
}

