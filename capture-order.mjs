import {createHmac} from 'node:crypto';
import {json,env,accessToken,base} from './_paypal.mjs';
export default async request => {
 if(request.method!=='POST') return json({error:'Method not allowed'},405);
 try {const {orderID}=await request.json(); if(typeof orderID!=='string'||!/^\w{8,}$/i.test(orderID)) return json({error:'Invalid order.'},400);
  const e=env(); if(!e.clientId||!e.secret||!e.signing||e.mode!=='sandbox') return json({error:'PayPal is not configured on the server.'},503);
  const token=await accessToken(e.clientId,e.secret,e.mode);
  const r=await fetch(`${base(e.mode)}/v2/checkout/orders/${encodeURIComponent(orderID)}/capture`,{method:'POST',headers:{authorization:`Bearer ${token}`,'content-type':'application/json','prefer':'return=representation'}});
  const d=await r.json(); if(!r.ok) return json({error:'PayPal could not capture this order.'},400);
  const pu=d.purchase_units?.[0], cap=pu?.payments?.captures?.[0];
  if(d.status!=='COMPLETED'||pu?.custom_id!=='KORVEXION_PREMIUM_LIFETIME'||pu?.amount?.currency_code!=='USD'||pu?.amount?.value!=='4.99'||cap?.status!=='COMPLETED'||cap?.amount?.value!=='4.99'||cap?.amount?.currency_code!=='USD') return json({error:'Payment was not confirmed as completed.'},402);
  const payload=Buffer.from(JSON.stringify({product:'KORVEXION_PREMIUM_LIFETIME',order:d.id,issued:Date.now()})).toString('base64url');
  const sig=createHmac('sha256',e.signing).update(payload).digest('base64url');
  return json({status:'COMPLETED',license:`${payload}.${sig}`});
 }catch(err){return json({error:'Payment verification failed.'},500)}
};
