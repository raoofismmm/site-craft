import {createClient} from '@supabase/supabase-js';
const url=import.meta.env.VITE_SUPABASE_URL, key=import.meta.env.VITE_SUPABASE_ANON_KEY;
export const supabase=url&&key&&!url.includes('YOUR_PROJECT')?createClient(url,key):null;
const LOCAL_KEY='sitecraft_demo_stores_v1';
export const localStores=()=>{try{return JSON.parse(localStorage.getItem(LOCAL_KEY)||'[]')}catch{return []}};
export const writeLocalStores=(rows)=>localStorage.setItem(LOCAL_KEY,JSON.stringify(rows));
export const slugify=(s)=>s.toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,36);
export async function uploadImage(file,userId){
 if(!supabase) return await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file)});
 const ext=file.name.split('.').pop(),path=`${userId}/${crypto.randomUUID()}.${ext}`;
 const {error}=await supabase.storage.from('site-assets').upload(path,file,{upsert:false}); if(error)throw error;
 const {data}=supabase.storage.from('site-assets').getPublicUrl(path);return data.publicUrl;
}
