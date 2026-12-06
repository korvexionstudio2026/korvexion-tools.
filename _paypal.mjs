export const json = (data, status = 200) => new Response(JSON.stringify(data), {status, headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});
export const env = () => ({clientId:process.env.PAYPAL_CLIENT_ID, secret:process.env.PAYPAL_CLIENT_SECRET, mode:(process.env.PAYPAL_ENV||'sandbox').toLowerCase(), signing:process.env.PREMIUM_SIGNING_SECRET});
export const base = mode => mode === 'live' ? 'https://api-m.paypal.com' : 'https://api-m.sandbox.paypal.com';
export async function accessToken(clientId, secret, mode){
  const auth = Buffer.from(`${clientId}:${secret}`).toString('base64');
  const r = await fetch(`${base(mode)}/v1/oauth2/token`, {method:'POST',headers:{authorization:`Basic ${auth}`,'content-type':'application/x-www-form-urlencoded'},body:'grant_type=client_credentials'});
  const d=await r.json(); if(!r.ok||!d.access_token) throw new Error('PayPal authentication failed'); return d.access_token;
}
