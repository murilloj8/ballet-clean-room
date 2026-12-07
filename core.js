export const STORAGE_KEY = "ballet-room-studio-v2";
export const DEFAULT_STAGES = [
  {id:"first-position",name:"First Position",subtitle:"A tidy start",icon:"🩰",tasks:["Put dirty clothes in the hamper","Put clean clothes away","Clear clothes from the floor"]},
  {id:"barre-warmup",name:"Barre Warm-Up",subtitle:"Make everything neat",icon:"🌷",tasks:["Make the bed","Straighten pillows and blankets","Put pajamas away"]},
  {id:"center-practice",name:"Center Practice",subtitle:"Everything in its place",icon:"📚",tasks:["Put books on the shelf","Put toys and games away","Return personal items to their homes"]},
  {id:"across-floor",name:"Across the Floor",subtitle:"Organize your treasures",icon:"🎀",tasks:["Put shoes together neatly","Organize accessories","Clear and tidy the desk or dresser"]},
  {id:"grand-finale",name:"Grand Finale",subtitle:"The finishing touches",icon:"✨",tasks:["Dust reachable surfaces","Vacuum or sweep the floor","Do one final room check"]}
];
export const COSMETICS = [
  {id:"classic-tutu",name:"Classic Pink Tutu",icon:"🩰",cost:0,description:"A timeless first look."},
  {id:"lilac-slippers",name:"Lilac Slippers",icon:"🥿",cost:15,description:"A soft lavender sparkle."},
  {id:"rose-tiara",name:"Rose Tiara",icon:"👑",cost:30,description:"A little royal shimmer."},
  {id:"star-cape",name:"Starlight Cape",icon:"🪽",cost:50,description:"For a grand entrance."},
  {id:"gold-medal",name:"Golden Medal",icon:"🏅",cost:75,description:"A keepsake for dedication."},
  {id:"flower-crown",name:"Flower Crown",icon:"🌸",cost:100,description:"A garden of graceful effort."}
];
export function todayKey(date=new Date()){const y=date.getFullYear(),m=String(date.getMonth()+1).padStart(2,"0"),d=String(date.getDate()).padStart(2,"0");return `${y}-${m}-${d}`;}
export function createProfile(name="My Studio"){return {id:makeId(),name,childName:name,pinHash:null,stages:structuredClone(DEFAULT_STAGES),settings:{timerEnabled:true,timerMinutes:10,soundEnabled:false,scheduledDays:[0,1,2,3,4,5,6]},history:{},wallet:{stars:0,ribbons:0,trophies:0},wardrobe:{unlocked:["classic-tutu"],equipped:"classic-tutu"},createdAt:new Date().toISOString()};}
function makeId(){return globalThis.crypto?.randomUUID?.() ?? `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;}
export function createInitialState(){return {version:2,activeProfileId:null,profiles:[createProfile("My Studio")],preferences:{lastUpdated:new Date().toISOString()}};}
export function normalizeState(raw){if(!raw||!Array.isArray(raw.profiles)||!raw.profiles.length)throw new Error("Backup file is not a valid Ballet Room Studio backup.");const state={version:2,activeProfileId:raw.activeProfileId||raw.profiles[0].id,profiles:raw.profiles.map(p=>({...createProfile(p.name||"My Studio"),...p,settings:{...createProfile().settings,...p.settings},history:p.history||{},wallet:p.wallet||{stars:0,ribbons:0,trophies:0},wardrobe:p.wardrobe||{unlocked:["classic-tutu"],equipped:"classic-tutu"}})),preferences:raw.preferences||{}};if(!state.profiles.some(p=>p.id===state.activeProfileId))state.activeProfileId=state.profiles[0].id;return state;}
export function loadState(storage=globalThis.localStorage){try{const raw=storage?.getItem(STORAGE_KEY);return raw?normalizeState(JSON.parse(raw)):createInitialState();}catch{return createInitialState();}}
export function saveState(state,storage=globalThis.localStorage){state.preferences.lastUpdated=new Date().toISOString();storage?.setItem(STORAGE_KEY,JSON.stringify(state));}
export function getProfile(state,id=state.activeProfileId){return state.profiles.find(p=>p.id===id)||state.profiles[0];}
export function ensureDay(profile,date=todayKey()){if(!profile.history[date])profile.history[date]={completed:{},stars:0,ribbons:0,completedAt:null};return profile.history[date];}
export function taskKey(stageId,taskIndex){return `${stageId}::${taskIndex}`;}
export function getProgress(profile,date=todayKey()){const day=ensureDay(profile,date);const tasks=profile.stages.flatMap(s=>s.tasks.map((_,i)=>taskKey(s.id,i)));const done=tasks.filter(k=>day.completed[k]).length;return {total:tasks.length,done,percent:tasks.length?Math.round(done/tasks.length*100):0};}
export function toggleTask(profile,stageId,taskIndex,date=todayKey()){const day=ensureDay(profile,date),key=taskKey(stageId,taskIndex),was=!!day.completed[key];if(was){delete day.completed[key];return {completed:false,stageCompleted:false,allCompleted:false,earnedStars:0,earnedRibbon:0};}day.completed[key]=true;day.stars+=1;profile.wallet.stars+=1;const stage=profile.stages.find(s=>s.id===stageId);const stageCompleted=!!stage&&stage.tasks.every((_,i)=>day.completed[taskKey(stageId,i)]);let earnedRibbon=0;if(stageCompleted&&!day.completed[`ribbon:${stageId}`]){day.completed[`ribbon:${stageId}`]=true;day.ribbons+=1;profile.wallet.ribbons+=1;earnedRibbon=1;}const progress=getProgress(profile,date);let allCompleted=progress.total>0&&progress.done===progress.total;if(allCompleted&&!day.completed["daily-trophy"]){day.completed["daily-trophy"]=true;profile.wallet.trophies+=1;}day.completedAt=allCompleted?new Date().toISOString():null;return {completed:true,stageCompleted,allCompleted,earnedStars:1,earnedRibbon};}
export function reorder(list,from,to){if(from<0||to<0||from>=list.length||to>=list.length)return list;const [item]=list.splice(from,1);list.splice(to,0,item);return list;}
export function weeklySummary(profile,now=new Date()){const result=[];for(let offset=6;offset>=0;offset--){const d=new Date(now);d.setDate(d.getDate()-offset);const key=todayKey(d),progress=getProgress(profile,key);result.push({date:key,done:progress.done,total:progress.total,percent:progress.percent,stars:profile.history[key]?.stars||0});}return result;}
export function unlockable(profile){return COSMETICS.map(item=>({...item,unlocked:profile.wardrobe.unlocked.includes(item.id),affordable:profile.wallet.stars>=item.cost}));}
export function buyCosmetic(profile,id){const item=COSMETICS.find(x=>x.id===id);if(!item)throw new Error("That keepsake does not exist.");if(profile.wardrobe.unlocked.includes(id))return false;if(profile.wallet.stars<item.cost)throw new Error("You need more stars for this keepsake.");profile.wallet.stars-=item.cost;profile.wardrobe.unlocked.push(id);return true;}
export function setEquipped(profile,id){if(!profile.wardrobe.unlocked.includes(id))throw new Error("Unlock this keepsake before wearing it.");profile.wardrobe.equipped=id;}
