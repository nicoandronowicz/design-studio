// The example app: a fictional courts club. Replace the views with the client's product, on its real UI.
// People are fictional and avatars are initials, so nothing here needs a photo permission.
(() => {
  const av = (t, a, b) => `<span class="av" style="--a:${a};--b:${b}">${t}</span>`;
  const who = (i, n, s, a, b) => `<div class="who">${av(i, a, b)}<div><b>${n}</b><small>${s}</small></div></div>`;
  const pills = (l, c = '') => `<div class="pills ${c}">${l.map(x => `<span>${x}</span>`).join('')}</div>`;
  const tab = on => `<div class="tab">${[['house', 'home'], ['calendar', 'booking'], ['users', 'match'], ['user', 'home']].map(([i, g], k) => `<div class="${k === on ? 'on' : ''}" data-go="${g}">${icon(i)}</div>`).join('')}</div>`;
  const Q = 'Who can play tennis with me on Saturday morning?';
  const REASON = 'She is free on Saturday and plays at your level';
  window.APP = {
    // frame shown when a flow is printed or stands still
    last: { ask: 'results' },
    views: {
      home: () => `<div class="inner"><div class="big">Hi, Sam</div><div class="card"><small>Next match</small><div class="reason">Doubles, court 4</div><small>Thursday, 7 pm</small></div><div class="sec">Around you</div><div class="card">${who('NA', 'Nora Alves', 'Free on Saturday', '#ff9a6b', '#c2417a')}${who('TB', 'Theo Brandt', 'Looking for doubles', '#6bb8ff', '#4a54c9')}${who('IK', 'Ines Koch', 'New at the club', '#8be28b', '#1f8a70')}</div></div><div class="askbar" data-go="ask">${icon('sparkles')}<span>Ask for a match</span><i>${icon('mic')}</i></div>${tab(0)}`,
      results: () => `<div class="inner"><div class="say">${Q}</div>${pills(['Tennis', 'Saturday', 'Morning'], 'flt pop')}
        <div class="card m pop">${who('NA', 'Nora Alves', 'Member since 2024', '#ff9a6b', '#c2417a')}<div class="reason">${REASON}</div>${pills(['Same club', '3 matches together'])}<button class="btn" data-done="Invite sent">${icon('user-plus')}Invite</button></div>
        <div class="card m pop">${who('TB', 'Theo Brandt', 'Member since 2022', '#6bb8ff', '#4a54c9')}<div class="reason">He needs a fourth for doubles at 10</div>${pills(['Court booked'])}</div></div>${tab(-1)}`,
      match: () => `<div class="inner"><div class="big">Nora Alves</div><small>Level 4, plays on clay</small><div class="card" data-lead><span style="color:var(--why)">${icon('sparkles')}</span><div class="reason">${REASON}</div></div>${[['calendar', 'Availability', 'Saturday, 9 to 12'], ['activity', 'Level', '4, same as yours'], ['map-pin', 'Club', 'Riverside, court 2 is free']].map(x => `<div class="card why"><div class="who">${icon(x[0])}<div><small>${x[1]}</small><b>${x[2]}</b></div></div></div>`).join('')}</div>${tab(2)}`,
      booking: () => `<div class="inner"><div class="big">Saturday</div>${[['Court 2', '9:00', 'Clay'], ['Court 4', '10:00', 'Hard'], ['Court 5', '11:30', 'Indoor']].map(x => `<div class="card"><div class="who"><div><b>${x[0]}</b><small>${x[2]}</small></div><b>${x[1]}</b></div></div>`).join('')}</div>${tab(1)}`,
    },
    // p.on(step) lights the matching data-st step beside the phone
    flows: {
      ask: async p => {
        p.show('home'); p.on('home'); await p.wait(1300); await p.tap('.askbar');
        p.show('results', 'in-r'); p.on('understand'); await p.wait(700); await p.pop('.pills.flt', 700);
        p.on('find'); await p.wait(900); p.on('rank'); await p.pop('.m', 500);
        p.on('explain'); await p.wait(1800); await p.tap('.btn'); p.done(p.$('.btn')); await p.wait(4500);
      },
    },
  };
})();
