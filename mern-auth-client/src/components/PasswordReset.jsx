import { useState } from 'react';
import { Mail, ArrowLeft, ArrowRight, CheckCircle, AlertCircle, Lock, Key } from 'lucide-react';
import { toast } from 'react-toastify';
import { useAuth } from '../hooks/useAuth';

const PasswordReset = ({ onSwitchToLogin }) => {
  const [step, setStep] = useState('email'); // 'email', 'sent', 'newPassword', 'success'
  const [formData, setFormData] = useState({
    email: '',
    newPassword: '',
    confirmPassword: '',
    resetCode: ''
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { sendResetOtp, resetPassword } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      if (step === 'email') {
        const result = await sendResetOtp(formData.email);
        
        if (result.success) {
          toast.success('Password reset instructions sent to your email!');
          setStep('sent');
        } else {
          toast.error(result.message || 'Failed to send reset instructions');
          setErrors({ general: result.message });
        }
      } else if (step === 'newPassword') {
        if (formData.newPassword !== formData.confirmPassword) {
          setErrors({ confirmPassword: 'Passwords do not match' });
          setLoading(false);
          return;
        }
        
        const result = await resetPassword({
          email: formData.email,
          otp: formData.resetCode,
          newPassword: formData.newPassword
        });
        
        if (result.success) {
          toast.success('Password reset successfully!');
          setStep('success');
        } else {
          toast.error(result.message || 'Password reset failed');
          setErrors({ general: result.message });
        }
      }
    } catch (error) {
      console.error('Password reset error:', error);
      const errorMessage = 'An error occurred. Please try again.';
      toast.error(errorMessage);
      setErrors({ general: errorMessage });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  const renderEmailStep = () => (
    <>
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-slate-850/80 backdrop-blur-lg rounded-3xl border border-slate-700/50 shadow-2xl mb-8">
          <Mail className="w-10 h-10 text-primary" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-3">Reset Password</h1>
        <p className="text-slate-400 text-lg">Enter your email to receive reset instructions</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-3">
          <label htmlFor="email" className="text-white font-semibold text-sm block">
            Email Address
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Mail className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="block w-full pl-12 pr-4 py-4 bg-slate-800/50 backdrop-blur-sm border border-slate-600/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 text-white placeholder-slate-400 transition-all duration-300"
              placeholder="Enter your email address"
              required
            />
          </div>
          {errors.email && (
            <p className="text-red-400 text-sm font-medium flex items-center">
              <AlertCircle className="w-4 h-4 mr-2" />
              {errors.email}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary hover:bg-darker-blue text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-300 flex items-center justify-center group shadow-xl hover:shadow-2xl disabled:opacity-50 mt-8"
        >
          {loading ? (
            <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <span>Send Reset Link</span>
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>
    </>
  );

  const renderSentStep = () => (
    <>
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-500/10 backdrop-blur-lg rounded-3xl border border-green-500/20 shadow-2xl mb-8">
          <CheckCircle className="w-10 h-10 text-green-500" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-3">Check Your Email</h1>
        <p className="text-slate-400 text-lg mb-2">We've sent password reset instructions to</p>
        <p className="text-primary font-semibold text-lg">{formData.email}</p>
      </div>

      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-600/50 rounded-2xl p-6 mb-8">
        <p className="text-sm text-white">
          <strong>Didn't receive the email?</strong> Check your spam folder or{' '}
          <button
            onClick={() => setStep('email')}
            className="text-primary hover:text-blue-400 font-semibold transition-colors"
          >
            try a different email address
          </button>
        </p>
      </div>

      <button
        onClick={() => setStep('newPassword')}
        className="w-full bg-primary hover:bg-darker-blue text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-300 flex items-center justify-center group shadow-xl hover:shadow-2xl"
      >
        <span>I have the reset code</span>
        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </button>
    </>
  );

  const renderNewPasswordStep = () => (
    <>
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-slate-850/80 backdrop-blur-lg rounded-3xl border border-slate-700/50 shadow-2xl mb-8">
          <Key className="w-10 h-10 text-primary" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-3">Create New Password</h1>
        <p className="text-slate-400 text-lg">Enter your reset code and new password</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-3">
          <label htmlFor="resetCode" className="text-white font-semibold text-sm block">
            Reset Code
          </label>
          <input
            type="text"
            id="resetCode"
            name="resetCode"
            value={formData.resetCode}
            onChange={handleInputChange}
            className="block w-full px-4 py-4 bg-slate-800/50 backdrop-blur-sm border border-slate-600/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 text-white placeholder-slate-400 transition-all duration-300 text-center text-lg font-mono tracking-wider"
            placeholder="Enter the 6-digit code"
            required
          />
        </div>

        <div className="space-y-3">
          <label htmlFor="newPassword" className="text-white font-semibold text-sm block">
            New Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="password"
              id="newPassword"
              name="newPassword"
              value={formData.newPassword}
              onChange={handleInputChange}
              className="block w-full pl-12 pr-4 py-4 bg-slate-800/50 backdrop-blur-sm border border-slate-600/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 text-white placeholder-slate-400 transition-all duration-300"
              placeholder="Enter new password"
              required
            />
          </div>
        </div>

        <div className="space-y-3">
          <label htmlFor="confirmPassword" className="text-white font-semibold text-sm block">
            Confirm Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              className="block w-full pl-12 pr-4 py-4 bg-slate-800/50 backdrop-blur-sm border border-slate-600/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 text-white placeholder-slate-400 transition-all duration-300"
              placeholder="Confirm new password"
              required
            />
          </div>
          {errors.confirmPassword && (
            <p className="text-red-400 text-sm font-medium flex items-center">
              <AlertCircle className="w-4 h-4 mr-2" />
              {errors.confirmPassword}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary hover:bg-darker-blue text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-300 flex items-center justify-center group shadow-xl hover:shadow-2xl disabled:opacity-50 mt-8"
        >
          {loading ? (
            <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <span>Reset Password</span>
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>
    </>
  );

  const renderSuccessStep = () => (
    <>
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-500/10 backdrop-blur-lg rounded-3xl border border-green-500/20 shadow-2xl mb-8">
          <CheckCircle className="w-10 h-10 text-green-500" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-3">Password Reset Successful</h1>
        <p className="text-slate-400 text-lg">Your password has been successfully reset</p>
      </div>

      <button
        onClick={onSwitchToLogin}
        className="w-full bg-primary hover:bg-darker-blue text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-300 flex items-center justify-center group shadow-xl hover:shadow-2xl"
      >
        <span>Back to Login</span>
        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </button>
    </>
  );

  return (
    <div className="min-h-screen bg-navy flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-32 right-32 w-64 h-64 bg-primary/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 left-32 w-80 h-80 bg-dark-blue/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-slate-750/30 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="bg-slate-850/30 backdrop-blur-xl rounded-3xl border border-slate-700/30 shadow-2xl p-8">
          {/* Back Button */}
          {step !== 'success' && (
            <button
              onClick={step === 'email' ? onSwitchToLogin : () => setStep('email')}
              className="flex items-center text-slate-400 hover:text-primary transition-colors mb-8 group"
            >
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              <span className="font-medium">Back</span>
            </button>
          )}

          {errors.general && (
            <div className="bg-red-500/10 backdrop-blur-sm border border-red-500/20 rounded-2xl p-4 mb-6">
              <p className="text-red-400 text-sm font-medium flex items-center">
                <AlertCircle className="w-4 h-4 mr-2" />
                {errors.general}
              </p>
            </div>
          )}

          {step === 'email' && renderEmailStep()}
          {step === 'sent' && renderSentStep()}
          {step === 'newPassword' && renderNewPasswordStep()}
          {step === 'success' && renderSuccessStep()}
        </div>
      </div>
    </div>
  );
};

export default PasswordReset;
