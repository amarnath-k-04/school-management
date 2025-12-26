"use client"
import {
  Card,CardContent,CardDescription,CardFooter,CardHeader,CardTitle,
} from "@/components/ui/card"
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { login } from "@/lib/auth"





export default function LoginPage(){
  const router = useRouter()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleLogin = () => {
    if (!email || !password) {
      setError("All fields are required")
      return
    }

    const success = login(email, password)

    if (!success) {
      setError("Password must contain atleast 6 characters")
    } else {
      router.push("/dashboard")
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen ">
        <Card className="bg-white shadow-md rounded px-8 p-6  mx-4 w-full max-w-md sm:p-8">
           <CardHeader>
                <CardTitle className="text-2xl sm:text-3xl font-bold mb-3 text-center
                bg-linear-to-r text-transparent from-blue-500 to-purple-500 bg-clip-text  inline-block pb-1">Login
                </CardTitle>
           </CardHeader>
           <CardContent>
                <form  onSubmit={(e) => {
                   e.preventDefault()
                      handleLogin()
                     }}>
    
                    <div className="mb-6 ">
                     <Label htmlFor="email" className="block text-gray-700 text-md font-semibold mb-2">Email</Label>
                     <div>
                        <Input id="email" type="email"  onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email address" className="bg-secondary/50" />
                     </div>
                    </div>
                     <div className="mb-6 ">
                     <Label htmlFor="email" className="block text-gray-700 text-md font-semibold mb-2">Password</Label>
                     <div>
                        <Input id="password" type="password"   onChange={(e) => setPassword(e.target.value)}  placeholder="Enter your password" className="bg-secondary/50" />
                     </div>
                    </div>
                      {error && <p className="text-red-500 text-sm">{error}</p>}
                    <div className="flex items-center justify-center">
                    <Button className="w-full mt-2" type="submit">Login</Button>
                    </div>
                    <div className="flex items-center justify-between mt-7">
                        <div className="flex items-center space-x-2">
                            <Checkbox/>
                            <Label className="text-sm font-medium" htmlFor="remember">Remember Me</Label>
                        </div>
                        <Link href='#' className="text-sm text-primary hover:underline">Forgot password?</Link>
                    </div>
                    <div>
                    </div>
                </form>
           </CardContent>
           
           <CardFooter className="flex justify-center">
            <p className="text-sm text-muted-foreground">
                Don't have an account?{" "}
                <Link className="hover:underline font-medium text-primary" href={"/register"}>Register</Link>
            </p>
           </CardFooter>

        </Card>


    </div>
  )
}