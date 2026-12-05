import LoginForm from "../../features/auth/components/loginForm";
import Link from "next/link";

export default function Login () {
    return (
        <main className="min-h-screen bg-[#FAFAFA] px-5 py-8">
        
             
              <header className="mb-10">
                <h2 className="text-lg font-bold text-[#001848]">
                  ◈ TASKLY
                </h2>
              </header>
        
             
              <div className="mx-auto w-full max-w-[576px] rounded-xl bg-[#FAFAFA] px-6 py-10 shadow-[0px_24px_48px_0px_rgba(4,27,60,0.06)] sm:px-10">
        
                <div className="mb-8 text-center">
                   <h1 className="text-2xl font-semibold text-[#001848]">
                      Welcome Back
                  </h1>
        
                  <p className="mt-2 text-xs text-[#4F5F7B]">
                   Please enter your details to access your workspace
                  </p>
                </div>
        
                <LoginForm />
        
                <p className="mt-10 text-center text-xs text-[#4F5F7B]">
                  Don't have an account? {" "}
                  <Link
                    href="/signUp"
                    className="font-semibold text-[#001848] hover:underline"
                  >
                    Sign up
                  </Link>
                </p>
        
              </div>
            </main>
    )
}