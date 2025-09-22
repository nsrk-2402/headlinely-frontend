import { createFileRoute } from '@tanstack/react-router'
import { SignupForm } from '@/components/signup-form'
import { useAuth } from '@/context/AuthContext';
import { useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';

export const Route = createFileRoute('/signup')({
  component: Signup,
})

function Signup() {
  
    const { user } = useAuth();
    const navigate = useNavigate();
    useEffect(() => {
            if (user) {
                navigate({ to: "/" })
            }
        }, [user, navigate])

  return (
    <>
      {!user && (
      <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
        <div className="flex w-full max-w-sm flex-col gap-6">
          <SignupForm />
        </div>
      </div>
      )}
  </>
  )
}
