import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { Loader2, Eye, EyeOff } from "lucide-react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { supabase } from "@/integrations/supabase/client";

const updateSchema = z.object({
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type UpdateForm = z.infer<typeof updateSchema>;

export default function UpdatePassword() {
  const { updatePassword } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isValidSession, setIsValidSession] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    // Determine if the user actually land here with a valid recovery token session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        setIsValidSession(true);
      } else {
        toast.error("Invalid or expired password reset link.");
        navigate("/login", { replace: true });
      }
      setCheckingSession(false);
    });
  }, [navigate]);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<UpdateForm>({
    resolver: zodResolver(updateSchema),
  });

  const onSubmit = async (data: UpdateForm) => {
    try {
      const { error } = await updatePassword(data.password);
      if (error) throw error;
      
      toast.success("Password successfully updated! You can now log in.");
      navigate("/login", { replace: true });
    } catch (e: any) {
      toast.error(e.message || "Failed to update password.");
    }
  };

  if (checkingSession) {
    return (
      <div className="w-full max-w-md bg-white/70 dark:bg-card/70 backdrop-blur-xl rounded-[2.5rem] p-10 flex flex-col items-center justify-center min-h-[300px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary mb-4" />
        <p className="text-muted-foreground font-medium">Verifying secure session...</p>
      </div>
    );
  }

  if (!isValidSession) return null;

  return (
    <div className="w-full max-w-md bg-white/70 dark:bg-card/70 backdrop-blur-xl rounded-[2.5rem] p-8 sm:p-10 border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.1)] relative z-10 animate-in fade-in zoom-in-95 duration-500">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-foreground tracking-tight mb-2" style={{ fontFamily: 'var(--font-display)' }}>
          Set New Password
        </h1>
        <p className="text-muted-foreground text-sm font-medium">
          Please enter your new password below.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="space-y-1.5">
          <label className="text-sm font-bold text-foreground ml-1">New Password</label>
          <div className="relative">
            <input
              {...register("password")}
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              className={`w-full bg-white dark:bg-background px-4 py-3.5 rounded-xl border ${errors.password ? 'border-red-500 ring-red-500' : 'border-gray-200 dark:border-white/10'} focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none font-medium text-foreground pr-12`}
            />
            <button 
              type="button" 
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors p-1"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.password && <p className="text-red-500 text-xs font-semibold ml-1">{errors.password.message}</p>}
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-bold text-foreground ml-1">Confirm Password</label>
          <div className="relative">
            <input
              {...register("confirmPassword")}
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              className={`w-full bg-white dark:bg-background px-4 py-3.5 rounded-xl border ${errors.confirmPassword ? 'border-red-500 ring-red-500' : 'border-gray-200 dark:border-white/10'} focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none font-medium text-foreground pr-12`}
            />
          </div>
          {errors.confirmPassword && <p className="text-red-500 text-xs font-semibold ml-1">{errors.confirmPassword.message}</p>}
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting} 
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-base mt-2 py-4 rounded-xl shadow-[0_8px_20px_rgba(var(--primary),0.25)] hover:shadow-[0_12px_25px_rgba(var(--primary),0.35)] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:shadow-none"
        >
          {isSubmitting ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            "Update Password"
          )}
        </button>
      </form>
    </div>
  );
}
