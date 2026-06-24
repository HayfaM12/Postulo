/* Données simulées — à remplacer par des appels API / Prisma en production. */
export type Uni = { id: string; name: string; short: string; country: string; flag: string; city: string; type: string; rank: string; tuition: number; lang: string; rating: number; programs: number; students: string; };
export const UNIS: Uni[] = [
  { id:"u1", name:"Université de Sfax", short:"US", country:"Tunisie", flag:"🇹🇳", city:"Sfax", type:"Publique", rank:"#3 TN", tuition:1200, lang:"FR/AR", rating:4.6, programs:42, students:"38 000" },
  { id:"u2", name:"South Mediterranean University", short:"SMU", country:"Tunisie", flag:"🇹🇳", city:"Tunis", type:"Privée", rank:"#1 Privé", tuition:6800, lang:"FR/EN", rating:4.7, programs:28, students:"4 200" },
  { id:"u3", name:"Université Mohammed V", short:"UM5", country:"Maroc", flag:"🇲🇦", city:"Rabat", type:"Publique", rank:"#2 MA", tuition:1500, lang:"FR/AR", rating:4.5, programs:64, students:"92 000" },
  { id:"u4", name:"Final International University", short:"FIU", country:"Chypre du Nord", flag:"🇨🇾", city:"Kyrenia", type:"Privée", rank:"Top 50 EU-E", tuition:4500, lang:"EN", rating:4.4, programs:36, students:"7 800" },
  { id:"u5", name:"Istanbul Aydın University", short:"IAU", country:"Turquie", flag:"🇹🇷", city:"Istanbul", type:"Privée", rank:"Top 20 TR", tuition:3900, lang:"EN/TR", rating:4.3, programs:120, students:"55 000" },
  { id:"u6", name:"Université Cheikh Anta Diop", short:"UCAD", country:"Sénégal", flag:"🇸🇳", city:"Dakar", type:"Publique", rank:"#1 SN", tuition:900, lang:"FR", rating:4.5, programs:48, students:"80 000" },
  { id:"u7", name:"Université Catholique de Lille", short:"UCL", country:"France", flag:"🇫🇷", city:"Lille", type:"Privée", rank:"Top 15 FR", tuition:7200, lang:"FR/EN", rating:4.8, programs:90, students:"34 000" },
  { id:"u8", name:"Politecnico di Milano", short:"POLIMI", country:"Italie", flag:"🇮🇹", city:"Milan", type:"Publique", rank:"#1 IT Ing.", tuition:3900, lang:"EN/IT", rating:4.9, programs:72, students:"47 000" },
  { id:"u9", name:"Université d'État de Kazan", short:"KFU", country:"Russie", flag:"🇷🇺", city:"Kazan", type:"Publique", rank:"Top 10 RU", tuition:3200, lang:"EN/RU", rating:4.5, programs:88, students:"50 000" },
  { id:"u10", name:"Tashkent Medical Academy", short:"TMA", country:"Ouzbékistan", flag:"🇺🇿", city:"Tachkent", type:"Publique", rank:"#1 Médecine UZ", tuition:2600, lang:"EN/RU", rating:4.3, programs:24, students:"12 000" },
  { id:"u11", name:"Belarusian State University", short:"BSU", country:"Biélorussie", flag:"🇧🇾", city:"Minsk", type:"Publique", rank:"#1 BY", tuition:2900, lang:"EN/RU", rating:4.4, programs:60, students:"27 000" },
  { id:"u12", name:"Universidad Complutense de Madrid", short:"UCM", country:"Espagne", flag:"🇪🇸", city:"Madrid", type:"Publique", rank:"Top 5 ES", tuition:4200, lang:"ES/EN", rating:4.7, programs:96, students:"86 000" },
  { id:"u13", name:"University of Debrecen", short:"UD", country:"Hongrie", flag:"🇭🇺", city:"Debrecen", type:"Publique", rank:"Top 5 HU", tuition:4500, lang:"EN", rating:4.6, programs:78, students:"29 000" },
];
export const DOMAINS = ["Médecine","Ingénierie","Informatique","Business","Aviation","Maritime","Langues","Droit","Architecture"];
export const LEVELS = ["Préparatoire","Licence","Master","Doctorat"];
export type Program = { id:string; uniId:string; name:string; domain:string; level:string; lang:string; tuition:number; duration:string; intake:string; seats:number; };
export const PROGRAMS: Program[] = [
  { id:"p1", uniId:"u2", name:"MSc Computer Science & AI", domain:"Informatique", level:"Master", lang:"Anglais", tuition:6800, duration:"2 ans", intake:"Sept. 2026", seats:40 },
  { id:"p2", uniId:"u2", name:"BBA International Business", domain:"Business", level:"Licence", lang:"Anglais", tuition:5900, duration:"3 ans", intake:"Sept. 2026", seats:60 },
  { id:"p3", uniId:"u1", name:"Génie Mécanique", domain:"Ingénierie", level:"Master", lang:"Français", tuition:1200, duration:"2 ans", intake:"Oct. 2026", seats:35 },
  { id:"p4", uniId:"u8", name:"MSc Aeronautical Engineering", domain:"Aviation", level:"Master", lang:"Anglais", tuition:3900, duration:"2 ans", intake:"Sept. 2026", seats:25 },
];
export const uniById = (id: string) => UNIS.find((u) => u.id === id);
export const APPLICATIONS = [
  { id:"EC-2041", prog:"MSc Computer Science & AI", uni:"South Mediterranean University", uniId:"u2", date:"12 mai 2026", status:"Soumise", step:4 },
  { id:"EC-2039", prog:"BBA International Business", uni:"South Mediterranean University", uniId:"u2", date:"28 avr. 2026", status:"Acceptée", step:6 },
  { id:"EC-2028", prog:"MSc Aeronautical Engineering", uni:"Politecnico di Milano", uniId:"u8", date:"05 avr. 2026", status:"Documents en attente", step:3 },
];
export const STEPS = ["Prospect","Pré-évaluation","Documents","Dossier complet","Soumis","Admission","Départ"];
export const LEADS = [
  { name:"Ahmed Ben Ali", src:"Publicité", prog:"Médecine · Russie", score:82, stage:"Dossier ouvert", agent:"Karim Benmoussa" },
  { name:"Yassine Trabelsi", src:"TikTok", prog:"Ingénierie · Turquie", score:88, stage:"Qualifié", agent:"Ines B." },
  { name:"Aïcha Diallo", src:"WhatsApp", prog:"Médecine · Maroc", score:72, stage:"Contacté", agent:"Omar K." },
  { name:"Karim Haddad", src:"Facebook", prog:"Business · Chypre", score:64, stage:"Nouveau", agent:"—" },
  { name:"Fatou Ndiaye", src:"Instagram", prog:"Informatique · Tunisie", score:91, stage:"Dossier ouvert", agent:"Ines B." },
  { name:"Mehdi Cherif", src:"Site web", prog:"Aviation · Italie", score:55, stage:"Nouveau", agent:"—" },
  { name:"Lina Bouazizi", src:"Agent", prog:"Master · France", score:79, stage:"Intéressé", agent:"Omar K." },
];
export const PIPE = ["Nouveau","Contacté","Qualifié","Intéressé","Dossier ouvert","Admission"];

