import {useState,useEffect,useRef} from 'react';
import {useNavigate,useLocation} from 'react-router-dom';
import {FiBell} from 'react-icons/fi';
import NotificationPanel from './NotificationPanel';
import {isGuest} from '../services/auth';
import {syncNotifications,saveNotificationPreferences,markAllRead,markRead} from '../services/notification';
import './Notification.css';
const defaults={checkin:true,selfcare:true,kindness:true,weekly:false,time:'18:00'};
export default function NotificationBell(){
 const navigate=useNavigate(),location=useLocation(),guest=isGuest();
 const dialogRef=useRef(null),bellRef=useRef(null),busyRef=useRef(false);
 const [open,setOpen]=useState(false),[showSettings,setShowSettings]=useState(false),[notifications,setNotifications]=useState([]),[preferences,setPreferences]=useState(defaults),[draft,setDraft]=useState(defaults),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const unreadCount=notifications.filter(n=>!n.read).length;
 useEffect(()=>{setOpen(false);setShowSettings(false);},[location.pathname]);
 useEffect(()=>{const d=dialogRef.current;if(open&&d&&!d.open)d.showModal();return()=>{if(d?.open)d.close();};},[open]);
 useEffect(()=>{if(guest)return;let active=true;async function refresh(){if(busyRef.current)return;busyRef.current=true;try{const data=await syncNotifications();if(active){setNotifications(data.notifications);setPreferences(data.preferences);setError('');}}catch(e){if(active)setError(e.message);}finally{busyRef.current=false;}}refresh();const timer=setInterval(refresh,30000);return()=>{active=false;clearInterval(timer);};},[guest]);
 function close(){setOpen(false);setShowSettings(false);requestAnimationFrame(()=>bellRef.current?.focus());}
 async function run(fn){if(busyRef.current)return;busyRef.current=true;setBusy(true);setError('');try{await fn();}catch(e){setError(e.message||'Unable to save. Please retry.');}finally{busyRef.current=false;setBusy(false);}}
 function all(){run(async()=>{if(!guest)await markAllRead();setNotifications(old=>old.map(n=>({...n,read:true})));});}
 function click(n){run(async()=>{if(!guest&&!n.read)await markRead(n.id);setNotifications(old=>old.map(x=>x.id===n.id?{...x,read:true}:x));close();navigate(n.path);});}
 function save(){run(async()=>{if(guest){setPreferences(draft);}else{const data=await saveNotificationPreferences(draft);setPreferences(data.preferences);const next=await syncNotifications();setNotifications(next.notifications);}setShowSettings(false);});}
 if(['/kindness-ripple','/reflection'].includes(location.pathname))return null;
 return <><button ref={bellRef} type="button" className="cc-notification-bell" aria-label={`Notifications, ${unreadCount} unread`} aria-haspopup="dialog" aria-expanded={open} onClick={()=>setOpen(true)}><FiBell aria-hidden="true"/>{unreadCount>0&&<span className="cc-notification-badge" aria-hidden="true"/>}</button>{open&&<dialog ref={dialogRef} className="cc-notification-dialog" aria-labelledby="cc-notification-title" onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===e.currentTarget)close();}}><NotificationPanel notifications={notifications} unreadCount={unreadCount} preferences={draft} showSettings={showSettings} onClose={close} onMarkAllRead={all} onNotificationClick={click} onShowSettings={()=>{setDraft({...preferences});setShowSettings(true);}} onBack={()=>setShowSettings(false)} onPreferenceChange={(key,value)=>setDraft(old=>({...old,[key]:value}))} onSave={save} busy={busy} error={error} guest={guest}/></dialog>}</>;
}

