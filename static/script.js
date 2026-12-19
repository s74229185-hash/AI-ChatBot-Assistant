const totals = {"Mathematics":0,"Computer Science":0,"Database":0,"Web Technology":0,"English":0};
let totalHours=0, target=85, streak=0, tasks=[], weakTopics=[];
function renderProgress(){
 const root=document.getElementById("subjectProgress");
 root.innerHTML=Object.entries(totals).map(([name,h])=>`<div class="progress-row"><div><span>${name}</span><span>${h.toFixed(1)} h</span></div><div class="bar"><b style="width:${Math.min(h/5*100,100)}%"></b></div></div>`).join("");
}
function addStudy(){
 const subject=document.getElementById("subject").value, h=Number(document.getElementById("studyHours").value);
 if(!h||h<=0||h>16){document.getElementById("logMsg").textContent="Enter study hours between 0.1 and 16.";return;}
 totals[subject]+=h;totalHours+=h;document.getElementById("hours").textContent=totalHours.toFixed(1);
 document.getElementById("logMsg").textContent="Study session added successfully.";document.getElementById("studyHours").value="";renderProgress();
}
function saveTarget(){const v=Number(document.getElementById("targetInput").value);if(v<1||v>100){alert("Enter a target from 1 to 100.");return;}target=v;document.getElementById("target").textContent=v+"%";}
function addTask(){const n=document.getElementById("taskName").value.trim(),d=document.getElementById("taskDate").value;if(!n||!d)return;tasks.push({n,d});renderTasks();document.getElementById("taskName").value="";}
function renderTasks(){document.getElementById("taskList").innerHTML=tasks.map(t=>`<li>${escapeHtml(t.n)} — ${t.d}</li>`).join("")||"<li>No tasks added yet.</li>";}
function addWeak(){const n=document.getElementById("weakName").value.trim(),c=document.getElementById("confidence").value;if(!n)return;weakTopics.push({n,c});document.getElementById("weakList").innerHTML=weakTopics.map(t=>`<li>${escapeHtml(t.n)} — confidence ${t.c}/5</li>`).join("");document.getElementById("weakName").value="";}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
let seconds=1500, interval=null;
function showTimer(){document.getElementById("timer").textContent=String(Math.floor(seconds/60)).padStart(2,"0")+":"+String(seconds%60).padStart(2,"0");}
function startTimer(){if(interval)return;document.getElementById("timerStatus").textContent="Focus session in progress.";interval=setInterval(()=>{seconds--;showTimer();if(seconds<=0){pauseTimer();document.getElementById("timerStatus").textContent="Session complete. Take a short break.";alert("Focus session complete! Take a 5-minute break.");}},1000);}
function pauseTimer(){clearInterval(interval);interval=null;document.getElementById("timerStatus").textContent="Timer paused.";}
function resetTimer(){pauseTimer();seconds=1500;showTimer();document.getElementById("timerStatus").textContent="Ready when you are.";}
function addBubble(text,kind){const d=document.createElement("div");d.className="bubble "+kind;d.textContent=text;const box=document.getElementById("chatMessages");box.appendChild(d);box.scrollTop=box.scrollHeight;}
function usePrompt(t){document.getElementById("chatInput").value=t;sendMessage();}
async function sendMessage(){const input=document.getElementById("chatInput"),message=input.value.trim();if(!message)return;addBubble(message,"user");input.value="";try{const r=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message})});const data=await r.json();addBubble(data.reply||"Please try again.","bot");}catch(e){addBubble("Could not connect to the planner. Check that the Flask server is running.","bot");}}
renderProgress();renderTasks();showTimer();
