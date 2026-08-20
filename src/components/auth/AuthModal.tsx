import React, { useState } from 'react';
import { X, Mail, Lock, User, Eye, EyeOff, Loader } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import authService from '../../services/auth';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'register';
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, initialMode = 'login' }) => {
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    username: '',
    displayName: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (mode === 'login') {
        const result = await authService.login(formData.email, formData.password);
        if (result.success) {
          toast.success('¡Bienvenido de vuelta!');
          onClose();
        } else {
          toast.error(result.error || 'Error al iniciar sesión');
        }
      } else if (mode === 'register') {
        if (formData.password !== formData.confirmPassword) {
          toast.error('Las contraseñas no coinciden');
          return;
        }

        const result = await authService.register({
          email: formData.email,
          password: formData.password,
          username: formData.username,
          displayName: formData.displayName,
        });

        if (result.success) {
          toast.success('¡Cuenta creada exitosamente!');
          onClose();
        } else {
          toast.error(result.error || 'Error al crear cuenta');
        }
      } else if (mode === 'forgot') {
        const result = await authService.forgotPassword(formData.email);
        if (result.success) {
          toast.success('Revisa tu email para restablecer tu contraseña');
          setMode('login');
        } else {
          toast.error(result.error || 'Error al enviar email');
        }
      }
    } catch (error) {
      toast.error('Error inesperado');
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      email: '',
      password: '',
      confirmPassword: '',
      username: '',
      displayName: '',
    });
  };

  const switchMode = (newMode: 'login' | 'register' | 'forgot') => {
    setMode(newMode);
    resetForm();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-carbon rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-asphalt">
              <h2 className="font-serif font-bold text-2xl text-white">
                {mode === 'login' && 'Iniciar Sesión'}
                {mode === 'register' && 'Crear Cuenta'}
                {mode === 'forgot' && 'Recuperar Contraseña'}
              </h2>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Email */}
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-asphalt border border-street-gray rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:border-oxblood focus:outline-none transition-colors duration-300"
                    placeholder="tu@email.com"
                  />
                </div>
              </div>

              {/* Username (Register only) */}
              {mode === 'register' && (
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">
                    Nombre de Usuario
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-asphalt border border-street-gray rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:border-oxblood focus:outline-none transition-colors duration-300"
                      placeholder="usuario123"
                    />
                  </div>
                </div>
              )}

              {/* Display Name (Register only) */}
              {mode === 'register' && (
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">
                    Nombre Artístico
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      name="displayName"
                      value={formData.displayName}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-asphalt border border-street-gray rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:border-oxblood focus:outline-none transition-colors duration-300"
                      placeholder="MC Ejemplo"
                    />
                  </div>
                </div>
              )}

              {/* Password */}
              {mode !== 'forgot' && (
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">
                    Contraseña
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-asphalt border border-street-gray rounded-lg pl-10 pr-12 py-3 text-white placeholder-gray-500 focus:border-oxblood focus:outline-none transition-colors duration-300"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors duration-300"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              )}

              {/* Confirm Password (Register only) */}
              {mode === 'register' && (
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">
                    Confirmar Contraseña
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-asphalt border border-street-gray rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:border-oxblood focus:outline-none transition-colors duration-300"
                      placeholder="••••••••"
                    />
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-oxblood hover:bg-grunge-red disabled:bg-gray-600 text-white font-sans font-semibold py-3 rounded-lg transition-colors duration-300 flex items-center justify-center space-x-2"
              >
                {isLoading ? (
                  <Loader className="w-5 h-5 animate-spin" />
                ) : (
                  <span>
                    {mode === 'login' && 'Iniciar Sesión'}
                    {mode === 'register' && 'Crear Cuenta'}
                    {mode === 'forgot' && 'Enviar Email'}
                  </span>
                )}
              </button>
            </form>

            {/* Footer */}
            <div className="p-6 pt-0 text-center space-y-2">
              {mode === 'login' && (
                <>
                  <button
                    onClick={() => switchMode('forgot')}
                    className="text-gray-400 hover:text-oxblood text-sm transition-colors duration-300"
                  >
                    ¿Olvidaste tu contraseña?
                  </button>
                  <p className="text-gray-400 text-sm">
                    ¿No tienes cuenta?{' '}
                    <button
                      onClick={() => switchMode('register')}
                      className="text-oxblood hover:text-grunge-red transition-colors duration-300"
                    >
                      Regístrate aquí
                    </button>
                  </p>
                </>
              )}

              {mode === 'register' && (
                <p className="text-gray-400 text-sm">
                  ¿Ya tienes cuenta?{' '}
                  <button
                    onClick={() => switchMode('login')}
                    className="text-oxblood hover:text-grunge-red transition-colors duration-300"
                  >
                    Inicia sesión
                  </button>
                </p>
              )}

              {mode === 'forgot' && (
                <p className="text-gray-400 text-sm">
                  ¿Recordaste tu contraseña?{' '}
                  <button
                    onClick={() => switchMode('login')}
                    className="text-oxblood hover:text-grunge-red transition-colors duration-300"
                  >
                    Inicia sesión
                  </button>
                </p>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AuthModal;