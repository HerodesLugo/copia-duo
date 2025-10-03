"use client"
import ROUTES_NAVIGATION from '@/constants/routes'
import { Button } from '@workspace/ui/components/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@workspace/ui/components/card'
import { Input } from  '@workspace/ui/components/input'
import { Label } from '@workspace/ui/components/label'
import { cn } from '@workspace/ui/lib/utils'
import { useRouter } from 'next/navigation'

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {

  const router = useRouter();
  const goToDashboard = () => router.push(ROUTES_NAVIGATION.DASHBOARD);

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
          <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your credentials to continue
          </CardDescription>
         </CardHeader>
        <CardContent>
          <form>
            <div className="flex flex-col gap-6">
              <div className="grid gap-3">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="m@example.com"
                  required
                />
              </div>
              <div className="grid gap-3">
                <div className="flex items-center">
                  <Label htmlFor="password">Contraseña</Label>
                  <a
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>
                <Input id="password" type="password" required />
              </div>
                <div className="flex flex-col gap-3">
                <Button type="submit" className="w-full" onClick={goToDashboard}>
                  Continue
                </Button>
               </div>
            </div>
            {/* Signup link intentionally removed per design requirements */}
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
