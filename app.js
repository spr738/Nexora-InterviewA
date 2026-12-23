const bank = {
 software: {
  beginner: [{topic:"FOUNDATIONS",q:"What is the difference between an array and a linked list?",note:"Compare memory layout, access time, insertion, and practical use cases."},{topic:"PROGRAMMING",q:"Explain the difference between a stack and a queue.",note:"Describe the ordering rule and give one real-world use for each."}],
  intermediate: [{topic:"DATA STRUCTURES",q:"How would you find the first non-repeating character in a string?",note:"Explain a clear approach, its time complexity, and its space complexity."},{topic:"SYSTEM DESIGN",q:"Design a URL-shortening service. What components would you need?",note:"Discuss API design, storage, collision handling, and scaling considerations."}],
  advanced: [{topic:"SYSTEM DESIGN",q:"How would you design a rate limiter for a distributed API?",note:"Compare algorithms and discuss consistency, storage, and failure modes."},{topic:"CONCURRENCY",q:"Explain how you would diagnose and prevent a race condition.",note:"Use a concrete example and discuss synchronization and testing."}]
 },
 electrical: {
  beginner: [{topic:"MACHINES",q:"Explain the working principle of a three-phase induction motor.",note:"Cover the rotating magnetic field, slip, and torque production."},{topic:"POWER SYSTEMS",q:"Why is electrical power transmitted at high voltage?",note:"Relate current, I²R losses, conductor size, and voltage drop."}],
  intermediate: [{topic:"PROTECTION",q:"How do an overcurrent relay and an earth-fault relay differ?",note:"Discuss operating quantities, applications, and coordination."},{topic:"MACHINES",q:"What causes a transformer to heat up, and how can it be reduced?",note:"Include copper losses, core losses, cooling, and loading."}],
  advanced: [{topic:"POWER SYSTEMS",q:"Explain the equal area criterion for transient stability.",note:"Describe accelerating and decelerating areas and their significance."},{topic:"DRIVES",q:"How does a variable-frequency drive control induction motor speed?",note:"Explain frequency, voltage control, and practical operating limits."}]
 },
 general: {
  beginner: [{topic:"APTITUDE",q:"Describe a time you solved a difficult problem.",note:"Use a structured situation, action, and result."}],
  intermediate: [{topic:"BEHAVIOURAL",q:"Tell me about a time you received critical feedback.",note:"Explain how you responded and what changed afterward."}],
  advanced: [{topic:"COMMUNICATION",q:"How would you explain a complex technical decision to a non-technical stakeholder?",note:"Focus on clarity, trade-offs, and audience needs."}]
 }
};
let current = null;
let count = 0;
const role = document.querySelector("#role");
const level = document.querySelector("#level");
const question = document.querySelector("#question");
const note = document.querySelector("#prompt-note");
const topic = document.querySelector("#topic");
const answer = document.querySelector("#answer");
const status = document.querySelector("#status");
function generate(){
 const list = bank[role.value][level.value];
 const next = list[Math.floor(Math.random()*list.length)];
 current = next; count++;
 topic.textContent = next.topic;
 question.textContent = next.q;
 note.textContent = next.note;
 document.querySelector("#counter").textContent = "QUESTION "+String(count).padStart(2,"0");
 answer.value = "";
 status.textContent = "";
 document.querySelectorAll(".checks input").forEach(item=>item.checked=false);
}
document.querySelector("#new-question").addEventListener("click",generate);
document.querySelector("#clear").addEventListener("click",()=>{answer.value="";status.textContent="Answer cleared.";});
document.querySelector("#save").addEventListener("click",()=>{
 if(!answer.value.trim()){status.textContent="Write an answer before saving.";return;}
 const saved = {role:role.value,level:level.value,question:current?.q||"",answer:answer.value.trim(),savedAt:new Date().toISOString()};
 try{sessionStorage.setItem("nexora-last-answer",JSON.stringify(saved));status.textContent="Answer saved for this browser session.";}
 catch{status.textContent="Browser storage is unavailable. Copy your answer before leaving.";}
});
generate();
