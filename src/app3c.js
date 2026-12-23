/* ===== Units 2–5: lessons rebuilt on the instructional patterns ===== */
/* Observe: a short modelled conversation (not a question) */
R.convo=(it,el)=>{el.innerHTML=`<p class="tag">${ic('help',16,3)} ${it.kicker||'Watch the conversation'}</p><h2 class="qh">${it.title}</h2>${it.text?`<p class="txt">${it.text}</p>`:''}
  <div class="convo">${it.lines.map(l=>`<div class="cl${l.me?' me':''}"><p class="who">${l.who}</p><p class="say">${l.say}</p>${l.note?`<p class="cn"><b>Notice:</b> ${l.note}</p>`:''}</div>`).join('')}</div>${it.cue?`<p class="phrase"><b>What made it work:</b> ${it.cue}</p>`:''}`;};
NONQ.push('convo');

/* Consequences for the curated unit 2–5 choices, by module and step index */
const CQM={
 room:{2:{"Report both to ClikFix (1-866-254-5349) with the room number":"Facilities removes the banner and the heater before anyone arrives, and the sprinklers can do their job.",
   "Leave a note on the door for whoever booked the room tomorrow":"Whoever finds it tomorrow may not know who to call. The banner and heater are still there when 30 people walk in. Report it to ClikFix.",
   "Tell the ESQ Security desk on your way out":"Security takes the message, but building repairs go through ClikFix, so it may not reach the right people before the meeting."},
  3:{"In the corridor beside the exit, out of everyone's way":"If the alarm sounds, the cart is in the route people need to get out.",
   "Inside the room, along a wall away from the door":"Coffee is ready, and the way out stays clear.",
   "On the stairwell landing":"The stairwell is an escape route. In an alarm, people would have to squeeze past it on the stairs."},
  4:{"Reset it and stagger the two":"The cause hasn't been checked, so the problem comes back, maybe in the middle of the meeting. Stop using the device that tripped it.",
   "Stop using the device that tripped it and call ClikFix":"Someone qualified finds out why it tripped, and the circuit is safe for the meeting.",
   "Call Security":"Security doesn't repair circuits. You lose time before the problem reaches ClikFix."},
  5:{"Point out the nearest emergency stairwells":"If the alarm sounds, 30 people already know which way to go.",
   "Leave it to the Floor Warden":"The Floor Warden may not be in your room. Visitors who don't know ESQ head for the elevators.",
   "Tell people to follow you if the alarm sounds":"The alarm sounds while you're down the hall. Thirty people wait for you instead of leaving. Pointing out the stairwells lets everyone get out on their own."},
  6:{"Report it to Security":"Security deals with it. ESQ is non-smoking, and careless smoking is a major cause of fires.",
   "Ask them to finish it outside, and leave it at that":"It may happen again tomorrow, and no one who can act on it knows. Report it to Security."}},
 notfire:{1:{"Evacuate everyone right away":"Twenty people head into dim stairwells with no alarm and no reason to leave. If you need to go, the alarm will sound.",
   "Turn off equipment, keep the group in place, and wait for building management":"The emergency lights hold, equipment is protected when power comes back, and you get clear instructions.",
   "Carry on with the meeting by the emergency lights":"The projector and laptops are still switched on when the power comes back, and nobody is listening for building instructions."},
  2:{"Send everyone home before it hits":"People end up outside or on the roads just as the storm arrives.",
   "Move away from the windows and take cover in a stairwell or under sturdy furniture if glass may break":"If the glass breaks, no one is near it, and heads and necks are protected.",
   "Stay put and watch the conditions":"Watching from the window puts you right where breaking glass would land."},
  3:{"Leave to get home before it gets worse":"You walk out into the hazardous release you were told to shelter from. Stay in until you're told it's safe.",
   "Stay in, close doors and windows, keep calls short, and watch U of A updates":"Outside air stays out, phone lines stay free for responders, and you'll know when it's safe."},
  4:{"Call ClikFix with your name and location, and if it's safe, unplug nearby equipment and move things away":"Facilities stops the leak, and nothing electrical is sitting in the water. If you need to leave, the alarm will sound.",
   "Mop it up and carry on":"The leak keeps going under the sink, and the water can reach cords and outlets.",
   "Call 911":"No one is in danger, so 911 isn't the right line. The water keeps spreading while you wait. Call ClikFix."},
  5:{"Stay put or arrange to stay nearby, and keep calls to family short":"You stay safe and warm, and phone lines stay free for emergencies.",
   "Drive home quickly before it gets worse":"You're on icy roads in the dark, the very risk the procedure is meant to avoid."}},
 medical:{2:{"In case the ambulance can't find the building":"Paramedics have the address. What saves time is Security meeting them, holding an elevator and bringing the AED.",
   "They bring first aid and an AED, hold an elevator, and guide paramedics to you":"Paramedics come straight to your floor instead of searching the building.",
   "So the incident gets logged":"Logging can wait. Calling Security gets first aid, an AED and paramedics to your colleague faster."},
  4:{"Call 911, keep people away, then call Security":"Paramedics are on the way, no one else breathes the fumes, and Security secures the area.",
   "Open the windows and mop it up":"You stay in the fumes, and so does everyone helping you. Keep people at a distance and call 911."}},
 coffee:{3:{"Call you back to confirm":"Checking makes sense, but a callback could tip off the visitor. Security acts on the phrase alone.",
   "Send an officer right away and put other staff on standby":"An officer is on the way within moments, and backup is ready.",
   "Transfer your call to 911":"Security handles it and sends an officer, so you don't have to explain. If it turns threatening, you call 911 yourself."}},
 threats:{3:{"Open it to see whose it is":"If it's dangerous, you've just disturbed it, and it could hurt you and others.",
   "Don't touch it. Tell Security where it is, what it looks like and why it seems off":"Security can assess it safely and bring in police, and no one disturbs it.",
   "Move it out of the way":"Moving it could set it off, and responders no longer know where it was. Leave it, keep people away, and tell Security."}},
 alerts:{1:{"The MyUAlberta app, email and X":"You hear about the North Campus emergency wherever you are.",
   "The ESQ public address (PA) system and Alertus":"Those are for ESQ incidents only. You'd hear nothing about North Campus."},
  2:{"Updates by email or on the U of A website":"You know it's really over, and whether there's anything to do next.",
   "A call from your manager":"That call may never come, and you'd be acting on old information.",
   "The Alertus icon turns green":"The green check only means Alertus is connected. It says nothing about the emergency."},
  3:{"There's an active emergency":"You'd react to an emergency that isn't happening, while real alerts still can't reach you.",
   "Your computer can't reach the Alertus server. Log an IST ticket":"IST fixes the connection, and the next alert reaches your screen.",
   "Alertus is updating. It will clear on its own":"It may not. Until it's fixed, an emergency alert won't reach your screen. Log an IST ticket."},
  4:{"No need to report it":"The shelf stays as it is, and next time the box may land on someone.",
   "Submit a U of A incident report as a near miss, and tell your supervisor":"The shelf gets fixed before anyone gets hurt."},
  5:{"Call or text ETS Transit Watch: 780-442-4900":"ETS, who are responsible for the LRT, send help to the platform. If anyone is in danger, call 911.",
   "Call ESQ Security":"Security's authority is limited outside. They'd have to pass it on, so help takes longer. Transit Watch reaches ETS directly."}},
 late:{2:{"Just your name":"Security knows you're in the building, but not where, how to reach you, or when to check on you.",
   "Your name, exact location, phone number and when you'll leave":"If something happens, Security knows exactly where you are and when to check on you. Call again if your plans change."},
  3:{"Head home":"Responders may search the building for you, putting themselves at risk.",
   "Go to the muster point and tell Security you're out":"Responders know you're safe and don't go looking for you."},
  4:{"Ask Security for a Safe Walk":"Someone walks with you to your car. It's free within two blocks.",
   "Stay on the phone with a friend while you walk":"Your friend knows where you are and could call for help, but nobody is with you on the street. With Safe Walk, someone is."},
  5:{"Ask them what they're looking for":"You're now face to face, alone and after hours, with someone who may be up to something.",
   "Stay at a distance and call Security at 780-428-1541":"An officer checks it out, and you stay out of reach."},
  6:{"Call Security, tell them they need to leave because they're trespassing, then call 911 and stay on the line":"Security and police are on the way, and the person knows they have to leave.",
   "Physically guide them out":"Touching them can escalate things quickly, and you could get hurt. Keep your distance and call."},
  7:{"Hang up and block the number":"The threat is still out there, and no one who can act on it knows. Tell Security right away.",
   "Tell Security right away":"Security can assess the threat, keep watch, and bring in police if needed. Call 780-428-1541."}},
 downtown:{1:{"Call ESQ Security and let them handle it":"Minutes pass before anyone calls 911, and with an overdose, minutes matter.",
   "Call 911, and get a naloxone kit from the ESQ Security desk or ask someone to":"Paramedics are on the way, and naloxone can help while you wait.",
   "Call 211 and press 3 for Crisis Diversion":"The Crisis Diversion team isn't an ambulance, and this person needs one now. Call 911."},
  2:{"Call 211 and press 3 for Crisis Diversion":"A crisis team comes to help them, and 911 stays free for emergencies.",
   "Call 911":"They're not in danger, so 911 isn't the right line. Crisis Diversion is built for this. If they become unresponsive, call 911.",
   "Ask them firmly to move along":"Someone confused may not understand you, and they still don't get help."},
  3:{"Stop and explain you don't carry cash, then keep walking":"Stopping keeps you close to someone who is already blocking your way. Get to a safe place first, then report it.",
   "Move to a safe place and call police non-emergency: 780-423-4567":"You're out of reach, and police can follow up."},
  4:{"Ask, “Hi, can I help you find someone?”":"They may be here for a meeting. If they brush you off, you still need Security.",
   "Don't confront them. Call Security and describe them":"Security finds and checks on them, and you stay safe. You don't have to decide whether they belong here."},
  5:{"Call police non-emergency: 780-423-4567 (or #377 from a cell)":"Police can respond, and 911 stays free for emergencies. Give the location or nearest intersection.",
   "Call 911":"No one is in danger, so 911 isn't the right line. Police non-emergency handles this. Call 911 if someone is unresponsive or overdosing.",
   "Ask them to leave":"You'd be confronting someone alone, outside Security's authority. Report it from a distance."},
  6:{"Submit a U of A incident report":"The U of A knows what happened and can follow up with you.",
   "Nothing. The police have it":"The U of A never hears about it, so no one follows up with you or watches for a pattern near the building."}}};
