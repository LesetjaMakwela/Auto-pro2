export function analyze(c){
 if(c.length<40)return {score:0,signal:"WAIT",reason:"Need 40 candles",parts:{}};
 const n=c.length,last=c[n-1],avg=c.slice(-20).reduce((s,x)=>s+x.high-x.low,0)/20;
 const hs=[],ls=[];
 for(let i=2;i<n-2;i++){if(c[i].high>c[i-1].high&&c[i].high>c[i-2].high&&c[i].high>c[i+1].high&&c[i].high>c[i+2].high)hs.push(i);if(c[i].low<c[i-1].low&&c[i].low<c[i-2].low&&c[i].low<c[i+1].low&&c[i].low<c[i+2].low)ls.push(i)}
 const sh=hs.at(-1),sl=ls.at(-1),bosUp=sh!=null&&last.close>c[sh].high,bosDown=sl!=null&&last.close<c[sl].low;
 const hi=Math.max(...c.slice(-12,-1).map(x=>x.high)),lo=Math.min(...c.slice(-12,-1).map(x=>x.low));
 const sweepHigh=last.high>hi&&last.close<hi,sweepLow=last.low<lo&&last.close>lo;
 let bullOB=null,bearOB=null;
 for(let i=n-5;i>=n-18&&i>1;i--){let x=c[i],y=c[i+1];if(x.close<x.open&&y.close>y.open&&y.close-x.open>avg*.8){bullOB={low:x.low,high:x.open};break}}
 for(let i=n-5;i>=n-18&&i>1;i--){let x=c[i],y=c[i+1];if(x.close>x.open&&y.close<y.open&&x.close-y.close>avg*.8){bearOB={low:x.open,high:x.high};break}}
 let bf=null,sf=null;for(let i=2;i<n;i++){if(c[i].low>c[i-2].high)bf={low:c[i-2].high,high:c[i].low};if(c[i].high<c[i-2].low)sf={low:c[i].high,high:c[i-2].low}}
 const rh=Math.max(...c.slice(-30).map(x=>x.high)),rl=Math.min(...c.slice(-30).map(x=>x.low)),eq=(rh+rl)/2;
 const oteB={low:rh-(rh-rl)*.786,high:rh-(rh-rl)*.618},oteS={low:rl+(rh-rl)*.618,high:rl+(rh-rl)*.786};
 const inB=last.close>=oteB.low&&last.close<=oteB.high,inS=last.close>=oteS.low&&last.close<=oteS.high,disp=last.high-last.low>avg*1.25;
 const buy={liquidity:sweepLow,structure:bosUp,ob:!!bullOB,ote:inB,fvg:!!bf,discount:last.close<eq,displacement:disp&&last.close>last.open};
 const sell={liquidity:sweepHigh,structure:bosDown,ob:!!bearOB,ote:inS,fvg:!!sf,premium:last.close>eq,displacement:disp&&last.close<last.open};
 const w={liquidity:18,structure:20,ob:18,ote:15,fvg:10,discount:7,premium:7,displacement:12},sum=o=>Object.entries(o).reduce((s,[k,v])=>s+(v?(w[k]||0):0),0),b=sum(buy),s=sum(sell),score=Math.max(b,s),signal=score>=72?(b>s?"BUY":"SELL"):"WAIT";
 const zone=signal==="BUY"?(bullOB||bf||oteB):signal==="SELL"?(bearOB||sf||oteS):null,entry=last.close,stop=zone?(signal==="BUY"?zone.low:zone.high):null,risk=stop?Math.abs(entry-stop):0,target=signal==="BUY"?entry+risk*2.5:signal==="SELL"?entry-risk*2.5:null;
 return {score,signal,buy:b,sell:s,entry,stop,target,parts:signal==="BUY"?buy:signal==="SELL"?sell:{},features:{sweepHigh,sweepLow,bosUp,bosDown,bullOB,bearOB,bf,sf,oteB,oteS}}
}