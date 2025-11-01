// app/(auth)/SignUp/page.tsx
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
// Use relative path to fix alias resolution
import { auth, db } from '../../../lib/firebase';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { setDoc, doc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import Link from 'next/link';

// Define the validation schema using Zod
const formSchema = z.object({
  displayName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

// Infer the form type from the schema
type SignUpFormValues = z.infer<typeof formSchema>;

export default function SignUpPage() {
  const router = useRouter();
  const form = useForm<SignUpFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      displayName: '',
      email: '',
      password: '',
    },
  });

  const { isSubmitting, errors } = form.formState;

  const onSubmit = async (values: SignUpFormValues) => {
    const toastId = toast.loading('Creating account...');
    try {
      // 1. Create the user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        values.email,
        values.password
      );
      
      const user = userCredential.user;

      // 2. Update the user's profile (display name) in Auth
      await updateProfile(user, {
        displayName: values.displayName,
      });

      // 3. Create the user document in Firestore (for custom roles like 'isAdmin')
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        email: values.email,
        displayName: values.displayName,
        isAdmin: false, // Default role is not admin
      });
      
      toast.success('Account created successfully!', { id: toastId });
      router.push('/'); // Redirect to home page after sign up
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || 'Failed to create account', { id: toastId });
    }
  };

  return (
    <div className="w-full max-w-md p-8 space-y-6 bg-card rounded-lg shadow-md border border-border">
      <h1 className="text-2xl font-bold text-center">Create your Account</h1>
      
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        {/* Display Name Field */}
        <div>
          <label className="text-sm font-medium">Name</label>
          <input
            {...form.register('displayName')}
            className="w-full px-3 py-2 mt-1 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            disabled={isSubmitting}
          />
          {errors.displayName && <p className="text-red-500 text-xs mt-1">{errors.displayName.message}</p>}
        </div>

        {/* Email Field */}
        <div>
          <label className="text-sm font-medium">Email</label>
          <input
            {...form.register('email')}
            className="w-full px-3 py-2 mt-1 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            disabled={isSubmitting}
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>

        {/* Password Field */}
        <div>
          <label className="text-sm font-medium">Password</label>
          <input
            type="password"
            {...form.register('password')}
            className="w-full px-3 py-2 mt-1 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            disabled={isSubmitting}
          />
          {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-2 bg-primary text-primary-foreground rounded-md font-medium disabled:opacity-50"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Creating Account...' : 'Sign Up'}
        </button>
      </form>

      {/* Link to Sign In */}
      <p className="text-sm text-center text-muted-foreground">
        Already have an account?{' '}
        <Link href="/SignIn" className="font-medium text-primary hover:underline">
          Sign In
        </Link>
      </p>
    </div>
  );
}

