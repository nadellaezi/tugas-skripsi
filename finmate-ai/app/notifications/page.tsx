"use client";

import { useState } from "react";
import { Bell, BellOff, CheckCheck } from "lucide-react";
import { AppShell } from "@/components/ui/AppShell";
import { Header } from "@/components/ui/Header";
import { BottomNavigation } from "@/components/ui/BottomNavigation";
import { EmptyState } from "@/components/ui/EmptyState";
import { MOCK_NOTIFICATIONS, Notification } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const TYPE_CONFIG = {
  warning: { icon: "⚠️", color: "text-amber-600", bg: "bg-amber-50", dot: "bg-amber-500" },
  ai: { icon: "✨", color: "text-blue-600", bg: "bg-blue-50", dot: "bg-blue-500" },
  reminder: { icon: "🔔", color: "text-purple-600", bg: "bg-purple-50", dot: "bg-purple-500" },
  info: { icon: "📊", color: "text-green-600", bg: "bg-green-50", dot: "bg-green-500" },
};

function formatNotifDate(dateStr: string) {
  const d = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffHours < 1) return "Baru saja";
  if (diffHours < 24) return `${diffHours} jam lalu`;
  if (diffDays < 7) return `${diffDays} hari lalu`;
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short" }).format(d);
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const clearAll = () => {
    setNotifications([]);
  };

  return (
    <AppShell>
      <Header
        title="Notifikasi"
        subtitle={unreadCount > 0 ? `${unreadCount} belum dibaca` : "Semua sudah dibaca"}
        rightElement={
          unreadCount > 0 ? (
            <button
              onClick={markAllRead}
              className="flex items-center gap-1 text-xs text-blue-600 font-medium hover:underline"
            >
              <CheckCheck size={14} />
              Tandai semua
            </button>
          ) : undefined
        }
      />

      <div className="flex-1 overflow-y-auto page-content bg-gray-50">
        {notifications.length === 0 ? (
          <EmptyState
            icon={<BellOff size={28} className="text-gray-400" />}
            title="Belum ada notifikasi"
            description="Notifikasi anggaran, pengingat, dan insight AI akan muncul di sini"
          />
        ) : (
          <div className="px-4 py-4 space-y-2">
            {/* Unread */}
            {notifications.some((n) => !n.read) && (
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide px-1 mb-2">
                Belum Dibaca
              </p>
            )}
            {notifications
              .filter((n) => !n.read)
              .map((notif) => (
                <NotificationCard
                  key={notif.id}
                  notif={notif}
                  onRead={markRead}
                />
              ))}

            {/* Read */}
            {notifications.some((n) => n.read) && (
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide px-1 mt-4 mb-2">
                Sudah Dibaca
              </p>
            )}
            {notifications
              .filter((n) => n.read)
              .map((notif) => (
                <NotificationCard
                  key={notif.id}
                  notif={notif}
                  onRead={markRead}
                />
              ))}

            {/* Clear all */}
            <button
              onClick={clearAll}
              className="w-full mt-4 py-3 text-sm text-gray-400 font-medium hover:text-red-500 transition-colors"
            >
              Hapus semua notifikasi
            </button>
          </div>
        )}
      </div>

      <BottomNavigation />
    </AppShell>
  );
}

function NotificationCard({
  notif,
  onRead,
}: {
  notif: Notification;
  onRead: (id: string) => void;
}) {
  const config = TYPE_CONFIG[notif.type];

  return (
    <button
      onClick={() => onRead(notif.id)}
      className={cn(
        "w-full text-left flex gap-3 p-4 rounded-2xl border transition-all",
        notif.read
          ? "bg-white border-gray-100"
          : "bg-white border-blue-100 shadow-sm"
      )}
    >
      {/* Icon */}
      <div
        className={cn(
          "w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0",
          config.bg
        )}
      >
        {config.icon}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p
            className={cn(
              "text-sm font-semibold leading-tight",
              notif.read ? "text-gray-700" : "text-gray-900"
            )}
          >
            {notif.title}
          </p>
          <div className="flex items-center gap-1.5 flex-shrink-0 mt-0.5">
            {!notif.read && (
              <div className={cn("w-2 h-2 rounded-full flex-shrink-0", config.dot)} />
            )}
            <span className="text-[10px] text-gray-400 whitespace-nowrap">
              {formatNotifDate(notif.date)}
            </span>
          </div>
        </div>
        <p
          className={cn(
            "text-xs mt-1 leading-relaxed",
            notif.read ? "text-gray-400" : "text-gray-500"
          )}
        >
          {notif.message}
        </p>
      </div>
    </button>
  );
}
