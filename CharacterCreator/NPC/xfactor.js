const npcXfactor = {
  "Empathy": [
    {
      "group": "Emotion Detection",
      "tier": 1,
      "name": "Emotional Pulse",
      "base": true,
      "cost": 0,
      "description": "Sense strong emotions from an individual (example: Fury, Elation, Terror, Despair,\n      Shock, etc.).\n      Difficulty: Automatic Success\n      Activation Time: Passive\n      Range: Close\n      Duration: permanent\n      Points: 0."
    },
    {
      "group": "Emotion Detection",
      "tier": 1,
      "name": "Surface Scan",
      "base": true,
      "cost": 1,
      "description": "Sense detailed emotions of 1 person (example: angry at you, hungry, willing to deal,\n      etc.).\n      Difficulty: Roll against the opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 Action\n      Range: Close\n      Duration: 1 minute\n      Points: 1"
    },
    {
      "group": "Emotion Detection",
      "tier": 2,
      "name": "Group Read",
      "base": false,
      "cost": 2,
      "description": "Sense detailed emotions of up to 3 people.\n      Difficulty: Roll against the opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 Action\n      Range: Short\n      Duration: 2 minutes\n      Points: 2"
    },
    {
      "group": "Emotion Detection",
      "tier": 3,
      "name": "Emotional Field Mapping",
      "base": false,
      "cost": 3,
      "description": "Sense detailed emotions of up to 10 people.\n      Difficulty: Roll against the opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 Action\n      Range: Long\n      Duration: 10 minutes\n      Points: 3"
    },
    {
      "group": "Empathic Radar",
      "tier": 1,
      "name": "Proximity Echo",
      "base": false,
      "cost": 1,
      "description": "Detect if someone is in the next room.\n      Difficulty: Normal (2 successes).\n      Concentration\n      Activation Time: 1 Action\n      Range: Medium\n      Duration: 1 minute\n      Points: 1"
    },
    {
      "group": "Empathic Radar",
      "tier": 2,
      "name": "Ambient Sweep",
      "base": false,
      "cost": 2,
      "description": "Detect if people are in the same building or ship.\n      Normal Difficulty Normal: (2 successes).\n      Concentration\n      Activation Time: 1 Action\n      Range: Extreme\n      Duration: 10 minutes\n      Points: 2"
    },
    {
      "group": "Empathic Radar",
      "tier": 3,
      "name": "Long-Range Signature",
      "base": false,
      "cost": 3,
      "description": "Detect if people are miles away in ships or asteroids.\n      Difficulty: Hard (3 successes)\n      Concentration\n      Activation Time: 1 Action\n      Range: 10 miles\n      Duration: 1 hour\n      Points: 3"
    },
    {
      "group": "Memory Echo",
      "tier": 1,
      "name": "Residual Trace",
      "base": false,
      "cost": 1,
      "description": "Perceive emotional imprints generated in a room from up to an hour ago.\n      Difficulty: Normal (2 successes).\n      Activation Time: 1 Action\n      Range: Short\n      Duration: Immediate\n      Points: 1"
    },
    {
      "group": "Memory Echo",
      "tier": 2,
      "name": "Imprint Reading",
      "base": false,
      "cost": 2,
      "description": "Perceive emotional imprints from an object or room from up to a day ago.\n      Difficulty: Normal (2 successes).\n      Activation Time: 1 Action\n      Range: Medium\n      Duration: Immediate\n      Points: 2"
    },
    {
      "group": "Memory Echo",
      "tier": 3,
      "name": "Echo Deep Scan",
      "base": false,
      "cost": 3,
      "description": "Perceive emotional imprints from an object or room from up to a week ago.\n      Difficulty: Hard (3 successes).\n      Activation Time: 1 Action\n      Range: Long\n      Duration: Immediate\n      Points: 3"
    },
    {
      "group": "Emotion Manipulation",
      "tier": 1,
      "name": "Emotional Nudge",
      "base": false,
      "cost": 1,
      "description": "Influence the emotional state of a person next to you.\n      Difficulty: Roll against the opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 Action\n      Range: Close\n      Duration: 10 minutes\n      Points: 1"
    },
    {
      "group": "Emotion Manipulation",
      "tier": 2,
      "name": "Mood Shaping",
      "base": false,
      "cost": 2,
      "description": "Influence and/or amplify the emotional state of 1-3 people in the same room.\n      Difficulty: Roll against the opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 Action\n      Range: Short\n      Duration: 1 hour\n      Points: 2"
    },
    {
      "group": "Emotion Manipulation",
      "tier": 3,
      "name": "Mass Affect",
      "base": false,
      "cost": 3,
      "description": "Influence and/or amplify the emotional state of a large group of people in a large area\n      (courtyard, building, ship).\n      Difficulty: Roll against the opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 Action\n      Range: Long\n      Duration: 8 hours\n      Points: 3"
    },
    {
      "group": "Psychic Feedback",
      "tier": 1,
      "name": "Emotional Rebound",
      "base": false,
      "cost": 1,
      "description": "Reflect negative emotions back at them, giving them -1 die on all of their skill\n      checks/attacks (Dazed Condition) until the end of their next turn.\n      Difficulty: Roll against the opponent's Mental Defense target.\n      Activation Time: 1 Action\n      Range: Close\n      Duration: 1 round\n      Points: 1"
    },
    {
      "group": "Psychic Feedback",
      "tier": 2,
      "name": "Cognitive Backlash",
      "base": false,
      "cost": 2,
      "description": "Reflect negative emotions back at 1 or 2 opponents Incapacitating them until the end of\n      their next turn (Incapacitate Condition).\n      Difficulty: Roll against the opponent's Mental Defense target.\n      Activation Time: 1 Action\n      Range: Short\n      Duration: 1 round\n      Points: 2"
    },
    {
      "group": "Psychic Feedback",
      "tier": 3,
      "name": "Neural Overload",
      "base": false,
      "cost": 3,
      "description": "Reflect negative emotions back at 1 to 5 opponents stunning them until the end of their\n      next turn (Stun Condition).\n      Difficulty: Roll against the opponent's Mental Defense target.\n      Activation Time: 1 Action\n      Range: Medium\n      Duration: 1 round\n      Points: 3"
    },
    {
      "group": "Emotional Overload",
      "tier": 1,
      "name": "Surge of Feeling",
      "base": false,
      "cost": 1,
      "description": "Overwhelm a target with a flood of emotions causing psychic damage.\n      Difficulty: Roll against the opponent's Mental Defense target.\n      Damage: Mental, Minor Wound\n      Activation Time: 1 Action\n      Range: Close\n      Duration: immediate\n      Points: 1"
    },
    {
      "group": "Emotional Overload",
      "tier": 2,
      "name": "Crashing Wave",
      "base": false,
      "cost": 2,
      "description": "Overwhelm a target with a flood of emotions causing psychic damage.\n      Difficulty: Roll against the opponent's Mental Defense target.\n      Damage: Mental, Serious Wound + Dazed Condition\n      Activation Time: 1 Action\n      Range: Short\n      Duration: Immediate\n      Points: 2"
    },
    {
      "group": "Emotional Overload",
      "tier": 3,
      "name": "Emotional Collapse",
      "base": false,
      "cost": 3,
      "description": "Overwhelm a target with a flood of emotions causing psychic damage.\n      Difficulty: Roll against the opponent's Mental Defense target.\n      Damage: Mental, Critical Wound + Stunned Condition\n      Activation Time: 1 Action\n      Range: Medium\n      Duration: Immediate\n      Points: 3"
    },
    {
      "group": "Emotion Network",
      "tier": 1,
      "name": "Emotional Link",
      "base": false,
      "cost": 1,
      "description": "Share an emotional link between 2 people.\n      Difficulty: If resisted, roll against opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 Action\n      Range: Close\n      Duration: 5 minutes\n      Points: 1"
    },
    {
      "group": "Emotion Network",
      "tier": 2,
      "name": "Shared State",
      "base": false,
      "cost": 2,
      "description": "Share an emotional link between a small group of 3 to 6 people.\n      Difficulty: If resisted, roll against opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 Action\n      Range: Short\n      Duration: 10 minutes\n      Points: 2"
    },
    {
      "group": "Emotion Network",
      "tier": 3,
      "name": "Collective Resonance",
      "base": false,
      "cost": 3,
      "description": "Share an emotional link between a large group of up to 20 people.\n      Difficulty: If resisted, roll against opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 Action\n      Range: Medium\n      Duration: 1 hour\n      Points: 3\nTelekinetic Powers\nPsion Telekinetic Powers allow a character to manipulate physical objects and forces through\nmental control. A Telekinetic can move or hurl objects, perform delicate tasks at a distance,\ncontrol multiple objects simultaneously, push or restrain opponents, create protective force\nbarriers, and even levitate themselves. These powers make Telekinetics particularly effective\nat combat, defense, mobility, environmental manipulation, and solving physical obstacles\nfrom a distance."
    }
  ],
  "Telekinesis": [
    {
      "group": "Object Manipulation",
      "tier": 1,
      "name": "Subtle Shift",
      "base": true,
      "cost": 1,
      "description": "Move an object less than a pound slowly (10 ft per round).\n      Difficulty: Automatic if item is not held in place.\n      Concentration\n      Activation Time: 1 Action\n      Range: Short\n      Duration: 1 minute\n      Points: 1"
    },
    {
      "group": "Object Manipulation",
      "tier": 2,
      "name": "Guided Motion",
      "base": false,
      "cost": 2,
      "description": "Move an object under 10 lbs.(15 ft per round).\n      Difficulty: Automatic if item is not held in place.\n      Concentration\n      Activation Time: 1 Action\n      Range: Medium\n      Duration: 2 minutes\n      Points: 2"
    },
    {
      "group": "Object Manipulation",
      "tier": 3,
      "name": "Forceful Lift",
      "base": false,
      "cost": 3,
      "description": "Move an under 50 lbs object (30 ft per round).\n      Difficulty: Automatic if item is not held in place.\n      Concentration\n      Activation Time: 1 Action\n      Range: Long\n      Duration: 10 minutes\n      Points: 3"
    },
    {
      "group": "Projectile Acceleration",
      "tier": 1,
      "name": "Kinetic Snap",
      "base": false,
      "cost": 1,
      "description": "Fling a small object ( 6 oz. or less) at an opponent.\n      Difficulty: Roll a ranged attack against the opponent's Physical Defense target.\n      Damage: +1 Bludgeoning\n      Activation Time: 1 Action\n      Range: Short\n      Duration: Immediate\n      Points: 1"
    },
    {
      "group": "Projectile Acceleration",
      "tier": 2,
      "name": "Force Launch",
      "base": false,
      "cost": 2,
      "description": "Fling a medium object ( 2 lb. or less) at an opponent.\n      Difficulty: Roll a ranged attack against the opponent's Physical Defense target.\n      Damage: +2 Bludgeoning\n      Activation Time: 1 Action\n      Range: Medium\n      Duration: Immediate\n      Points: 2"
    },
    {
      "group": "Projectile Acceleration",
      "tier": 3,
      "name": "Impact Blast",
      "base": false,
      "cost": 3,
      "description": "Fling on large object (5 lb. or less) at an opponent.\n      Difficulty: Roll a ranged attack against the opponent's Physical Defense target.\n      Damage: +3 Bludgeoning\n      Activation Time: 1 Action\n      Range: Long\n      Duration: Immediate\n      Points: 3"
    },
    {
      "group": "Fine Control",
      "tier": 1,
      "name": "Remote Touch",
      "base": false,
      "cost": 1,
      "description": "Perform simple tasks such as push button, flipping switches, turning a knob.\n      Difficulty: Automatic\n      Activation Time: 1 Action\n      Range: Close\n      Duration: Immediate\n      Points: 1"
    },
    {
      "group": "Fine Control",
      "tier": 2,
      "name": "Precision Grip",
      "base": false,
      "cost": 2,
      "description": "Perform delicate tasks such as picking locks, tying/untying knots.\n      Difficulty: number of successes set by GM.\n      Concentration\n      Activation Time: 1 Action\n      Range: Short\n      Duration: 1 minute\n      Points: 2"
    },
    {
      "group": "Fine Control",
      "tier": 3,
      "name": "Micro Manipulation",
      "base": false,
      "cost": 3,
      "description": "Perform delicate tasks such as manipulating small components like wires and circuits.\n      Difficulty: number of successes set by GM.\n      Concentration\n      Activation Time: 1 Action\n      Range: Medium\n      Duration: 5 minutes\n      Points: 3"
    },
    {
      "group": "Multi-tasking",
      "tier": 1,
      "name": "Dual Thread",
      "base": false,
      "cost": 1,
      "description": "Move 2 objects at the same time.\n      See Object Manipulation/Projectile Acceleration.\n      Points: 1"
    },
    {
      "group": "Multi-tasking",
      "tier": 2,
      "name": "Tri-Vector Control",
      "base": false,
      "cost": 2,
      "description": "Move up to 3 objects at the same time.\n      See Object Manipulation/Projectile Acceleration.\n      Points: 2"
    },
    {
      "group": "Multi-tasking",
      "tier": 3,
      "name": "Neural Swarm",
      "base": false,
      "cost": 3,
      "description": "Move up to 5 objects at the same time.\n      See Object Manipulation/Projectile Acceleration.\n      Points: 3"
    },
    {
      "group": "Force Push",
      "tier": 1,
      "name": "Kinetic Shove",
      "base": false,
      "cost": 1,
      "description": "Push a person next to you back 5 feet.\n      Difficulty: Roll against the opponent's Physical Defense target. Additional success\n      knock the opponent back 5 feet farther and prone.\n      Activation Time: 1 Action\n      Range: Close\n      Duration: Immediate\n      Points: 1"
    },
    {
      "group": "Force Push",
      "tier": 2,
      "name": "Force Wave",
      "base": false,
      "cost": 2,
      "description": "Push anyone next to you back 10 feet and prone.\n      Difficulty: Roll against the opponent's Physical Defense target. Each additional success\n      cause a Minor Wound.\n      Activation Time: 1 Action\n      Range: Close\n      Duration: Immediate\n      Points: 2"
    },
    {
      "group": "Force Push",
      "tier": 3,
      "name": "Repulsion Blast",
      "base": false,
      "cost": 3,
      "description": "Push anyone in Short Range to you back 20 feet and prone.\n      Difficulty: Roll against the opponent's Physical Defense target. Each additional success\n      cause a Wound starting at Minor and advancing to Serious.\n      Time: 1 Action\n      Range: Short\n      Duration: Immediate\n      Points: 3"
    },
    {
      "group": "Telekinetic Shield",
      "tier": 1,
      "name": "Deflection Field",
      "base": false,
      "cost": 1,
      "description": "+1 defense die to incoming physical attacks against you that round.\n      Difficulty: Automatic\n      Activation Time: Reaction\n      Range: Self\n      Duration: Immediate\n      Points: 1"
    },
    {
      "group": "Telekinetic Shield",
      "tier": 2,
      "name": "Dual Barrier",
      "base": false,
      "cost": 2,
      "description": "+2 defense dice to incoming physical attacks against you and 1 person in Close Range\n      to you that round.\n      Difficulty: Automatic.\n      Activation Time: Reaction\n      Range: Self + 1 Close\n      Duration: Immediate\n      Points: 2"
    },
    {
      "group": "Telekinetic Shield",
      "tier": 3,
      "name": "Protective Dome",
      "base": false,
      "cost": 3,
      "description": "+3 defense dice to incoming physical attacks against you or anyone in Close range to\n      you that round.\n      Difficulty: Automatic.\n      Activation Time: Reaction\n      Range: Close\n      Duration: Immediate\n      Points: 3"
    },
    {
      "group": "Levitation",
      "tier": 1,
      "name": "Launch Step",
      "base": false,
      "cost": 1,
      "description": "Increase jump distance to 25 ft.\n      Difficulty: Automatic\n      Activation Time: 1 Action\n      Range: Self\n      Duration: 1 round\n      Points: 1"
    },
    {
      "group": "Levitation",
      "tier": 2,
      "name": "Hover Lift",
      "base": false,
      "cost": 2,
      "description": "Levitate yourself off the floor up to 30 feet and move laterally 5 feet per turn.\n      Difficulty: Automatic\n      Concentration\n      Activation Time: 1 Action\n      Range: Close\n      Duration: 1 minute\n      Points: 2"
    },
    {
      "group": "Levitation",
      "tier": 3,
      "name": "Controlled Ascent",
      "base": false,
      "cost": 3,
      "description": "Levitate yourself off the floor up to 30 feet and move laterally up to 30 feet per turn.\n      Difficulty: Automatic\n      Concentration\n      Activation Time: 1 Action\n      Range: Self\n      Duration: 5 minutes\n      Points: 3"
    },
    {
      "group": "Psychic Grasp",
      "tier": 1,
      "name": "Lockdown Grip",
      "base": false,
      "cost": 1,
      "description": "Prevent a person from moving (Grappled Condition).\n      Difficulty: Roll against the opponent's Physical Defense target. If successful, +1 to\n      subsequent Psychic Grasp attempts.\n      Concentration\n      Activation Time: 1 Action\n      Range: Close\n      Duration: 1 round\n      Points: 1"
    },
    {
      "group": "Psychic Grasp",
      "tier": 2,
      "name": "Dual Bind",
      "base": false,
      "cost": 2,
      "description": "Restrain up to 2 people from moving (Restrained Condition).\n      Difficulty: Roll against the opponent's Physical Defense target. If successful, +1 to\n      subsequent Psychic Grasp attempts.\n      Concentration\n      Activation Time: 1 Action\n      Range: Short\n      Duration: 1 round\n      Points: 2"
    },
    {
      "group": "Psychic Grasp",
      "tier": 3,
      "name": "Mass Restraint",
      "base": false,
      "cost": 3,
      "description": "Restrain up to 5 people from moving (Restrained Condition).\n      Difficulty: Roll against the opponent's Physical Defense target. If successful, +1 to\n      subsequent Psychic Grasp attempts.\n      Concentration\n      Activation Time: 1 Action\n      Range: Medium\n      Duration: 1 round\n      Points: 3"
    }
  ],
  "Telepathy": [
    {
      "group": "Mind Reading",
      "tier": 1,
      "name": "Thought Glimpse",
      "base": true,
      "cost": 0,
      "description": "Sense general surface thoughts from a nearby individual.\n      Difficulty: Automatic\n      Activation Time: Passive\n      Range: Close\n      Duration: permanent\n      Points: 0"
    },
    {
      "group": "Mind Reading",
      "tier": 1,
      "name": "Cognitive Trace",
      "base": true,
      "cost": 1,
      "description": "Read the thoughts of a person. Detect mental patterns to identify whether someone is\n      lying, under duress over the last hour.\n      Difficulty: Roll against the opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 Action\n      Range: Close\n      Duration: 1 minute\n      Points: 1."
    },
    {
      "group": "Mind Reading",
      "tier": 2,
      "name": "Pattern Decode",
      "base": false,
      "cost": 2,
      "description": "Read the thoughts of a person. Detect mental patterns to identify whether someone is\n      lying or is under duress. Can including memories within the last week.\n      Difficulty: Roll against the opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 Action\n      Range: Close\n      Duration: 5 minutes\n      Points: 2"
    },
    {
      "group": "Mind Reading",
      "tier": 3,
      "name": "Deep Scan",
      "base": false,
      "cost": 3,
      "description": "Read the thoughts of a person. Detect mental patterns to identify whether someone is\n      lying or is under duress. Can including memories within the last year.\n      Difficulty: Roll against the opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 minute\n      Range: Close\n      Duration: 10 minutes\n      Points: 3"
    },
    {
      "group": "Telepathic Link",
      "tier": 1,
      "name": "Mind Tap",
      "base": false,
      "cost": 1,
      "description": "Establish 2-way metal communication with another person.\n      Difficulty: If resisted, roll against opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 Action\n      Range: Short\n      Duration: 1 minute\n      Points: 1"
    },
    {
      "group": "Telepathic Link",
      "tier": 2,
      "name": "Neural Channel",
      "base": false,
      "cost": 2,
      "description": "Establish 2-way mental communication with up to 2 other people.\n      Difficulty: If resisted, roll against opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 Action\n      Range: Medium\n      Duration: 5 minutes\n      Points: 2"
    },
    {
      "group": "Telepathic Link",
      "tier": 3,
      "name": "Thought Network",
      "base": false,
      "cost": 3,
      "description": "Establish 2-way mental communication with up to 6 other people.\n      Difficulty: If resisted, roll against opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 Action\n      Range: Long\n      Duration: 10 minutes\n      Points: 3"
    },
    {
      "group": "Mental Shielding",
      "tier": 1,
      "name": "Cognitive Guard",
      "base": false,
      "cost": 1,
      "description": "+1 die on Savings Throws or Opposed checks from Psionic attacks against you for the\n      round.\n      Difficulty: Automatic.\n      Activation Time: Reaction\n      Range: Self\n      Duration: 1 round\n      Points: 1"
    },
    {
      "group": "Mental Shielding",
      "tier": 2,
      "name": "Shared Resistance",
      "base": false,
      "cost": 2,
      "description": "+2 dice on Savings Throws or Opposed checks from Psionic attacks yourself and one\n      other nearby.\n      Difficulty: Automatic\n      Activation Time: Reaction\n      Range: Self + 1 Close\n      Duration: 1 round\n      Points: 2"
    },
    {
      "group": "Mental Shielding",
      "tier": 3,
      "name": "Thought Fortress",
      "base": false,
      "cost": 3,
      "description": "+3 dice on Savings Throws or Opposed checks from Psionic attacks against you and\n      everyone nearby.\n      Difficulty: Automatic\n      Activation Time: Reaction\n      Range: Close\n      Duration: 1 round\n      Points: 3"
    },
    {
      "group": "Psychic Overload",
      "tier": 1,
      "name": "Neural Disruption",
      "base": false,
      "cost": 1,
      "description": "Target an opponent with a mental Psionic attack and they become disoriented and have\n      the Dazed Condition until the end their next turn.\n      Difficulty: Roll against the opponent's Mental Defense target.\n      Activation Time: 1 Action\n      Range: Close\n      Duration: Immediate\n      Points: 1"
    },
    {
      "group": "Psychic Overload",
      "tier": 2,
      "name": "Cognitive Crash",
      "base": false,
      "cost": 2,
      "description": "Target a person in with a mental Psionic attack and they become Stunned until the end\n      of their next turn (Stunned Condition).\n      Difficulty: Roll against the opponent's Mental Defense target.\n      Activation Time: 1 Action\n      Range: Short\n      Duration: Immediate\n      Points: 2"
    },
    {
      "group": "Psychic Overload",
      "tier": 3,
      "name": "Synaptic Shutdown",
      "base": false,
      "cost": 3,
      "description": "Target a person in Medium range with a mental Psionic attack they become\n      unconscious until the end of their next turn (Unconscious Condition).\n      Difficulty: Roll against the opponent's Mental Defense target.\n      Activation Time: 1 Action\n     Range: Medium\n     Duration: Immediate\n     Points: 3"
    },
    {
      "group": "Mind Control",
      "tier": 1,
      "name": "Command Pulse",
      "base": false,
      "cost": 1,
      "description": "Target a nearby person with a simple single word command they must attempt to\n     comply for one round.\n     Difficulty: Roll against the opponent's Mental Defense target.\n     Time: 1 Action\n     Range: Close\n     Duration: 1 round\n     Points: 1"
    },
    {
      "group": "Mind Control",
      "tier": 2,
      "name": "Thought Seed",
      "base": false,
      "cost": 2,
      "description": "Target a person with a simple short suggestion. The suggestion must be reasonable\n     and not involve harm to himself or allies. The target must attempt to comply with the\n     Suggestion.\n     Difficulty: Roll against the opponent's Mental Defense target.\n     Concentration\n     Activation Time: 1 Action\n     Range: Short\n     Duration: 1 hour\n     Points: 2"
    },
    {
      "group": "Mind Control",
      "tier": 3,
      "name": "Networked Influence",
      "base": false,
      "cost": 3,
      "description": "Target up to 3 people with a simple short suggestion. The suggestion must be\n     reasonable and not involve harm to them or allies. The targets must attempt to comply\n     with the Suggestion.\n     Difficulty: Roll against the opponent's Mental Defense target.\n     Concentration,\n     Activation Time: 1 Action\n     Range: Close\n     Duration: 8 hours\n     Points: 3"
    },
    {
      "group": "Memory Alteration",
      "tier": 1,
      "name": "Moment Edit",
      "base": false,
      "cost": 1,
      "description": "Alter 10 seconds of memory that just happened of a single person.\n      Difficulty: Roll against the opponent's Mental Defense target.\n      Activation Time: 1 Action\n      Range: Close\n      Duration: Immediate\n      Points: 1"
    },
    {
      "group": "Memory Alteration",
      "tier": 2,
      "name": "Fragment Rewrite",
      "base": false,
      "cost": 2,
      "description": "Alter 5 minutes of memory that happened in the last hour of a single person.\n      Difficulty: Roll against the opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 minute\n      Range: Short\n      Duration: Immediate\n      Points: 2"
    },
    {
      "group": "Memory Alteration",
      "tier": 3,
      "name": "Memory Reconstruction",
      "base": false,
      "cost": 3,
      "description": "Change 1 day of memory that happened in the last month of a single person.\n      Difficulty: Roll against the opponent's Mental Defense target.\n      Concentration\n      Activation Time: 5 minutes\n      Range: Close\n      Duration: Immediate\n      Points: 3"
    },
    {
      "group": "Memory Sharing",
      "tier": 1,
      "name": "Thought Relay",
      "base": false,
      "cost": 1,
      "description": "Share a memory of yours with a person in physical contact.\n      Difficulty: If resisted, roll against opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 Action\n      Range: Close\n      Duration: 1 minute\n      Points: 1"
    },
    {
      "group": "Memory Sharing",
      "tier": 2,
      "name": "Neural Sync",
      "base": false,
      "cost": 2,
      "description": "Share a memory of yours or another between up to 3 people.\n      Difficulty: If resisted, roll against opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 Action\n      Range: Close\n      Duration: 5 minutes\n      Points: 2"
    },
    {
      "group": "Memory Sharing",
      "tier": 3,
      "name": "Collective Recall",
      "base": false,
      "cost": 3,
      "description": "Share a memory of yours or another between up to 20 people in Medium range.\n      Difficulty: If resisted, roll against opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 Action\n      Range: Medium\n      Duration: 10 minutes\n      Points: 3"
    },
    {
      "group": "Mind Mapping",
      "tier": 1,
      "name": "Proximity Scan",
      "base": false,
      "cost": 1,
      "description": "Detect if someone is in the next room.\n      Difficulty: Normal (2 successes)\n      Concentration\n      Activation Time: 1 Action\n      Range: Medium\n      Duration: 1 minute\n      Points: 1"
    },
    {
      "group": "Mind Mapping",
      "tier": 2,
      "name": "Structural Sweep",
      "base": false,
      "cost": 2,
      "description": "Detect if people are in the same building or ship.\n      Difficulty: Normal (2 successes)\n      Concentration\n      Activation Time: 1 Action\n      Range: Extreme\n      Duration: 10 minutes\n      Points: 2"
    },
    {
      "group": "Mind Mapping",
      "tier": 3,
      "name": "Long-Range Trace",
      "base": false,
      "cost": 3,
      "description": "Detect if people are miles away in ships or asteroids.\n      Difficulty: Hard (3 successes).\n      Concentration\n      Activation Time: 1 Action\n      Range: 10 miles\n      Duration: 1 hour\n      Points: 3"
    },
    {
      "group": "Hallucination Induction",
      "tier": 1,
      "name": "Visual Spike",
      "base": false,
      "cost": 1,
      "description": "Create a simple image in the mind of a single person. They believe that the image is\n      real.\n      Difficulty: Roll against the opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 Action\n      Range: Short\n      Duration: 1 minute\n      Points: 1"
    },
    {
      "group": "Hallucination Induction",
      "tier": 2,
      "name": "Sensory Mirage",
      "base": false,
      "cost": 2,
      "description": "Create a intricate image in the mind of up to 3 people. They believe that the image is\n      real. Difficulty: Roll against the opponent's Mental Defense target. Concentration,\n      Activation Time: 1 Action, Range: Short, Duration: 10 minutes, Points: 2."
    },
    {
      "group": "Hallucination Induction",
      "tier": 3,
      "name": "Reality Distortion",
      "base": false,
      "cost": 3,
      "description": "Create an intricate image in the mind of up to 10 people. They believe that the image is\n      real.\n      Difficulty: Roll against the opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 Action\n      Range: Close\n      Duration: 1 hour\n      Points: 3"
    },
    {
      "group": "Memory Alteration Detection and Recovery",
      "tier": 1,
      "name": "Echo Trace",
      "base": false,
      "cost": 1,
      "description": "By physically touching a person, determine if their memory has been altered or are\n      under Mind Control.\n      Difficulty: Roll against the Ability/Skill of the Psion that altered the memory.\n      Concentration\n      Activation Time: 1 minute\n      Range: Close\n      Duration: Immediate\n      Points: 1"
    },
    {
      "group": "Memory Alteration Detection and Recovery",
      "tier": 2,
      "name": "Recall Purge",
      "base": false,
      "cost": 2,
      "description": "By physically touching a person, remove Tier 1 or 2 altered memories or Mind Control.\n      Difficulty: Roll against the Ability/Skill of the Psion that altered the memory.\n      Concentration\n      Activation Time: 5 minutes\n      Range: Close\n      Duration: Immediate\n      Points: 2"
    },
    {
      "group": "Memory Alteration Detection and Recovery",
      "tier": 3,
      "name": "Neural Restoration",
      "base": false,
      "cost": 3,
      "description": "Remove Tier 1 to 3 altered memory or Mind Control from up to 3 people.\n      Difficulty: Roll against the Ability/Skill of the Psion that altered the memory.\n      Concentration\n      Activation Time: 10 minutes\n      Range: Close\n      Duration: Immediate\n      Points: 3"
    },
    {
      "group": "Telepathic Imprint",
      "tier": 1,
      "name": "Trace Mark",
      "base": false,
      "cost": 1,
      "description": "Leave a mental imprint on a single person by physically touching them. This marks the\n      person and allows the use of Telepathic powers on that target even if not in sight up to\n      long range. The Psion knows the direction and approximate distance to the target.\n      Difficulty: Roll against the opponent's Mental Defense target.\n      Activation Time: 1 Action\n      Range: Touch\n      Duration: 10 minutes\n      Points: 1"
    },
    {
      "group": "Telepathic Imprint",
      "tier": 2,
      "name": "Neural Tag",
      "base": false,
      "cost": 2,
      "description": "Leave a mental imprint on a single person. This marks the person and allows the use of\n      Telepathic powers on that target even if not in sight up to Extreme range. The Psion\n      knows the direction and approximate distance to the target.\n      Difficulty: Roll against the opponent's Mental Defense target.\n      Activation Time: 1 Action\n      Range: Close\n      Duration: 8 hours\n      Points: 2"
    },
    {
      "group": "Telepathic Imprint",
      "tier": 3,
      "name": "Mindlink Beacon",
      "base": false,
      "cost": 3,
      "description": "Leave a mental imprint on a single person. This marks the person and allows the use of\n      Telepathic powers on that target even if not in sight up to 10 miles range. The Psion\n      knows the direction and approximate distance to the target.\n      Difficulty: Roll against the opponent's Mental Defense target.\n      Activation Time: 1 Action\n      Range: Medium\n      Duration: 1 week\n      Points: 3"
    },
    {
      "group": "Universal Translation",
      "tier": 1,
      "name": "Linguistic Sync",
      "base": false,
      "cost": 1,
      "description": "Ability to translate different oral languages from your species.\n      Difficulty: Automatic.\n      Concentration\n      Activation Time: 1 Action\n      Range: Close\n      Duration: 10 minutes\n      Points: 1"
    },
    {
      "group": "Universal Translation",
      "tier": 2,
      "name": "Xenotongue Interface",
      "base": false,
      "cost": 2,
      "description": "Ability to translate oral languages from other sentient species.\n      Difficulty: Automatic\n      Concentration\n      Activation Time: 1 Action\n      Range: Close\n      Duration: 1 hour\n      Points: 2"
    },
    {
      "group": "Universal Translation",
      "tier": 3,
      "name": "Instinct Bridge",
      "base": false,
      "cost": 3,
      "description": "Ability to understand and communicate with animals in simple terms.\n      Difficulty: Automatic\n      Concentration\n      Activation Time: 1 Action\n      Range: Close\n      Duration: 1 hour\n      Points: 3"
    }
  ],
  "Forcecraft": [
    {
      "group": "Energy Servant",
      "tier": 1,
      "name": "Spectral Hands",
      "base": true,
      "cost": 1,
      "description": "Create a floating hand of energy at a point within Short range. As an action, you can\n      move the hand up to 30 feet and use it to manipulate objects, open unlocked doors or\n      containers, retrieve or stow items, or pour liquids from a container. The hand cannot\n      attack, carry more than 10 pounds, or move beyond Short range from you.\n      Difficulty: Automatic\n      Concentration\n      Activation Time: 1 Action\n      Range: Short\n      Duration: 1 minute\n      Points: 1"
    },
    {
      "group": "Energy Servant",
      "tier": 2,
      "name": "Levitating Disciplines",
      "base": false,
      "cost": 2,
      "description": "Create a 3-foot-wide floating energy disc that hovers 3 feet above the ground and\n      carries up to 500 pounds. The disc follows you within Short range and can cross\n      uneven ground, stairs, and gentle slopes. It cannot cross elevation changes greater\n      than 10 feet and disappears if overloaded or more than Medium range from you.\n      Difficulty: Automatic\n      Concentration\n      Activation Time: 1 Action\n      Range: Medium\n      Duration: 1 hour\n      Points: 2"
    },
    {
      "group": "Energy Servant",
      "tier": 3,
      "name": "Unseen Servant",
      "base": false,
      "cost": 3,
      "description": "Create an invisible force that follows your mental commands and performs simple, non-\n      combat tasks. Once per turn, you can direct it to move within Short range and perform\n      routine tasks such as carrying items, cleaning, making simple repairs, opening doors, or\n      serving food.\n      Difficulty: Automatic\n      Concentration\n      Activation Time: 1 Action\n      Range: Long\n      Duration: 8 hours\n      Points: 3"
    },
    {
      "group": "Force Absorption",
      "tier": 1,
      "name": "Kinetic Buffer",
      "base": false,
      "cost": 1,
      "description": "When you face any kind of melee physical attack, add 1 die to Defense roll.\n      Difficulty: Automatic\n      Activation Time: Reaction\n      Range: Self\n      Duration: 1 turn\n      Points: 1"
    },
    {
      "group": "Force Absorption",
      "tier": 2,
      "name": "Impact Sink",
      "base": false,
      "cost": 2,
      "description": "When you receive any kind of melee physical attack, add 2 dice to Defense roll.\n      Difficulty: Automatic\n      Activation Time: Reaction\n      Range: Self\n      Duration: 1 turn\n      Points: 2"
    },
    {
      "group": "Force Absorption",
      "tier": 3,
      "name": "Reactive Shielding",
      "base": false,
      "cost": 3,
      "description": "When you or anyone you choose close to you receives any kind of melee physical\n      attack, you can share 3 dice for Defense rolls between you.\n      Difficulty: Automatic\n      Activation Time: Reaction\n      Range: Close\n      Duration: 1 turn\n      Points: 3"
    },
    {
      "group": "Energy Projection",
      "tier": 1,
      "name": "Shocking Hands",
      "base": false,
      "cost": 1,
      "description": "Electricity springs from your hand to deliver a shock to a creature you try to touch.\n      Difficulty: Roll a melee attack against the opponent's Physical Defense target. On a hit,\n      the target can't take reactions until the start of its next turn.\n      Damage: Electrical, Minor Wound.\n      Activation Time: 1 Action\n      Range: Close\n      Duration: Immediate\n      Points: 1"
    },
    {
      "group": "Energy Projection",
      "tier": 2,
      "name": "Electron Whip",
      "base": false,
      "cost": 2,
      "description": "You emit a lash of electrical energy that strikes at one creature of your choice that you\n      can see within Short distance.\n      Difficulty: Roll a ranged attack against the opponent's Physical Defense target. On a hit,\n      the target can't take reactions until the start of its next turn.\n      Damage: Electrical, Serious Wound.\n      Activation Time: 1 Action\n      Range: Short\n      Duration: Immediate\n      Points: 2"
    },
    {
      "group": "Energy Projection",
      "tier": 3,
      "name": "Lighting Bolts",
      "base": false,
      "cost": 3,
      "description": "You emit up to three lightning bolts of electricity at three targets of your choice. Make\n      ranged attacks against each.\n      Difficulty: Roll a ranged against the opponent's Physical Defense target. On a hit, the\n      target can't take reactions until the start of its next turn.\n      Damage: Electrical, Serious Wounds.\n      Activation Time: 1 Action\n      Range: Medium\n      Duration: Immediate\n      Points: 3"
    },
    {
      "group": "Energy Shielding",
      "tier": 1,
      "name": "Deflection Field",
      "base": false,
      "cost": 1,
      "description": "An invisible barrier of force appears and protects you. Until the start of your next turn,\n      you get +1 die for defense against ranged attacks.\n      Difficulty: Automatic\n      Activation Time: Reaction\n      Range: Self\n      Duration: 1 turn\n      Points: 1"
    },
    {
      "group": "Energy Shielding",
      "tier": 2,
      "name": "Reinforced Barrier",
      "base": false,
      "cost": 2,
      "description": "An invisible barrier of force appears and protects you. Until the start of your next turn,\n      you get +2 dice for defense against ranged attacks.\n      Difficulty: Automatic\n      Activation Time: Reaction\n      Range: Self\n      Duration: 1 turn\n      Points: 2"
    },
    {
      "group": "Energy Shielding",
      "tier": 3,
      "name": "Distributed Aegis",
      "base": false,
      "cost": 3,
      "description": "An invisible barrier of force appears and protects you and people close to you. Until the\n      start of your next turn, you get +3 dice to share for defense against ranged attacks.\n      Difficulty: Automatic\n      Activation Time: Reaction\n      Range: Close\n      Duration: 1 turn\n      Points: 3"
    },
    {
      "group": "EMP Burst",
      "tier": 1,
      "name": "Pulse Touch",
      "base": false,
      "cost": 1,
      "description": "Focus on disrupting electrically powered devices. Touch an electrically powered device\n      and cause it to shut down and reset.\n      Difficulty: set by GM\n      Activation Time: 1 Action\n      Range: Touch\n      Duration: Immediate\n      Points: 1"
    },
    {
      "group": "EMP Burst",
      "tier": 2,
      "name": "Field Disrupt",
      "base": false,
      "cost": 2,
      "description": "Focus on disrupting electrically powered devices not owned by a Technomage or\n      shielded. If successful, the devices are shut down and must be manually restarted.\n      Difficulty: set by GM\n      Activation Time: 1 Action\n      Range: Short\n      Duration: Immediate\n      Points: 2"
    },
    {
      "group": "EMP Burst",
      "tier": 3,
      "name": "Core Fry",
      "base": false,
      "cost": 3,
      "description": "Focus on disrupting electrically powered devices not owned by a Technomage or\n      shielded. If successful, the devices are shut down and must be repaired.\n      Difficulty: set by GM\n      Activation Time: 1 Action\n      Range: Short\n      Duration: Immediate\n      Points: 3"
    },
    {
      "group": "Force Wave",
      "tier": 1,
      "name": "Force Push",
      "base": false,
      "cost": 1,
      "description": "You evoke a wave of force and push a person or object up to 5 feet away.\n      Difficulty: Roll against the opponent's Physical Defense target. It isn't pushed with\n      enough force to cause damage.\n      Activation Time: 1 Action\n      Range: Short\n      Duration: Immediate\n      Points: 1"
    },
    {
      "group": "Force Wave",
      "tier": 2,
      "name": "Line of Force",
      "base": false,
      "cost": 2,
      "description": "Project a powerful line of force out to Medium range. Creatures in the line are\n      pushed 15 feet away from you.\n      Difficulty: Roll against each target's Physical Defense. Additional successes knock the\n      target Prone. Moving toward you through the line costs 2 feet of movement for every 1\n      foot traveled. The force disperses gas and vapor and extinguishes small flames.\n      Concentration\n      Activation Time: 1 Action\n      Range: Medium\n      Duration: 1 turn\n      Points: 2"
    },
    {
      "group": "Force Wave",
      "tier": 3,
      "name": "Wall of Force",
      "base": false,
      "cost": 3,
      "description": "Create a powerful wall of force within range, up to Medium distance long, 15 feet high,\n      and 1 foot thick. The wall must form a continuous path along the ground but may be\n      shaped as desired. Creatures starting their turn next to the wall are pushed 15\n      feet away. Small flying objects, smoke, fog, and gases cannot pass through the wall.\n      Loose, lightweight objects are blown upward. Ranged attacks passing through the wall\n      suffer −3 dice.\n      Difficulty: Roll against each target's Physical Defense. Additional successes knock the\n      target Prone and cause a Minor Wound.\n      Concentration\n      Activation Time: 1 Action\n      Range: Long\n      Duration: 1 minute\n      Points: 3"
    },
    {
      "group": "Energy Conduit Creation and Override",
      "tier": 1,
      "name": "Circuit Tap",
      "base": false,
      "cost": 1,
      "description": "Focus on a single electronic device to bypass normal operation. Examples: Open\n      electric door locks, bypass passwords, modify data, scramble video.\n     Difficulty: set by GM\n     Concentration\n     Activation Time: 1 Action\n     Range: Touch\n     Duration: 1 minute\n     Points: 1"
    },
    {
      "group": "Energy Conduit Creation and Override",
      "tier": 2,
      "name": "Remote Override",
      "base": false,
      "cost": 2,
      "description": "Focus on electronic devices in range to bypass normal operation. Examples: Open\n     electric door locks, bypass passwords, modify data, scramble video.\n     Difficulty: set by GM\n     Concentration\n     Activation Time: 1 Action\n     Range: Short\n     Duration: 5 minutes\n     Points: 2"
    },
    {
      "group": "Energy Conduit Creation and Override",
      "tier": 3,
      "name": "System Seizure",
      "base": false,
      "cost": 3,
      "description": "Focus on electronic devices in range to bypass normal operation. Examples: Open\n     electric door locks, bypass passwords, modify data, scramble video, alter life support\n     system, etc.).\n     Difficulty: set by GM\n     Concentration\n     Activation Time: 1 Actions\n     Range: Long\n     Duration: 30 minutes\n     Points: 3"
    },
    {
      "group": "Thermal Manipulation (Heat)",
      "tier": 1,
      "name": "Burning Hands",
      "base": false,
      "cost": 1,
      "description": "You reach out and attempt to touch someone or something.\n     Difficulty: Roll a melee attack against the opponent's Physical Defense target. On a hit\n     any flammable material ignites and will continue cause damage until extinguished.\n     Damage: Fire, first round Minor Wound. If not extinguished, Wound level increases each\n     turn.\n     Activation Time: 1 Action\n      Range: Close\n      Duration: Immediate\n      Points: 1"
    },
    {
      "group": "Thermal Manipulation (Heat)",
      "tier": 2,
      "name": "Fire Bolt",
      "base": false,
      "cost": 2,
      "description": "You hurl a bolt of fire at someone or something.\n      Difficulty: Roll a ranged attack against the opponent's Physical Defense target. On a hit\n      any flammable material ignites and will continue cause damage until extinguished. This\n      can also be used to increase the ambient temperature of a small to medium room by 10\n      degrees Fahrenheit.\n      Damage: Fire, first round Minor Wound. If not extinguished, Wound level increases each\n      turn.\n      Activation Time: 1 Action\n      Range: Medium\n      Duration: Immediate\n      Points: 2"
    },
    {
      "group": "Thermal Manipulation (Heat)",
      "tier": 3,
      "name": "Flaming Sphere",
      "base": false,
      "cost": 3,
      "description": "A bright streak flashes from your pointing finger to a point you choose within range and\n      then blossoms with a low roar into an explosion of flame.\n      Difficulty: Roll a ranged attack against each opponent's Physical Defense target in a 10-\n      foot-radius sphere. On a hit any flammable material ignites and will continue cause\n      damage until extinguished. This can also be used to increase the ambient temperature\n      of a small to medium room by 30 degrees Fahrenheit.\n      Damage: Fire, first round Serious Wound. If not extinguished, Wound level increases\n      each turn.\n      Activation Time: 1 Action\n      Range: Long\n      Duration: Immediate\n      Points: 3"
    },
    {
      "group": "Thermal Manipulation (Cold)",
      "tier": 1,
      "name": "Chill Touch",
      "base": false,
      "cost": 1,
      "description": "You reach out and attempt to touch someone or something.\n      Difficulty: Roll a melee attack against the opponent's Physical Defense target. If the\n      target has any cybernetics, roll a die. On a 1, the cybernetic device fails.\n      Damage: Cold, Minor Wound.\n      Activation Time: 1 Action\n      Range: Close\n      Duration: Immediate\n      Points: 1"
    },
    {
      "group": "Thermal Manipulation (Cold)",
      "tier": 2,
      "name": "Frost Ray",
      "base": false,
      "cost": 2,
      "description": "A frigid beam of blue-white light streaks toward someone or something.\n      Difficulty: Roll a melee attack against the opponent's Physical Defense target. If the\n      target has any cybernetics, roll a die. On a 1 or 2, the cybernetic device fails. This can\n      also be used to decrease the ambient temperature of a small to medium room by 10\n      degrees Fahrenheit.\n      Damage: Cold, Serious Wound.\n      Activation Time: 1 Action\n      Range: Medium\n      Duration: Immediate\n      Points: 2"
    },
    {
      "group": "Thermal Manipulation (Cold)",
      "tier": 3,
      "name": "Blast of Cold",
      "base": false,
      "cost": 3,
      "description": "A blast of cold air erupts from your hands in a cone.\n      Difficulty: Roll a ranged attack against each opponent's Physical Defense target in a\n      60-foot cone. If the target has any cybernetics, roll a die. On a 1, 2, or 3, the cybernetic\n      device fails. This can also be used to decrease the ambient temperature of a small to\n      medium room by 30 degrees Fahrenheit.\n      Damage: Cold, Serious Wounds.\n      Activation Time: 1 Action\n      Range: Long\n      Duration: Immediate\n      Points: 3"
    }
  ],
  "Biocraft": [
    {
      "group": "Nano-Healing",
      "tier": 1,
      "name": "Cellular Patch",
      "base": true,
      "cost": 1,
      "description": "A person you touch regains 1 Minor Wound slot.\n      Difficulty: Automatic\n      Activation Time: 1 Action\n      Range: Touch\n      Duration: Immediate\n      Points: 1"
    },
    {
      "group": "Nano-Healing",
      "tier": 2,
      "name": "Trauma Cleanse",
      "base": false,
      "cost": 2,
      "description": "A person you touch regains 2 Minor Wounds slots, or removes one condition caused by\n      a serious wound.\n      Difficulty: Automatic\n      Activation Time: 1 Action\n      Range: Touch\n      Duration: Immediate\n      Points: 2"
    },
    {
      "group": "Nano-Healing",
      "tier": 3,
      "name": "Deep Tissue Regen",
      "base": false,
      "cost": 3,
      "description": "A person you touch regains 3 Minor Wounds slots, or removes one condition caused by\n      a serious or critical wound.\n      Difficulty: Automatic\n      Activation Time: 1 Action\n      Range: Touch\n      Duration: Immediate\n      Points: 3"
    },
    {
      "group": "Field Stabilization",
      "tier": 1,
      "name": "Stabilize",
      "base": false,
      "cost": 1,
      "description": "Prevent someone near you that has the Lethal Condition from dying. The recipient\n      stabilizes but is unconscious.\n      Difficulty: Automatic\n      Activation Time: 1 Reaction\n      Range: Short\n      Duration: Immediate\n      Points: 1"
    },
    {
      "group": "Field Stabilization",
      "tier": 2,
      "name": "Emergency Pulse",
      "base": false,
      "cost": 2,
      "description": "A person within range regains 1 Minor Wound slot. A person with the Lethal Condition,\n      but not deceased, becomes stabilized. They may not rejoin the fight without further\n      treatment.\n      Difficulty: Automatic\n      Activation Time: 1 Action\n      Range: Short\n      Duration: Immediate\n      Points: 2"
    },
    {
      "group": "Field Stabilization",
      "tier": 3,
      "name": "Battlefield Surge",
      "base": false,
      "cost": 3,
      "description": "Up to 3 people within range each regain 1 Minor Wound slots. A person with the Lethal\n      Condition, but not deceased, becomes stabilized. Roll a d6 and on a 1, they may rejoin\n      the action.\n      Difficulty: Automatic\n      Activation Time: 1 Action\n      Range: Medium\n      Duration: Immediate\n      Points: 3"
    },
    {
      "group": "Cybernetic Repair",
      "tier": 1,
      "name": "Hard Reboot",
      "base": false,
      "cost": 1,
      "description": "Touch to restore the use of a failed cybernetic device.\n      Difficulty: Normal (2 successes)\n      Activation Time: Reaction\n      Range: Touch\n      Duration: Immediate\n      Points: 1"
    },
    {
      "group": "Cybernetic Repair",
      "tier": 2,
      "name": "Remote Diagnostics",
      "base": false,
      "cost": 2,
      "description": "Remote repair of a failed/damaged cybernetic device.\n      Difficulty: Normal (2 successes)\n      Activation Time: 1 Action\n      Range: Short\n      Duration: Immediate\n      Points: 2"
    },
    {
      "group": "Cybernetic Repair",
      "tier": 3,
      "name": "Performance Spike",
      "base": false,
      "cost": 3,
      "description": "Temporarily increase the performance of a cybernetic device by +1 die.\n      Difficulty: Hard (3 successes)\n      Concentration\n      Activation Time: 1 Action\n      Range: Medium\n      Duration: 5 Minutes\n      Points: 3"
    },
    {
      "group": "Echo Tracking",
      "tier": 1,
      "name": "Energy Signature Detection",
      "base": false,
      "cost": 1,
      "description": "You sense the lingering heat, radiation, or bioelectric fields of a living or mechanical\n      target. You can determine their exact location if they are within Long range, or the\n      direction they traveled if beyond that range.\n      Difficulty: Normal (2 successes)\n      Concentration\n      Activation Time: 1 Action\n      Range: Extreme\n      Duration: 10 minutes\n      Points: 1"
    },
    {
      "group": "Echo Tracking",
      "tier": 2,
      "name": "Quantum Anchor Marking",
      "base": false,
      "cost": 2,
      "description": "If you have previously interacted with the target (via touch, observation, or scanning\n      within the past 24 hours), you can leave a quantum anchor. For the next 8 hours, you\n      can detect their location within 100 miles if they remain within the same planetary body\n      or system.\n      Difficulty: Normal (2 successes)\n      Concentration\n      Activation Time: 1 minute\n      Range: 100 miles\n      Duration: 8 hours\n      Points: 2"
    },
    {
      "group": "Echo Tracking",
      "tier": 3,
      "name": "Echo Scan",
      "base": false,
      "cost": 3,
      "description": "By manipulating chronotronic particles, you can \"rewind\" a location, witnessing\n      a phantom image of the past actions taken in a 30-foot radius over the last 12 hours.\n      This function is imprecise for living beings but extremely effective for tracking objects.\n      Difficulty: Hard (3 successes)\n      Concentration\n      Activation Time: 10 minutes\n      Range: 1000 miles\n      Duration: 12 hours\n      Points: 3"
    },
    {
      "group": "Techno-mend",
      "tier": 1,
      "name": "Circuit Scan",
      "base": false,
      "cost": 1,
      "description": "You perform a rapid scan of a machine, drone, AI, or cybernetic implant. Faults,\n      damage, or corrupted subsystems are highlighted, allowing targeted repairs. Grants +2\n      dice to subsequent repair or healing checks made on the scanned system.\n      Difficulty: Automatic\n      Concentration\n      Activation Time: 1 Action\n      Range: Touch\n      Duration: 5 Minutes\n      Points: 1"
    },
    {
      "group": "Techno-mend",
      "tier": 2,
      "name": "Code Restore",
      "base": false,
      "cost": 2,
      "description": "You stabilize a malfunctioning AI or restore corrupted cybernetic data. Lost protocols,\n      memory files, or operating sequences are pieced back together, returning partial\n      functionality and clarity. This restores system and clears one corrupted status effect.\n      Difficulty: set by GM.\n      Concentration\n      Activation Time: 1 Action\n      Range: Touch\n      Duration: Immediate\n      Points: 2"
    },
    {
      "group": "Techno-mend",
      "tier": 3,
      "name": "Reboot Protocol",
      "base": false,
      "cost": 3,
      "description": "You reanimate a disabled machine, drone, or synthetic being. Severed power conduits\n      are reignited, processors rebooted, and corrupted code purged. The subject is restored\n      to 50% of its maximum System Integrity and becomes fully operational. However,\n      lingering flaws or instability may remain at the GM’s discretion.\n      Difficulty: set by GM.\n      Concentration\n      Activation Time: 1 minute\n      Range: Touch\n      Duration: Permanent (until destroyed again)\n      Points: 3"
    },
    {
      "group": "Biometric Protocol",
      "tier": 1,
      "name": "Health Monitoring",
      "base": false,
      "cost": 1,
      "description": "You project a diagnostic overlay over a target, scanning for trauma, disease, toxins, or\n      hidden conditions. This reveals health status in real time and grants +2 dice to any\n      medical or healing checks made to treat the scanned target.\n      Difficulty: Automatic\n      Concentration\n      Activation Time: 1 Action\n      Range: Short\n      Duration: 10 Minutes\n      Points: 1"
    },
    {
      "group": "Biometric Protocol",
      "tier": 2,
      "name": "Condition Repair",
      "base": false,
      "cost": 2,
      "description": "Nanites purge toxins and restore damaged biological systems. You deploy corrective\n      nanites to repair cellular damage and stabilize vital functions. The target is cured of one\n      persistent harmful condition, such as blindness, deafness, poison, radiation sickness,\n      or disease.\n      Difficulty: Normal (2 Successes)\n      Activation Time: 1 Action\n      Range: Touch\n      Duration: Immediate\n      Points: 2"
    },
    {
      "group": "Biometric Protocol",
      "tier": 3,
      "name": "Area Decontamination",
      "base": false,
      "cost": 3,
      "description": "You generate a cleansing field that neutralizes pathogens, toxins, and radiation in a 30-\n      foot radius. Contaminants are broken down, and allies inside the zone gain resistance\n      against re-exposure for 1 hour. Particularly severe or exotic threats may require\n      additional successes.\n      Difficulty: Hard (3 Successes)\n      Concentration\n      Activation Time: 1 minute\n      Range: Short\n      Duration: Permanent (1 hour resistance)\n      Points: 3"
    },
    {
      "group": "Augment Protocol",
      "tier": 1,
      "name": "Guidance",
      "base": false,
      "cost": 1,
      "description": "You heighten a target’s focus or physical precision, giving them a temporary boost to\n      performance. The target gains +1 die on their next skill check.\n      Difficulty: Automatic\n      Activation Time: 1 Action\n      Range: Short\n      Duration: 1 Minute\n      Points: 1"
    },
    {
      "group": "Augment Protocol",
      "tier": 2,
      "name": "Resistance",
      "base": false,
      "cost": 2,
      "description": "You reinforce an ally’s body with protective nanites and shielding. Choose one damage\n      type: Poison, Radiation, Electricity, or Force. The target gains +2 dice when resisting\n      that damage type.\n      Difficulty: Automatic\n      Activation Time: 1 Action\n      Range: Short\n      Duration: 10 Minutes\n      Points: 2"
    },
    {
      "group": "Augment Protocol",
      "tier": 3,
      "name": "Aid",
      "base": false,
      "cost": 3,
      "description": "You bolster allies’ vitality with a surge of technomantic resilience. Up to three targets\n      each gain 1 temporary Minor Wound slot, which disappears when filled or after the\n      duration ends.\n      Difficulty: Automatic\n      Activation Time: 1 Action\n      Range: Short\n      Duration: 1 Hour\n      Points: 3"
    },
    {
      "group": "Neural Stabilization",
      "tier": 1,
      "name": "Synapse Soothe",
      "base": false,
      "cost": 1,
      "description": "Quell minor neural shocks or disorientation; single target gains +1 die on Mental\n      Defense checks for 10 minutes.\n      Difficulty: Automatic\n      Activation Time: 1 Action\n      Range: Short\n      Duration: 10 Minutes\n      Points: 1"
    },
    {
      "group": "Neural Stabilization",
      "tier": 2,
      "name": "Cognitive Reset",
      "base": false,
      "cost": 2,
      "description": "Repair moderate brain trauma or psionic backlash; cure one mental condition\n      (confusion, panic, stun). Target gains +2 dice on Mental Defense rolls.\n      Difficulty: Automatic\n      Activation Time: 1 Action\n      Range: Short\n      Duration: 10 Minutes\n      Points: 2"
    },
    {
      "group": "Neural Stabilization",
      "tier": 3,
      "name": "Mind Fortress",
      "base": false,
      "cost": 3,
      "description": "Shield up to 3 allies; cure mental effects (panic, fear, confusion) and grant +2 dice to\n      Mental Defense for 1 hour.\n      Difficulty: Automatic\n      Activation Time: 1 Action\n      Range: Short\n      Duration: 1 Hour\n      Points: 3"
    }
  ],
  "Holocraft": [
    {
      "group": "Holographic Projections",
      "tier": 1,
      "name": "Static Image",
      "base": true,
      "cost": 1,
      "description": "You create an image of an object such as a chair, vase of flower, or a computer console.\n      It must be no larger than a 5-foot cube. The image can't create sound, light, smell, or\n      any other sensory effect. Physical interaction with the image reveals it to be an illusion,\n      because things can pass through it.\n      Difficulty: If there is a reason for an opponent to disbelieve the projection, roll against\n      the opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 Action\n      Range: Short\n      Duration: 1 minute\n      Points: 1"
    },
    {
      "group": "Holographic Projections",
      "tier": 2,
      "name": "Visual Construct",
      "base": false,
      "cost": 2,
      "description": "You create the image of an object, a creature, or some other visible phenomenon that is\n      no larger than a 15-foot cube. The image is purely visual; it isn't accompanied by sound,\n      smell, or other sensory effects.\n      Difficulty: If there is a reason for an opponent to disbelieve the projection, roll against\n      the opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 Action\n      Range: Medium\n      Duration: 5 minutes\n      Points: 2"
    },
    {
      "group": "Holographic Projections",
      "tier": 3,
      "name": "Immersive Projection",
      "base": false,
      "cost": 3,
      "description": "You create the image of an object, a creature, or some other visible phenomenon that is\n      no larger than a 20-foot cube. It seems completely real, including sounds or smells\n      insufficient to cause damage.\n      Difficulty: If there is a reason for an opponent to disbelieve the projection, roll against\n      the opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 Action\n      Range: Long\n      Duration: 10 minutes\n      Points: 3"
    },
    {
      "group": "Sensory Overload",
      "tier": 1,
      "name": "Disruptive Echo",
      "base": false,
      "cost": 1,
      "description": "Targeted individual is blinded or deafened.\n      Difficulty: Roll against the opponent's Mental Defense target. Roll again each round to\n      continue the effect.\n      Activation Time: 1 Action\n      Range: Sort\n      Duration: 1 minute\n      Points: 1"
    },
    {
      "group": "Sensory Overload",
      "tier": 2,
      "name": "Multi-FlashJam",
      "base": false,
      "cost": 2,
      "description": "Target up to 3 individual who are blinded and deafened.\n      Difficulty: Roll against the opponent's Mental Defense target. Roll again each round to\n      continue effect.\n      Activation Time: 1 Action\n      Range: Medium\n      Duration: 1 minute\n      Points: 2"
    },
    {
      "group": "Sensory Overload",
      "tier": 3,
      "name": "Neural Storm",
      "base": false,
      "cost": 3,
      "description": "Targeted up to 6 individuals who are blinded, deafened, and incapacitated.\n      Difficulty: Roll against the opponent's Mental Defense target. Roll again each round to\n      continue effect.\n      Activation Time: 1 Action\n      Range: Medium\n      Duration: 1 minute\n      Points: 3"
    },
    {
      "group": "Light Manipulation",
      "tier": 1,
      "name": "Ember & Eclipse",
      "base": false,
      "cost": 1,
      "description": "You touch one object that is no larger than 3 feet in any dimension. The object sheds\n      light/darkness in a 10-foot radius. The light can be colored as you like.\n      Difficulty: Automatic\n      Activation Time: 1 Action\n      Range: Touch\n      Duration: 10 minutes\n      Points: 1"
    },
    {
      "group": "Light Manipulation",
      "tier": 2,
      "name": "Beacon & Shroud",
      "base": false,
      "cost": 2,
      "description": "A 20-foot-radius sphere of light/darkness spreads out from a point you choose within\n      range. The light can be colored as you like. If you chose a point on an object you are\n      holding or one that isn't being worn or carried, the light shines from the object and\n      moves with it.\n      Difficulty: Automatic\n      Activation Time: 1 Action\n      Range: Short\n      Duration: 1 hour\n      Points: 2"
    },
    {
      "group": "Light Manipulation",
      "tier": 3,
      "name": "Radiance & Void",
      "base": false,
      "cost": 3,
      "description": "A 60-foot-radius sphere of light/darkness spreads out from a point you choose within\n      range. The light can be colored as you like. If you chose a point on an object you are\n      holding or one that isn't being worn or carried, the light shines from the object and\n      moves with it.\n      Difficulty: Automatic\n      Activation Time: 1 Action\n      Range: Medium\n      Duration: 10 hours\n      Points: 3"
    },
    {
      "group": "Sound Mimicry",
      "tier": 1,
      "name": "Echo Whispers",
      "base": false,
      "cost": 1,
      "description": "You create a sound its volume of a whisper. It can be your voice, someone else's voice.\n      Difficulty: Automatic\n      Concentration\n      Activation Time: 1 Action\n      Range: Short\n      Duration: 1 minute\n      Points: 1"
    },
    {
      "group": "Sound Mimicry",
      "tier": 2,
      "name": "Sonic Veil",
      "base": false,
      "cost": 2,
      "description": "You create a sound its volume can range from a whisper to a scream. It can be your\n      voice, someone else's voice, a lion's roar, a beating of drums, or any other sound you\n      choose.\n      Difficulty: Automatic\n      Concentration\n      Activation Time: 1 Action\n      Range: Medium\n      Duration: 5 minutes\n      Points: 2"
    },
    {
      "group": "Sound Mimicry",
      "tier": 3,
      "name": "Auditory Mirage",
      "base": false,
      "cost": 3,
      "description": "You create a sound its volume can range from a whisper to a jet engine. It can be your\n      voice, someone else's voice, a heavy metal band, a starship engine, or any other sound\n      you choose.\n      Difficulty: Automatic\n      Concentration\n      Activation Time: 1 Action\n      Range: Extreme\n      Duration: 10 minutes\n      Points: 3"
    },
    {
      "group": "Silence",
      "tier": 1,
      "name": "Mute Zone",
      "base": false,
      "cost": 1,
      "description": "No sound can be created within or pass through a 20-foot-radius sphere centered on a\n     point you choose within range. Any creature or object entirely inside the sphere is\n     immune to thunder damage, and creatures are deafened while entirely inside it.\n     Difficulty: Automatic\n     Activation Time: 1 Action\n     Range: Short\n     Duration: 5 minutes\n     Points: 1"
    },
    {
      "group": "Silence",
      "tier": 2,
      "name": "Deadspace Field",
      "base": false,
      "cost": 2,
      "description": "No sound can be created within or pass through a 120-foot-radius sphere centered on\n     a point you choose within range. Any creature or object entirely inside the sphere is\n     immune to thunder damage, and creatures are deafened while entirely inside it.\n     Difficulty: Automatic\n     Activation Time: 1 Action\n     Range: Medium\n     Duration: 10 minutes\n     Points: 2"
    },
    {
      "group": "Silence",
      "tier": 3,
      "name": "Void Dome",
      "base": false,
      "cost": 3,
      "description": "No sound can be created within or pass through a 600-foot-radius sphere centered on\n     a point you choose within range. Any creature or object entirely inside the sphere is\n     immune to thunder damage, and creatures are deafened while entirely inside it.\n     Difficulty: Automatic\n     Activation Time: 1 Action\n     Range: Long\n     Duration: 1 hour\n     Points: 3"
    },
    {
      "group": "Illusionary Environment",
      "tier": 1,
      "name": "Ambient Shift",
      "base": false,
      "cost": 1,
      "description": "You alter the perceived appearance of an entire room or designated space within a 30-\n      foot radius.\n      Difficulty: If there is a reason for an opponent to disbelieve the projection, roll against\n      the opponent's Mental Defense target.\n      Concentration\n      Activation Time: 5 minutes\n      Range: Short\n      Duration: 30 minutes\n      Points: 1"
    },
    {
      "group": "Illusionary Environment",
      "tier": 2,
      "name": "Environmental Mask",
      "base": false,
      "cost": 2,
      "description": "You alter the perceived appearance of an entire space within a 120-foot radius.\n      Difficulty: If there is a reason for an opponent to disbelieve the projection, roll against\n      the opponent's Mental Defense target.\n      Concentration\n      Activation Time: 10 minutes\n      Range: Medium\n      Duration: 2 hour s\n      Points: 2"
    },
    {
      "group": "Illusionary Environment",
      "tier": 3,
      "name": "Reality Facade",
      "base": false,
      "cost": 3,
      "description": "You alter the perceived appearance of an entire space within a 600-foot radius.\n      Difficulty: If there is a reason for an opponent to disbelieve the projection, roll against\n      the opponent's Mental Defense target.\n      Concentration\n      Activation Time: 30 minutes\n      Range: Extreme\n      Duration: 12 hours\n      Points: 3"
    },
    {
      "group": "Mind Cloaking",
      "tier": 1,
      "name": "Blur Veil",
      "base": false,
      "cost": 1,
      "description": "Your body becomes blurred, shifting and wavering to all who can see you. For the\n      duration, caster has +1 defense die, and +1 die to any Stealth checks.\n      Difficulty: Automatic\n      Concentration\n      Activation Time: 1 Action\n      Range: Self\n      Duration: 1 minute\n      Points: 1"
    },
    {
      "group": "Mind Cloaking",
      "tier": 2,
      "name": "Phantom Shroud",
      "base": false,
      "cost": 2,
      "description": "You become invisible and silent. Anything you are wearing or carrying is invisible if it is\n      on your person. Caster gets +2 dice on Stealth checks.\n      Difficulty: Roll against the opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 Action\n      Range: Self\n      Duration: 10 minutes\n      Points: 2"
    },
    {
      "group": "Mind Cloaking",
      "tier": 3,
      "name": "Ghost Field",
      "base": false,
      "cost": 3,
      "description": "You and a group of up to 5 others become invisible and silent. Anything you or your\n      companions are wearing or carrying is invisible if it is on their person. Caster and party\n      get +2 dice on Stealth checks.\n      Difficulty: Roll against the opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 Action\n      Range: Close\n      Duration: 30 minutes\n      Points: 3"
    },
    {
      "group": "Disguise Field",
      "tier": 1,
      "name": "Visual Overlay",
      "base": false,
      "cost": 1,
      "description": "Alter your appearance, including clothing and carried belongings. You may appear up\n      to 1 foot taller or shorter and change your build and features but must retain the same\n      basic body shape and limbs. The illusion lasts until dismissed and does not withstand\n      physical inspection.\n      Difficulty: If there is a reason for a person to disbelieve the deception, roll against the\n      opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 Action\n      Range: Self\n      Duration: 10 minutes\n      Points: 1"
    },
    {
      "group": "Disguise Field",
      "tier": 2,
      "name": "Group Recast",
      "base": false,
      "cost": 2,
      "description": "Change the appearance of yourself and up to 2 other creatures within range, disguising\n      their bodies, clothing, and carried equipment. Each target may appear up to 1 foot taller\n      or shorter and have a different build and features but must retain the same basic body\n      shape and limbs. The illusion does not withstand physical inspection.\n      Difficulty: If there is a reason for a person to disbelieve the deception, roll against the\n      opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 Action\n      Range: Short\n      Duration: 1 hour\n      Points: 2"
    },
    {
      "group": "Disguise Field",
      "tier": 3,
      "name": "Mass Recast",
      "base": false,
      "cost": 3,
      "description": "Change the appearance of up to 6 creatures within range, disguising their bodies,\n      clothing, and equipment. Each target may appear up to 1 foot taller or shorter and have\n      a different build and features but must retain the same basic body shape and limbs.\n      The illusion does not withstand physical inspection and lasts until dismissed or duration\n      ends.\n      Difficulty: If there is a reason for a person to disbelieve the deception, roll against the\n      opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 Action\n      Range: Short\n      Duration: 8 hours\n      Points: 3"
    },
    {
      "group": "Decoy Projection",
      "tier": 1,
      "name": "Mirror Image",
      "base": false,
      "cost": 1,
      "description": "Create three illusory duplicates that move with you and mimic your actions. When\n      targeted by a melee or ranged attack, roll 1d6. On 1–3, the attack destroys one\n      duplicate; on 4–6, defend normally. The power ends when all duplicates are destroyed\n      or you dismiss them.\n      Difficulty: Automatic\n      Concentration\n      Activation Time: 1 Action\n      Range: Self\n      Duration: 1 minute\n      Points: 1"
    },
    {
      "group": "Decoy Projection",
      "tier": 2,
      "name": "Project Image",
      "base": false,
      "cost": 2,
      "description": "You create an illusory copy of yourself that lasts for the duration. The copy can appear\n      at any location within range that you have seen before, regardless of intervening\n      obstacles. The illusion looks and sounds like you but is intangible. If the illusion takes\n      any damage, it disappears, and the evocation ends. You can use an action to move this\n      illusion up to twice your speed, and make it gesture, speak, and behave in whatever\n      way you choose. It mimics your mannerisms perfectly. You can see through its eyes and\n      hear through its ears as if you were in its space. Physical interaction with the image\n      reveals it to be an illusion, because things can pass through it.\n      Difficulty: If there is a reason for a person to disbelieve the deception, roll against the\n      opponent's Mental Defense target.\n      Concentration\n      Activation Time: 1 Action\n      Range: Extreme+\n      Duration: 10 minutes\n      Points: 2"
    },
    {
      "group": "Decoy Projection",
      "tier": 3,
      "name": "Simulacrum",
      "base": false,
      "cost": 3,
      "description": "You create a lifelike duplicate of a living creature using advanced nanotech fabrication,\n      imprinting, and holographic scaffolding. The simulacrum is composed of semi-solid\n      hard-light projections and adaptive nanostructures that mimic flesh, voice, and\n      mannerisms with near-perfect accuracy. It possesses limited intelligence and\n      autonomy, following simple commands and capable of basic interactions. It has a single\n      Wound slot. The simulacrum lasts until it takes a second Wound, or the duration ends,\n      at which point it disintegrates.\n      Difficulty: If there is a reason for a person to disbelieve the deception, roll against the\n      opponent's Mental Defense target.\n      Concentration\n      Activation Time: 10 minutes\n      Range: Self or Touch\n      Duration: 8 hours\n      Points: 3"
    },
    {
      "group": "Ocular Enhancement",
      "tier": 1,
      "name": "True Sight",
      "base": false,
      "cost": 1,
      "description": "This gives the Technomage the ability to see in the dark. This also add +2 dice to\n      checks for detecting invisibility and illusions.\n      Difficulty: Automatic\n      Concentration\n      Activation Time: 1 Action\n      Range: Self\n      Duration: 10 minutes\n      Points: 1"
    },
    {
      "group": "Ocular Enhancement",
      "tier": 2,
      "name": "Holo-Eye",
      "base": false,
      "cost": 2,
      "description": "An invisible audio/visual probe in a location you are familiar with (a place you have\n      visited or seen before) or an obvious but unfamiliar spot (behind a door, around a\n      corner, or inside a sealed compartment). The Technomage perceives through the\n      sensor as if present at its location. It cannot be physically targeted, hacked, or disabled\n      except by powers that specifically detect or disrupt energy constructs. A person\n      capable of detecting invisible energy fields (True Sight, specialized sensors, or\n      advanced optics) perceives the sensor as a faint, fist-sized orb of shifting light.\n      Difficulty: Automatic\n      Concentration\n      Activation Time: 1 Action\n      Range: Extreme\n      Duration: 10 minutes\n      Points: 2"
    },
    {
      "group": "Ocular Enhancement",
      "tier": 3,
      "name": "Omnisight Node",
      "base": false,
      "cost": 3,
      "description": "Deploy an invisible sensor drone to scout and feedback audio/visual data. The probe\n      hovers freely and transmits a direct visual feed to your mind, providing normal sight and\n      enhanced low-light vision out to 30 feet. The probe perceives in all directions\n      simultaneously. As an Action, the drone can be repositioned up to 30 feet in any\n      direction. The probe can travel any distance from you within the same environment.\n      Solid physical obstacles block its movement, but it can slip through gaps as narrow as 1\n      inch (such as ventilation shafts, conduits, or cracks in bulkheads). A person capable of\n      detecting invisible energy fields (True Sight, specialized sensors, or advanced optics)\n      perceives the sensor as a faint distortion in the air.\n      Difficulty: Automatic\n      Concentration\n      Activation Time: 1 Action\n      Range: Short (but can move away)\n      Duration: 1 hour\n      Points: 3"
    },
    {
      "group": "Programmable Illusions",
      "tier": 1,
      "name": "Sentinel Ping",
      "base": false,
      "cost": 1,
      "description": "Establish a simple intrusion alert over a defined space. You ward a door, window, or area\n      up to a 20-foot cube. Anything larger than a small animal that enters triggers the alarm,\n      unless specifically exempted. Choose the alert type:\n            Mental: A silent ping in your mind (within 1 mile), which wakes you if asleep.\n            Audible: A loud chime audible within 60 feet for 10 seconds.\n      Difficulty: Automatic\n      Concentration\n      Activation Time: 1 Action\n      Range: Casting (Short), Alert (Extreme)\n      Duration: 8 hours\n      Points: 1"
    },
    {
      "group": "Programmable Illusions",
      "tier": 2,
      "name": "Audionode",
      "base": false,
      "cost": 2,
      "description": "Imprint an object with a prerecorded message that plays under specific conditions. You\n      encode a message of 25 words or less into an object within range. Define a trigger such\n      as a sound, phrase, or visual event within 30 feet that causes the object to broadcast\n      the message in your voice. If the object has a mouth-like feature, the words appear to\n      issue from it. The sigil can be set to trigger once and expire or repeat whenever\n      conditions are met for up to 30 days.\n      Difficulty: Automatic\n      Activation Time: 1 minute\n      Range: Short\n      Duration: 30 days\n      Points: 2"
    },
    {
      "group": "Programmable Illusions",
      "tier": 3,
      "name": "Sigil Trap",
      "base": false,
      "cost": 3,
      "description": "Embed a hidden energy glyph that unleashes a stored effect when triggered. You\n      inscribe an almost-invisible sigil onto a surface or object up to 5 feet across. It remains\n      dormant until its trigger condition is met—touch, movement, proximity, or other\n      specified actions. Authorized users can be excluded with a passphrase. If the surface\n      or object is moved more than 10 feet from its inscribed location, the sigil dissipates.\n      Advanced detection (True Sight, scanners, or advanced optics) reveals the sigil as faint\n      energy patterns. When creating the sigil, choose one effect:\n            Detonation: The sigil erupts in a 20-foot blast, dealing 3 electrical\n            Wounds (Saving Throw 3 to avoid).\n            Stored Cast: You embed a prepared evocation (no concentration required). It\n            activates automatically when triggered, targeting as originally defined.\n      Difficulty: Automatic\n      Activation Time: 1 minute\n      Range: Short\n      Duration: 30 days\n      Points: 3"
    },
    {
      "group": "Digital Phantoms",
      "tier": 1,
      "name": "False Feed",
      "base": false,
      "cost": 1,
      "description": "You distort a single surveillance system (camera, drone, or sensor) within range, making\n      it perceive altered imagery such as an empty hallway, a false recording, or harmless\n      movement.\n      Difficulty: set by GM\n      Concentration\n      Activation Time: 1 Action\n      Range: Short\n      Duration: 1 minute\n      Points: 1"
    },
    {
      "group": "Digital Phantoms",
      "tier": 2,
      "name": "Phantom Signal",
      "base": false,
      "cost": 2,
      "description": "You generate complex false inputs to confuse a robotic unit or AI. This may cause it to\n      misidentify you, chase a decoy target, or ignore you entirely. You may affect one system\n      or drone at a time.\n      Difficulty: set by GM\n      Concentration\n      Activation Time: 1 Action\n      Range: Medium\n      Duration: 10 minutes\n      Points: 2"
    },
    {
      "group": "Digital Phantoms",
      "tier": 3,
      "name": "Ghost Fleet",
      "base": false,
      "cost": 3,
      "description": "You broadcast layered illusions across multiple detection systems, creating false heat\n      signatures, radar contacts, weapon locks, or phantom units. Up to 5 devices, drones, or\n      systems are misled simultaneously.\n      Difficulty: set by GM\n      Concentration\n      Activation Time: 1 Action\n      Range: Extreme\n      Duration: 30 minutes\n      Points: 3"
    }
  ]
};

JTTA.backgrounds.push({name:"Psion",xfactor:true,description:"Trained in the hidden arts of the mind.",skills:["Academics","Influence","Investigation","Perception"],item:"GM-approved item"},{name:"Technomage",xfactor:true,description:"Initiated into a secretive order blending science and mysticism.",skills:["Academics","Investigation","Technology","Finesse","Stealth"],item:"GM-approved item"});
