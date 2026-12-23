import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { Loader2, ArrowLeft } from "lucide-react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";

const resetSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
});

type ResetForm = z.infer<typeof resetSchema>;

export default function ForgotPassword() {
  const { resetPassword } = useAuth();
  const [success, setSuccess] = useState(false);
  const { t } = useTranslation();

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ResetForm>({
    resolver: zodResolver(resetSchema),
  });

  const onSubmit = async (data: ResetForm) => {
    try {
      const { error } = await resetPassword(data.email);
      if (error) throw error;
      
      setSuccess(true);
      toast.success("Password reset email sent! Check your inbox.");
    } catch (e: any) {
      toast.error(e.message || "Failed to send reset email.");
    }
  };

  return (
    <div className="w-full max-w-md bg-white/70 dark:bg-card/70 backdrop-blur-xl rounded-[2.5rem] p-8 sm:p-10 border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.1)] relative z-10 animate-in fade-in zoom-in-95 duration-500">
      <Link to="/login" className="inline-flex items-center text-sm font-bold text-muted-foreground hover:text-primary transition-colors mb-6 group">
        <ArrowLeft size={16} className="mr-1 group-hover:-translate-x-1 transition-transform" /> Back to Login
      </Link>

      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-foreground tracking-tight mb-2" style={{ fontFamily: 'var(--font-display)' }}>
          Reset Password
        </h1>
        <p className="text-muted-foreground text-sm font-medium">
          Enter your email and we'll send you a link to reset your password.
        </p>
      </div>

      {success ? (
        <div className="bg-primary/10 border border-primary/20 rounded-2xl p-6 text-center animate-in fade-in slide-in-from-bottom-4">
          <div className="w-12 h-12 bg-primary/20 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-foreground mb-1">Check your email</h3>
          <p className="text-sm text-muted-foreground">We've sent a password reset link to your email address.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-sm font-bold text-foreground ml-1">{t('auth.email')}</label>
            <input
              {...register("email")}
              type="email"
              placeholder="name@example.com"
              className={`w-full bg-white dark:bg-background px-4 py-3.5 rounded-xl border ${errors.email ? 'border-red-500 ring-red-500' : 'border-gray-200 dark:border-white/10'} focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none font-medium text-foreground`}
            />
            {errors.email && <p className="text-red-500 text-xs font-semibold ml-1">{errors.email.message}</p>}
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting} 
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-base mt-2 py-4 rounded-xl shadow-[0_8px_20px_rgba(var(--primary),0.25)] hover:shadow-[0_12px_25px_rgba(var(--primary),0.35)] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:shadow-none"
          >
            {isSubmitting ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              "Send Reset Link"
            )}
          </button>
        </form>
      )}
    </div>
  );
}
