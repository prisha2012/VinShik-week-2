import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import Input from "../components/Input";
import Button from "../components/Button";
import AuthLayout from "../components/AuthLayout";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { api } from "../lib/api";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const startCooldown = (secs = 30) => {
    setCooldown(secs);
    const interval = setInterval(() => {
      setCooldown((c) => {
        if (c <= 1) {
          clearInterval(interval);
          return 0;
        }
        return c - 1;
      });
    }, 1000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    if (!email) {
      setError("Email is required.");
      return;
    }
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    const expose = String(
      process.env.NEXT_PUBLIC_EXPOSE_EMAIL_EXISTENCE ?? "true"
    )
      .toLowerCase()
      .trim() === "true";
    const usingExternal = !!process.env.NEXT_PUBLIC_API_BASE_URL;
    const path = usingExternal
      ? process.env.NEXT_PUBLIC_FORGOT_PASSWORD_PATH || "/auth/forgot-password"
      : "/api/forgot-password";

    try {
      await api.post(path, { email });
      setSuccess(true);
      setMessage("We've sent a password reset link to your email. Please check your inbox and spam folder.");
      startCooldown(30);
    } catch (err) {
      const code = err?.data?.code || "";
      const notFound = err?.status === 404 || code === "EMAIL_NOT_FOUND";
      if (notFound && expose) {
        setError("This email is not registered with us.");
      } else {
 
        setSuccess(true);
        setMessage("If an account exists for this email, a password reset link has been sent. Please check your inbox and spam folder.");
        startCooldown(30);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (cooldown > 0 || !emailRegex.test(email)) return;
    setLoading(true);
    const usingExternal = !!process.env.NEXT_PUBLIC_API_BASE_URL;
    const path = usingExternal
      ? process.env.NEXT_PUBLIC_FORGOT_PASSWORD_PATH || "/auth/forgot-password"
      : "/api/forgot-password";
    try {
      await api.post(path, { email });
      setMessage("We’ve resent the password reset email. Please check your inbox and spam folder.");
      startCooldown(30);
    } catch (e) {
      setMessage("We’ve attempted to resend the email. If you don’t receive it, try again later or contact support.");
      startCooldown(30);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <Head>
        <title>Forgot Password • ZenAdvisors</title>
        <meta name="description" content="Reset your ZenAdvisors account password securely by receiving a reset link via email." />
      </Head>
      <Header compact />
      <main className="flex-1 overflow-hidden">
        <AuthLayout
          compact
          title="Forgot your password?"
          description="Enter your email address and we’ll send you a link to reset it."
        >
          {!success ? (
            <form className="space-y-6" onSubmit={handleSubmit} noValidate>
              <Input
                label="Email address"
                name="email"
                type="email"
                value={email}
                onChange={(e) => {
                  const val = e.target.value;
                  setEmail(val);
                  
                  if (error && emailRegex.test(val)) {
                    setError("");
                  }
                }}
                onBlur={() => {
                  if (!email) return;
                  if (!emailRegex.test(email)) {
                    setError("Please enter a valid email address.");
                  }
                }}
                placeholder="you@example.com"
                autoComplete="email"
                required
                error={error}
                helperText={!error ? "We'll never share your email." : undefined}
              />

              {}
              <div aria-live="polite" className="min-h-[1.25rem]">
                {error && (
                  <p role="alert" className="text-sm text-red-600 font-medium">{error}</p>
                )}
                {message && (
                  <p role="status" className="text-sm text-green-700 font-medium">{message}</p>
                )}
              </div>

              <div className="flex items-center gap-3">
                <Button type="submit" loading={loading} disabled={!email}>
                  {loading ? "Sending..." : "Send reset link"}
                </Button>
              </div>
            </form>
          ) : (
            <div className="space-y-5">
              <div className="rounded-md bg-green-50 p-4 border border-green-200">
                <div className="flex items-start gap-3">
                  <i className="ri-check-line text-green-600 text-xl leading-none mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-green-900">Email sent</p>
                    <p className="mt-1 text-sm text-green-800">{message}</p>
                    {email && (
                      <p className="mt-2 text-xs text-green-700">Sent to: <span className="font-medium">{email}</span></p>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={() => setSuccess(false)}
                  variant="secondary"
                  fullWidth={false}
                >
                  Use a different email
                </Button>
                <Button
                  onClick={handleResend}
                  disabled={cooldown > 0}
                  loading={loading}
                  fullWidth={false}
                >
                  {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend email"}
                </Button>
                <Link href="/login" className="inline-flex items-center justify-center rounded-md text-sm font-medium text-teal-700 hover:text-teal-800">
                  Back to Sign in
                </Link>
              </div>
            </div>
          )}

          <div className="mt-6 text-center text-sm text-gray-600">
            <span>Need help? </span>
            <a href="#" className="font-medium text-teal-700 hover:text-teal-600">Contact support</a>
          </div>
        </AuthLayout>
      </main>
      <Footer compact />
    </div>
  );
}

