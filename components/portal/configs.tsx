import { Home, FileText, Award, Layers, User, CreditCard, MessageSquare, Bell, Users, Wallet, BarChart3, CheckCircle2, FileCheck, Grid3x3, TrendingUp, MessageCircle, Megaphone, Building2, BookOpen, GraduationCap } from "lucide-react";
import type { PortalConfig } from "./Shell";
const I = (C:any)=> <C size={18}/>;

export const STUDENT_NAV: PortalConfig = { title:"Espace étudiant", user:["Amira Belhaj","Étudiante"], items:[
  {type:"group",label:"Mon parcours"},
  {type:"link",href:"/etudiant/dashboard",label:"Tableau de bord",icon:I(Home)},
  {type:"link",href:"/etudiant/candidatures",label:"Mes candidatures",icon:I(FileText)},
  {type:"link",href:"/etudiant/admissions",label:"Mes admissions",icon:I(Award)},
  {type:"group",label:"Mon dossier"},
  {type:"link",href:"/etudiant/documents",label:"Documents",icon:I(Layers)},
  {type:"link",href:"/etudiant/profil",label:"Profil",icon:I(User)},
  {type:"link",href:"/etudiant/paiements",label:"Paiements",icon:I(CreditCard)},
  {type:"group",label:"Communication"},
  {type:"link",href:"/etudiant/messagerie",label:"Messagerie",icon:I(MessageSquare)},
  {type:"link",href:"/etudiant/notifications",label:"Notifications",icon:I(Bell)},
]};
export const AGENT_NAV: PortalConfig = { title:"Espace agent", user:["Omar Khelifi","Agent partenaire"], items:[
  {type:"group",label:"Activité"},
  {type:"link",href:"/agent/dashboard",label:"Tableau de bord",icon:I(Home)},
  {type:"link",href:"/agent/etudiants",label:"Mes étudiants",icon:I(Users)},
  {type:"link",href:"/agent/commissions",label:"Commissions",icon:I(Wallet)},
  {type:"group",label:"Suivi"},
  {type:"link",href:"/agent/rapports",label:"Rapports",icon:I(BarChart3)},
  {type:"link",href:"/agent/documents",label:"Documents",icon:I(Layers)},
]};
export const UNI_NAV: PortalConfig = { title:"Espace université", user:["South Mediterranean","Admissions"], items:[
  {type:"group",label:"Recrutement"},
  {type:"link",href:"/espace-universite/dashboard",label:"Tableau de bord",icon:I(Home)},
  {type:"link",href:"/espace-universite/candidatures",label:"Candidatures",icon:I(FileText)},
  {type:"link",href:"/espace-universite/validation",label:"Validation dossiers",icon:I(CheckCircle2)},
  {type:"link",href:"/espace-universite/lettres",label:"Lettres d'admission",icon:I(FileCheck)},
  {type:"group",label:"Analyse"},
  {type:"link",href:"/espace-universite/statistiques",label:"Statistiques",icon:I(BarChart3)},
]};
export const ADMIN_NAV: PortalConfig = { title:"CRM Administration", user:["Educa Conseil","Direction"], items:[
  {type:"group",label:"Pilotage"},
  {type:"link",href:"/admin/dashboard",label:"Dashboard global",icon:I(Grid3x3)},
  {type:"link",href:"/admin/etudiants",label:"Étudiants",icon:I(GraduationCap)},
  {type:"link",href:"/admin/kpi",label:"KPI",icon:I(TrendingUp)},
  {type:"link",href:"/admin/reporting",label:"Reporting",icon:I(BarChart3)},
  {type:"group",label:"Commercial"},
  {type:"link",href:"/admin/leads",label:"Gestion leads",icon:I(Users)},
  {type:"link",href:"/admin/pipeline",label:"Pipeline",icon:I(Layers)},
  {type:"link",href:"/admin/whatsapp",label:"WhatsApp",icon:I(MessageCircle)},
  {type:"link",href:"/admin/marketing",label:"Marketing",icon:I(Megaphone)},
  {type:"group",label:"Catalogue"},
  {type:"link",href:"/admin/universites",label:"Universités",icon:I(Building2)},
  {type:"link",href:"/admin/programmes",label:"Programmes",icon:I(BookOpen)},
  {type:"link",href:"/admin/utilisateurs",label:"Utilisateurs",icon:I(User)},
]};
