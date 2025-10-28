import { LoginForm } from '@/components/login-form';
import { Logo } from '@/components/ui/logo';
import { Card } from '@/components/ui/card';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-md">
        <div className="flex justify-center pt-8">
            <Logo />
        </div>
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
