"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Mail, Lock, User, Building, ArrowRight } from "lucide-react";
import { Logo } from "@/components/Logo";

export default function TpoSignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [collegeName, setCollegeName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/tpo-signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, collegeName }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to register TPO account.");
        setLoading(false);
      } else {
        router.push("/tpo-login?registered=true");
      }
    } catch {
      setError("An unexpected error occurred. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen relative overflow-hidden bg-gray-50 dark:bg-[#0b2227] p-4 transition-colors">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[140px] -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[140px] -z-10 pointer-events-none" />

      <Card className="border-gray-200 dark:border-slate-800 bg-white dark:bg-[#143a41] shadow-2xl w-full max-w-md relative transition-colors">
        <CardContent className="p-8 sm:p-10 space-y-6">
          {/* Branding */}
          <div className="text-center space-y-2 flex flex-col items-center">
            <Logo href="/" size="lg" className="mb-2" />
            <Badge variant="outline" className="text-xs text-[#006f73] dark:text-emerald-400 border-[#006f73]/30 dark:border-emerald-500/30">
              College Head / TPO Portal
            </Badge>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">
              Register TPO / College Head
            </h2>
            <p className="text-xs text-gray-500 dark:text-slate-400">
              Create your institutional account to view student assessments
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-medium text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="name" className="flex items-center gap-1.5 text-gray-700 dark:text-slate-300 text-xs font-medium">
                <User className="w-3.5 h-3.5 text-[#006f73] dark:text-emerald-400" />
                Full Name
              </Label>
              <Input
                id="name"
                placeholder="Dr. John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="collegeName" className="flex items-center gap-1.5 text-gray-700 dark:text-slate-300 text-xs font-medium">
                <Building className="w-3.5 h-3.5 text-[#006f73] dark:text-emerald-400" />
                College Name
              </Label>
              <Input
                id="collegeName"
                placeholder="Pravara Rural Engineering College"
                value={collegeName}
                onChange={(e) => setCollegeName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email" className="flex items-center gap-1.5 text-gray-700 dark:text-slate-300 text-xs font-medium">
                <Mail className="w-3.5 h-3.5 text-[#006f73] dark:text-emerald-400" />
                College Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="head@pravaraengineering.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password" className="flex items-center gap-1.5 text-gray-700 dark:text-slate-300 text-xs font-medium">
                <Lock className="w-3.5 h-3.5 text-[#006f73] dark:text-emerald-400" />
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-[#006f73] dark:bg-emerald-600 hover:bg-[#14574f] dark:hover:bg-emerald-700 text-white font-medium py-2.5 transition-all"
              disabled={loading}
            >
              {loading ? "Registering..." : "Register TPO Account"}
              {!loading && <ArrowRight className="w-4 h-4 ml-2" />}
            </Button>
          </form>

          <div className="pt-4 border-t border-gray-200 dark:border-slate-800 text-center text-xs text-gray-500 dark:text-slate-400 flex items-center justify-between">
            <Link href="/tpo-login" className="hover:text-[#006f73] dark:hover:text-emerald-400 transition-colors">
              Already have an account? Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