/* Détail enrichi pour la fiche étudiant 360° (CRM) */
export type StudentRecord = {
  email:string; phone:string; city:string; target:string; level:string; budget:string; created:string;
  tags:string[]; apps:[string,string,string][]; docs:[string,string][]; tasks:[string,string][];
  timeline:{ type:"wa"|"edit"|"file"|"mail"|"user"; time:string; title:string; body:string }[];
};
export const STUDENT_DETAIL: Record<number, StudentRecord> = {
  0: {
    email:"yassine.trabelsi@email.com", phone:"+216 52 118 440", city:"Sfax, Tunisie",
    target:"Turquie", level:"Master", budget:"4 000 – 6 000 €/an", created:"12 mai 2026",
    tags:["Chaud","Ingénierie","Bourse possible"],
    apps:[["MSc Aeronautical Engineering","Politecnico di Milano","Soumise"],["Génie Mécanique","Istanbul Aydın University","Acceptée"]],
    docs:[["Passeport.pdf","Validé"],["Diplôme_Licence.pdf","Validé"],["Relevés_notes.pdf","En vérification"],["Lettre_motivation.pdf","Manquant"]],
    tasks:[["Relancer pour la traduction du diplôme","Aujourd'hui"],["Programmer l'entretien de pré-évaluation","Demain"],["Envoyer devis bourse","18 juin"]],
    timeline:[
      {type:"wa",time:"Aujourd'hui · 09:24",title:"Message WhatsApp reçu",body:"« Bonjour, j'ai bien reçu la liste des documents, je prépare la traduction. »"},
      {type:"edit",time:"Hier · 16:02",title:"Étape mise à jour",body:"Passage de « Contacté » à « Qualifié » par Ines B."},
      {type:"file",time:"Hier · 15:40",title:"Document déposé",body:"Relevés_notes.pdf ajouté — en cours de vérification."},
      {type:"mail",time:"11 mai · 10:15",title:"E-mail envoyé",body:"Envoi de la pré-sélection de 3 programmes en ingénierie."},
      {type:"user",time:"12 mai · 08:30",title:"Lead créé",body:"Source : campagne TikTok « Rentrée Turquie 2026 ». Assigné à Ines B."},
    ],
  },
};
export function studentRecord(i: number): StudentRecord {
  return STUDENT_DETAIL[i] ?? STUDENT_DETAIL[0];
}

