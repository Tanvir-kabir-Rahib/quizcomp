"use client";
import { useEffect, useState } from "react";
import { auth } from "../firebase/config";
import { useCreateUserWithEmailAndPassword } from "react-firebase-hooks/auth";
import { useRouter } from "next/navigation";
import { Label } from "@radix-ui/react-label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAuth } from "../contexts/authContext/auth";
import Link from "next/link";

export default function SignupPage() {
    const [createUserWithEmailAndPassword] = useCreateUserWithEmailAndPassword(auth);
    const [error, setError] = useState('');
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false)
    const { userLoggedIn, loading } = useAuth();
    const [department, setDepartment] = useState('');

    const DEPARTMENTS = ["CSE", "EEE", "MPE", "CEE", "BTM", "TVE"]

    useEffect(() => {
        if (!loading && userLoggedIn) {
            router.replace("/"); // already logged in → go home
        }
    }, [loading, userLoggedIn, router]);
    if (loading || userLoggedIn) {
        return null; // or <Spinner />
    }
    const handleSignup = async (e) => {
        e.preventDefault();
  
        try {
            const res = await createUserWithEmailAndPassword(e.target.email.value, e.target.password.value);
            alert('Signup successful!');
            fetch('http://localhost:8000/users', {  
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: e.target.name.value,
                    email: e.target.email.value,
                    department: e.target.department.value,
                    userType: 'contestant',
                    time: 0,
                    score: 0,
                }),
            }).then(response => response.json())            
                .then(data => {
                    console.log('Success:', data);
                })
                .catch((error) => {
                    console.error('Error:', error);
                });
            router.push('/');
        } catch (err) {
            setError(err.message);
        }
    };


    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4">
            <div className="w-full max-w-md space-y-8">
                <div className="space-y-2 text-center">
                    <h1 className="text-3xl font-bold text-foreground">RoboQuiz</h1>
                    <p className="text-muted-foreground">
                    </p>
                </div>

                <form onSubmit={handleSignup} className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" name="name" type="text" placeholder="Your name" required disabled={isLoading} />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="department">Department</Label>
                        <select
                            id="department"
                            name="department"
                            required
                            disabled={isLoading}
                            className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <option value="">Select your department</option>
                            {DEPARTMENTS.map((dept) => (
                                <option key={dept} value={dept}>
                                    {dept}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" name="email" type="email" placeholder="your@email.com" required disabled={isLoading} />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" name="password" type="password" placeholder="••••••••" required disabled={isLoading} />
                    </div>

                    {error && (
                        <div className="bg-destructive/10 border border-destructive/20 rounded p-3 text-destructive text-sm">
                            {error}
                        </div>
                    )}

                    <Button
                        type="submit"
                        className="w-full bg-orange-400 hover:bg-primary/90 text-primary-foreground font-semibold"
                        disabled={isLoading}
                    >
                        {isLoading ? "Loading..." : "Create Account"}
                    </Button>
                </form>
                    <p className="text-sm text-center text-muted-foreground">
                        Already have an account?{" "}
                        <Link href="/login" className="text-primary hover:underline">Login</Link>
                    </p>
            </div>
        </div>
    );
}