import React from 'react';
import { usePlatform } from '../context/PlatformContext';
import { Bell, MailCheck, CheckCheck, Trash2, MailX, AlertCircle } from 'lucide-react';

export const NotificationsCenter: React.FC = () => {
  const { notifications, markNotificationRead, clearAllNotifications, currentUser } = usePlatform();

  const userNotifications = notifications.filter(n => n.user_id === currentUser.id || n.user_id === 'all');
  const inAppList = userNotifications.filter(n => n.type === 'In-App');
  const emailList = userNotifications.filter(n => n.type === 'Email');

  const handleMarkAllRead = () => {
    clearAllNotifications();
  };

  return (
    <div id="notifications-center-section" className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Pane 1: In-App Notifications */}
      <div className="bg-white p-6 rounded-xl border border-gray-200/80 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-indigo-600 animate-swing" />
            <span className="text-sm font-bold text-gray-950 uppercase tracking-wider">In-App Alert Center</span>
          </div>

          {inAppList.some(n => n.status === 'Unread') && (
            <button
              id="btn-notif-clear-all"
              onClick={handleMarkAllRead}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              <span>Mark all as read</span>
            </button>
          )}
        </div>

        <div className="space-y-2 mt-4 max-h-[500px] overflow-y-auto pr-2">
          {inAppList.length === 0 ? (
            <div className="py-20 text-center text-gray-400">
              <Bell className="w-8 h-8 text-neutral-300 mx-auto mb-2" />
              <p className="text-xs font-semibold text-gray-900">Inbox is empty</p>
              <p className="text-[10px] text-gray-400 mt-0.5">No new system alerts registered.</p>
            </div>
          ) : (
            inAppList.map(notif => {
              const isUnread = notif.status === 'Unread';
              return (
                <div
                  key={notif.id}
                  className={`p-4 rounded-xl border transition-all ${
                    isUnread
                      ? 'bg-indigo-50/40 border-indigo-100/80'
                      : 'bg-white border-gray-100'
                  }`}
                >
                  <div className="flex justify-between items-start gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        {isUnread && (
                          <span className="w-2 h-2 rounded-full bg-indigo-600 flex-shrink-0"></span>
                        )}
                        <h4 className="text-xs font-bold text-gray-950">{notif.title}</h4>
                      </div>
                      <p className="text-xs text-gray-500 mt-1 leading-relaxed">{notif.message}</p>
                      <span className="text-[10px] text-gray-400 font-mono mt-2 block">
                        {new Date(notif.timestamp).toLocaleString()}
                      </span>
                    </div>

                    {isUnread && (
                      <button
                        id={`btn-read-notif-${notif.id}`}
                        onClick={() => markNotificationRead(notif.id)}
                        className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 px-2 py-1 rounded"
                      >
                        Acknowledge
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Pane 2: Mock Email Broadcast Outbox logs */}
      <div className="bg-white p-6 rounded-xl border border-gray-200/80 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center gap-2">
            <MailCheck className="w-4 h-4 text-emerald-600" />
            <span className="text-sm font-bold text-gray-950 uppercase tracking-wider">Simulated Outbox Dispatches</span>
          </div>
          <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-bold uppercase tracking-widest">SLA Compliant</span>
        </div>

        <p className="text-xs text-gray-500 leading-relaxed mb-4">
          To fulfill deep enterprise alerts compliance rules, the platform automatically logs dispatch outbox transfers to corporate targets:
        </p>

        <div className="space-y-2 max-h-[440px] overflow-y-auto pr-2">
          {emailList.length === 0 ? (
            <div className="py-20 text-center text-gray-400">
              <MailX className="w-8 h-8 text-neutral-300 mx-auto mb-2" />
              <p className="text-xs font-semibold text-gray-900 font-mono">Outbox is clear</p>
              <p className="text-[10px] text-gray-400 mt-0.5">No recent email transactions routed.</p>
            </div>
          ) : (
            emailList.map(notif => (
              <div key={notif.id} className="p-3.5 bg-neutral-50/70 border border-neutral-200/60 rounded-xl font-mono text-[11px] text-neutral-600 space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-emerald-700 font-semibold uppercase">[EMAIL DISPATCH SENT]</span>
                  <span className="text-[10px] text-neutral-400">{notif.timestamp.substring(11, 19)}</span>
                </div>
                <div className="text-neutral-800 font-semibold text-xs mt-1">To: {currentUser.email}</div>
                <div className="text-[10.5px] mt-1 pr-1">{notif.message}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
