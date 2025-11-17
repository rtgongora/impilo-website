import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, Lock, Mail, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import healthBg from '../../assets/images/IMG-20241126-WA0050.jpg';

const LoginForm = ({ onLoginSuccess }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@mohcc.gov.zw');
  const [password, setPassword] = useState('Admin@2024');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const result = await login(email, password);
      if (result.success) {
        if (onLoginSuccess) {
          onLoginSuccess();
        }
        // Redirect to admin dashboard
        navigate('/admin');
      } else {
        setError(result.error || 'Login failed');
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center py-12 px-4 bg-gray-900"
      style={{
        backgroundImage: `linear-gradient(rgba(3, 30, 15, 0.85), rgba(3, 30, 15, 0.85)), url(${healthBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="relative w-full max-w-md">
        <div className="absolute -inset-1 bg-gradient-to-r from-green-600 to-green-400 rounded-3xl blur opacity-30"></div>
        <div className="relative bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8">
          <div className="text-center mb-8 space-y-2">
            <p className="text-xs uppercase tracking-[0.4em] text-green-900">Impilo</p>
            <h2 className="text-3xl font-extrabold text-gray-900">Admin Login</h2>
            <p className="text-gray-600">Secure access to the Impilo management console</p>
          </div>

          <div className="mb-6 rounded-2xl border border-green-100 bg-green-50/70 p-4">
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-white p-2 shadow-sm">
                <ShieldCheck className="h-5 w-5 text-green-800" />
              </div>
              <div className="space-y-1 text-left">
                <p className="text-sm font-semibold text-gray-900">Current Credentials</p>
                <p className="text-xs text-gray-600">Use the onboarding credentials to sign in.</p>
                <div className="mt-2 space-y-1 text-sm font-mono text-gray-900">
                  <p>Email: <span className="font-semibold">admin@mohcc.gov.zw</span></p>
                  <p>Password: <span className="font-semibold">Admin@2024</span></p>
                </div>
              </div>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  placeholder="admin@mohcc.gov.zw"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  placeholder="Enter your password"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-green-900 to-green-800 text-white rounded-lg hover:from-green-800 hover:to-green-900 focus:outline-none focus:ring-2 focus:ring-green-900 focus:ring-offset-2 transition-all shadow-md hover:shadow-lg ${
                isLoading ? 'opacity-75 cursor-not-allowed' : ''
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;

