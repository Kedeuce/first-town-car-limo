const BLOB='https://blob.vercel-storage.com';
const token=()=>process.env.BLOB_READ_WRITE_TOKEN;
const RATES={'Airport Transfer':95,'Corporate':85,'Wedding':395,'Event / Night Out':85,'Hourly Charter':85,'Other':95};
function estimate(service,hours){const base=RATES[service]||95;
 if(service==='Hourly Charter'||service==='Corporate'||service==='Event / Night Out')return base*Math.max(1,Number(hours)||2);
 return base;}
module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','no-store');
 if(req.method==='GET')return res.json({ok:true,booking:true,persistent:!!token(),rates:RATES});
 if(req.method!=='POST')return res.status(405).end();
 try{
  const b=req.body||{};
  const reqd=['name','phone','pickup','dropoff','date','time'];
  for(const k of reqd)if(!String(b[k]||'').trim())return res.status(400).json({error:'Missing '+k});
  const ref='FTC-'+Date.now().toString(36).toUpperCase().slice(-6);
  const booking={ref,createdAt:new Date().toISOString(),status:'requested',
    name:String(b.name).slice(0,120),phone:String(b.phone).slice(0,40),email:String(b.email||'').slice(0,120),
    service:String(b.service||'Airport Transfer').slice(0,60),pickup:String(b.pickup).slice(0,300),
    dropoff:String(b.dropoff).slice(0,300),date:String(b.date).slice(0,20),time:String(b.time).slice(0,20),
    passengers:String(b.passengers||'1').slice(0,10),hours:Number(b.hours)||null,
    notes:String(b.notes||'').slice(0,500),estimate:estimate(b.service,b.hours),test:!!b.test};
  let stored=false;
  if(token()){
   const r=await fetch(BLOB+'/bookings/'+ref+'.json',{method:'PUT',
    headers:{Authorization:'Bearer '+token(),'x-content-type':'application/json','x-add-random-suffix':'0','x-cache-control-max-age':'60','x-vercel-blob-access':'private'},
    body:JSON.stringify(booking)});
   if(!r.ok)throw new Error('blob put '+r.status+' '+(await r.text().catch(()=>'' )).slice(0,160));
   stored=true;
  }
  return res.json({ok:true,ref,estimate:booking.estimate,stored,
    message:'Booking request received. We will confirm by phone/text. For immediate help call (720) 364-2002.'});
 }catch(e){return res.status(500).json({error:String(e.message||e)})}
};
