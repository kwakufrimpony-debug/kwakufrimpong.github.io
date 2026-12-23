const me = CC.requireLogin();
const students = CC.students();
let activeFilter = "All";
const connected = new Set();
const grid = document.getElementById("peopleGrid");
const searchInput = document.getElementById("searchInput");
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const toast = document.getElementById("toast");

function renderStudents(){
  const term = searchInput.value.trim().toLowerCase();
  const filtered = students.filter(s => {
    const matchesTerm = [s.name,s.school,s.bio,...s.tags].join(" ").toLowerCase().includes(term);
    const matchesFilter = activeFilter === "All" || s.tags.includes(activeFilter);
    return matchesTerm && matchesFilter;
  });
  grid.innerHTML = filtered.map(s => `
    <article class="person-card">
      <div class="person-top">${s.photo?`<div class="avatar"><img src="${s.photo}" alt=""></div>`:`<div class="avatar ${CC.esc(s.color)}">${CC.esc(s.initial)}</div>`}<div><h3>${CC.esc(s.name)}</h3><p class="school">${CC.esc(s.school)} · ${CC.esc(s.year)}</p></div></div>
      <p class="bio">${CC.esc(s.bio)}</p><div class="tags">${s.tags.slice(0,3).map(t=>`<span class="tag">${CC.esc(t)}</span>`).join("")}</div>
      <div class="person-actions"><button class="connect-btn ${connected.has(s.id)?"connected":""}" data-connect="${s.id}">${connected.has(s.id)?"✓ Connected":"＋ Connect"}</button><button class="message-btn" data-message="${s.id}">✉ Message</button></div>
    </article>`).join("");
  if(!filtered.length) grid.innerHTML = `<div class="panel" style="grid-column:1/-1;text-align:center;padding:30px"><strong>No students found</strong><p class="muted">Try another name or interest.</p></div>`;
}
function showToast(message){toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2500)}
function openModal(title,body){modalTitle.textContent=title;modalBody.innerHTML=`<div class="modal-content">${body}</div>`;modal.showModal()}
function closeModal(){modal.close()}
grid.addEventListener("click",e=>{
  const connectBtn=e.target.closest("[data-connect]");
  const messageBtn=e.target.closest("[data-message]");
  if(connectBtn){const id=Number(connectBtn.dataset.connect);const s=students.find(x=>x.id===id);if(connected.has(id)){connected.delete(id);showToast(`You disconnected from ${s.name}.`)}else{connected.add(id);showToast(`Connection request sent to ${s.name}!`)}renderStudents();}
  if(messageBtn){const s=students.find(x=>x.id===Number(messageBtn.dataset.message));openModal(`Message ${s.name}`,`<p>Say hello and start a friendly conversation.</p><label>Your message</label><textarea id="messageText" placeholder="Hey ${s.name.split(" ")[0]}! I'd love to connect…"></textarea><button class="primary-btn" id="sendMessage">Send message</button>`);document.getElementById("sendMessage").onclick=()=>{const text=document.getElementById("messageText").value.trim();if(!text){showToast("Write a message first.");return}closeModal();showToast("Message demo sent! Real messaging needs a backend.");};}
});
searchInput.addEventListener("input",renderStudents);
document.querySelectorAll(".chip").forEach(chip=>chip.addEventListener("click",()=>{document.querySelectorAll(".chip").forEach(c=>c.classList.remove("active"));chip.classList.add("active");activeFilter=chip.dataset.filter;renderStudents()}));
document.getElementById("filterBtn").addEventListener("click",()=>showToast("Choose an interest chip to filter students."));
document.getElementById("seeAll").addEventListener("click",e=>{e.preventDefault();activeFilter="All";document.querySelectorAll(".chip").forEach(c=>c.classList.toggle("active",c.dataset.filter==="All"));searchInput.value="";renderStudents()});
document.getElementById("findFriends").addEventListener("click",()=>{document.getElementById("discover").scrollIntoView({behavior:"smooth"});showToast("Explore student profiles and send a connection request.")});
document.getElementById("editProfile").addEventListener("click",()=>openModal("Edit your profile",`<label>Name</label><input id="profileName" value="${CC.esc(me.name)}"><label>University</label><input id="profileSchool" placeholder="Your university"><label>About you</label><textarea id="profileBio" placeholder="Tell students a little about yourself"></textarea><button class="primary-btn" id="saveProfile">Save profile</button>`));
document.getElementById("modal").addEventListener("click",e=>{if(e.target.id==="saveProfile"){document.querySelector(".profile-card h3").textContent=document.getElementById("profileName").value||"Student";closeModal();showToast("Profile updated in this demo.")}});
document.getElementById("closeModal").addEventListener("click",closeModal);
document.querySelectorAll(".chat-item").forEach(item=>item.addEventListener("click",()=>{const name=item.dataset.name;document.getElementById("chatPreview").innerHTML=`<strong>Chat with ${name}</strong><p class="muted" style="margin-top:5px">This is a preview. Live chat will be available when connected to a server.</p>`;showToast(`Opened ${name}'s chat preview.`)}));
document.getElementById("messageSearch").addEventListener("input",e=>{const q=e.target.value.toLowerCase();document.querySelectorAll(".chat-item").forEach(item=>item.style.display=item.dataset.name.toLowerCase().includes(q)?"flex":"none")});
document.getElementById("planHangout").addEventListener("click",()=>openModal("Plan a campus hangout",`<p>Make plans for a friendly meetup. Remember to choose a public campus location.</p><label>Activity</label><select id="hangoutActivity"><option>Coffee or snack</option><option>Campus walk</option><option>Games</option><option>Lunch together</option></select><label>Suggested date</label><input type="date" id="hangoutDate"><label>Meeting place</label><input id="hangoutPlace" placeholder="e.g. Campus café"><button class="primary-btn" id="createHangout">Create plan</button>`));
document.getElementById("modal").addEventListener("click",e=>{if(e.target.id==="createHangout"){const place=document.getElementById("hangoutPlace").value.trim();if(!place){showToast("Add a meeting place.");return}closeModal();showToast("Hangout plan created in this demo!")}});
document.getElementById("safetyLink").addEventListener("click",e=>{e.preventDefault();openModal("Community guidelines",`<p><strong>Be respectful.</strong> Treat every student with kindness.</p><p><strong>Protect your privacy.</strong> Don't share passwords, private information, or sensitive photos.</p><p><strong>Meet safely.</strong> Choose public campus spaces and let someone you trust know.</p><p><strong>Respect boundaries.</strong> A connection or message is never an obligation to respond.</p><p><strong>Report concerning behavior.</strong> Help keep the community welcoming.</p>`)});
renderStudents();

/* ---- Logged-in user, announcement, logout ---- */
(function(){
  const first=me.name.split(" ")[0];
  document.getElementById("headerAvatar").textContent=me.name[0].toUpperCase();
  document.getElementById("profileAvatar").textContent=me.name[0].toUpperCase();
  document.getElementById("headerName").textContent=first;
  document.getElementById("profileFullName").textContent=me.name;
  if(me.role==="developer"){
    document.getElementById("profileRole").textContent="Developer";
    document.getElementById("profileHostel").textContent="🛠️ Site manager";
    document.getElementById("devLink").hidden=false;
  } else {
    document.getElementById("profileRole").textContent="Index: "+me.index;
    document.getElementById("profileHostel").textContent="📍 "+me.hostel+", Sunyani";
  }
  const a=CC.announcement();
  if(a){
    const box=document.getElementById("announcement");
    box.innerHTML=`<strong>${CC.esc(a.title||"Today's update")}</strong><p>${CC.esc(a.body)}</p><small>${CC.esc(a.date)}</small>`;
    box.hidden=false;
  }
  document.getElementById("logout").addEventListener("click",()=>CC.logout());
})();
