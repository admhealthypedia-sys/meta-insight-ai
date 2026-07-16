export async function onRequestPost(context){
  const {request,env}=context;
  const KEY=env.ANTHROPIC_API_KEY;
  if(!KEY)return new Response(JSON.stringify({error:'ANTHROPIC_API_KEY belum diset di Cloudflare Pages → Settings → Environment variables.'}),{status:500,headers:{'Content-Type':'application/json'}});
  try{
    const body=await request.json();
    const res=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'Content-Type':'application/json','x-api-key':KEY,'anthropic-version':'2023-06-01'},body:JSON.stringify({model:body.model||'claude-sonnet-4-6',max_tokens:body.max_tokens||1000,system:body.system||'',messages:body.messages||[]})});
    const data=await res.json();
    return new Response(JSON.stringify(data),{status:res.status,headers:{'Content-Type':'application/json','Access-Control-Allow-Origin':'*'}});
  }catch(e){return new Response(JSON.stringify({error:'Proxy error: '+e.message}),{status:500,headers:{'Content-Type':'application/json'}});}
}
export async function onRequestOptions(){
  return new Response(null,{status:204,headers:{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'POST,OPTIONS','Access-Control-Allow-Headers':'Content-Type'}});
}
