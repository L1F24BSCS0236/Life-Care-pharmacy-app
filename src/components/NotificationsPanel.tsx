import React from "react";
import { usePharmacy } from "../context/PharmacyContext";
import { Bell, AlertTriangle, AlertOctagon, Trash2, Check, CheckCircle2 } from "lucide-react";

export const NotificationsPanel: React.FC = () => {
  const { notifications, markNotificationAsRead, markAllNotificationsAsRead, setTab } = usePharmacy();

  const handleNotifClick = (notif: any) => {
    markNotificationAsRead(notif.id);
    if (notif.medicineId) {
      setTab("inventory");
      // Communications to select the respective filtered subtab
      setTimeout(() => {
        const queryInput = document.getElementById("inventory-search") as HTMLInputElement;
        if (queryInput) {
          queryInput.value = notif.title.includes("Stock") ? "stock" : "exp";
          queryInput.dispatchEvent(new Event("change", { bubbles: true }));
        }
      }, 150);
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      
      {/* Header actions */}
      <div className="p-4 md:p-6 bg-white dark:bg-zinc-900 border-b border-slate-100 dark:border-zinc-800 flex items-center justify-between gap-4 shrink-0">
        <div>
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">Notification Console</h2>
          <p className="text-xs text-slate-400 dark:text-zinc-500 mt-0.5">Firebase alerts for drug expirations and inventory outages</p>
        </div>

        {notifications.some(n => !n.read) && (
          <button
            id="mark-all-read-btn"
            onClick={markAllNotificationsAsRead}
            className="text-[10px] md:text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer shrink-0"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Mark all read</span>
          </button>
        )}
      </div>

      {/* Notifications list feed */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2.5">
        {notifications.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-slate-400 dark:text-zinc-650 mt-12">
            <Bell className="w-12 h-12 mb-3 animate-pulse" />
            <p className="text-xs font-semibold">Inboxes are completely quiet</p>
            <p className="text-[10px] mt-0.5">Automated alerts occur as stock level parameters fluctuate.</p>
          </div>
        ) : (
          notifications.map((notif) => {
            const isUnread = !notif.read;

            return (
              <div
                key={notif.id}
                onClick={() => handleNotifClick(notif)}
                className={`p-3.5 rounded-xl border transition-all flex items-start gap-3.5 cursor-pointer relative overflow-hidden ${
                  isUnread
                    ? "bg-white dark:bg-zinc-900 border-slate-200 dark:border-zinc-800/85 shadow-2xs font-medium"
                    : "bg-slate-50/50 dark:bg-zinc-900/15 border-slate-100 dark:border-zinc-900/40 opacity-70"
                }`}
              >
                {/* Visual side ribbon for unread state */}
                {isUnread && (
                  <span className="absolute left-0 inset-y-0 w-1 bg-emerald-600"></span>
                )}

                {/* Left alert icon matching the severity type */}
                <div className={`p-2 rounded-xl mt-0.5 shrink-0 ${
                  notif.type === "expired" || notif.type === "out_of_stock"
                    ? "bg-rose-50 text-rose-500 dark:bg-rose-950/20"
                    : "bg-amber-50 text-amber-500 dark:bg-amber-950/20"
                }`}>
                  {notif.type === "expired" || notif.type === "out_of_stock" ? (
                    <AlertOctagon className="w-4 h-4" />
                  ) : (
                    <AlertTriangle className="w-4 h-4" />
                  )}
                </div>

                {/* Text summary area */}
                <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                  <div className="flex justify-between gap-2 items-center">
                    <h4 className={`text-xs font-bold leading-normal truncate ${
                      isUnread ? "text-slate-800 dark:text-slate-100 font-extrabold" : "text-slate-500 dark:text-zinc-400"
                    }`}>
                      {notif.title}
                    </h4>
                    
                    <span className="text-[9px] text-slate-400 dark:text-zinc-600 font-mono">
                      {new Date(notif.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-400 dark:text-zinc-500 leading-relaxed font-normal">
                    {notif.message}
                  </p>
                </div>

              </div>
            );
          })
        )}
      </div>

    </div>
  );
};
