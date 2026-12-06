import {json,env,accessToken,base} from './_paypal.mjs';
export default async request => {
 if(request.method!=='POST') return json({error:'Method not allowed'},405);
 try { const e=env(); if(!e.clientId||!e.secret||!e.signing||e.mode!=='sandbox') return json({error:'PayPal is not configured on the server.'},503);
  const token=await accessToken(e.clientId,e.secret,e.mode);
  const r=await fetch(`${base(e.mode)}/v2/checkout/orders`,{method:'POST',headers:{authorization:`Bearer ${token}`,'content-type':'application/json','prefer':'return=representation'},body:JSON.stringify({intent:'CAPTURE',purchase_units:[{reference_id:'KORVEXION_PREMIUM',custom_id:'KORVEXION_PREMIUM_LIFETIME',description:'KORVEXION TOOLS Premium — lifetime access',amount:{currency_code:'USD',value:'4.99'}}]})});
  const d=await r.json(); if(!r.ok||!d.id) return json({error:'Could not create PayPal order.'},502); return json({id:d.id});
 } catch(err){return json({error:'PayPal order creation failed.'},502)}
};
