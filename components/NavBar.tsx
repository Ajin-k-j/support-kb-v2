// components/NavBar.tsx
'use client';

import Link from 'next/link';
import { LogIn, LogOut, FileText, Shield } from 'lucide-react';
// Use relative path to fix alias resolution
import { useAuth } from '../context/AuthContext';
// Use relative path to fix alias resolution
import { auth } from '../lib/firebase';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

export default function NavBar() {
  const { user, loading } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success('Logged out successfully');
      router.push('/SignIn');
    } catch (error) {
      toast.error('Failed to log out');
    }
  };

  return (
    <nav className="w-full bg-card border-b border-border p-4 shadow-sm">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo/Brand Name */}
        <Link href="/" className="text-xl font-bold text-primary flex items-center gap-2">
          <FileText />
          Support KB
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-4">
          {!loading && (
            <>
              {user ? (
                // --- User is Logged In ---
                <>
                  {/* Link to Admin Panel (conditionally rendered) */}
                  {user.isAdmin && (
                    <Link href="/admin" className="text-sm font-medium hover:text-primary flex items-center gap-1.5">
                      <Shield size={16} />
                      Admin
                    </Link>
                  )}

                  {/* Welcome Message */}
                  <span className="text-sm text-muted-foreground">
                    Hi, {user.displayName || user.email}
                  </span>

                  {/* Logout Button */}
                  <button
                    onClick={handleLogout}
                    className="text-sm font-medium hover:text-primary flex items-center gap-1.5"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </>
              ) : (
                // --- User is Logged Out ---
                <>
                  <Link href="/SignIn" className="text-sm font-medium hover:text-primary flex items-center gap-1.5">
                    <LogIn size={16} />
                    Sign In
                  </Link>
                  <Link 
                    href="/SignUp" 
                    className="bg-primary text-primary-foreground px-3 py-1.5 rounded-md text-sm font-medium hover:bg-opacity-90"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

