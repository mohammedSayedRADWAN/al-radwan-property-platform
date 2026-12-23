import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";

const Login = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    setLoading(true);

    const { error } = isSignUp
      ? await signUp(email.trim(), password)
      : await signIn(email.trim(), password);

    setLoading(false);

    if (error) {
      toast.error(error.message);
    } else if (isSignUp) {
      toast.success(t('auth.checkEmail'));
    } else {
      toast.success(t('auth.successLogin'));
      navigate("/admin");
    }
  };

  return (
    <div className="w-full max-w-md bg-card rounded-2xl p-8 border border-border shadow-2xl relative z-10 animate-fade-in">
      <div className="flex items-center justify-center gap-2 mb-6">
        <h1 className="text-2xl font-bold text-foreground" style={{ fontFamily: 'var(--font-display)' }}>
          {isSignUp ? t('auth.signUp') : t('auth.login')}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">{t('auth.email')}</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="form-input-custom text-black px-3 py-2 w-full rounded border border-gray-300"
            required
            maxLength={255}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">{t('auth.password')}</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="form-input-custom text-black px-3 py-2 w-full rounded border border-gray-300"
            required
            minLength={6}
          />
        </div>
        <button type="submit" disabled={loading} className="btn-primary-custom w-full font-bold text-base mt-4 py-3">
          {loading ? t('auth.pleaseWait') : isSignUp ? t('auth.signUpBtn') : t('auth.signInBtn')}
        </button>
      </form>

      <p className="text-center text-sm text-muted-foreground mt-6">
        {isSignUp ? t('auth.alreadyAccount') : t('auth.noAccount')}{" "}
        <button onClick={() => setIsSignUp(!isSignUp)} className="text-primary font-medium hover:underline">
          {isSignUp ? t('auth.signInBtn') : t('auth.signUpBtn')}
        </button>
      </p>
    </div>
  );
};

export default Login;