/* ===== Étudiants INSCRITS (CRM scolarité) ===== */
export type Enrolled = { name:string; id:string; prog:string; uni:string; year:string; campus:string; status:string; presence:number; balance:number; };
export const ENROLLED: Enrolled[] = [
  { name:"Amira Belhaj", id:"ETU-2023-00127", prog:"Master Informatique & IA", uni:"South Mediterranean University", year:"2ᵉ année (M2)", campus:"Tunis", status:"Active", presence:94, balance:0 },
  { name:"Mohamed Karray", id:"ETU-2022-00088", prog:"BBA International Business", uni:"South Mediterranean University", year:"3ᵉ année (B3)", campus:"Tunis", status:"Active", presence:88, balance:1200 },
  { name:"Sirine Gharbi", id:"ETU-2023-00203", prog:"Génie Mécanique", uni:"Université de Sfax", year:"1ʳᵉ année (M1)", campus:"Sfax", status:"Active", presence:91, balance:0 },
  { name:"Yassine Trabelsi", id:"ETU-2024-00311", prog:"MSc Aeronautical Engineering", uni:"Politecnico di Milano", year:"1ʳᵉ année (M1)", campus:"Milan", status:"Active", presence:97, balance:0 },
  { name:"Nour Chebbi", id:"ETU-2022-00041", prog:"Médecine", uni:"Université Mohammed V", year:"4ᵉ année", campus:"Rabat", status:"Suspendue", presence:72, balance:3400 },
  { name:"Khalil Mansour", id:"ETU-2023-00159", prog:"Licence Informatique", uni:"Final International University", year:"2ᵉ année (L2)", campus:"Kyrenia", status:"Active", presence:85, balance:600 },
];
export type EnrolledDetail = {
  sex:string; civil:string; emailPerso:string; birth:string; nat:string; level:string; entry:string; addr:string; phone:string; email:string; emergency:string;
  tuition:number; paid:number; mode:string; nextDue:string; finState:string;
  courses:string; absJ:number; absNJ:number; late:number;
  parcours:[string,string,string,string,("done"|"cur"|"")][];
  comms:[("bell"|"msg"|"mail"),string,string,string][];
  docs:[string,string][];
  activity:[string,string,string,string,string][];
};
export const ENROLLED_DETAIL: Record<number, EnrolledDetail> = {
  0: {
    sex:"Féminin", civil:"Célibataire", emailPerso:"amira.belhaj@gmail.com", birth:"12/04/2003 (22 ans)", nat:"Tunisienne",
    level:"2ᵉ année (M2)", entry:"Septembre 2022", addr:"18 rue des Lilas, 1002 Tunis", phone:"+216 52 118 440",
    email:"amira.belhaj@educaconseil.com", emergency:"Karim Belhaj (Père) · +216 98 765 432",
    tuition:7900, paid:7900, mode:"Prélèvement automatique", nextDue:"—", finState:"À jour",
    courses:"182 / 198", absJ:8, absNJ:8, late:4,
    parcours:[["2022","Admission","Master Informatique & IA — M1","Admise","done"],["2023","Inscription","Master Informatique & IA — M1","Validée","done"],["2024","Inscription en cours","Master Informatique & IA — M2","En cours","cur"],["2025","Diplomation","Master Informatique & IA","À venir",""]],
    comms:[["bell","Informations rentrée 2025","Bonjour Amira, retrouvez toutes les informations…","15/04/2025"],["msg","Convocation examen","Vous êtes convoquée à l'examen de Machine Learning…","28/04/2025"],["mail","Rappel : échéance scolarité","Bonjour Amira, nous vous rappelons que l'échéance…","02/05/2025"]],
    docs:[["Certificat de scolarité 2024-2025","PDF · 12/05/2025"],["Relevé de notes S3","PDF · 18/02/2025"],["Attestation d'assurance","PDF · 03/10/2024"]],
    activity:[["check","green","Inscription validée","Master Informatique & IA — M2","12/05/2025 · 14:32"],["wallet","gold","Paiement reçu","Échéance 3/3 — 2 633,33 €","02/05/2025 · 09:15"],["file","blue","Document ajouté","Certificat de scolarité 2024-2025","12/05/2025 · 14:32"],["mail","navy","E-mail envoyé","Rappel : échéance scolarité","02/05/2025 · 09:15"],["user","teal","Connexion au portail","Par Amira Belhaj","30/04/2025 · 18:42"]],
  },
};
export function enrolledDetail(i: number): EnrolledDetail { return ENROLLED_DETAIL[i] ?? ENROLLED_DETAIL[0]; }


