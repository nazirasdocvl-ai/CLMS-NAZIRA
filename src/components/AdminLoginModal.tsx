import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, AlertCircle, UserCheck } from 'lucide-react';
import { OfficeEmblem } from './OfficeEmblem';
import { UserRole } from '../types';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (username: string, pass: string, preferredRole?: UserRole) => boolean;
  initialRole?: 'sdo_officer' | 'nazir_verifier';
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
  initialRole = 'sdo_officer',
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [selectedRole, setSelectedRole] = useState<'sdo_officer' | 'nazir_verifier'>(initialRole);

  useEffect(() => {
    if (isOpen) {
      setSelectedRole(initialRole);
      setError('');
      setUsername('');
      setPassword('');
    }
  }, [isOpen, initialRole]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const success = onLoginSuccess(username, password, selectedRole);
    if (success) {
      setUsername('');
      setPassword('');
      setError('');
      onClose();
    } else {
      setError(
        selectedRole === 'nazir_verifier'
          ? 'Invalid Verifier User ID or Password. Please try again.'
          : 'Invalid Authority User ID or Password. Please try again.'
      );
    }
  };

  const handleClose = () => {
    setError('');
    setUsername('');
    setPassword('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full overflow-hidden animate-in fade-in duration-200">
        {/* Header */}
        <div className="p-6 bg-slate-50 border-b border-slate-200 text-center relative">
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex justify-center mb-3">
            <OfficeEmblem className="w-16 h-16 shadow-xs" />
          </div>

          <h2 className="text-base font-bold text-slate-900">
            Co-District Administration, Nazira
          </h2>
          <p className="text-xs text-blue-900 font-semibold mt-0.5">
            {selectedRole === 'nazir_verifier'
              ? 'Leave Eligibility Verifier Login'
              : 'Sanctioning Authority Login'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          {/* Login Authority Scope */}
          <div className="space-y-1.5">
            <label className="block font-semibold text-slate-700">
              Select Login Role:
            </label>
            <div className="grid grid-cols-1 gap-2">
              <label className={`p-2.5 rounded-lg border flex items-center gap-2 cursor-pointer transition-colors ${
                selectedRole === 'sdo_officer' ? 'border-blue-600 bg-blue-50/60' : 'border-slate-200 hover:bg-slate-50'
              }`}>
                <input
                  type="radio"
                  name="authorityScope"
                  checked={selectedRole === 'sdo_officer'}
                  onChange={() => {
                    setSelectedRole('sdo_officer');
                    setError('');
                  }}
                  className="text-blue-600"
                />
                <div>
                  <div className="font-bold text-slate-900 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-blue-700" />
                    <span>Sanctioning Authority (Co-District Administration)</span>
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Review verifier remarks, approve/reject leaves, and issue orders
                  </div>
                </div>
              </label>

              <label className={`p-2.5 rounded-lg border flex items-center gap-2 cursor-pointer transition-colors ${
                selectedRole === 'nazir_verifier' ? 'border-emerald-600 bg-emerald-50/60' : 'border-slate-200 hover:bg-slate-50'
              }`}>
                <input
                  type="radio"
                  name="authorityScope"
                  checked={selectedRole === 'nazir_verifier'}
                  onChange={() => {
                    setSelectedRole('nazir_verifier');
                    setError('');
                  }}
                  className="text-emerald-600"
                />
                <div>
                  <div className="font-bold text-slate-900 flex items-center gap-1.5">
                    <UserCheck className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Verifier (Leave Eligibility Verification)</span>
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Verify whether leave requests are eligible or not eligible with remarks
                  </div>
                </div>
              </label>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="block font-semibold text-slate-700">
              User ID <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={selectedRole === 'nazir_verifier' ? 'Enter Verifier User ID' : 'Enter Authority User ID'}
                autoComplete="username"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-mono font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block font-semibold text-slate-700">
              Password <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Password"
                autoComplete="current-password"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-mono font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className={`w-full py-2.5 px-4 text-xs font-bold text-white rounded-lg shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                selectedRole === 'nazir_verifier'
                  ? 'bg-emerald-700 hover:bg-emerald-800'
                  : 'bg-blue-700 hover:bg-blue-800'
              }`}
            >
              {selectedRole === 'nazir_verifier' ? (
                <>
                  <UserCheck className="w-4 h-4" />
                  <span>Sign In as Verifier</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Sign In as Sanctioning Authority</span>
                </>
              )}
            </button>
          </div>

          <div className="text-[11px] text-center text-slate-400">
            Official login for Verifier & Sanctioning Authority, Co-District Administration, Nazira.
          </div>
        </form>
      </div>
    </div>
  );
};
