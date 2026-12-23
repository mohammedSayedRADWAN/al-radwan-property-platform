import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const adminAuthSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
});

type AdminAuthForm = z.infer<typeof adminAuthSchema>;

const AdminLogin = () => {
  const { t } = useTranslation();
  const [showPassword, setShowPassword] = useState(false);
  const { signIn, session, profile, signOut } = useAuth();
  const navigate = useNavigate();

  // Route security: Check admin role upon active session
  useEffect(() => {
    if (session && profile) {
      if (profile.role === 'admin') {
        toast.success("Welcome back, Administrator.");
        navigate("/admin/dashboard", { replace: true });
      } else {
        toast.error("Unauthorized. Secure Admin Portal Access Denied.");
        signOut();
      }
    }
  }, [session, profile, navigate, signOut]);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<AdminAuthForm>({
    resolver: zodResolver(adminAuthSchema),
    defaultValues: { email: "", password: "" }
  });

  const onSubmit = async (data: AdminAuthForm) => {
    try {
      const { error } = await signIn(data.email, data.password);
      if (error) throw error;
    } catch (e: any) {
      let message = e.message;
      if (message.includes("Invalid login credentials")) {
        message = "Incorrect administrative credentials.";
      }
      toast.error(message);
    }
  };

  return (
    <div className="w-full max-w-md bg-white/70 dark:bg-card/70 backdrop-blur-xl rounded-[2.5rem] p-8 sm:p-10 border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.1)] relative z-10 animate-in fade-in zoom-in-95 duration-500">
      
      {/* Header section */}
      <div className="text-center mb-10">
        <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner ring-1 ring-red-500/20">
          <img src="/img/logo.png" alt="Logo" className="w-8 h-8 object-contain drop-shadow" />
        </div>
        <h1 className="text-3xl font-bold text-foreground tracking-tight mb-2" style={{ fontFamily: 'var(--font-display)' }}>
          Admin Portal
        </h1>
        <p className="text-muted-foreground text-sm font-medium">
          Secure Administrative Gateway
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="space-y-1.5">
          <label className="text-sm font-bold text-foreground ml-1">{t('auth.email')}</label>
          <div className="relative">
            <input
              {...register("email")}
              type="email"
              placeholder="admin@radwan.com"
              className={`w-full bg-white dark:bg-background px-4 py-3.5 rounded-xl border ${errors.email ? 'border-red-500 ring-red-500' : 'border-gray-200 dark:border-white/10'} focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all outline-none font-medium text-foreground`}
            />
          </div>
          {errors.email && <p className="text-red-500 text-xs font-semibold ml-1">{errors.email.message}</p>}
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-bold text-foreground ml-1">{t('auth.password')}</label>
          <div className="relative">
            <input
              {...register("password")}
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              className={`w-full bg-white dark:bg-background px-4 py-3.5 rounded-xl border ${errors.password ? 'border-red-500 ring-red-500' : 'border-gray-200 dark:border-white/10'} focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all outline-none font-medium text-foreground pr-12`}
            />
            <button 
              type="button" 
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500 transition-colors p-1"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.password && <p className="text-red-500 text-xs font-semibold ml-1">{errors.password.message}</p>}
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting} 
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-base mt-8 py-4 rounded-xl shadow-[0_8px_20px_rgba(220,38,38,0.25)] hover:shadow-[0_12px_25px_rgba(220,38,38,0.35)] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:shadow-none"
        >
          {isSubmitting ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
             "Authenticate"
          )}
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;
