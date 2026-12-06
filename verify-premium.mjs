import {createHmac,timingSafeEqual} from 'node:crypto';
import {json,env} from './_paypal.mjs';
export default async request => {
 if(request.method!=='POST') return json({error:'Method not allowed'},405);
 try {const {license}=await request.json();const e=env();if(!e.signing||typeof license!=='string')return json({active:false});
  const [payload,sig]=license.split('.');if(!payload||!sig)return json({active:false});
  const expected=createHmac('sha256',e.signing).update(payload).digest();const actual=Buffer.from(sig,'base64url');
  if(actual.length!==expected.length||!timingSafeEqual(actual,expected))return json({active:false});
  const data=JSON.parse(Buffer.from(payload,'base64url').toString('utf8'));return json({active:data.product==='KORVEXION_PREMIUM_LIFETIME'});
 }catch(err){return json({active:false})}
};
