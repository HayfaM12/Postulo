"use client";
import { useState } from "react";
import { MessageSquare, Send } from "lucide-react";
import { PortalShell, PageHead } from "@/components/portal/Shell";
import { STUDENT_NAV } from "@/components/portal/configs";
import { Avatar } from "@/components/ui/Avatar";
import { StatusBadge } from "@/components/ui/Badge";

const conversations = [
  { id: 1, name: "Karim Benmoussa", role: "Conseiller", last: "As-tu uploadé ton passeport ?", time: "09:24", unread: 2 },
  { id: 2, name: "Université SMU", role: "Admissions", last: "Rappel : documents manquants", time: "08:12", unread: 1 },
  { id: 3, name: "Visas France", role: "Support visa", last: "Ton dossier est en cours d'examen.", time: "Hier", unread: 0 },
];

const thread = [
  { from: "them", text: "Bonjour Amira, peux-tu envoyer ton passeport avant demain ?", time: "09:24" },
  { from: "me", text: "Oui, je l'envoie tout de suite.", time: "09:27" },
  { from: "them", text: "Merci, je te tiens informée dès validation.", time: "09:30" },
];

export default function Page() {
  const [selected, setSelected] = useState(1);
  const current = conversations.find((item) => item.id === selected) ?? conversations[0];

  return (
    <PortalShell config={STUDENT_NAV} title="Messagerie" sub="Conversations">
      <PageHead title="Messagerie" desc="Échanges avec conseillers et universités (liste + fil de discussion)." actions={<button className="btn btn-primary btn-sm"><MessageSquare size={15}/> Nouveau message</button>} />

      <div className="grid lg:grid-cols-[1fr_1.8fr] gap-5">
        <div className="panel p-0 overflow-hidden">
          <div className="px-6 py-4 border-b border-line flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-navy">Conversations</h3>
              <p className="text-sm text-muted">Vos derniers échanges.</p>
            </div>
            <span className="badge bg-[#E7EDF4] text-navy">{conversations.length}</span>
          </div>
          <div className="divide-y divide-line">
            {conversations.map((conv) => (
              <button key={conv.id} onClick={() => setSelected(conv.id)} className={`w-full text-left px-6 py-4 flex items-center gap-3 ${selected === conv.id ? "bg-surface" : "hover:bg-white/80"}`}>
                <Avatar name={conv.name} size={42} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-ink text-sm">{conv.name}</p>
                      <p className="text-xs text-muted">{conv.role}</p>
                    </div>
                    <span className="text-[11px] text-muted">{conv.time}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-3">
                    <p className="text-sm text-slate truncate">{conv.last}</p>
                    {conv.unread > 0 && <span className="badge bg-teal text-white text-[11px]">{conv.unread}</span>}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="panel p-0 overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-line flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-navy">{current.name}</h3>
              <p className="text-sm text-muted">{current.role}</p>
            </div>
            <StatusBadge status={current.unread > 0 ? "Soumise" : "Validé"} />
          </div>
          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-surface">
            {thread.map((message, index) => (
              <div key={index} className={`max-w-[85%] ${message.from === "me" ? "ml-auto bg-white" : "bg-white/90"} rounded-[18px] p-4 shadow-sm`}>
                <p className="text-sm text-slate">{message.text}</p>
                <div className="mt-2 text-[11px] text-muted text-right">{message.time}</div>
              </div>
            ))}
          </div>
          <div className="p-5 border-t border-line bg-white flex items-center gap-3">
            <input className="input flex-1" placeholder="Écrire un message..." />
            <button className="btn btn-primary btn-sm"><Send size={14}/> Envoyer</button>
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
