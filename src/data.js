export const roles = [
  {
    id: 'top',
    name: 'Top',
    accent: '#f59e0b',
    primaryWinCondition:
      'Create side-lane pressure that forces a response, then convert that pressure into Herald/void objective, tier-two towers, Baron setup, or TP flank threat.',
    early:
      'Decide wave plan before minions meet: cheater recall, three-wave crash, freeze, or bounce. Track jungle start, ward after crashes, and avoid moving while a large wave is dying.',
    mid:
      'Play opposite the next major objective when TP is available and your champion wins side. If TP is down, arrive early enough to establish position and deny enemy setup.',
    late:
      'Side lane until your presence is required. Arrive before the fight, threaten fog flanks, and avoid autopilot front-to-back fights when your champion is the side pressure lever.',
    archetypes: [
      'Split duelists: Jax, Fiora, Camille, Gwen',
      'Engage/teamfight tops: K’Sante, Ornn, Kennen, Rumble',
      'Weak-side stabilizers: Gragas, Sion, Malphite, Shen'
    ],
    habits: [
      'Declare strong side or weak side by 2:00',
      'Crash wave before moving to river',
      'Track enemy jungle by first leash and camp timers',
      'Save TP for objective windows, not comfort recalls',
      'Ping enemy TP and support roam windows'
    ],
    mistakes: [
      'Winning lane but never crashing cleanly',
      'Taking plates while Herald or dragon fight is already lost',
      'Sidelaning without tracking who can kill you',
      'Roaming while a slow push dies into your turret'
    ],
    metrics: [
      'CS at 10',
      'Deaths before 8:00',
      'Plates taken and denied',
      'TP value per game',
      'Side-lane deaths after 14:00'
    ],
    rules: [
      'If wave is pushing into you and river fight starts, ping off unless you can arrive first anyway.',
      'If you solo kill before 8:00, crash wave before choosing plate, reset, invade, or Herald.',
      'If two enemies show bot and Baron is up, pressure top tier-two or start Baron vision immediately.'
    ],
    checklist: [
      'I know enemy jungle start',
      'My wave state supports the next objective',
      'I know whether I am strong side or weak side',
      'My TP has a clear purpose',
      'I can name who answers me in side lane'
    ]
  },
  {
    id: 'jungle',
    name: 'Jungle',
    accent: '#22c55e',
    primaryWinCondition:
      'Create the first meaningful tempo gap, then convert it into camps, dives, objective control, or lane unlocks.',
    early:
      'Choose your first path from lane matchups, not habit. Path toward volatile lanes with setup or toward lanes that can move first. Track enemy jungle by CS, buffs, and lane states.',
    mid:
      'Be the map’s tempo governor. Start objectives only when nearby waves are pushed or enemies are dead/seen. Deny camps after winning fights.',
    late:
      'Control entrances before objectives. Avoid 50/50 Baron unless the alternative is worse; turn when the enemy must walk through choke.',
    archetypes: [
      'Tempo skirmishers: Lee Sin, Nidalee, Elise, Rek’Sai',
      'Carry farmers: Graves, Bel’Veth, Hecarim, Lillia',
      'Reliable engage/frontline: Jarvan, Sejuani, Vi, Xin Zhao, Zac'
    ],
    habits: [
      'Ask which lanes can move at 3:30, 5:00, 6:00, and 8:00',
      'Trade cross-map instead of contesting doomed objectives',
      'Recall before objectives, not during spawn',
      'Pair with support for invades and vision denial',
      'Take camps after kills instead of resetting the map for free'
    ],
    mistakes: [
      'Forcing dragon while bot and mid waves are bad',
      'Ganking losing lanes with no setup',
      'Starting Baron because the team is ahead while side waves collapse',
      'Invading alone without priority'
    ],
    metrics: [
      'First clear time',
      'Camps per minute',
      'Kill participation before 10',
      'First objective participation',
      'Deaths invading without priority'
    ],
    rules: [
      'If bot has push and mid can move, dragon or bot-side invade is high expected value.',
      'If both adjacent lanes are pushed in, give the objective and take camps or cross-map.',
      'If enemy jungle shows opposite side and your nearby lane has crash, dive or invade immediately.'
    ],
    checklist: [
      'I know the best first three camps',
      'I know which lane wins 2v2 or 3v3',
      'I know where enemy jungle should be',
      'Nearby waves enable my objective call',
      'I know what I take after the kill'
    ]
  },
  {
    id: 'mid',
    name: 'Mid',
    accent: '#38bdf8',
    primaryWinCondition:
      'Control center tempo: push, move, fog, and punish enemy side lanes or jungle with first move.',
    early:
      'Use the first three waves to define river access. Ward based on jungle matchup. Move only after wave control; bad roams are just self-denial.',
    mid:
      'Catch mid waves reliably, then move with jungle/support into fog. Assassins create picks; mages control chokes, mid priority, and objective terrain.',
    late:
      'Protect mid wave before Baron and dragon. Do not over-side unless your champion is built for it; losing mid priority means facechecking.',
    archetypes: [
      'Push-and-move mages: Ahri, Taliyah, Hwei, Orianna, Syndra',
      'Pick/skirmish mids: Akali, Sylas, Zoe, LeBlanc, Qiyana',
      'Scaling control: Azir, Viktor, Aurelion Sol, Kassadin'
    ],
    habits: [
      'Track enemy support roams',
      'Ping wave states before objectives',
      'Hover your winning side lane after crash',
      'Clear mid before moving to river',
      'Use level 6 spike to threaten side lane or invade'
    ],
    mistakes: [
      'Roaming after losing wave',
      'Using TP only to repair a bad lane state',
      'Fighting river without cooldown or item advantage',
      'Ignoring enemy support timer'
    ],
    metrics: [
      'CS at 10',
      'Roam success rate',
      'First move to objective',
      'Deaths to jungle/support roam',
      'Mid tower damage'
    ],
    rules: [
      'If enemy mid recalls and you have wave, crash then invade or ward with jungle.',
      'If bot is stacked and enemy support is missing, hover bot side or ping danger.',
      'If your jungler wants objective with no mid push, clear mid first.'
    ],
    checklist: [
      'I have mid push or know why I do not',
      'I know where enemy support is likely moving',
      'I can move without losing a full wave',
      'I know whether I am pick, poke, or front-to-back',
      'My cooldowns are ready before river fight'
    ]
  },
  {
    id: 'adc',
    name: 'ADC',
    accent: '#ec4899',
    primaryWinCondition:
      'Convert lane and wave control into first tower, then maintain high DPS uptime without donating shutdowns.',
    early:
      'Identify lane identity: push, all-in, sustain, or scale. Manage waves for support roam timers and reset on item spikes before dragon fights.',
    mid:
      'Rotate after bot tower. Usually move mid if your mid can side. Catch safe waves, hit towers when protected, and arrive early for objective setup.',
    late:
      'Position relative to enemy engage cooldowns. Hit the closest safe target. Your job is uptime, not highlight target selection.',
    archetypes: [
      'Lane pressure: Caitlyn, Lucian, Draven, Kalista, Varus',
      'Teamfight scaling: Jinx, Aphelios, Zeri, Kai’Sa, Xayah',
      'Utility/tempo: Ashe, Jhin, Senna, Ziggs'
    ],
    habits: [
      'Count enemy engage tools before walking up',
      'Recall with support when possible',
      'Communicate wave state before dragon',
      'Respect missing support and jungle timers',
      'Spend gold before objective fights'
    ],
    mistakes: [
      'Taking mid farm while jungle/support are setting vision elsewhere',
      'Greeding plates after support resets',
      'Flashing late instead of early',
      'Walking into fog for one extra wave'
    ],
    metrics: [
      'CS per minute',
      'Deaths before two items',
      'Damage per death',
      'Tower damage',
      'Objective fight attendance'
    ],
    rules: [
      'If support roams and wave is pushing away, do not contest last hits at lethal range.',
      'If bot tower falls, rotate mid unless mid cannot side.',
      'If enemy engage flash is up, play one screen farther back until it is used.'
    ],
    checklist: [
      'I know what kills me',
      'My support location changes my wave plan',
      'My recall is synced with next dragon',
      'I can hit safely in the next fight',
      'I have tracked major engage cooldowns'
    ]
  },
  {
    id: 'support',
    name: 'Support',
    accent: '#a78bfa',
    primaryWinCondition:
      'Create vision and numbers advantages before the enemy can respond, then decide whether the fight is engage, peel, pick, or sustain.',
    early:
      'Win level 2 if matchup allows. Track first jungle path. Roam only on good wave states: crash, bounce, ADC safe, or ADC reset.',
    mid:
      'Pair with jungle. Sweep entrances, deny wards, and force facechecks before objectives. Your movement often determines who owns the map.',
    late:
      'Control fog around Baron and dragon. Hold engage for decisive windows or preserve carry summoners and deny flank angles.',
    archetypes: [
      'Engage: Rell, Alistar, Nautilus, Leona, Rakan',
      'Pick/roam: Bard, Pyke, Thresh',
      'Enchanter/peel: Lulu, Milio, Janna, Soraka, Sona, Karma',
      'Mage/poke: Zyra, Hwei, Lux'
    ],
    habits: [
      'Move first from base',
      'Sweep with a purpose',
      'Track enemy support location',
      'Reset 60 seconds before major objectives',
      'Ward with jungle or mid when entering dangerous fog'
    ],
    mistakes: [
      'Roaming while ADC is trapped under a slow push',
      'Placing wards too deep without jungle or mid',
      'Starting fights when carry waves or items are bad',
      'Using engage on tanks when the goal is objective control'
    ],
    metrics: [
      'Vision score before objectives',
      'Control wards cleared',
      'Roam success rate',
      'ADC deaths during roam',
      'Deaths placing vision'
    ],
    rules: [
      'If bot wave crashes and ADC recalls, move mid or jungle immediately.',
      'If objective is in 60 seconds, reset now and arrive with wards and sweeper.',
      'If your team lacks engage, hold flash for decisive objective fight.'
    ],
    checklist: [
      'ADC is safe if I leave',
      'I know who can move with me',
      'I know the next objective timer',
      'My warding path has backup',
      'I know whether I am engaging, peeling, or denying vision'
    ]
  }
];

