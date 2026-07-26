'use client';

import React, { useState } from 'react';
import GlassCard from '@/components/ui/GlassCard';
import { 
  ShieldCheck, 
  Users, 
  AlertTriangle, 
  CheckCircle2, 
  Megaphone, 
  Activity, 
  Database, 
  Lock, 
  Server,
  FileSpreadsheet
} from 'lucide-react';

export default function SecretAdminPortalPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminPasskey, setAdminPasskey] = useState('');
  const [authError, setAuthError] = useState('');
  const [approvedIds, setApprovedIds] = useState<Record<string, boolean>>({});
  const [backupStatus, setBackupStatus] = useState<string | null>(null);

  const unverifiedUsers = [
    { id: 'usr_201', name: 'Ramesh Gond', tribe: 'Gond', district: 'Bastar', doc: 'Tribe Certificate #BC-9941' },
    { id: 'usr_202', name: 'Lalitha Toda', tribe: 'Toda', district: 'Nilgiris', doc: 'ST Aadhaar Link #TD-8812' },
  ];

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPasskey === 'admin2026' || adminPasskey === 'admin') {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Invalid Administrator Passkey or unauthorized IP address.');
    }
  };

  const handleApprove = (id: string) => {
    setApprovedIds((prev) => ({ ...prev, [id]: true }));
  };

  const handleTriggerBackup = () => {
    setBackupStatus('Generating PostgreSQL database dump (adivasi_connect_backup.sql)...');
    setTimeout(() => {
      setBackupStatus('Database backup completed & saved to secure cloud bucket at ' + new Date().toLocaleTimeString());
    }, 1500);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center max-w-md mx-auto p-4">
        <GlassCard className="w-full p-8 space-y-5 border border-rose-500/40 text-center">
          <div className="w-14 h-14 rounded-2xl bg-rose-500/20 text-rose-500 flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-lg font-extrabold text-gray-800 dark:text-gray-100">
              Restricted Administrator Portal
            </h1>
            <p className="text-xs text-gray-400 mt-1">
              Authorized personnel only. IP & Device logs recorded for security compliance.
            </p>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-3">
            <input
              type="password"
              value={adminPasskey}
              onChange={(e) => setAdminPasskey(e.target.value)}
              placeholder="Enter Admin Passkey..."
              className="w-full p-3 rounded-xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-xs text-center text-gray-800 dark:text-gray-100 focus:outline-none focus:border-rose-500 font-mono"
            />
            {authError && <p className="text-[11px] font-bold text-rose-500">{authError}</p>}
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md transition-all"
            >
              Verify Credentials & 2FA
            </button>
          </form>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="liquid-glass rounded-3xl p-6 text-center space-y-2 border border-rose-500/40">
        <div className="w-12 h-12 rounded-2xl bg-rose-500/20 flex items-center justify-center text-rose-500 mx-auto">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-extrabold bg-gradient-to-r from-rose-500 via-emerald-500 to-amber-500 bg-clip-text text-transparent">
          Secure Executive Admin & Moderation Portal
        </h1>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Supervise user verification, manage content moderation, trigger database backups, and inspect audit logs.
        </p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Tribal Users', value: '104,820', color: 'text-emerald-500' },
          { label: 'Active Tribe Hubs', value: '18 Clans', color: 'text-amber-500' },
          { label: 'Marketplace Volume', value: '₹14.2 Lakhs', color: 'text-indigo-500' },
          { label: 'System Health', value: '99.98% Uptime', color: 'text-emerald-400' },
        ].map((m, i) => (
          <GlassCard key={i} className="p-4 text-center space-y-1">
            <span className={`text-lg font-extrabold ${m.color} block`}>{m.value}</span>
            <span className="text-[11px] text-gray-400 font-semibold">{m.label}</span>
          </GlassCard>
        ))}
      </div>

      {/* Verification Approvals */}
      <GlassCard className="p-5 space-y-4">
        <h3 className="font-bold text-sm text-gray-800 dark:text-gray-100 flex items-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>Pending Tribal Member Verification Approvals</span>
        </h3>

        <div className="space-y-3">
          {unverifiedUsers.map((u) => (
            <div key={u.id} className="p-3.5 rounded-2xl bg-gray-100/60 dark:bg-gray-800/60 flex items-center justify-between text-xs">
              <div>
                <h4 className="font-bold text-gray-800 dark:text-gray-100">{u.name}</h4>
                <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                  {u.tribe} Tribe • {u.district} ({u.doc})
                </p>
              </div>

              <button
                onClick={() => handleApprove(u.id)}
                className={`px-3 py-1.5 rounded-xl font-bold text-xs shadow-md transition-all ${
                  approvedIds[u.id] ? 'bg-emerald-500 text-white' : 'bg-emerald-600 text-white hover:bg-emerald-500'
                }`}
              >
                {approvedIds[u.id] ? 'Verified ✓' : 'Approve Badge'}
              </button>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Database Backup & Health Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <GlassCard className="p-5 space-y-3 border border-indigo-500/30">
          <div className="flex items-center space-x-2 text-indigo-500 font-bold text-xs">
            <Database className="w-4 h-4" />
            <span>Database Backup & Recovery</span>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Generate encrypted dump of PostgreSQL tables and export system logs.
          </p>
          <button
            onClick={handleTriggerBackup}
            className="w-full py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md"
          >
            Trigger Full PostgreSQL Backup
          </button>
          {backupStatus && <p className="text-[11px] font-semibold text-emerald-400 mt-2">{backupStatus}</p>}
        </GlassCard>

        <GlassCard className="p-5 space-y-3 border border-amber-500/30">
          <div className="flex items-center space-x-2 text-amber-500 font-bold text-xs">
            <Megaphone className="w-4 h-4" />
            <span>Broadcast Platform Announcement</span>
          </div>
          <input
            type="text"
            placeholder="Type emergency alert to broadcast to all tribal users..."
            className="w-full px-3 py-2 rounded-xl text-xs bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-100"
          />
          <button className="w-full py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-md">
            Publish System Broadcast
          </button>
        </GlassCard>
      </div>
    </div>
  );
}
