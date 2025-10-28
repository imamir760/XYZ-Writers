import { SignupForm } from '@/components/signup-form';
import { Logo } from '@/components/ui/logo';
import { Card } from '@/components/ui/card';
import Link from 'next/link';

export default function SignupPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-md">
        <div className="flex justify-center pt-8">
            <Logo />
        </div>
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