export const queueChecklist = [
  'I know my role’s primary win condition for this match',
  'My champion fits a clear job in draft',
  'I know which lanes have priority early',
  'I know who scales better',
  'I know what enemy spell or champion invalidates my plan',
  'I have one improvement focus for this game'
];

export const betweenGamesReview = [
  'Was my first 10 minutes aligned with matchup and jungle path?',
  'Did I reset before key objectives?',
  'Did I fight with wave permission?',
  'Did my deaths give shutdown, objective, or tempo?',
  'What was the first avoidable tempo loss?',
  'What single habit should carry into the next game?'
];

export const weeklyPlan = [
  { day: 'Day 1', task: 'Review 5 losses and mark the first objective-tempo loss.' },
  { day: 'Day 2', task: 'Study first 10 minutes: wave plan, jungle tracking, recall timing.' },
  { day: 'Day 3', task: 'Review objective setup 60 seconds before every dragon and Baron fight.' },
  { day: 'Day 4', task: 'Practice champion-specific mechanics, clear, or lane trading patterns.' },
  { day: 'Day 5', task: 'Play a three-game block with one focus: resets before objectives.' },
  { day: 'Day 6', task: 'Compare a VOD to a high-elo specialist on your champion.' },
  { day: 'Day 7', task: 'Update your checklist and remove one recurring mistake.' }
];

export const gradeFields = [
  { id: 'earlyGrade', label: 'First 10 Minutes Grade' },
  { id: 'midGrade', label: 'Mid-Game Grade' },
  { id: 'objectiveGrade', label: 'Objective Setup Grade' }
];
