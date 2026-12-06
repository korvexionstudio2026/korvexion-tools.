import {json,env} from './_paypal.mjs';
export default async () => { const e=env(); if(!e.clientId||!e.secret||!e.signing||e.mode!=='sandbox') return json({configured:false}); return json({configured:true,clientId:e.clientId,mode:e.mode}); };