(function(){const strip=s=>String(s).replace(/<[^>]+>/g,'').trim();
  for(const [m,byI] of Object.entries(CQM)){const mod=MBY(m); if(!mod) continue;
    for(const [i,map] of Object.entries(byI)){const s=mod.steps[+i]; if(!s||!s.opts) continue; s.opts.forEach(o=>{const c=map[strip(o.t)]; if(c&&!o.c) o.c=c;});}}})();

QIMG.coffeecall=['img/coffee-call.webp','At a front desk, a colleague calmly makes a call on the desk phone. A visitor, drawn as a plain outline, leans over the desk shouting, one arm raised.'];
QIMG.coffeesay=['img/coffee-say.webp','The colleague speaks calmly into the phone, with a cup of coffee in her speech bubble. The visitor still leans over the desk with one arm raised.'];
QIMG.coffeedetail=['img/coffee-detail.webp','Still on the phone, the colleague stays calm. The visitor now stands between her desk and the open door, one arm raised.'];
QIMG.coffeelock=['img/coffee-lock.webp','Seen through the window of a closed office door, the colleague is on the phone inside. The visitor stands outside the door with one arm raised, while another colleague leads two coworkers away down the corridor.'];
STORYIMG.coffee=["img/coffee-agitated-visitor.webp","In an office, an agitated visitor, drawn as a plain outline, shouts with both hands raised. The visitor stands between the desk, where a laptop sits open at an empty chair, and the door."];
QIMG.visitor=STORYIMG.coffee;
QIMG.buildcall=["img/coffee-build-call.webp","An agitated visitor, drawn as a plain outline, shouts with both hands raised, standing beside a small table with a desk phone on it."];
QIMG.sechears=["img/coffee-security-hears.webp","Seated at a desk in an office, a colleague holds a desk phone to their ear and talks calmly. The office door behind them is closed."];
STORYIMG.room=['img/care-31-cord-aisle.webp','An empty session room set up with tables, chairs and a projector screen. A power cord runs from a wall outlet across the centre aisle to a laptop on a table.'];
/* Watch it done pictures, one per step */
QIMG.l11demo1=["img/l11-demo-1.webp","Under a flashing red alarm light, Monica stands at her desk with her coat over one arm, picking up her keys. Her wallet and phone are on the desk."];
QIMG.l11demo2=["img/l11-demo-2.webp","Monica walks past closed elevator doors and opens a stairwell door marked with a green stairs sign."];
QIMG.l11demo3=["img/l11-demo-3.webp","Inside the stairwell, Monica holds the door's push bar down with both hands. The lock beeps, and an hourglass sign shows that she is waiting."];
QIMG.l11demo4=["img/l11-demo-4.webp","Monica steps out of a ground-floor exit door onto the sidewalk. The stairwell is visible behind her."];
QIMG.l11demo5=["img/l11-demo-5.webp","Monica walks along a transit station platform toward three colleagues gathered at a green muster point sign."];
QIMG.l11demo6=["img/l11-demo-6.webp","Monica, wearing her coat, waits on the platform with three colleagues beside the muster point sign. The office tower is in the distance, and a loudspeaker hangs on a post."];
QIMG.l24demo1=["img/l24-demo-1.webp","Three participants stay seated in a meeting room with the ceiling lights off. An emergency light glows on the wall, the projector is dark and the power bar beside it is switched off."];
QIMG.l24demo2=["img/l24-demo-2.webp","Dark storm clouds, rain and bending trees show through a large office window. The desks beside it are empty, and three colleagues stand together against an interior wall, away from the glass."];
QIMG.l24demo3=["img/l24-demo-3.webp","An office with its door closed and its window shut, the blind half down. A laptop on the desk shows a large bell alert."];
QIMG.l24demo4=["img/l24-demo-4.webp","Water drips from a stained ceiling tile into a puddle on the floor. Beside it, a desk phone is off the hook, and the power bar under the desk is unplugged."];
QIMG.l24demo5=["img/l24-demo-5.webp","Through an office window, a car sits at an angle on an icy, snow-covered road. Inside, a coat hangs on a hook and a bag sits beside the desk."];
QIMG.l34demo1=["img/l34-demo-1.webp","A desktop computer on a desk. A gold alert with a large bell fills the whole screen."];
QIMG.l34demo2=["img/l34-demo-2.webp","A round loudspeaker on a corridor ceiling, with sound waves spreading out from it."];
QIMG.l34demo3=["img/l34-demo-3.webp","Four objects in a row: a mobile phone showing a bell, an envelope, a web browser window and a megaphone."];
QIMG.l34demo4=["img/l34-demo-4.webp","The bottom right corner of a computer screen. The last icon in the taskbar is a small bell with a green check on it."];
QIMG.l34demo5=["img/l34-demo-5.webp","An envelope with a check mark on it, beside a web browser window with a check mark on a green banner."];
QIMG.l36demo1=["img/l36-demo-1.webp","The injured colleague sits on a chair pressing a clean cloth to her forearm. A colleague kneels beside her with an open first-aid kit. Tipped boxes lie beside a table."];
QIMG.l36demo2=["img/l36-demo-2.webp","A colleague stands in front of the tipped boxes with one arm out, keeping two other colleagues back."];
QIMG.l36demo3=["img/l36-demo-3.webp","The injured colleague, her forearm bandaged, sits at a table talking with her supervisor. Both are calm."];
QIMG.l36demo4=["img/l36-demo-4.webp","The injured colleague, her forearm bandaged, types on a laptop. The screen shows a blank form with a warning triangle at the top."];
QIMG.l36demo5=["img/l36-demo-5.webp","The injured colleague, a small bandage on her forearm, and a colleague set out chairs. The boxes are stacked neatly against the wall."];
QIMG.l44demo1=["img/l44-demo-1.webp","A tall storage shelving unit loaded with boxes sways. A supervisor stands a few steps away, looking concerned. A speech bubble from outside the picture shows a warning triangle."];
QIMG.l44demo2=["img/l44-demo-2.webp","Beside the swaying shelving unit, the supervisor holds a clipboard and listens. A speech bubble from outside the picture shows a raised hand."];
QIMG.l44demo3=["img/l44-demo-3.webp","A desk phone with its handset lifted, beside a shield with a check mark."];
QIMG.l44demo4=["img/l44-demo-4.webp","The supervisor stands well back from the leaning shelving unit, writing on a clipboard. Three caution cones stand between her and the unit."];
QIMG.l44demo5=["img/l44-demo-5.webp","One person's hand passes a page with a green check mark on it to another person's hand. The shelving unit stands behind them."];
QIMG.l44demo6=["img/l44-demo-6.webp","An envelope flies out of a laptop screen on a desk. Behind it, the shelving unit is still swaying."];
QIMG.l51demo1=["img/l51-demo-1.webp","At dusk, Marco sits at his desk with a laptop open, talking on the desk phone."];
QIMG.l51demo2=["img/l51-demo-2.webp","Marco, at his desk, talks to his supervisor, who listens from the doorway with her coat and bag."];
QIMG.l51demo3=["img/l51-demo-3.webp","At night, Marco talks on the desk phone and looks up at the wall clock."];
QIMG.l51demo4=["img/l51-demo-4.webp","Seen from a lobby at night, two sets of footprints run side by side along the sidewalk toward a car parked under a street lamp."];
QIMG.l51demo5=["img/l51-demo-5.webp","At night, a red alarm light flashes above a building entrance. Marco stands outside in his coat, talking on his mobile phone."];
QIMG.l22demo1=["img/l22-demo-1.webp","A printer stands against a hallway wall, right beside its outlet, with a short cord. The walkway is clear."];
QIMG.l22demo2=["img/l22-demo-2.webp","A printer on one side of a hallway is plugged into an outlet on the other side. A yellow cord protector covers the cord across the walkway."];
QIMG.l22demo3=["img/l22-demo-3.webp","A printer's bare cord crosses a hallway to an outlet on the other side. A yellow caution sign stands beside the cord."];
QIMG.l22demo4b=["img/l22-demo-4b.webp","Two panels of the same office hallway. On the left, a thick yellow cord runs across the floor from a printer to an outlet. On the right, a thin dark cord crosses the same floor, with work gloves, safety shoes and safety glasses lying in front of it."];
QIMG.l22demo4=["img/l22-demo-4.webp","Three panels climb like stairs, with an arrow pointing up. The caution sign is lowest, the cord protector is in the middle, and the printer beside its outlet is at the top, framed in gold."];
QIMG.helpstation=['img/l13-help-station.webp','A help station on a corridor wall: a small panel with a speaker and one large button.'];
QIMG.campus=['img/l34-north-campus.webp','A bell rings over a university campus with a clock tower. In front, a laptop and a smartphone with blank screens sit on a desk.'];
QIMG.lunchroom=['img/lunchroom.webp','In a staff lunchroom, a colleague is slumped forward over the table, eyes closed. Sam stands beside them making a call on a mobile phone, and another colleague crouches with a hand on their back.'];
QIMG.lunchroom2=['img/lunchroom2.webp','Still on the phone, Sam points across the lunchroom as he describes where they are. The other colleague stays beside the slumped person.'];
QIMG.lunchroom3=['img/lunchroom3.webp','Sam listens on the phone while the other colleague stays beside the slumped person.'];
QIMG.lunchroom4=['img/lunchroom4.webp','Sam makes a second call from the lunchroom doorway, looking down the corridor. The other colleague stays beside the slumped person.'];
QIMG.report5=['img/report5.webp','Later, Sam sits at a desk filling in a form on a clipboard while two colleagues talk beside him.'];
QIMG.kitchenette=['img/kitchenette.webp','In an office kitchenette, a colleague is slumped forward over a small table, eyes closed, beside a tipped-over mug. No one else is there.'];
QIMG.ambulance=['img/ambulance2.webp','An ambulance is parked outside the building with its back doors open. Two paramedics unload a stretcher near the entrance.'];
QIMG.aed=['img/aed2.webp','An AED in a wall cabinet marked with a heart and a lightning bolt.'];
QIMG.spill=['img/spill2.webp','A container has tipped over and its contents have spread across a tiled floor. Two colleagues nearby each hold a hand to their head, looking dizzy.'];
QIMG.entrance=['img/entrance.webp','Near the main entrance, a visitor lies on the tiled floor while a colleague calls 911 and another signals for help.'];
QIMG.entrance911=['img/entrance911.webp','A visitor lies on the floor near the main entrance. A colleague kneels beside them, talking on the phone, while another waves at the doors.'];
QIMG.callsec=['img/mobility-06-sam-call.webp','In an office at night, a colleague on crutches with a foot brace stands by his desk talking on a phone while a fire alarm flashes on the wall. No one else is in the room.'];
QIMG.facilitate=['img/room-workshop.webp','Four workshop participants sit at two tables, one of them using a wheelchair, looking toward the front of the room. An emergency floor plan is posted on the wall beside a closed door.'];
QIMG.alone=['img/mobility-alone.webp','An empty office in the evening, dark outside the window, with a knee brace left on the desk chair. In the hallway, a fire alarm light flashes beside a closed stairwell door.'];
QIMG.boxhall=['img/control-box-hallway.webp','In a narrow hallway leading to the kitchen, a colleague carrying a hot drink steps around a box of printer paper left on the floor.'];
QIMG.lightsout=["img/notfire-lights-out.webp","A meeting room full of seated participants, all looking toward the front. The ceiling lights are off and an emergency light glows on the wall."];
QIMG.storm=["img/notfire-storm-window.webp","A large window with a long crack branching across the glass. Outside, trees bend in the wind and leaves blow past."];
QIMG.shelter=["img/notfire-shelter-in-place.webp","Two panels side by side. On the left, a person stands calmly in a room with the door and window closed. On the right, a container lies tipped over in a hallway, spilling a pool of bright liquid that gives off fumes."];
QIMG.flood=["img/notfire-kitchenette-leak.webp","A kitchenette with a sink set in a long counter. Water runs out from under the sink cabinet and spreads in a wide pool across the floor."];
QIMG.icy=["img/notfire-icy-roads.webp","Seen through a wide window, a road glazed with ice curves between snow-covered lawns and trees. A single car sits in a parking area beside it."];
QIMG.shout=["img/coffee-agitated-visitor.webp","In an office, an agitated visitor, drawn as a plain outline, shouts with both hands raised. The visitor stands between the desk, where a laptop sits open at an empty chair, and the door."];
QIMG.bombcheck=["img/threats-checklist.webp","A clipboard holding a blank checklist with four empty tick boxes."];
QIMG.bomborder=["img/threats-order-steps.webp","Three pages in a row."];
QIMG.boxsusp=["img/threats-box-hallway.webp","A taped cardboard box sits on the floor against the wall of an empty office hallway, between two closed doors."];
QIMG.channels=["img/alerts-channels.webp","Three ways a message can reach you, side by side: a laptop, a smartphone and an envelope."];
QIMG.redx=["img/alerts-red-x.webp","The bottom right corner of a computer screen. The last icon in the taskbar is a small bell with a red X on it."];
QIMG.over=["img/alerts-over-phone.webp","A smartphone with a large question mark on its screen."];
QIMG.boxfell=["img/report-box-fell.webp","A storage room with shelves full of boxes. One taped box sits on the floor in front of the shelves."];
QIMG.chairfell=["img/report-broken-chair.webp","In an office, a colleague sits on the floor laughing beside an office chair. One of the chair's wheels has snapped off and lies on the floor."];
QIMG.cutarm=["img/incidents-f02-cut-arm.webp","In a workshop, a colleague sits on the floor beside a toppled stack of boxes, holding her forearm, which has a small cut."];
LIMG['u-care-0']=["img/care-three-circles.webp","Three overlapping circles for physical, psychological and cultural safety, shown as a hard hat, a head with a heart, and a group of people. A person stands in the centre, where all three overlap."];
QIMG.boxstairs=["img/care-boxes-stairs.webp","A colleague walks down a staircase carrying a stack of four boxes that reaches above her eyes. She is not holding the handrail."];
QIMG.pubtable=["img/care-pub-table.webp","An empty pub with a round table and four empty chairs. Behind it, a bar with a row of stools under hanging lamps."];
QIMG.swayshelf=["img/rights-f01-swaying-shelf.webp","A tall storage shelving unit loaded with boxes leans to one side. Motion marks at the top show it swaying."];
QIMG.notnow=["img/psych-not-now.webp","A speech bubble that reads Not now, with a small clock beside it."];
QIMG.draftmsg=["img/psych-draft-message.webp","A laptop screen showing a draft message that reads: I can't keep up with everything. A pencil beside it shows it is still being written."];
QIMG.l52overdose=["img/l52-06-sidewalk-slumped.webp", "A downtown sidewalk outside a glass office building. A person sits on the ground against a planter by the entrance, slumped forward with their head down."];
QIMG.l52intox=["img/l52-07-steps-sitting.webp", "A person sits on the steps outside a glass entrance, one hand to their head, with a bag fallen open beside them."];
QIMG.l52panhandle=["img/l52-08-footprints.webp", "A sidewalk seen from above with two trails of footprints. One trail walks straight ahead; the other curves in from behind and stops across its path."];
QIMG.l52tailgate=["img/l52-09-door-silhouette.webp", "Night at a glass entrance with a card reader. The door is swinging closed as the silhouette of a person slips in through the gap."];
QIMG.l52bikes=["img/l52-10-bike-racks.webp", "Bike racks with three bicycles outside a glass office building. Far down the sidewalk, a person sits on the ground with their back turned."];
QIMG.l52lrt=["img/l52-11-platform-bench.webp", "Three riders on a bench on a rail platform. The one in the middle leans in close to the rider beside him, who pulls back. The third rider hugs her bag and leans away."];
QIMG.l52police=["img/l52-12-police-car.webp", "Dusk on the street outside a glass office building. A police car drives away, with a check mark in a bubble above it."];
QIMG.loud=["img/coffee-startled-by-noise.webp","In an office, two colleagues react to a sudden noise. One looks up sharply from a laptop, and the other has stood up from her desk and turns toward the sound with a hand at her chest."];
QIMG.bannerheater=['img/room-banner-heater.webp','A meeting room where a string of pennant flags is tied to a ceiling sprinkler head and a space heater glows beside the desk, plugged into the wall.'];
(()=>{const s=MBY('room')&&MBY('room').steps.find(x=>x.type==='choice'&&/untie the banner/.test(x.q||'')); if(s) s.img='bannerheater';})();
/* helpers */
const MI=(m,i)=>{const s=MBY(m)&&MBY(m).steps[i]; return s?Object.assign({},s):null;};
const CH=o=>Object.assign({type:'choice'},o,{opts:shuffle(o.opts)});
const QF=(id,given,extra)=>{const q=QB[id]; if(!q||!q.order) return null; return Object.assign({type:'fade',q:escR(q.q).replace(/\s*One step doesn(?:'|&#39;|&#x27;|’)t belong\.?/,''),items:q.order.steps.map(escR),given,fb:escR(q.order.fb||'')},extra||{});};
const UST=id=>{const st=ULES[id].story; return {type:'story',time:st.time,title:st.title,text:st.text};};
const MSN=(ids,text)=>({type:'mission',title:'Now check it for real',text:text||'A couple of minutes, from your desk.',ids});

/* ---------- Unit 2 · At your desk ---------- */
const L21=()=>[ // Compare → Explain → Transfer
 MI('room',0),
 {type:'compare',title:'Fix it now, or report it?',
  a:{k:"You're able to fix it safely, right now",h:'Fix it',pts:['Close a stairwell door that has been wedged open','Restack boxes well below a sprinkler','Move a cart off the stairwell landing','Clear the path to an extinguisher']},
  b:{k:"You can't, or it isn't yours to touch",h:'Report it',pts:['A banner tied to sprinkler pipes: ClikFix','A space heater or a tripped breaker: ClikFix','An exit light that is out: ClikFix, 1-866-254-5349','Someone smoking inside: Security']},
  cue:"Are you able to fix it safely, right now? Then fix it. Too heavy, too high, or not yours to touch? Report it before you leave, with the room number. Reporting counts just as much as fixing."},
 teachS('room',1,1,2),teachS('room',2,2,2),
 MI('room',1),
 MI('room',2),MI('room',3),MI('room',4),MI('room',5),MI('room',6),
 {type:'story',noimg:1,time:'New situation',title:'Your morning walk',text:"Same habits, different spot. You walk past the stairwell on your floor on the way to your desk."},
 BQ('hazards-f02'),BQ('hazards-07'),
 MSN(['cords'])];

const L22=()=>[ // Problem → Model → Solve
 Object.assign(UST('u-control'),{simg:['img/hazmgmt-13-cord-fixes.webp','In an open office, a colleague stands with a hand on their chin, looking down at a power cord that runs across the walkway from the shared printer to the desks.']}),
 teachS('u-control',0,1,2),teachS('u-control',1,2,2),
 {type:'model',kicker:'Watch an expert weigh the options',title:'Three fixes for the printer cord',text:"After yesterday's move, the big shared printer sits across the walkway from the only free outlet. Its cord runs over the floor, and two people have already caught a foot on it. Your team suggests three fixes. An expert checks each one against the five levels you just saw, then looks at the two levels nobody mentioned.",
  steps:[{img:'l22demo1',act:'Move the printer next to the outlet, so no cord crosses the walkway.',cue:"Elimination. The hazard is gone, so no one has to remember anything. The printer is heavy, so the move takes some arranging, but this is the strongest fix."},
   {img:'l22demo2',act:"If the printer can't be moved right away, cover the cord with a rubber cord protector strip.",cue:"Engineering. It separates feet from the cord, but the cord is still there. Use it to keep people safe until the printer is moved."},
   {img:'l22demo3',act:'If the printer can\'t be moved right away, put up a bright "Watch your step" sign.',cue:"Administrative. It relies on people noticing and remembering. Two people have already tripped, so a sign alone isn't enough."},
   {img:'l22demo4b',act:'Check the two levels nobody suggested.',cue:"Substitution: a different cord would still be a cord to trip on. PPE: no protective gear stops a trip. Not every level fits every hazard, but it's worth checking all five."},
   {img:'l22demo4',act:'Pick the highest one you can, then reassess.',cue:"Cover the cord today and arrange the move. Once the printer is moved, walk the route again. Is the walkway clear? Then the risk is acceptable."}]},
 ...workedSteps('u-control').map((s,i)=>i===0?Object.assign(s,{simg:QIMG.boxhall}):Object.assign(s,{img:'boxhall'})),
 {type:'story',simg:['img/hazmgmt-f01-top-shelf.webp','A colleague looks down at a dented box lying on the floor in front of a tall open storage cabinet. The cabinet\'s shelves hold more boxes, with a gap on the top shelf where one is missing.'],time:'New situation',title:'The top shelf',text:"A box slid off the top shelf of a tall storage cabinet and landed where a colleague had been standing a second earlier. Nobody was hurt. Your turn to be the expert."},
 BQ('hazmgmt-f01'),
 {type:'story',time:'New situations',title:'Around your workspace',text:"The next 2 questions are separate situations."},
 BQ('hazmgmt-07'),BQ('hazmgmt-10')];

const L23=()=>[ // Compare → Explain → Transfer
 teachS('hidden',0,1,2),
 {type:'compare',title:'One you can see, one you can\'t',
  a:{k:'A hazard you can see',h:'A cord across the walkway',pts:['Identify: someone could trip','Assess: likely, and a fall could hurt','Control: reroute it, then check it worked']},
  b:{k:"A hazard you can't see",h:'Three late nights, then heavy tables at 7 AM',pts:['Identify: fatigue makes mistakes and injuries more likely','Assess: heavy lifting on very little sleep','Control: tell your supervisor so plans can change']},
  cue:"Fatigue, stress, working alone and bullying don't show up on a walk-through, but they hurt people too. Run them through the same cycle: identify, assess, control."},
 BQ('psych-01'),BQ('hazmgmt-34'),BQ('psych-44'),
 teachS('hidden',1,2,2),
 {type:'compare',title:'Contractors: hazards travel both ways',
  a:{k:'Their work affects you',h:"A contractor's ladder narrows your route",pts:['Looks unsafe? Tell your supervisor','Respect their work area','Attend their site orientation if asked']},
  b:{k:'Your work affects them',h:'Your meeting is beside their work area',pts:['Share your hazards with them too','Crowds, carts and timing all count','Hiring them yourself? Check prequalification first']},
  cue:"Whoever spots the overlap says so. Contractor hazards go through your supervisor, and you share yours with them."},
 BQ('hazmgmt-30'),BQ('hazmgmt-31'),BQ('hazmgmt-32')];

const L24=()=>[ // conditional decision modelling
 MI('notfire',0),
 {type:'model',kicker:'If this happens, do this',title:"It's not a fire. What now?",text:"Each event has its own first move. Watch for the cue that tells you which one you're in.",
  steps:[{img:'l24demo1',act:'<b>Power cut:</b> turn off equipment, keep people where they are, and wait for building instructions.',cue:"Emergency lights stay on, so there's no need to rush out. If you need to leave, the alarm will sound."},
   {img:'l24demo2',act:'<b>Severe weather:</b> move away from windows. If glass may break, take cover in a stairwell or under sturdy furniture.',cue:"Breaking glass is the main danger. Protect your head and neck, and report it to Security."},
   {img:'l24demo3',act:'<b>Danger outside, like a chemical release nearby:</b> if you\'re told to shelter in place, stay inside, close doors and windows, and follow U of A updates.',cue:"Shelter in place means staying somewhere safe indoors. Going outside would take you into the danger. Keep calls short so phone lines stay free for responders."},
   {img:'l24demo4',act:'<b>Water leak:</b> call ClikFix (1-866-254-5349) with your name and location. If it\'s safe, power down nearby equipment.',cue:"Water and electricity together are the danger. Move belongings away and follow building staff."},
   {img:'l24demo5',act:'<b>Dangerous roads:</b> plan to stay put or arrange somewhere nearby.',cue:"Driving on dangerous roads is a bigger risk than waiting. Let family know, but keep calls short so phone lines stay free for emergencies."}]},
 Object.assign(MI('notfire',1),{q:"You're in a meeting with twenty people when the power cuts out across the floor. The emergency lights come on, and everyone looks around. What do you do?"}),
 {type:'story',time:'New situations',title:'Not just power cuts',text:"The next 5 questions are separate events. Read each one on its own."},
 BQ('notfire-f01'),
 MI('notfire',2),MI('notfire',3),MI('notfire',4),MI('notfire',5),
 {type:'story',time:'New situation',title:'A drip in the meeting room',text:"Halfway through a meeting, you notice water dripping from the ceiling."},
 BQ('notfire-07'),BQ('notfire-04')];

/* ---------- Unit 3 · When something happens ---------- */
const L31=()=>[ // Demonstrate → Guide → Apply
 {type:'model',kicker:'Demonstrate',title:'Sam is first on scene',text:"Wednesday, 12:10 PM. In the staff lunchroom, a colleague slumps over and doesn't respond. Sam is the first one there. Watch the order.",
  steps:[{img:'lunchroom',act:'Calls 911 and asks for an ambulance.',cue:"911 first. It gets the ambulance moving."},
   {img:'lunchroom2',act:'Gives the address, 10230 Jasper Avenue (between 102 and 103 Streets), plus name, phone, unit and exact location.',cue:"Paramedics need the building and the exact spot inside it."},
   {img:'lunchroom3',act:'Stays on the line until the dispatcher hangs up.',cue:"On speaker, Sam can follow the dispatcher's instructions, including CPR. If someone were nearby, Sam would ask them to call Security now for the AED."},
   {img:'lunchroom4',act:'Then calls ESQ Security at 780-428-1541: an ambulance is coming, and here is exactly where.',cue:"Security brings first aid and an AED, holds an elevator, and meets paramedics at the street."},
   {img:'report5',act:'Once things are stable, tells the supervisor and submits a U of A incident report.',cue:"Reporting comes last, once help is on the way."}]},
 QF('medical-f01',[0,1],{img:'kitchenette'}),
 bridgeS(3,['911 first, with the address','Stay on the line','Then Security: first aid, AED, elevator']),
 Object.assign(MI('medical',0),{simg:['img/kitchenette.webp','In an office kitchenette, a colleague is slumped forward over a small table, eyes closed, beside a tipped-over mug. No one else is there.']}),MI('medical',2),MI('medical',3),
 {type:'story',time:'New situation',title:'A chemical spill',text:"This isn't about your colleague in the kitchenette. A cleaning chemical has spilled, and people nearby feel dizzy."},
 MI('medical',4),
 {type:'story',simg:['img/entrance.webp','Near the main entrance, a visitor lies on the floor, not responding, while a colleague calls 911.'],time:'New situation',title:'At the main entrance',text:"A visitor collapses near the main entrance. A colleague is already on the phone with 911."},
 Object.assign(BQ('medical-05')||{},{img:'entrance'}),Object.assign(BQ('medical-02')||{},{img:'entrance911'}),
 MSN(['aed'])];

const L32=()=>[ // situation demonstration + branch
 {type:'model',kicker:'Demonstrate',title:'A colleague asks for a coffee',text:"A visitor at the desk in a colleague's suite is getting louder and won't sit down. She stays calm and picks up the phone.",
  steps:[{img:'coffeecall',act:'Calls ESQ Security at 780-428-1541.',cue:"Saying \"I'm calling security\" out loud could make things worse."},
   {img:'coffeesay',act:'Says, "Can you bring me a coffee?" and then her suite.',cue:"It sounds like an everyday request. Security knows it means: send someone now."},
   {img:'coffeedetail',act:'Adds more detail only if she can do it without raising suspicion.',cue:"The phrase and the suite are enough. An officer comes right away, and others are put on standby."},
   {img:'coffeelock',act:"If the visitor turns threatening, she doesn't confront them. She gets to a safe place, warns others, locks the door, then calls 911 and Security.",cue:"Distance and a locked door come first."}]},
 Object.assign(MI('coffee',0)||{},{simg:STORYIMG.coffee}),MI('coffee',1),Object.assign(MI('coffee',2)||{},{img:'buildcall'}),MI('coffee',3),
 {type:'story',time:'New situations',title:'More than one kind of threat',text:"The next 3 questions are separate events. First, compare leaving for a fire alarm with leaving because of possible gunfire."},
 {type:'compare',title:'Two reasons to get out',
  a:{k:'Fire alarm',h:'Get out, with your things',pts:['Grab keys, wallet and coat','Nearest stairwell, main floor exit','Wait at the muster point']},
  b:{k:'Possible gunfire',h:'Get out, hide, fight only as a last resort',pts:["Leave your things, and tell others to come with you as you go",'Can\'t get out? Lock, block, lights off, silent','Once you\'re safe, call 911']},
  cue:"Both start with getting out. In a fire you take your coat to the muster point. With a threat you leave everything and get away from the sound."},
 MI('coffee',5),
 Object.assign(BQ('security-f01')||{type:'story',time:'',title:'',text:''},{tag:'Mini story · your choices change what happens'}),
 BQ('security-07')];

const L33=()=>[ // Compare → Explain → Transfer
 MI('threats',0),
 {type:'compare',title:'A caller or a package?',
  a:{k:'A threat by phone',h:'Keep them talking',pts:["Stay calm and don't interrupt",'Ask when, where, what it looks like and who they are',"Don't hang up. From another phone: 911, then Security"]},
  b:{k:'A suspicious package',h:"Don't touch it",pts:["Don't open or move it",'Tell Security where it is, what it looks like and why it seems off','Then call police non-emergency: 780-423-4567']},
  cue:"A caller is a source of information, so you gather it. A package is a source of danger, so you leave it alone and report it."},
 Object.assign(MI('threats',1)||{},{img:'bombcheck'}),Object.assign(MI('threats',2)||{},{img:'bomborder',q:"A caller on your desk phone says there's a bomb in the building. Put your response in order, starting while they're still on the line."}),
 {type:'story',time:'New situations',title:'Packages and calls',text:"The bomb threat call is over. The next 3 questions are separate events."},
 Object.assign(MI('threats',3)||{},{img:'boxsusp'}),
 BQ('threats-f01'),BQ('threats-07'),
 {type:'story',time:'New situations',title:'Who do you call first?',text:"Calls, packages, collapses and leaks. Sort a mixed set, the way they'd really arrive."},
 BQ('mix-f01')];

const L34=()=>[ // guided software walkthrough
 {type:'model',kicker:'Walk through it',title:'Where alerts reach you',text:"U of A Protective Services sends emergency alerts several ways. Here's which ones reach you, and where.",
  steps:[{img:'l34demo1',act:'At ESQ, on your U of A computer: a full-screen Alertus message.',cue:"Alertus and the PA system are used only for incidents that affect ESQ."},
   {img:'l34demo2',act:"In the building: a spoken message on the public address (PA) system.",cue:"It reaches everyone in the building, even away from a screen."},
   {img:'l34demo3',act:'Anywhere: the MyUAlberta app, your U of A email, the U of A website and X.',cue:"These cover every campus. Install the app so alerts reach you away from ESQ."},
   {img:'l34demo4',act:'Check the Alertus icon at the bottom right of your screen. A green check means it works.',cue:"If it isn't working, alerts won't reach your screen. If you see a red X, log an IST ticket."},
   {img:'l34demo5',act:"When it's over, the update comes by email or on the U of A website.",cue:"An official update is how you know it's really over. No one calls each desk."}]},
 BQ('alerts-f01'),
 MI('alerts',0),MI('alerts',1),MI('alerts',3),
 {type:'story',time:'New situation',title:'Working from home',text:"It's a home day, and you're on your personal laptop."},
 BQ('alerts-08'),BQ('alerts-05'),
 MSN(['alertus'])];

const L35=()=>[ // contrasting cases
 UST('u-report'),
 teachS('u-report',0,1,2),
 {type:'compare',title:'Nobody got hurt. Report it anyway?',
  a:{k:'Near miss',h:'A box lands where you just stood',pts:['Nobody hurt, nothing damaged','It could have hurt someone, so it is an incident','Tell your supervisor and report it the same day']},
  b:{k:'Damage, no injury',h:'A coat rack tips and cracks a monitor',pts:['Nobody hurt, but something is damaged','Tell your supervisor','Report it on the U of A incident form']},
  cue:"Don't ask \"Was anyone hurt?\" Ask \"Could it have hurt someone, or did it damage something?\" If yes, report it."},
 {type:'story',time:'New situations',title:'Report it, or not?',text:"The next 5 questions are separate events. Read each one on its own."},
 Object.assign(MI('alerts',4)||{},{img:'boxfell'}),BQ('incidents-f01'),
 teachS('u-report',1,2,2),
 ...workedSteps('u-report').map((s,i)=>i===1?Object.assign(s,{img:'chairfell'}):s),
 BQ('incidents-02'),BQ('incidents-11'),
 {type:'story',time:'New situation',title:'At the front desk',text:"Not every incident is a box or a cord."},
 BQ('incidents-09')];

const L36=()=>{const S6=QB['incidents-f02']?QB['incidents-f02'].order.steps:[]; const cues=["People first. Get first aid or medical help right away.","Keep others from getting hurt, and leave things as they are so you can see what happened.","They need to know so they can help and stop it from happening again.","A report helps get the hazard fixed. Serious means likely hospital care, an uncontrolled fire or flood, or a structure failure.","Getting back to work safely is part of the process."];
 return [
 {type:'model',kicker:'Demonstrate',title:'A cut during setup, start to finish',text:"Tuesday, 8:40 AM. Setting up a workshop, a colleague trips over a stack of boxes and cuts her forearm on a table edge. Here's the full timeline.",
  steps:S6.map((t,k)=>({img:'l36demo'+(k+1),act:escR(t),cue:cues[k]||''}))},
 teachS('u-report',2,1,2),teachS('u-report',3,2,2),
 QF('incidents-f02',[0,1],{img:'cutarm'}),
 BQ('incidents-31'),BQ('incidents-32'),
 {type:'story',time:'New situation',title:'At a North Campus meeting',text:"You're in a North Campus building, not ESQ, when a colleague collapses."},
 BQ('emergprep-02'),BQ('emergprep-05')];};

/* ---------- Unit 4 · With your team ---------- */
const L41=()=>[ // behaviour modelling
 UST('u-care'),
 teachS('u-care',0,1,2),teachS('u-care',1,2,2),
 {type:'convo',title:'How Lee stops it',text:"Same scene, another office. Lee sees a colleague about to stand on a wheeled chair.",
  lines:[{who:'Lee',me:1,say:'"Hang on a sec, that chair could roll out from under you."',note:'Stops it now, kindly, before anyone gets hurt.'},
   {who:'Colleague',say:'"It\'s fine, it\'s just one box."'},
   {who:'Lee',me:1,say:'"Let me grab a step stool. I\'ll hold it while you reach."',note:'Offers the right tool instead of a lecture.'},
   {who:'Lee',me:1,say:'"Should we move those boxes to a lower shelf, so nobody has to reach up there?"',note:'Fixes the hazard, so it doesn\'t come back.'}],
  cue:'See it, stop it, fix it. Kind, quick and practical, and no title needed.'},
 BQ('care-05'),
 {type:'compare',title:'Easy to miss, or easy to help?',
  a:{k:'Easy to miss',bad:1,h:'"Someone else will say something"',pts:['Notices the hazard and moves on','Assumes HSE or a manager knows','The hazard is still there tomorrow']},
  b:{k:'Safety Champion',h:'"Hold on, let me help"',pts:['Stops unsafe work right away','Alerts the person kindly','Fixes it, or reports it']},
  cue:"You don't need a title to be a Safety Champion. The difference is acting in the moment."},
 {type:'story',time:'New situations',title:'Other safety moments',text:"The next 4 questions are separate situations. The first one is about boxes on the stairs."},
 ...workedSteps('u-care').map((s,i)=>i===1?Object.assign(s,{img:'boxstairs'}):s),
 BQ('care-06'),BQ('care-01'),BQ('care-30')];

const L42=()=>[ // Observe → Interpret → Respond
 teachS('u-care',3,1,1),
 {type:'convo',title:'The Friday social',text:"The team is planning its Friday get-together.",
  lines:[{who:'Amira',say:'"I usually skip the Friday social. It\'s always at the pub, and I don\'t drink."'},
   {who:'Colleague',say:'"Oh, you can just get a soda!"',note:"Well meant, but it asks Amira to fit the plan rather than changing it."},
   {who:'You',me:1,say:'"Thanks for saying so. Let\'s mix it up: a café or a lunch spot some weeks. Any favourites?"',note:'Thanks her, changes the plan, and invites her in.'}],
  cue:"Cultural safety means no one has to mask who they are. Notice who an arrangement leaves out, then change the arrangement, not the person."},
 {type:'compare',title:'Two responses to a difference',
  a:{k:'Asks them to fit in',bad:1,h:'"Just get a soda"',pts:['Treats the difference as their problem','They keep opting out, quietly','The team never notices who is missing']},
  b:{k:'Changes the arrangement',h:'"Let\'s mix it up"',pts:['Thanks them for saying so','Adjusts the plan so everyone can come','Makes it easier for the next person to speak up']},
  cue:"Ask yourself: am I asking the person to change, or the arrangement?"},
 BQ('care-22'),BQ('care-23'),BQ('care-21'),
 CH({type:'dialogue',tag:'Repair it',img:'pubtable',q:'Your team has a Friday social after work. Last month, when someone suggested trying a new place, you said, "Let\'s just keep it at the pub, everyone likes it." Since then, two teammates haven\'t come once. What do you say at the next team meeting?',
  opts:[{t:'"I think our Friday spot leaves some people out. Could we rotate where we go?"',ok:1,fb:'Owning it and changing the plan is the repair. No one has to explain themselves.',c:'The team tries a café the next week, and both teammates come.'},
   {t:'Nothing. If they wanted to come, they would.',ok:0,fb:'Silence keeps an arrangement that leaves people out.',c:'The same two people keep opting out, and no one asks why.'},
   {t:'Ask the two teammates, in front of everyone, why they never come.',ok:0,fb:'Putting people on the spot asks them to explain themselves in public.',c:'They feel singled out and give a vague answer. Nothing changes.'}]}),
 BQ('care-24')];

const L43=()=>[ // case comparison
 Object.assign(UST('u-rights'),{text:"Your team lead is at a conference, and a colleague is covering for her. That colleague asks you to climb up and clear boxes off the top of a storage-room shelving unit. It sways when you touch it."}),
 teachS('u-rights',0,1,3),teachS('u-rights',1,2,3),teachS('u-rights',2,3,3),
 {type:'compare',title:"Who's in charge today?",
  a:{k:'An acting lead is named',h:'A colleague is covering today',pts:['That colleague directs your work today','So they are your supervisor for safety','Raise the swaying shelf with them now']},
  b:{k:"No one said who's covering",h:"You're not sure who to ask",pts:['Ask: "Who\'s in charge today?"',"Don't wait for your manager to come back","Unsafe in the meantime? Don't start the task"]},
  cue:"Your supervisor is whoever directs your work today, whatever their title."},
 {type:'story',time:'New situations',title:'Other tasks, other days',text:"The next 3 questions are separate situations. The first one is about a heavy filing cabinet."},
 ...workedSteps('u-rights').map((s,i)=>i===0?Object.assign(s,{text:"Your manager is away and a colleague is acting lead. They ask you to move a heavy filing cabinet on your own. You've never done it, and there's no dolly.",steps:s.steps.map(x=>[x[0],x[1].replace('Priya.','The acting lead.')])}):Object.assign(s,{opts:s.opts.map(o=>Object.assign({},o,{t:o.t.replace('Tell Priya what','Tell the acting lead what'),fb:o.fb.replace('Priya is in charge today','The acting lead is in charge today')}))})),
 BQ('rights-01'),BQ('rights-12'),
 {type:'story',time:'New situation',title:'Now you direct the work',text:"Your manager asks you to lead a small project team for six months."},
 BQ('rights-30'),BQ('rights-11')];

const L44=()=>{const S4=QB['rights-f01']?QB['rights-f01'].order.steps:[]; const cues=["Most unsafe tasks get fixed here. Refusing is a last resort.","Say it clearly, so you both know the refusal process has started.","HSE helps you and your supervisor through it.","Refusing in good faith is protected.","You know what changed before the work goes ahead.","You can still escalate if the danger remains."];
 return [
 {type:'model',kicker:'Demonstrate',title:'The swaying shelf: refusing, step by step',text:"A coworker asks you to climb a storage shelving unit that sways when you touch it. A fall could seriously hurt you. Here's the approved process.",
  steps:S4.map((t,k)=>({img:'l44demo'+(k+1),act:escR(t),cue:cues[k]||''})),note:"Never do work you believe is a serious and immediate threat, not even \"just quickly\" while someone holds it steady."},
 teachS('u-rights',3,1,1),
 {type:'compare',title:'Raise it, or refuse it?',
  a:{k:'Raise it and fix it together',h:'An unfamiliar task, no dolly',pts:['Not a serious, immediate threat yet','Ask for the right equipment and a competent worker','Work with your supervisor to make it safe']},
  b:{k:'Refuse',h:'A shelf that sways under you',pts:['A fall could seriously hurt you, right now',"You tried to make it safe with your supervisor and couldn't",'Confirm the refusal, then call 780-492-5555']},
  cue:"Refusal is for work you reasonably believe is a serious and immediate threat, after you've tried to make it safe with your supervisor."},
 QF('rights-f01',[0,1],{img:'swayshelf'}),
 BQ('rights-06'),BQ('rights-07'),BQ('rights-08')];};

const L45=()=>[ // Observe → Interpret → Respond, with repair
 UST('u-psych'),
 teachS('u-psych',0,1,1),
 {type:'convo',title:'Another meeting, another way',text:"A different team, a similar moment. A new coordinator spots a problem in the report on screen.",
  lines:[{who:'New coordinator',say:'"Sorry, I think the totals in row 4 might be off?"'},
   {who:'Lead',me:1,say:'"Good catch, thank you. Can you show us?"',note:'Thanks her first, in front of the group.'},
   {who:'New coordinator',say:'"Row 4 still counts the cancelled sessions."'},
   {who:'Lead',me:1,say:'"You\'re right. I\'ll fix it today. Please keep flagging things like this."',note:'Acts on it, and says so. That makes the next concern easier to raise.'}],
  cue:'Thank, then act. People watch what happens to the first person who speaks up.'},
 {type:'compare',title:'Same concern, two futures',
  a:{k:'Thanked and acted on',h:'"Good catch, thank you"',pts:['The error gets fixed','She speaks up again next time','Others learn it\'s safe to raise things']},
  b:{k:'Dismissed',bad:1,h:'A sigh, then "Moving on"',pts:['The error stays in the report','She may stay quiet next time','Other mistakes are harder to spot']},
  cue:"The response decides whether people speak up again."},
 BQ('psych-15'),
 {type:'story',time:'New situations',title:'Other conversations',text:"The next 4 questions are separate situations. Read each one on its own."},
 Object.assign(BQ('psych-f01')||{type:'story',time:'',title:'',text:''},{tag:'Mini story · your choices change what happens'}),
 BQ('psych-23'),
 CH({type:'dialogue',tag:'Repair it',img:'notnow',q:'In a rushed meeting, a teammate started to raise a concern and you said, "Not now." Afterwards, you realize how it landed. What do you say?',
  opts:[{t:'"Earlier I cut you off, and that wasn\'t fair. Can you tell me what you noticed?"',ok:1,fb:'Owning it and asking again repairs the moment. Thanking people and acting keeps speaking up safe.',c:'She explains, you fix the issue before Friday, and next week she raises another one.'},
   {t:"Leave it. She'll bring it up again if it matters.",ok:0,fb:'After being cut off, most people don\'t try again.',c:"She doesn't. The issue comes back later as a bigger problem."},
   {t:'"You know how busy those meetings are. Just email me next time."',ok:0,fb:"It sounds practical, but it signals that raising things openly isn't welcome.",c:'She stops raising things in meetings, and the team loses what she notices.'}]}),
 BQ('psych-04')];

const L46=()=>[ // compare vague vs specific, then revise
 teachS('u-psych',2,1,1),
 {type:'compare',title:'Vague or specific?',
  a:{k:'Vague',bad:1,h:'"I\'m swamped."',pts:['Your lead hears stress, not a decision','Nothing comes off your plate','You keep it all and do each part less well']},
  b:{k:'Specific',h:'"I have the report, the module and the survey due Friday. Which comes first?"',pts:['Names the tasks and the time','Asks for a decision on priorities','You agree what can move']},
  cue:"Specific requests get specific answers. Name the tasks and the time you have, then ask which comes first."},
 {type:'convo',title:'Asking what "done" looks like',text:"You've just been handed part of a new onboarding module.",
  lines:[{who:'You',me:1,say:'"Before I start: what does done look like for my part? A draft by the 15th, or a finished version?"',note:'Asks about the outcome and the date, not "any thoughts?"'},
   {who:'Lead',say:'"A draft by the 15th is perfect. We\'ll polish it together."'},
   {who:'You',me:1,say:'"Great. And how does it fit the team\'s goals this term?"',note:'Connects the task to the bigger picture.'}],
  cue:"Too much work and unclear expectations are workplace stressors. Ask early, and be specific."},
 BQ('psych-24'),BQ('psych-36'),
 CH({type:'dialogue',tag:'Revise it',img:'draftmsg',q:'You drafted this message to your lead: "I can\'t keep up with everything." Which version would you send instead?',
  opts:[{t:'"I have three deadlines this week and time for two. Could the usage report move to next week?"',ok:1,fb:'Specific, with a proposal. Your lead can decide in one reply.',c:'Your lead replies within the hour: the report can wait a week.'},
   {t:'"I\'m really overwhelmed lately."',ok:0,fb:'Honest, but your lead still doesn\'t know what to change.',c:'Your lead says, "Hang in there." Nothing comes off your plate.'},
   {t:'Send nothing, and work evenings until it\'s done.',ok:0,fb:'Fatigue is a hazard too. Raise workload early and agree priorities.',c:"You get it done, but you're exhausted, and the next deadline lands the same way."}]}),
 BQ('psych-14'),BQ('psych-27'),BQ('psych-39')];

const L47=()=>[ // contrasting interpersonal cases
 teachS('u-psych',3,1,2),teachS('u-psych',1,2,2),
 {type:'compare',title:'Two ways to say thanks',
  a:{k:'Specific',h:'"Sorting the shared drive saved me an hour today."',pts:['Names what they did','Says why it mattered','Comes soon after']},
  b:{k:'Generic',bad:1,h:'"Thanks for everything!"',pts:['Kind, but easy to forget',"Doesn't say what helped",'Can feel automatic']},
  cue:"Recognize effort specifically and promptly, even on work that gets shelved."},
 BQ('psych-31'),BQ('psych-11'),
 {type:'compare',title:'Different needs, different doors',
  a:{k:'A colleague is struggling',h:'"I\'ve been having a hard few weeks."',pts:['Listen, and thank them for telling you','Point them to EFAP Immediate Resources','Respect their privacy']},
  b:{k:'A colleague is being harassed',h:'"He keeps making remarks about my religion."',pts:['Take it seriously; don\'t brush it off','Office of Safe Disclosure and Human Rights, or the HR Partner','Report it to your supervisor','It counts at work events and online too']},
  cue:"Support for wellbeing goes to EFAP. Bullying or harassment goes to Safe Disclosure or your HR Partner."},
 BQ('psych-20'),BQ('psych-13'),BQ('psych-41'),BQ('psych-46')];

/* ---------- Unit 5 · End of day ---------- */
const L51=()=>[ // scenario planning + decision branch
 MI('late',0),
 {type:'model',kicker:'Watch the plan',title:'Plan the evening before it starts',text:"Before a late night alone, an experienced colleague does five things.",
  steps:[{img:'l51demo1',act:'Tells Security their name, exact location, phone number and when they\'ll leave.',cue:"So Security can find and reach you. Call 780-428-1541, sign the After-Hours Logbook, or email them."},
   {img:'l51demo2',act:"Tells their supervisor they're working alone tonight.",cue:"Working alone is a hazard, so your supervisor should know."},
   {img:'l51demo3',act:'If plans change, calls Security to update the time.',cue:"Security's plan is only as good as your last update."},
   {img:'l51demo4',act:'Books a Safe Walk through Security for the walk to the car.',cue:"It's safer than walking alone after dark. It's free within two blocks; book about an hour ahead if you can."},
   {img:'l51demo5',act:"If the alarm sounds, gets out, then tells Security they're out.",cue:"Otherwise responders may search the building for you."}]},
 MI('late',1),MI('late',2),MI('late',3),MI('late',4),
 {type:'story',time:'New situations',title:'Other evenings',text:"The next 5 questions are separate events on different evenings."},
 {type:'compare',title:'Down the hall, or in your space?',
  a:{k:'Someone trying doors down the hall',h:'Keep your distance',pts:["Don't confront or question them",'Call Security: 780-428-1541','Say who, where and what they\'re doing']},
  b:{k:"A stranger in your suite who won't leave",h:'Say it, then call',pts:['Call Security','Tell them they need to leave because they\'re trespassing','Then call 911 and stay on the line']},
  cue:"Distance first. Only when someone is in your space and won't leave do you tell them they're trespassing."},
 MI('late',5),MI('late',6),MI('late',7),
 Object.assign(BQ('late-f01')||{type:'story',time:'',title:'',text:''},{tag:'Mini story · your choices change what happens'}),
 BQ('late-03')];

const L52=()=>[ // Compare → Explain → Transfer
 MI('downtown',0),
 teachS('downtown',0,1,2),
 {type:'compare',title:'Inside the doors, or outside?',
  a:{k:'Inside ESQ',h:'Security has authority here',pts:['Emergency: 911, then ESQ Security','Not urgent: ESQ Security, 780-428-1541','Afterwards: a U of A incident report']},
  b:{k:'Sidewalks, roads and the LRT',h:'City jurisdiction',pts:['Emergency: 911','Not urgent: start with ESQ Security, unless there\'s a direct line','Someone intoxicated: 211, press 3','On the LRT: ETS Transit Watch, 780-442-4900']},
  cue:"Is someone in danger right now? Call 911, wherever you are. If not, start with ESQ Security, unless there's a direct line. Outside the doors, police or ETS may take over."},
 teachS('downtown',1,2,2),
 Object.assign(MI('downtown',1)||{},{img:'l52overdose'}),Object.assign(MI('downtown',2)||{},{img:'l52intox'}),Object.assign(MI('downtown',3)||{},{img:'l52panhandle'}),Object.assign(MI('downtown',4)||{},{img:'l52tailgate'}),Object.assign(MI('downtown',5)||{},{img:'l52bikes'}),Object.assign(MI('alerts',5)||{},{img:'l52lrt'}),Object.assign(MI('downtown',6)||{},{img:'l52police'}), // Laura's pictures for the questions written into Lesson 5.2 (Dec 2026)
 BQ('downtown-f01'),BQ('downtown-05'),
 MSN(['safewalk'])];

Object.entries({'2-1':L21,'2-2':L22,'2-3':L23,'2-4':L24,'3-1':L31,'3-2':L32,'3-3':L33,'3-4':L34,'3-5':L35,'3-6':L36,
 '4-1':L41,'4-2':L42,'4-3':L43,'4-4':L44,'4-5':L45,'4-6':L46,'4-7':L47,'5-1':L51,'5-2':L52}).forEach(([id,f])=>{LBY(id).flow=()=>{const a=f().filter((s,i,a)=>s&&a.indexOf(s)===i&&!(s.bid&&isExtraQ(s.bid))); while(a.length&&a[a.length-1].type==='story') a.pop(); return a;};});
