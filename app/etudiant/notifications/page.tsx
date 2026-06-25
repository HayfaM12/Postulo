"use client";
import { useState } from "react";
import { Bell, CheckCircle2 } from "lucide-react";
import { PortalShell, PageHead } from "@/components/portal/Shell";
import { STUDENT_NAV } from "@/components/portal/configs";
import { Stat } from "@/components/ui/Stat";
import { StatusBadge } from "@/components/ui/Badge";

const NOTIFICATIONS = [
  { id: 1, title: "Visa : document manquant", detail: "Le passeport doit être ajouté avant le 28 juin.", time: "Il y a 1 h", type: "Urgent", unread: true },
  { id: 2, title: "Admission acceptée", detail: "Votre dossier à SMU est maintenant confirmé.", time: "Hier", type: "Succès", unread: true },
  { id: 3, title: "Paiement reçu", detail: "Paiement de 2 633,34 € enregistré.", time: "2 jours", type: "Succès", unread: false },
  { id: 4, title: "Rappel de documents", detail: "Relance pour la lettre de motivation.", time: "3 jours", type: "Info", unread: false },
];

export default function Page() {
  const [notifications, setNotifications] = useState(NOTIFICATIONS);
  const unreadCount = notifications.filter((item) => item.unread).length;

  return (
    <PortalShell config={STUDENT_NAV} title="Notifications" sub="Centre de notifications">
      <PageHead
        title="Notifications"
        desc="Alertes admissions, documents, paiements et échéances."
        actions={<button className="btn btn-primary btn-sm"><CheckCircle2 size={15}/> Tout marquer lu</button>}
      />

      <div className="grid md:grid-cols-3 gap-5 mb-6">
        <Stat icon={<Bell size={20}/>} tone="teal" value={`${unreadCount}`} label="Notifications non lues"/>
        <Stat icon={<Bell size={20}/>} tone="gold" value="4" label="Total alertes"/>
        <Stat icon={<CheckCircle2 size={20}/>} tone="green" value="2" label="Actions recommandées"/>
      </div>

      <div className="panel p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-navy">Flux des alertes</h3>
            <p className="text-sm text-muted">Gérez votre tableau de bord de notifications.</p>
          </div>
          <span className="badge bg-[#E7EDF4] text-navy">{notifications.length}</span>
        </div>
        <div className="space-y-3">
          {notifications.map((item) => (
            <div key={item.id} className={`rounded-[18px] border p-4 ${item.unread ? "border-teal/30 bg-teal/10" : "border-line bg-white"}`}>
              <div className="flex items-center justify-between gap-3 mb-2">
                <div>
                  <p className="font-semibold text-navy">{item.title}</p>
                  <p className="text-sm text-slate">{item.detail}</p>
                </div>
                <StatusBadge status={item.type === "Urgent" ? "Documents en attente" : item.type === "Succès" ? "Acceptée" : "Soumise"} />
              </div>
              <div className="flex items-center justify-between text-xs text-muted">
                <span>{item.time}</span>
                <span>{item.unread ? "Non lu" : "Lu"}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PortalShell>
  );
}
