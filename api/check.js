export default async function handler(req,res){
const user=(req.query.user||'').replace(/[^a-zA-Z0-9._-]/g,'');
if(!user)return res.status(400).json({error:'No username'});
const u=encodeURIComponent(user);
const S=[
['Instagram','Social','https://www.instagram.com/'+u+'/'],
['Facebook','Social','https://www.facebook.com/'+u],
['X / Twitter','Social','https://x.com/'+u],
['TikTok','Social','https://www.tiktok.com/@'+u],
['Snapchat','Social','https://www.snapchat.com/add/'+u],
['Pinterest','Social','https://www.pinterest.com/'+u+'/'],
['Reddit','Social','https://www.reddit.com/user/'+u],
['Threads','Social','https://www.threads.net/@'+u],
['Telegram','Social','https://t.me/'+u],
['Linktree','Social','https://linktr.ee/'+u],
['YouTube','Video','https://www.youtube.com/@'+u],
['Twitch','Video','https://www.twitch.tv/'+u],
['Vimeo','Video','https://vimeo.com/'+u],
['SoundCloud','Music','https://soundcloud.com/'+u],
['GitHub','Work','https://github.com/'+u],
['GitLab','Work','https://gitlab.com/'+u],
['Medium','Work','https://medium.com/@'+u],
['Behance','Work','https://www.behance.net/'+u],
['Dribbble','Work','https://dribbble.com/'+u],
['CodePen','Work','https://codepen.io/'+u],
['Steam','Games','https://steamcommunity.com/id/'+u],
['Chess.com','Games','https://www.chess.com/member/'+u],
['Duolingo','Games','https://www.duolingo.com/profile/'+u],
['WordPress','Other','https://'+u+'.wordpress.com'],
['Blogger','Other','https://'+u+'.blogspot.com'],
['Tumblr','Other','https://'+u+'.tumblr.com'],
['Patreon','Other','https://www.patreon.com/'+u],
['Ko-fi','Other','https://ko-fi.com/'+u],
['Fiverr','Other','https://www.fiverr.com/'+u],
['Etsy','Other','https://www.etsy.com/shop/'+u],
['About.me','Other','https://about.me/'+u]
];
async function check(s){
try{
const c=new AbortController();setTimeout(()=>c.abort(),6000);
const r=await fetch(s[2],{signal:c.signal,redirect:'follow',headers:{'user-agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36','accept-language':'en-US,en;q=0.9'}});
let status='unknown';
if(r.status===404||r.status===410)status='not_found';
else if(r.status===200){
const t=(await r.text()).toLowerCase().slice(0,200000);
if(t.includes('page not found')||t.includes('user not found')||t.includes('profile not found')||t.includes("this page isn't available")||t.includes('sorry, this page')||t.includes('account doesn’t exist')||t.includes("account doesn't exist"))status='not_found';
else status='found';
}
return{name:s[0],category:s[1],url:s[2],status,code:r.status};
}catch(e){return{name:s[0],category:s[1],url:s[2],status:'unknown',code:0}}
}
const results=await Promise.all(S.map(check));
res.setHeader('Cache-Control','s-maxage=300');
res.json({username:user,total:results.length,found:results.filter(x=>x.status==='found').length,results});
}
