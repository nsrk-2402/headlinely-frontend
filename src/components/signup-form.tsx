import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { useAuth } from "@/context/AuthContext"

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
    const { signup } = useAuth()
    const [fullName, setFullName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    
    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setError(null)
        setLoading(true)
        try {
            await signup(email, password, fullName)
      // ✅ user is auto-authenticated since cookie was set
            window.location.href = "/" // redirect after signup
            } catch (err: any) {
            setError(err.response?.data?.detail || "Signup failed")
            } finally {
            setLoading(false)
            }
        }
    return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Welcome</CardTitle>
          <CardDescription>
            Signup with your Google or Github account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-6">
              <div className="flex flex-col gap-4">
                <Button variant="outline" className="w-full">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <path
                      d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                      fill="currentColor"
                    />
                  </svg>
                  Signup with Google
                </Button>
                <Button variant="outline" className="w-full">
                  <svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10,0 C4.478,0 0,4.478 0,10 C0,14.522 2.862,18.364 6.833,19.721 C7.34,19.822 7.52,19.502 7.52,19.229 C7.52,18.891 7.508,17.787 7.508,16.415 C7.508,15.459 7.828,14.835 8.187,14.517 C5.96,14.263 3.62,13.396 3.62,9.458 C3.62,8.338 4.008,7.424 4.65,6.706 C4.546,6.447 4.203,5.404 4.748,3.992 C4.748,3.992 5.586,3.717 7.495,5.043 C8.294,4.816 9.15,4.702 10,4.702 C10.85,4.702 11.705,4.816 12.503,5.043 C14.414,3.717 15.254,3.992 15.254,3.992 C15.797,5.404 15.454,6.447 15.351,6.706 C15.99,7.424 16.381,8.338 16.381,9.458 C16.381,13.386 14.046,14.266 11.825,14.525 C12.111,14.781 12.37,15.233 12.46,15.896 C13.03,16.158 14.478,16.611 15.37,15.044 C15.37,15.044 15.899,14.059 16.903,13.987 C16.903,13.987 17.878,13.974 16.971,14.61 C16.971,14.61 16.316,14.925 15.861,16.11 C15.861,16.11 15.274,17.94 12.492,17.32 C12.487,18.177 12.478,18.985 12.478,19.229 C12.478,19.5 12.662,19.817 13.161,19.722 C17.135,18.367 20,14.523 20,10 C20,4.478 15.522,0 10,0" 
                    fill="currentColor"
                    />
                  </svg>
                  Signup with Github
                </Button>
              </div>
              <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
                <span className="bg-card text-muted-foreground relative z-10 px-2">
                  Or continue with
                </span>
              </div>
              <div className="grid gap-6">
                {/* Full Name */}
                <div className="grid gap-3">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    type="text"
                    placeholder="John Doe"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="grid gap-3">
                  <div className="flex items-center">
                    <Label htmlFor="password">Password</Label>
                    <a
                      href="#"
                      className="ml-auto text-sm underline-offset-4 hover:underline"
                    >
                      Forgot your password?
                    </a>
                  </div>
                  <Input 
                  id="password" 
                  type="password" 
                  required 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}/>
                </div>
                <Button type="submit" className="w-full" disabled={loading} >
                  {loading ? "Signing up..." : "Signup"}
                </Button>
                {error && (
                  <p className="text-red-500 text-sm text-center">{error}</p>
                )}
              </div>
              <div className="text-center text-sm">
                Already have an account?{" "}
                <a href="/login" className="underline underline-offset-4">
                  Log in
                </a>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
      <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </div>
    </div>
  )
}
