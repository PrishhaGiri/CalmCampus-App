import mongoose from 'mongoose';
import Notification from '../models/notification.js';
import Preference from '../models/notificationPreference.js';
const defaults={checkin:true,selfcare:true,kindness:true,weekly:false,time:'18:00'};
const templates={checkin:['A moment for yourself','How are you feeling today? Take a little time to check in with yourself.','Check In','/checkin'],selfcare:['Take a mindful break','Make a little time for an activity you enjoy.','Explore Activities','/hobbies'],kindness:['Let kindness ripple','A small act of kindness can make someone’s day a little brighter.','Pay It Forward','/kindness-ripple'],weekly:['Your weekly wellness journey','Take a moment to reflect on your progress this week.','View My Journey','/profile']};
const safePrefs=p=>Object.fromEntries(Object.keys(defaults).map(k=>[k,p?.[k]??defaults[k]]));
const wrap=fn=>async(req,res)=>{try{await fn(req,res)}catch(e){console.error('Notifications:',e.message);res.status(500).json({message:'Unable to process notifications.'});}};
export const sync=wrap(async(req,res)=>{
 const user=req.user._id; const zone=req.body?.timezone;
 let parts; try{if(typeof zone!=='string'||zone.length>100)throw Error();parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(p=>[p.type,p.value]));}catch{return res.status(400).json({message:'Invalid time zone.'});}
 const preferences=safePrefs(await Preference.findOne({user}).lean());
 const day=`${parts.year}-${parts.month}-${parts.day}`;
 if(`${parts.hour}:${parts.minute}`>=preferences.time){
  for(const type of Object.keys(templates))if(preferences[type]&&(type!=='weekly'||parts.weekday==='Sun')){
   try{await Notification.updateOne({user,type,day},{$setOnInsert:{read:false}},{upsert:true});}catch(e){if(e.code!==11000)throw e;}
  }
 }
 const rows=await Notification.find({user}).sort({createdAt:-1}).limit(100).lean();
 res.json({preferences,notifications:rows.map(n=>{const [title,message,action,path]=templates[n.type];return {id:String(n._id),type:n.type,title,message,action,path,read:n.read,time:n.day===day?'Today':n.day};})});
});
export const savePreferences=wrap(async(req,res)=>{
 const p=req.body; if(!p||Object.keys(defaults).some(k=>k==='time'?typeof p[k]!=='string'||!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(p[k]):typeof p[k]!=='boolean'))return res.status(400).json({message:'Invalid preferences.'});
 const result=await Preference.findOneAndUpdate({user:req.user._id},{$set:safePrefs(p)},{upsert:true,new:true,runValidators:true});res.json({preferences:safePrefs(result)});
});
export const readAll=wrap(async(req,res)=>{await Notification.updateMany({user:req.user._id,read:false},{$set:{read:true}});res.json({success:true});});
export const readOne=wrap(async(req,res)=>{if(!mongoose.isObjectIdOrHexString(req.params.id))return res.status(400).json({message:'Invalid notification.'});const n=await Notification.findOneAndUpdate({_id:req.params.id,user:req.user._id},{$set:{read:true}});if(!n)return res.status(404).json({message:'Notification not found.'});res.json({success:true});});
