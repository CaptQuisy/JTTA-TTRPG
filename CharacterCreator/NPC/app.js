// JTTA NPC Generator — application logic

const $ = id => document.getElementById(id), pick = a => a[Math.floor(Math.random() * a.length)], roll = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
        
// NAME GENERATION AND SELECTOR INITIALIZATION
function generateName(gender, eraIndex) {
            const cultures = Object.keys(namePools);
            const selected = $('culture').value;
            const culture = selected === 'auto' ? cultures[pick(eraCultures[eraIndex])] :
                selected === 'global' ? pick(cultures) : selected;
            const pool = namePools[culture];
            const given = pick(pool[gender]);
            let family = pick(pool.family);
            if (gender === 'Female' && culture === 'Russian') family += 'a';
            if (gender === 'Female' && culture === 'Polish' && family.endsWith('ski')) family = family.slice(0,-1) + 'a';
            return ['Chinese','Japanese','Korean','Vietnamese'].includes(culture) ? family + ' ' + given : given + ' ' + family;
        }
        Object.keys(namePools).forEach(c => $('culture').add(new Option(c, c)));
        $('era').add(new Option('Random era', 'random'));
        data.forEach((d, i) => $('era').add(new Option(d[0], i)));
        $('era').value = '7';
        // OCCUPATION MAPPING
        function backgroundFor(role, type) {
            const rules = [
                [/medic|doctor|physician|surgeon|healer|paramedic/i, 'Physician'],
                [/pilot|driver|teamster/i, 'Pilot/Driver'],
                [/scientist|researcher/i, 'Scientist'],
                [/professor|archaeologist|lawyer|analyst|cartographer|cryptographer/i, 'Scholar'],
                [/mechanic|engineer|technician|operator|gunsmith/i, 'Technician'],
                [/police|sheriff|deputy|detective|federal agent/i, 'Law Enforcement'],
                [/pirate|outlaw|gangster|criminal|raider/i, 'Criminal'],
                [/smuggler|bootlegger/i, 'Smuggler'],
                [/bounty hunter/i, 'Bounty Hunter'],
                [/merchant|shopkeeper|trader|businessperson/i, 'Merchant'],
                [/journalist|reporter/i, 'Journalist'],
                [/teacher/i, 'Teacher'],
                [/singer/i, 'Entertainer'],
                [/socialite/i, 'Socialite'],
                [/diplomat|clerk|official/i, 'Official'],
                [/navigator|fisher|spacer/i, 'Sailor'],
                [/explorer|tracker|hunter|survivalist|scout/i, 'Explorer'],
                [/carpenter|blacksmith|printer/i, 'Artisan'],
                [/refugee|scavenger/i, 'Drifter']
            ];
            return rules.find(([r]) => r.test(role))?.[1] || (type === 'Combatant' ? 'Soldier/Mercenary' : type === 'Specialist' ? 'Technician' : 'Laborer');
        }
        // SKILL ALLOCATION
        const skillAttributes = {
  "Academics": [
    "INT"
  ],
  "Athletics": [
    "STR",
    "DEX"
  ],
  "Close Combat": [
    "STR"
  ],
  "Crafting": [
    "DEX",
    "INT"
  ],
  "Finesse": [
    "DEX"
  ],
  "Influence": [
    "PRS",
    "STR"
  ],
  "Investigation": [
    "INT"
  ],
  "Medicine": [
    "INT"
  ],
  "Perception": [
    "ACT"
  ],
  "Performance": [
    "PRS"
  ],
  "Ranged Combat": [
    "DEX"
  ],
  "Stealth": [
    "DEX"
  ],
  "Survival": [
    "ACT",
    "INT"
  ],
  "Technology": [
    "INT"
  ],
  "Vehicle": [
    "DEX",
    "INT"
  ]
};
const attributeOrder = ["STR", "DEX", "RES", "INT", "ACT", "PRS"];
function baseSkillPool(name, level, attributes) {
    return skillAttributes[name].map(attr => `${attr} ${level + attributes[attributeOrder.indexOf(attr)]}d6`).join(" / ");
}

        function buildSkills(bg, t) {
            const ranks = Object.fromEntries(basic.map(k => [k, 1])), spent = {};
            const pool = backgrounds[bg];
            for (let i = 0; i < 3; i++) {
                const k = pick(pool.filter(k => (spent[k] || 0) < 2));
                spent[k] = (spent[k] || 0) + 1;
                ranks[k]++;
            }
            for (let i = 0; i < 7; i++) {
                const available = basic.filter(k => ranks[k] < 5);
                const favored = pool.filter(k => ranks[k] < 5);
                const k = pick(t >= 2 && favored.length && Math.random() < 0.75 ? favored : available);
                ranks[k]++;
            }
            return Object.entries(ranks);
        }
        // Select distinct inventory items without replacement.
        function sampleItems(items, count) {
            const pool = [...new Set(items)];
            const result = [];
            while (pool.length && result.length < count) {
                result.push(pool.splice(roll(0, pool.length - 1), 1)[0]);
            }
            return result;
        }
        // EDGE POINT ALLOCATION
        function buildTraits(mode, allocation) {
            if (mode === 'random') mode = pick(['0', '1', '2', 'major']);
            const hindrances = [];
            const levels = mode === 'major' ? [2] : mode === '2' ? [1, 1] : mode === '1' ? [1] : [];
            for (const level of levels) {
                const choices = Object.keys(hindranceRules).filter(name =>
                    !hindrances.some(h => h.name === name) &&
                    !(level === 2 && name === 'Fragile Physique'));
                hindrances.push({ name: pick(choices), level });
            }
            const points = allocation === 'none' ? 0 : 1 + levels.reduce((a, b) => a + b, 0);
            const edges = [];
            for (let i = 0; i < points; i++) {
                const upgrades = edges.filter(e => e.level === 1);
                const upgrade = upgrades.length && (allocation === 'upgrade' ||
                    (allocation === 'random' && Math.random() < 0.5));
                if (upgrade) {
                    pick(upgrades).level = 2;
                } else {
                    const choices = Object.keys(edgeRules).filter(name => !edges.some(e => e.name === name));
                    edges.push({ name: pick(choices), level: 1 });
                }
            }
            return { edges, hindrances, points };
        }
        // OPPONENT RATINGS AND FULL CHARACTER ADVANCEMENT
        function opponentRatings(role, type, rank, attributes, gear) {
            const profile = opponentProfiles.find(([pattern]) => pattern.test(role));
            const base = profile ? profile[2] : defaultOpponentProfiles[type];
            const delta = rank - 1;
            const clamp = (v, min) => Math.max(min, Math.min(5, v));
            const armed = gear.some(g => /rifle|musket|pistol|gun|carbine|revolver|bow|crossbow|sling/i.test(g));
            const combat = type === 'Combatant';
            const ratings = base.map((v, i) => {
                // Professional rank improves professional strengths, not unrelated combat skills.
                const change = i < 3 && !combat ? 0 : delta;
                // Rating order: close attack, ranged attack, physical, mental, social.
                const attribute = attributes[[0, 1, 1, 4, 5][i]];
                const attributeModifier = attribute - 2;
                return clamp(v + change + attributeModifier, i < 2 ? 2 : 1);
            });
            if (!armed) ratings[1] = null;
            return { ratings, profile: profile ? profile[1] : type };
        }
        function advanceSkills(skills, background, level) {
            let xp = level - 1;
            const earned = xp;
            const favored = backgrounds[background];
            while (xp > 0) {
                const eligible = skills.filter(s => s[1] < 5 && skillUpgradeCosts[s[1] + 1] <= xp);
                if (!eligible.length) break;
                const preferred = eligible.filter(s => favored.includes(s[0]));
                const chosen = pick(preferred.length ? preferred : eligible);
                xp -= skillUpgradeCosts[chosen[1] + 1];
                chosen[1]++;
            }
            return { earned, spent: earned - xp, remaining: xp };
        }
        // Optional GM-assigned X-Factor abilities; occupational builds remain intact.
        function buildXfactor(a, rank, enabled, required = false) {
            const types = [
                ['Psion', 'ACT', 4, ['Empathy', 'Telekinesis', 'Telepathy']],
                ['Technomage', 'INT', 3, ['Forcecraft', 'Biocraft', 'Holocraft']]
            ];
            const eligible = types.filter(([name]) => enabled[name]);
            const pool = required && !eligible.length ? types : eligible;
            const selected = pool.filter(() => Math.random() < 0.5);
            if (required && !selected.length) selected.push(pick(pool));
            return selected.map(([name, attr, index, names]) => {
                const disciplines = sampleItems(names, roll(1, Math.min(3, 1 + Math.floor((rank + 1) / 2)))).map(d => {
                    const score = roll(1, Math.min(5, rank + 1));
                    const catalog = npcXfactor[d];
                    const powers = catalog.filter(p => p.base);
                    for (let i = 1; i < score; i++) {
                        const choices = catalog.filter(p => !powers.includes(p) && catalog.filter(q => q.group === p.group && q.tier < p.tier).every(q => powers.includes(q)));
                        if (choices.length) powers.push(pick(choices));
                    }
                    return {name:d, score, dice:a[index]+score, powers};
                });
                return {name, attr, attribute:a[index], points:a[index]+disciplines.reduce((sum,d)=>sum+d.score,0), disciplines};
            });
        }
        // NPC GENERATION
        function make() {
            const d = $('era').value === 'random' ? pick(data) : data[+$('era').value];
            const requiredXfactor = $('type').value === 'X-Factor';
            const type = requiredXfactor || $('type').value === 'Any' ? pick(['Civilian', 'Specialist', 'Combatant']) : $('type').value;
            const role = pick(split(d[1 + ['Civilian', 'Specialist', 'Combatant'].indexOf(type)]));
            const format = $('format').value;
            const t = $('tier').value === 'Random' ? pick([0,1,1,2,3]) : Number($('tier').value);
            const tier = competenceRanks[t];
            const level = format === 'Full character' ? competenceLevels[t] : 1;
            const gender = $('gender').value === 'Random' ? pick(['Male', 'Female']) : $('gender').value;
            let a = [
                2,
                2,
                2,
                2,
                2,
                2
            ];
            a[type === 'Combatant' ? 1 : type === 'Specialist' ? 3 : 5]++;
            for (let i = 0; i < 3; i++) {
                let x = roll(0, 5), y = roll(0, 5);
                if (x !== y && a[x] > 1 && a[y] < 4) {
                    a[x]--;
                    a[y]++;
                }
            }
            const background = backgroundFor(role, type);
            const skills = buildSkills(background, t);
            const traits = buildTraits($('hindrance').value, $('edgeAllocation').value);
            const advancement = advanceSkills(skills, background, level);
            const n = {
                name: generateName(gender, data.indexOf(d)),
                era: d[0],
                role,
                type,
                tier,
                gender,
                age: roll(19, 65),
                background,
                ...traits,
                a,
                format,
                skills,
                level,
                advancement,
                wounds: [a[2], 2, 1, 1],
                appearance: pick(narrativeTables.appearance),
                personality: pick(narrativeTables.personality),
                motivation: pick(narrativeTables.motivation),
                attitude: pick(narrativeTables.attitude),
                secret: pick(narrativeTables.secret),
                hook: pick(narrativeTables.hook),
                gear: sampleItems(split(d[5]), roll(3, 6))
            };
            if (type === 'Combatant')
                n.gear.unshift(pick(split(d[4])));
            n.gear = [...new Set(n.gear)];
            Object.assign(n, opponentRatings(role, type, t, a, n.gear));
            n.xfactor = buildXfactor(a, t, {Psion:$('psion').checked, Technomage:$('technomage').checked}, requiredXfactor);
            return n;
        }
        // DOM HELPERS
        function el(tag, txt, parent) {
            const e = document.createElement(tag);
            if (txt !== undefined)
                e.textContent = txt;
            if (parent)
                parent.append(e);
            return e;
        }
        function line(p, k, v) {
            const e = el('p', undefined, p);
            el('strong', k + ': ', e);
            el('span', v, e);
        }
        // NPC CARD RENDERING
        function render(n) {
            const p = el('article', undefined, $('results'));
            p.contentEditable = 'true';
            p.spellcheck = false;
            el('div', n.era, p).className = 'tag';
            el('h2', n.name, p);
            el('p', `${n.role} • ${n.tier} • ${n.gender}, ${n.age}`, p).className = 'muted';
            el('h3', 'Character profile', p);
            for (const [k, v] of [['Appearance', n.appearance], ['Personality', n.personality], ['Motivation', n.motivation], ['Initial attitude', n.attitude], ['Secret', n.secret], ['Adventure hook', n.hook]])
                line(p, k, v);
            let left = p, right = p;
            if (n.format !== 'Narrative only') {
                const core = el('div', undefined, p); core.className = 'sheet-core';
                left = el('div', undefined, core); left.className = 'sheet-left';
                right = el('div', undefined, core); right.className = 'sheet-right';
            }
            if (n.format === 'Full character') {
                el('h3', 'Attributes', left);
                line(right, 'Background', n.background);
                line(right, 'Experience Level', n.level);
                line(right, 'Advancement XP', `${n.advancement.spent} spent / ${n.advancement.earned} earned; ${n.advancement.remaining} saved`);
                const s = el('div', undefined, left);
                s.className = 'stats';
                ['STR', 'DEX', 'RES', 'INT', 'ACT', 'PRS'].forEach((k, i) => {
                    const x = el('div', k, s);
                    el('b', n.a[i], x);
                });
                el('h3', 'Skills', right);
                const table = el('table', undefined, right); table.className = 'skill-table';
                const head = el('tr', undefined, el('thead', undefined, table));
                el('th', 'Skill', head); el('th', 'Level', head); el('th', 'Base Dice Pool', head);
                const body = el('tbody', undefined, table);
                for (const skill of n.skills) { const row = el('tr', undefined, body); el('td', skill[0], row); el('td', skill[1], row); el('td', baseSkillPool(skill[0], skill[1], n.a), row); }
                line(right, 'Starting Wealth', 'GM determines');
            }
            if (n.format === 'Fixed-rating opponent') {
                el('h3', 'Fixed opponent ratings', right);
                ['Close Combat Attack', 'Ranged Attack', 'Physical Defense', 'Mental Defense', 'Social Defense'].forEach((k, i) => line(right, k, n.ratings[i] ?? '—'));
                line(right, 'Occupational profile', n.profile);
                line(right, 'Size', 'Normal');
                line(right, 'Speed', 'Average (30 ft)');
                line(right, 'Close Combat weapon', n.gear.find(g => /cutlass|saber|bayonet|club|knife|baton/i.test(g)) || 'Unarmed');
                el('small', 'Conditions adjust player dice pools, not these ratings.', right);
            }
            el('h3', 'Edges & Hindrances', p);
            line(p, 'Edge Points', n.points);
            if (!n.edges.length) line(p, 'Edges', 'None');
            for (const e of n.edges) {
                const rule = edgeRules[e.name];
                line(p, e.name + ' — Level ' + e.level, rule[e.level] + (rule.note ? ' ' + rule.note : ''));
            }
            if (!n.hindrances.length) line(p, 'Hindrances', 'None');
            for (const h of n.hindrances) {
                line(p, h.name + ' — Level ' + h.level, hindranceRules[h.name][h.level]);
            }
            if (n.format !== 'Full character') {
                el('small', 'GM interprets these traits in this format; fixed ratings remain unchanged.', p);
            }
            if (n.format !== 'Narrative only') {
                el('h3', 'Injury Tracker', left);
                const w = el('div', undefined, left);
                w.className = 'wounds';
                ['Minor', 'Serious', 'Critical', 'Lethal'].forEach((k, i) => {
                    const x = el('div', undefined, w);
                    el('div', k, x);
                    for (let j = 0; j < n.wounds[i]; j++) {
                        const c = el('input', undefined, x);
                        c.type = 'checkbox';
                        c.contentEditable = 'false';
                        c.setAttribute('aria-label', k + ' wound ' + (j + 1));
                        c.onchange = () => c.setAttribute('data-mark', c.checked ? 'X' : 'O');
                    }
                });
            }
            el('h3', 'Equipment', p);
            el('p', n.gear.join(', '), p);
            if (n.xfactor.length) {
                el('h3', 'X-Factor', p);
                for (const x of n.xfactor) {
                    el('h4', x.name, p);
                    if (n.format !== 'Narrative only') line(p, 'Power Points', x.points + ' (' + x.attr + ' ' + x.attribute + ' + Discipline scores)');
                    for (const d of x.disciplines) {
                        line(p, 'Discipline', d.name + (n.format === 'Narrative only' ? '' : ' ' + d.score + ' — Dice pool ' + d.dice));
                        for (const power of d.powers) {
                            const label = power.group + ' — ' + power.name + ' (Tier ' + power.tier + (n.format === 'Narrative only' ? '' : ', ' + (power.cost ?? 'see rules') + ' PP') + ')';
                            if (n.format === 'Narrative only') el('p', label, p);
                            else { line(p, label, power.description.replace(/\s+/g, ' ')); }
                        }
                    }
                }
            }
        }
        // BATCH GENERATION
        function generate() {
            $('results').replaceChildren();
            const count = Math.max(1, Math.min(10, Math.floor(Number($('count').value) || 1)));
            $('count').value = count;
            for (let i = 0; i < count; i++)
                render(make());
            $('status').textContent = count + ' NPC' + (count === 1 ? '' : 's') + ' generated. Click any card text to edit.';
        }
        // TEXT EXPORT
        function output() {
            return [...$('results').children].map(a => {
                const c = a.cloneNode(true);
                c.querySelectorAll('input').forEach(x => x.replaceWith(x.getAttribute('data-mark') === 'X' ? '[X]' : '[ ]'));
                c.style.position = "absolute";
                c.style.left = "-10000px";
                document.body.append(c);
                const text = c.innerText;
                c.remove();
                return text;
            }).join('\n\n--------------------\n\n');
        }
        // EVENT HANDLERS
        $('generate').onclick = generate;
        $('copy').onclick = async () => {
            try {
                await navigator.clipboard.writeText(output());
                $('status').textContent = 'Copied NPCs.';
            }
            catch (e) {
                const t = el('textarea', undefined, document.body);
                t.value = output();
                t.select();
                const ok = document.execCommand('copy');
                t.remove();
                $('status').textContent = ok ? 'Copied NPCs.' : 'Copy unavailable; use Export text.';
            }
        };
        $('save').onclick = () => {
            const u = URL.createObjectURL(new Blob([output()], {
                type: 'text/plain'
            }));
            const a = el('a', undefined, document.body);
            a.href = u;
            a.download = 'JTTA_NPCs.txt';
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(u), 1000);
        };
        function updateRankOptions() {
            const previous = $('tier').value;
            $('tier').replaceChildren(new Option('Random', 'Random'));
            competenceRanks.forEach((rank, i) => $('tier').add(new Option(rank, String(i))));
            $('tier').value = previous || 'Random';
            if (!$('tier').value) $('tier').value = 'Random';
        }
        $('format').addEventListener('change', updateRankOptions);
        function updateXfactorHelp() {
            $('xf-help').textContent = $('type').value === 'X-Factor' ? 'Every NPC has X-Factor abilities. Check a type to restrict selection; if neither is checked, either or both may appear.' : 'Each enabled type has a 50% chance per NPC, independently.';
        }
        $('type').addEventListener('change', updateXfactorHelp);
        updateXfactorHelp();
        updateRankOptions();
        generate();

