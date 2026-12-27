const channelReady=new Promise(resolve=>{
 new QWebChannel(qt.webChannelTransport,channel=>resolve(channel.objects.byteflow));
});
window.studioRPC=async (_,req)=>{
 const native=await channelReady;
 return new Promise((resolve,reject)=>{
  native.call(JSON.stringify(req),raw=>{
   try{
    const reply=JSON.parse(raw);
    if(reply.error)reject(new Error(reply.error));
    else resolve(reply.value)
   }catch(e){reject(e)}
  })
 })
};
