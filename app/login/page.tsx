"use client";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/app/firebase/config";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../contexts/authContext/auth";
import { useEffect } from "react";

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const router = useRouter();
    const { userLoggedIn, loading } = useAuth();


  useEffect(() => {
    if (!loading && userLoggedIn) {
      router.replace("/"); // already logged in → go home
    }
  }, [loading, userLoggedIn, router]);
  if (loading || userLoggedIn) {
    return null; // or <Spinner />
  }

    const handleLogin = async (e) => {
        e.preventDefault();
            try {
                const res = await signInWithEmailAndPassword(auth, email, password);
                alert('Login successful!');
                router.push('/');

            } catch (err) {
                setError(err.message);
            }
    };


    return (
        <div className="shadow-xl p-6 rounded-lg lg:w-lg max-sm:w-5/6 mx-auto mt-48">
            <form className="flex flex-col gap-3 max-w-sm mx-auto" onSubmit={handleLogin}>
                <h2 className="text-xl font-semibold">Login</h2>
                <input
                    type="email"
                    placeholder="Email"
                    className="border p-2 rounded"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    className="border p-2 rounded"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                {error && <p className="text-red-500 text-sm">{error}</p>}
                <button className="bg-orange-400 text-white p-2 rounded hover:bg-green-700">Login</button>
            </form>
        </div>
    );
}