/* ===== Fiche prospect 360° "AI" (CRM acquisition) ===== */
export const F360 = {
  route:"🇹🇳 Tunisie → 🇷🇺 Russie", studentId:"ST-10492", leadId:"LD-20394", created:"12 Jan 2024",
  phone:"+216 20 123 456", email:"ahmed.benali@email.com", aiRisk:"Moyen",
  aiActions:[["Demander le passeport","Fort impact","high"],["Envoyer les infos de RDV visa","Moyen","med"],["Relancer dans 2 jours","Faible","low"]] as [string,string,string][],
  pipeline:[["Prospect","12 Jan","done","user"],["Contacté","13 Jan","done","phone"],["Documents","18 Jan","done","file"],["Soumis","02 Fév","done","send"],["Accepté","20 Fév","done","award"],["Visa","En cours","cur","globe"],["Inscrit","En attente","","cap"]] as [string,string,string,string][],
  score:82, breakdown:[["Documents",20,20],["Communication",18,20],["Candidatures",16,20],["Finances",14,20],["Engagement",14,20]] as [string,number,number][],
  docs:[["Passeport","done"],["Carte nationale","done"],["Diplôme du bac","done"],["Relevés de notes","pending"],["Certificat de langue","missing"],["Photo d'identité","done"],["Certificat médical","missing"]] as [string,string][],
  apps:[["Kazan Federal University","Médecine (MBBS)","Acceptée","15 mars 2024",85],["Moscow State University","Informatique","À examiner","20 mars 2024",70],["Saint Petersburg University","Business Admin","Soumise","10 avr. 2024",60]] as [string,string,string,string,number][],
  fin:{ total:3000, paid:1500, remaining:1500, commission:300, profit:800, pct:50 },
  conv:[["them","Bonjour Ahmed, votre passeport est manquant.","10:30"],["me","Oui, je l'upload aujourd'hui.","10:32"],["them","Parfait, prévenez-moi une fois fait.","10:35"]] as [string,string,string][],
  tasks:{ todo:[["Vérifier le passeport","Fort","25 fév"],["Envoyer la lettre d'admission","Moyen","26 fév"],["Relancer le paiement visa","Moyen","27 fév"]], prog:[["Vérifier le certificat médical","Fort",""],["Préparer l'invitation visa","Moyen",""]], done:[["Examiner les documents","","20 fév"],["Soumettre la candidature","","18 fév"],["Consultation initiale","","15 fév"]] } as Record<string,[string,string,string][]>,
  timeline:[["edit","navy","Étape changée → Traitement visa","Karim Benmoussa","il y a 2 h"],["file","blue","Document passport.pdf téléversé","Ahmed Ben Ali","il y a 5 h"],["wa","teal","Message envoyé via WhatsApp","Karim Benmoussa","il y a 1 j"],["wallet","gold","Paiement 1 500 € reçu","Système","il y a 2 j"],["send","green","Candidature soumise à KFU","Système","il y a 3 j"]] as [string,string,string,string,string][],
};
