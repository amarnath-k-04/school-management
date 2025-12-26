"use client"
import {
  Card,CardContent,CardFooter,CardHeader,CardTitle,CardDescription
} from "@/components/ui/card"

import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { useRouter } from 'next/navigation';
import { useState } from "react"




export default function RegisterPage(){
  const router = useRouter()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [error, setError] = useState("")

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()

    if (!email || !password || !confirmPassword) {
      setError("All fields are required")
      return
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters")
      return
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match")
      return
    }

    router.push("/login")
  }
  return (
   
    <div className="min-h-screen flex items-center justify-center p-4">
    <Card className="shadow-md rounded px-8 p-6  mx-4 w-full max-w-md sm:p-8 ">
    <CardHeader className="space-y-1 text-center">
      <CardTitle className="text-2xl sm:text-3xl font-bold">
        Create an account
      </CardTitle>
      <CardDescription className="text-md">
        Enter your information to get started
      </CardDescription>
    </CardHeader>
    <CardContent>
        <form action="" className="space-y-4">
        <div className="space-y-2">
        <Label htmlFor="name">Full Name</Label>
        <Input id="name" type="text" placeholder="Enter your name"></Input>
        </div>
        <div className="space-y-2">
        <Label htmlFor="name">Email</Label>
        <Input id="email" onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Enter your email address"></Input>
        </div>
        <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input id="password" onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Enter Password"></Input>
        </div>
        <div className="space-y-2">
        <Label htmlFor="confirm-password">Confirm Password</Label>
        <Input id="confirm-password"  onChange={(e) => setConfirmPassword(e.target.value)} type="password" placeholder="Confirm Password"></Input>
        </div>
         {error && <p className="text-red-500 text-sm">{error}</p>}
        <div className="flex items-center justify-center">
        <Button onClick={handleRegister} className="w-full mt-2 bg-blue-600" type="submit">Login</Button>
        </div>
        </form>
    </CardContent>
     <CardFooter className="flex justify-center">
            <p className="text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link className="hover:underline font-medium text-primary" href={"/login"}>Login</Link>
            </p>
           </CardFooter>
    </Card>
    </div>
  )
}