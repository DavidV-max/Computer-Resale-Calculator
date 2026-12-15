"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Mail } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { requestPasswordReset } from "@/lib/user-management"

export default function AdminForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const result = await requestPasswordReset(email.trim())
      if (result.success) {
        setSubmitted(true)
      } else {
        setError("We couldn’t send a reset link right now. Please try again later.")
      }
    } catch {
      setError("We couldn’t send a reset link right now. Please try again later.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-gradient-to-br from-blue-50 via-sky-50 to-slate-50 p-4">
      <Card className="w-full max-w-md border-0 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-blue-600 to-sky-600 text-white">
          <CardTitle className="text-xl">Reset your admin password</CardTitle>
          <CardDescription className="text-blue-100">
            Enter the email address associated with your admin account.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 pt-6">
          {error && (
            <Alert variant="destructive" role="alert">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          {submitted ? (
            <p className="text-sm leading-relaxed text-slate-700" role="status" aria-live="polite">
              If an account exists for that email, a password reset link will be sent shortly. Check your inbox and
              spam folder.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email address</Label>
                <div className="relative">
                  <Mail aria-hidden="true" className="absolute left-3 top-3 size-4 text-blue-500" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="pl-9"
                    placeholder="you@example.com"
                    required
                    disabled={loading}
                  />
                </div>
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Sending reset link…" : "Send reset link"}
              </Button>
            </form>
          )}
        </CardContent>
        <CardFooter className="border-t bg-slate-50">
          <Link href="/admin/login" className="inline-flex items-center gap-2 text-sm font-medium text-blue-700 hover:underline">
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to admin sign in
          </Link>
        </CardFooter>
      </Card>
    </main>
  )
}
