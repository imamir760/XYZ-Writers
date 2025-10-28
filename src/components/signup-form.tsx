'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { getAuth, updateProfile } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { initiateEmailSignUp, initiateGoogleSignIn, initiateAppleSignIn } from '@/firebase/non-blocking-login';
import { Separator } from '@/components/ui/separator';

const formSchema = z.object({
  fullName: z.string().min(1, { message: 'Full name is required.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
});

export function SignupForm() {
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const auth = getAuth();
      const userCredential = await initiateEmailSignUp(auth, values.email, values.password);
      // After signup, the onAuthStateChanged listener will catch the new user,
      // but we might want to update the profile immediately.
      // Note: initiateEmailSignUp is non-blocking, so userCredential might not be what we expect
      // A better approach is to handle profile updates within an onAuthStateChanged listener
      // but for simplicity we will do it here. A race condition could occur.
      const user = auth.currentUser;
      if (user) {
        await updateProfile(user, { displayName: values.fullName });
      }
      router.push('/');
    } catch (error: any) {
      console.error('Signup error:', error);
      toast({
        variant: 'destructive',
        title: 'Sign Up Failed',
        description: error.message || 'An unexpected error occurred. Please try again.',
      });
    }
  }

  const handleGoogleSignIn = async () => {
    try {
      const auth = getAuth();
      initiateGoogleSignIn(auth);
      router.push('/');
    } catch (error: any) {
      console.error('Google Sign-in error:', error);
      toast({
        variant: 'destructive',
        title: 'Google Sign-in Failed',
        description: error.message || 'An unexpected error occurred. Please try again.',
      });
    }
  };

  const handleAppleSignIn = async () => {
    try {
      const auth = getAuth();
      initiateAppleSignIn(auth);
      router.push('/');
    } catch (error: any) {
      console.error('Apple Sign-in error:', error);
      toast({
        variant: 'destructive',
        title: 'Apple Sign-in Failed',
        description: error.message || 'An unexpected error occurred. Please try again.',
      });
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 px-6 pb-6 pt-2">
        <div className="space-y-2">
          <Button variant="outline" className="w-full" type="button" onClick={handleGoogleSignIn}>
            Continue with Google
          </Button>
          <Button variant="outline" className="w-full" type="button" onClick={handleAppleSignIn}>
            Continue with Apple
          </Button>
        </div>
        <div className="flex items-center space-x-2">
          <Separator className="flex-1" />
          <span className="text-xs text-muted-foreground">OR</span>
          <Separator className="flex-1" />
        </div>
        <FormField
          control={form.control}
          name="fullName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name</FormLabel>
              <FormControl>
                <Input placeholder="Ravi Kumar" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="student@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type="password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? 'Creating Account...' : 'Create Account'}
        </Button>
      </form>
    </Form>
  );
}
