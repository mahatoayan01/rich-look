import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { KeyRound, Lock, ShieldCheck, UserCheck } from 'lucide-react';
import { SALON_DATA } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

export default function OwnerLoginPage() {
  const { isOwnerAuthenticated, loginOwner } = useSalon();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (isOwnerAuthenticated) {
    return <Navigate to="/owner-dashboard" replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = loginOwner(username, password);
    if (ok) {
      navigate('/owner-dashboard');
    } else {
      setError('Invalid demo credentials. Please use the demo login shown below.');
    }
  };

  const fillDemoCredentials = () => {
    setUsername(SALON_DATA.ownerDemoCredentials.username);
    setPassword(SALON_DATA.ownerDemoCredentials.password);
    setError('');
  };

  return (
    <div className="min-h-[80vh] py-16 px-4 bg-[#F6F2EA] flex items-center justify-center botanical-dots">
      <div className="w-full max-w-md bg-[#FAF7F0] rounded-3xl border border-[#235D47]/20 soft-shadow overflow-hidden">
        <div className="bg-[#0D261C] text-[#FAF7F0] p-7 text-center border-b border-[#DFC27D]/30">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#143628] border border-[#DFC27D]/40 flex items-center justify-center mb-3">
            <ShieldCheck className="w-7 h-7 text-[#DFC27D]" />
          </div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#DFC27D] font-semibold">
            Owner-Only Portal · Demo Mode
          </p>
          <h1 className="font-display text-3xl font-semibold mt-1">
            Rich Look Owner Login
          </h1>
          <p className="text-xs text-[#A3CBB7] mt-1">
            Manage appointments, booking statuses & payment logs
          </p>
        </div>

        <div className="p-7 space-y-6">
          {/* Clearly Labeled Demo Credentials Box */}
          <div className="rounded-2xl bg-[#235D47]/8 border border-[#235D47]/25 p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#235D47]">
                Demo Owner Credentials
              </span>
              <button
                type="button"
                onClick={fillDemoCredentials}
                className="text-xs font-semibold text-[#0D261C] underline hover:text-[#235D47]"
              >
                Auto-fill Demo
              </button>
            </div>
            <div className="text-xs text-[#14261E] space-y-1 font-mono bg-white/80 rounded-xl p-2.5 border border-[#235D47]/10">
              <div>
                Username: <span className="font-bold">{SALON_DATA.ownerDemoCredentials.username}</span>
              </div>
              <div>
                Password: <span className="font-bold">{SALON_DATA.ownerDemoCredentials.password}</span>
              </div>
            </div>
            <p className="text-[11px] text-[#4A5D54]">
              Labeled as demo only — runs locally in your browser with sample data and no backend.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5D54] mb-1.5">
                Owner Username
              </label>
              <div className="relative">
                <UserCheck className="w-4 h-4 text-[#4A5D54] absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter demo username"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-[#235D47]/20 focus:outline-none focus:border-[#235D47] text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5D54] mb-1.5">
                Password
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-[#4A5D47] absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter demo password"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-[#235D47]/20 focus:outline-none focus:border-[#235D47] text-sm"
                />
              </div>
            </div>

            {error && (
              <p className="text-xs text-[#9E4B2B] bg-[#9E4B2B]/10 px-3 py-2 rounded-xl font-medium">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-[#0D261C] hover:bg-[#235D47] text-[#DFC27D] hover:text-[#FAF7F0] font-semibold py-3.5 rounded-full text-sm transition-colors shadow-sm"
            >
              <Lock className="w-4 h-4" />
              Sign In to Owner Dashboard
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
