import {apiRequest} from './api';
export const syncNotifications=()=>apiRequest('/api/notifications/sync',{method:'POST',body:JSON.stringify({timezone:Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC'})});
export const saveNotificationPreferences=preferences=>apiRequest('/api/notifications/preferences',{method:'PATCH',body:JSON.stringify(preferences)});
export const markAllRead=()=>apiRequest('/api/notifications/read-all',{method:'PATCH'});
export const markRead=id=>apiRequest(`/api/notifications/${encodeURIComponent(id)}/read`,{method:'PATCH'});
