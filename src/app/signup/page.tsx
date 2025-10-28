import { SignupForm } from '@/components/signup-form';
import { Logo } from '@/components/ui/logo';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function SignupPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
                <Logo />
            </div>
            <CardTitle className="font-headline text-2xl">Create an Account</CardTitle>
            <CardDescription>Enter your details to start your journey with us</CardDescription>
        </CardHeader>
        <SignupForm />
        <div className="pb-6 text-center text-sm">
            Already have an account?{' '}
            <Link href="/login" className="underline font-medium text-primary">
                Login
            </Link>
        </div>
      </Card>
    </div>
  );
}
