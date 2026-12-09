import React, { useState } from "react";
import { usePharmacy } from "../context/PharmacyContext";
import { Download, Upload, ShieldCheck, Moon, Sun, Lock, RotateCcw, HelpCircle, Eye, EyeOff, AlertTriangle } from "lucide-react";

export const Settings: React.FC = () => {
  const { settings, toggleDarkMode, backupData, restoreData, resetAllData, changePassword } = usePharmacy();
  
  // Password change states
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [passMessage, setPassMessage] = useState<{ text: string; isError: boolean } | null>(null);

  // Restore state
  const [restoreMessage, setRestoreMessage] = useState<{ text: string; isError: boolean } | null>(null);

  const handlePasswordChangeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPassMessage(null);

    if (!oldPassword || !newPassword) {
      setPassMessage({ text: "Please enter both old and new passwords.", isError: true });
      return;
    }

    if (newPassword.length < 6) {
      setPassMessage({ text: "New password must be at least 6 characters.", isError: true });
      return;
    }

    const success = changePassword(oldPassword, newPassword);
    if (success) {
      setPassMessage({ text: "Demo password updated in this browser (not secure authentication).", isError: false });
      setOldPassword("");
      setNewPassword("");
    } else {
      setPassMessage({ text: "Incorrect old password. Please retry.", isError: true });
    }
  };

  const handleJSONFileRestore = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRestoreMessage(null);
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      const success = restoreData(result);
      if (success) {
        setRestoreMessage({ text: "Data restoration completed successfully!", isError: false });
      } else {
        setRestoreMessage({ text: "Restoration failed. Ensure you uploaded a valid backup JSON.", isError: true });
      }
    };
    reader.readAsText(file);
  };

  const handleSimulateBackup = () => {
    backupData();
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6 flex flex-col gap-5">
      
      {/* Brand card overview */}
      <div className="p-4 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-100 dark:border-zinc-800 shadow-3xs flex items-center gap-4 shrink-0">
        <div className="p-3 bg-emerald-100 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400 rounded-xl">
          <ShieldCheck className="w-7 h-7" />
        </div>
        <div>
          <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm">{settings.pharmacyName}</h3>
          <p className="text-[11px] text-slate-400 dark:text-zinc-500 mt-0.5">Portfolio prototype · Browser-local data</p>
          <p className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 mt-1">Demo environment — not production-ready</p>
        </div>
      </div>

      {/* Theme Settings block */}
      <div className="bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-slate-100 dark:border-zinc-800 flex flex-col gap-3">
        <h4 className="text-xs font-bold text-slate-400 dark:text-zinc-500 uppercase tracking-widest">Interface Skin</h4>
        
        <div className="flex items-center justify-between border-t border-slate-50 dark:border-zinc-850 pt-2">
          <div className="flex flex-col gap-0.5">
            <span className="text-xs font-bold text-slate-700 dark:text-zinc-300">Dark Mode</span>
            <span className="text-[10px] text-slate-400 dark:text-zinc-500">Enable high-contrast night theme for low light desk work</span>
          </div>
          
          <button
            id="toggle-dark-mode-btn"
            onClick={toggleDarkMode}
            className={`p-2 rounded-xl transition-all border flex items-center gap-1.5 cursor-pointer text-xs font-semibold ${
              settings.darkMode
                ? "bg-emerald-50 text-emerald-600 border-emerald-150 dark:bg-zinc-800 dark:border-zinc-700 dark:text-emerald-400"
                : "bg-white border-slate-200 text-slate-600"
            }`}
          >
            {settings.darkMode ? (
              <>
                <Sun className="w-4 h-4 text-amber-500" />
                <span>On</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4" />
                <span>Off</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Backup and restore JSON segment */}
      <div className="bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-slate-100 dark:border-zinc-800 flex flex-col gap-3">
        <h4 className="text-xs font-bold text-slate-400 dark:text-zinc-500 uppercase tracking-widest">Database Backup & Recovery</h4>
        
        <p className="text-[11px] text-slate-400 dark:text-zinc-500 leading-relaxed border-t border-slate-50 dark:border-zinc-850 pt-2">
          LifeCare runs a zero-server edge sync. It is highly recommended to periodically backup catalog medicines and checkout transactions to a local JSON archive.
        </p>

        {restoreMessage && (
          <div className={`p-3 border rounded-xl text-[11px] flex items-center gap-2 ${
            restoreMessage.isError 
              ? "bg-rose-50 border-rose-150 text-rose-500 dark:bg-rose-950/10" 
              : "bg-emerald-50 border-emerald-150 text-emerald-600 dark:bg-emerald-950/10"
          }`}>
            <span>{restoreMessage.text}</span>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 mt-1.5">
          {/* Backup */}
          <button
            id="backup-data-btn"
            onClick={handleSimulateBackup}
            className="flex items-center justify-center gap-2 py-2 px-3 border border-slate-200 dark:border-zinc-800 rounded-xl hover:border-emerald-500 text-slate-700 dark:text-zinc-300 text-xs font-bold transition-all bg-white dark:bg-zinc-900 cursor-pointer shadow-3xs"
          >
            <Download className="w-4 h-4 text-emerald-600" />
            <span>Download Backup</span>
          </button>

          {/* Restore */}
          <label className="flex items-center justify-center gap-2 py-2 px-3 border border-slate-200 dark:border-zinc-800 rounded-xl hover:border-emerald-500 text-slate-700 dark:text-zinc-300 text-xs font-bold transition-all bg-white dark:bg-zinc-900 cursor-pointer shadow-3xs">
            <Upload className="w-4 h-4 text-emerald-600" />
            <span>Upload Restore</span>
            <input
              id="restore-file-input"
              type="file"
              accept=".json"
              onChange={handleJSONFileRestore}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Change Admin password segment */}
      <div className="bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-slate-100 dark:border-zinc-800 flex flex-col gap-3">
        <h4 className="text-xs font-bold text-slate-400 dark:text-zinc-500 uppercase tracking-widest">Demo Login Password</h4>
        
        <form onSubmit={handlePasswordChangeSubmit} className="flex flex-col gap-3.5 border-t border-slate-50 dark:border-zinc-850 pt-3">
          
          {passMessage && (
            <div className={`p-3 border rounded-xl text-[11px] flex items-center gap-2 ${
              passMessage.isError 
                ? "bg-rose-50 border-rose-150 text-rose-500 dark:bg-rose-950/10" 
                : "bg-emerald-50 border-emerald-150 text-emerald-600 dark:bg-emerald-950/10"
            }`}>
              <span>{passMessage.text}</span>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3.5">
            {/* Old password */}
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-bold text-slate-500">Current Password</label>
              <div className="relative">
                <input
                  id="settings-old-pass"
                  type={showPass ? "text" : "password"}
                  placeholder="••••••••"
                  value={oldPassword}
                  onChange={e => setOldPassword(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs focus:outline-hidden"
                  required
                />
              </div>
            </div>

            {/* New password */}
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-bold text-slate-500">New Password</label>
              <div className="relative">
                <input
                  id="settings-new-pass"
                  type={showPass ? "text" : "password"}
                  placeholder="••••••••"
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs focus:outline-hidden"
                  required
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 mt-1">
            <button
              id="toggle-settings-pass-visibility"
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="text-[10px] text-slate-400 dark:text-zinc-500 hover:underline flex items-center gap-1 font-bold"
            >
              {showPass ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{showPass ? "Hide Keys" : "Reveal Input Keys"}</span>
            </button>

            <button
              id="save-settings-pass-btn"
              type="submit"
              className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold transition-all shadow-sm"
            >
              Update Password
            </button>
          </div>

        </form>
      </div>

      {/* Factory reset database */}
      <div className="bg-rose-50/15 dark:bg-rose-950/5 border border-rose-100 dark:border-rose-900/40 p-4 rounded-2xl flex flex-col gap-3">
        <h4 className="text-xs font-bold text-rose-500 uppercase tracking-widest">Administrative Destructive Actions</h4>
        <p className="text-[11px] text-slate-400 dark:text-zinc-500 leading-relaxed border-t border-rose-100/30 pt-2">
          Restoring original demo records clears all manual sales histories and returns inventory quantities to initial defaults. Use this to reset the sandbox environment.
        </p>
        <button
          id="factory-reset-btn"
          onClick={() => {
            if (confirm("Reset everything back to fresh demonstration data? This clears your custom checkouts.")) {
              resetAllData();
            }
          }}
          className="w-fit py-2 px-4 border border-rose-200 hover:border-rose-500 text-rose-600 hover:bg-rose-600 hover:text-white text-xs font-bold rounded-xl transition-all cursor-pointer shadow-3xs flex items-center gap-1.5"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset Demonstration Databases</span>
        </button>
      </div>

      {/* About App credits section */}
      <div className="text-center text-slate-400 dark:text-zinc-500 text-[10px] font-medium leading-normal mt-2 flex flex-col gap-0.5">
        <p>© 2026 LifeCare Hospital Systems. All rights reserved.</p>
        <p>Created with clean Flutter Repository architectural patterns.</p>
      </div>

    </div>
  );
};
