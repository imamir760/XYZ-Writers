import { LoginForm } from '@/components/login-form';
import { Logo } from '@/components/ui/logo';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
                <Logo />
            </div>
            <CardTitle className="font-headline text-2xl">Welcome Back</CardTitle>
            <CardDescription>Enter your credentials to access your account</CardDescription>
        </CardHeader>
        <LoginForm />
        <div className="pb-6 text-center text-sm">
            Don&apos;t have an account?{' '}
            <Link href="/signup" className="underline font-medium text-primary">
                Sign up
            </Link>
        </div>
      </Card>
    </div>
  );
}