// PRINT FITTING — measure each current card at the actual printable width.
// The same relative typography is used in the measurement and print layouts.
function fitNPCsForPrint() {
    const cards = [...document.querySelectorAll('#results > article')];
    const measure = document.createElement('div');
    measure.id = 'print-measure';
    measure.setAttribute('aria-hidden', 'true');
    document.body.append(measure);
    // beforeprint can run with print media active; keep the probe measurable.
    measure.style.setProperty('display', 'block', 'important');
    const maxHeight = 10.05 * 96;
    try {
        for (const card of cards) {
            const clone = card.cloneNode(true);
            measure.replaceChildren(clone);
            let size = 10;
            const fits = () => {
                clone.style.setProperty('--npc-print-font', size + 'pt');
                return clone.getBoundingClientRect().height <= maxHeight;
            };
            while (!fits() && size > 2) size = Math.max(2, size - 0.25);
            card.style.setProperty('--npc-print-font', size + 'pt');
        }
    } finally {
        measure.remove();
    }
}

// Supports both the application button and the browser's Print command.
window.addEventListener('beforeprint', fitNPCsForPrint);
window.addEventListener('afterprint', () => {
    document.querySelectorAll('#results > article').forEach(card => {
        card.style.removeProperty('--npc-print-font');
    });
});
async function printNPCs() {
    if (document.fonts) await document.fonts.ready;
    fitNPCsForPrint();
    const previousTitle = document.title;
    const cards = document.querySelectorAll('#results > article');
    if (cards.length === 1) document.title = cards[0].querySelector('h2').textContent.trim() || previousTitle;
    window.addEventListener('afterprint', () => { document.title = previousTitle; }, {once:true});
    window.print();
}

const theme = $('theme');
try { theme.value = localStorage.getItem('jtta-workshop-theme') || 'Expedition'; } catch(e) {}
if (!theme.value) theme.value = 'Expedition';
function applyTheme(){ document.body.dataset.theme = theme.value; try { localStorage.setItem('jtta-workshop-theme', theme.value); } catch(e) {} }
theme.addEventListener('change', applyTheme); applyTheme();
