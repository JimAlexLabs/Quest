import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Eye, EyeOff, Lock, Mail, ArrowLeft } from 'lucide-react';
import AuthAPI from '@/lib/api';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const navigate = useNavigate();

  async function onRegisterSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const firstName = String(fd.get("firstName") || "").trim();
    const lastName  = String(fd.get("lastName") || "").trim();
    const email     = String(fd.get("email") || "").trim();
    const username  = String(fd.get("username") || "").trim();
    const password  = String(fd.get("password") || "");

    try {
      await AuthAPI.register({ firstName, lastName, email, username, password });
      alert("Registration successful. Please sign in.");
    } catch (err:any) {
      alert(`Registration failed: ${err.message}`);
    }
  }

  async function onLoginSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const id = String(fd.get("emailOrUsername") || "").trim();
    const password = String(fd.get("password") || "");

    try {
      const payload = id.includes("@") ? { email: id, password } : { username: id, password };
      const { token, user } = await AuthAPI.login(payload);
      localStorage.setItem("fiberix_token", token);
      alert(`Welcome ${user?.username || user?.email}`);
      navigate('/dashboard');
    } catch (err:any) {
      alert(`Login failed: ${err.message}`);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-fiber-navy via-fiber-blue to-fiber-teal flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="backdrop-blur-sm bg-white/10 border-white/20 text-white">
          <CardHeader className="space-y-1">
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/')}
                className="text-white/70 hover:text-white"
              >
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <CardTitle className="text-2xl font-bold">
                {isRegistering ? 'Create Account' : 'Welcome Back'}
              </CardTitle>
            </div>
            <CardDescription className="text-white/70">
              {isRegistering ? 'Sign up for your Fiberix account' : 'Sign in to your Fiberix account'}
            </CardDescription>
          </CardHeader>
          <CardContent>
              {error && (
              <Alert className="border-red-500/50 bg-red-500/10 mb-4">
                  <AlertDescription className="text-red-200">{error}</AlertDescription>
                </Alert>
              )}
              
            {isRegistering ? (
              <form onSubmit={onRegisterSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-white/90">First Name</Label>
                      <Input
                      id="firstName"
                      name="firstName"
                        type="text"
                        placeholder="Enter your first name"
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/40"
                      required
                      />
                    </div>
                    <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-white/90">Last Name</Label>
                      <Input
                      id="lastName"
                      name="lastName"
                        type="text"
                        placeholder="Enter your last name"
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/40"
                      required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-white/90">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-white/50" />
                      <Input
                        id="email"
                      name="email"
                        type="email"
                        placeholder="Enter your email"
                        className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/40"
                      required
                      />
                    </div>
                  </div>
              <div className="space-y-2">
                <Label htmlFor="username" className="text-white/90">Username</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-white/50" />
                  <Input
                    id="username"
                      name="username"
                    type="text"
                    placeholder="Enter your username"
                    className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/40"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-white/90">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-white/50" />
                  <Input
                    id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      className="pl-10 pr-10 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/40"
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-white/10 text-white/50 hover:text-white"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary-glow to-accent hover:from-primary-glow/90 hover:to-accent/90 text-white"
                  disabled={loading}
                >
                  {loading ? 'Creating account...' : 'Create Account'}
                </Button>
              </form>
            ) : (
              <form onSubmit={onLoginSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="emailOrUsername" className="text-white/90">Email or Username</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-white/50" />
                    <Input
                      id="emailOrUsername"
                      name="emailOrUsername"
                      type="text"
                      placeholder="Enter your email or username"
                      className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/40"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="loginPassword" className="text-white/90">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-white/50" />
                    <Input
                      id="loginPassword"
                      name="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    className="pl-10 pr-10 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/40"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-white/10 text-white/50 hover:text-white"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-primary-glow to-accent hover:from-primary-glow/90 hover:to-accent/90 text-white"
                disabled={loading}
              >
                  {loading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>
            )}

            <div className="mt-6 text-center space-y-4">
              <div className="flex items-center justify-center space-x-2">
                <span className="text-white/70 text-sm">
                  {isRegistering ? 'Already have an account?' : "Don't have an account?"}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setIsRegistering(!isRegistering);
                    setError('');
                  }}
                  className="text-accent hover:text-accent/80 text-sm font-medium transition-colors"
                >
                  {isRegistering ? 'Sign In' : 'Create Account'}
                </button>
              </div>
              {!isRegistering && (
                <p className="text-white/70 text-sm">
                  Demo credentials: u12658 / P@ss12658
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login; 