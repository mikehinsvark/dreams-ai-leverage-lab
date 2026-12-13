/* Always resolve the offset on the Friday in question, including DST weeks. */
(function () {
  'use strict';
  const zone = 'America/Los_Angeles', hour = 3600000;
  const calendar = new Intl.DateTimeFormat('en-US', {timeZone: zone, year:'numeric', month:'2-digit', day:'2-digit', hour:'numeric', hourCycle:'h23'});
  const label = new Intl.DateTimeFormat('en-US', {timeZone: zone, weekday:'short', month:'short', day:'numeric'});
  const local = new Intl.DateTimeFormat('en-US',{weekday:'long',month:'long',day:'numeric',hour:'numeric',minute:'numeric',timeZoneName:'short'});
  const fields = date => Object.fromEntries(calendar.formatToParts(date).map(p=>[p.type,+p.value]));
  function session(now) {
    const {year, month, day} = fields(now);
    const today = Date.UTC(year,month-1,day);
    function friday(week) {
      const noonUTC = today + ((12 - new Date(today).getUTCDay()) % 7 + week*7)*24*hour + 12*hour;
      return noonUTC + (13-fields(noonUTC).hour)*hour;
    }
    const thisWeek = friday(0);
    const start = now >= thisWeek+hour ? friday(1) : thisWeek;
    return {start,end:start+hour,live:now>=start};
  }
  const title='DBR AI Leverage Lab — Live Class', location='https://zoom.dreamsresources.com';
  const details='Weekly live AI training for independent producers. Join at '+location;
  function links({start,end}){
    const iso = n => new Date(n).toISOString().replace('.000Z','Z');
    const stamp = n => iso(n).replace(/[-:]/g,'');
    return {
      google:'https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:title,dates:stamp(start)+'/'+stamp(end),ctz:zone,recur:'RRULE:FREQ=WEEKLY;BYDAY=FR',details,location}),
      outlook:'https://outlook.live.com/calendar/0/deeplink/compose?'+new URLSearchParams({path:'/calendar/action/compose',rru:'addevent',subject:title,startdt:iso(start),enddt:iso(end),body:details,location})
    };
  }
  if (typeof module==='object' && module.exports) {module.exports={session,links};return;}
  const id = name=>document.getElementById('q-'+name);
  let lastStart;
  function refresh(){
    const now=Date.now(), slot=session(now);
    if (lastStart!==slot.start){
      lastStart=slot.start;
      id('date').textContent=label.format(slot.start)+' · 1 PM PT';
      id('date').title=local.format(slot.start);
      const urls=links(slot);
      id('outlook').href=urls.outlook;
      id('google').href=urls.google;
    }
    const total=Math.ceil(((slot.live?slot.end:slot.start)-now)/1000);
    const pad=n=>String(Math.floor(n)).padStart(2,'0');
    const timer=pad(total/86400)+'d '+pad(total/3600%24)+'h '+pad(total/60%60)+'m '+pad(total%60)+'s';
    id('when').textContent=slot.live?'Class is live':'Next live class';
    id('count').textContent=slot.live?'Ends in '+timer.slice(8):timer;
  }
  refresh(); setInterval(refresh,1000);
  document.addEventListener('visibilitychange',refresh);
})();
