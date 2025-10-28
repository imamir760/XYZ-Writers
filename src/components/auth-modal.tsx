'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LoginForm } from './login-form';
import { SignupForm } from './signup-form';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';

type AuthModalProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  initialTab?: 'login' | 'signup';
};

export function AuthModal({ isOpen, onOpenChange, initialTab = 'login' }: AuthModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] p-0">
        <VisuallyHidden>
          <DialogTitle>Authentication</DialogTitle>
          <DialogDescription>Login or sign up to access your account.</DialogDescription>
        </VisuallyHidden>
        <Tabs defaultValue={initialTab} className="w-full">
          <DialogHeader className="p-6 pb-0">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>
          </DialogHeader>
          <TabsContent value="login">
            <LoginForm />
          </TabsContent>
          <TabsContent value="signup">
            <SignupForm />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
