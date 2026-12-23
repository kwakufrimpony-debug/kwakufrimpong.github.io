/* CampusConnect shared data + session helpers.
   DEMO ONLY: everything is stored in this browser (localStorage). */
(function () {
  const defaultHostels = [
    "Getfund Hostel",
    "Eric Hostel",
    "DayIn Hostel",
    "Samel Hostel (Fiapre)",
    "Patience Hostel",
    "Forest View Hostel (Fiapre)",
    "Other (not listed)"
  ];

  // No student is pre-approved. The developer adds each student in the dashboard.
  const defaultAccounts = [];

  const defaultStudents = [
    {id:1,name:"Akosua Owusu",school:"University of Ghana",year:"Level 200",initial:"A",color:"pink",bio:"A cheerful soul who loves music, meaningful chats, and exploring new places.",tags:["Music","Outgoing","New"],status:"Online"},
    {id:2,name:"Jay Boateng",school:"Accra Technical University",year:"Level 100",initial:"J",color:"green",bio:"Football fan, movie lover, and always up for a good laugh with new friends.",tags:["Sports","Movies","Outgoing"],status:"Online"},
    {id:3,name:"Maame Serwaa",school:"University of Cape Coast",year:"Level 300",initial:"M",color:"orange",bio:"I enjoy reading, taking photos, and having conversations about anything.",tags:["Reading","Photography","New"],status:"Away"},
    {id:4,name:"Nana Yaw",school:"KNUST",year:"Level 200",initial:"N",color:"purple",bio:"Friendly introvert learning to meet more people. Love gaming and tech.",tags:["Gaming","Tech","New"],status:"Online"},
    {id:5,name:"Esi Adjei",school:"University of Ghana",year:"Level 100",initial:"E",color:"teal",bio:"Dance, Afrobeats, and spontaneous campus adventures are my thing.",tags:["Music","Dance","Outgoing"],status:"Online"},
    {id:6,name:"Kojo Asante",school:"Central University",year:"Level 300",initial:"K",color:"blue",bio:"Sports and good vibes. Looking to make genuine campus friendships.",tags:["Sports","Outgoing","Movies"],status:"Away"}
  ];

  const CC = {
    DEV_NAME: "Prince Osei Safo",
    read(key, fallback) {
      try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
      catch (e) { return fallback; }
    },
    write(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); return true; }
      catch (e) { return false; }
    },
    hostels()  { return this.read("cc_hostels", defaultHostels); },
    accounts() { return this.read("cc_accounts2", defaultAccounts); },
    students() { return this.read("cc_students", defaultStudents); },
    devPass()  { return this.read("cc_devpass", "123456"); },
    announcement() { return this.read("cc_announcement", null); },
    // Security code = UEB + the current year, so it changes by itself on 1 January.
    securityCode() { return "UEB" + new Date().getFullYear(); },
    // Developer name: "Prince", "Prince Osei" or "Prince Osei Safo" (any capitals).
    isDevName(n) { return ["prince", "prince osei", "prince osei safo"].includes(this.norm(n)); },
    // Passwords ignore capital/small letters.
    samePass(a, b) { return String(a || "").toLowerCase() === String(b || "").toLowerCase(); },
    norm(s) { return String(s || "").trim().replace(/\s+/g, " ").toLowerCase(); },
    esc(s) {
      return String(s == null ? "" : s).replace(/[&<>"']/g, c =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    },
    session() {
      try { return JSON.parse(sessionStorage.getItem("cc_session")); } catch (e) { return null; }
    },
    startSession(s) { try { sessionStorage.setItem("cc_session", JSON.stringify(s)); } catch (e) {} },
    logout() {
      try { sessionStorage.removeItem("cc_session"); } catch (e) {}
      location.href = "index.html";
    },
    requireLogin(role) {
      const s = this.session();
      if (!s || (role && s.role !== role)) { location.replace("index.html"); return null; }
      return s;
    }
  };
  window.CC = CC;
})();
