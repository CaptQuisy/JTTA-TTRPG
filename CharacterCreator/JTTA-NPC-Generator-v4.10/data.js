// JTTA NPC Generator — reference data
// Loaded before app.js.

const split = s => s.split('|');

// ERA DATA
        const data = [
            ['Age of Piracy (1650–1730)', 'Dockworker|Tavern keeper|Merchant|Fisher', 'Ship surgeon|Navigator|Carpenter|Cartographer', 'Pirate|Privateer|Marine|Guard', 'Cutlass|Flintlock pistol|Musket', 'Lantern|Compass|Rope|Sea chart|Pocket knife|Tinderbox|Waxed canvas|Sewing kit|Tin cup|Pipe|Coins|Letter of passage|Spyglass|Fishing line|Whetstone|Sack|Quill and ink|Trade beads|Wooden comb'],
            ['American Revolution (1775–1783)', 'Farmer|Innkeeper|Printer|Merchant', 'Surveyor|Physician|Blacksmith|Courier', 'Militiaman|Regular soldier|Scout|Officer', 'Musket|Bayonet|Saber', 'Powder horn|Canteen|Map|Bedroll|Flint and steel|Tin cup|Blanket|Sewing kit|Pocket knife|Dispatch pouch|Quill and ink|Salt pork|Wool coat|Lantern|Coins|Tobacco pouch|Compass|Bread ration|Leather gloves'],
            ['American Civil War (1861–1865)', 'Farmer|Shopkeeper|Teamster|Refugee', 'Surgeon|Telegraph operator|Engineer|Journalist', 'Infantry soldier|Cavalry trooper|Scout|Officer', 'Rifled musket|Revolver|Saber', 'Haversack|Canteen|Field glasses|Bandages|Hardtack|Tin cup|Blanket|Housewife sewing kit|Pocket knife|Pencil|Letter from home|Oil lantern|Coffee ration|Spare socks|Playing cards|Compass|Mess tin|Wool coat|Photograph'],
            ['Wild West (1865–1900)', 'Rancher|Saloon keeper|Prospector|Rail worker', 'Doctor|Gunsmith|Telegraph operator|Tracker', 'Sheriff|Outlaw|Deputy|Bounty hunter', 'Revolver|Lever-action rifle|Shotgun', 'Saddlebag|Rope|Water flask|Playing cards|Bedroll|Tin cup|Spurs|Pocket watch|Tobacco pouch|Matches|Lantern|Gold pan|Work gloves|Bandana|Compass|Wanted poster|Dried beans|Coffee pot|Pocket knife'],
            ['World War I (1914–1918)', 'Factory worker|Farmer|Refugee|Shopkeeper', 'Medic|Mechanic|Signal operator|Pilot', 'Infantry soldier|Sentry|Officer|Scout', 'Bolt-action rifle|Service pistol', 'Gas mask|Field dressing|Entrenching tool|Binoculars|Mess tin|Water bottle|Wool blanket|Trench whistle|Pocket watch|Pencil|Identity tags|Spare socks|Ration tin|Wire cutters|Signal mirror|Soap|Matches|Letter from home|Canvas pack'],
            ['Pulp Adventures (1920s–1930s)', 'Hotel clerk|Merchant|Socialite|Porter', 'Archaeologist|Explorer|Pilot|Professor', 'Expedition guard|Mercenary|Smuggler|Detective', 'Revolver|Hunting rifle', 'Notebook|Camera|Compass|Flashlight|Passport|Travel journal|Field glasses|Canteen|Rope|Fountain pen|Pocket watch|First aid pouch|Sample jars|Magnifying glass|Travel tickets|Leather satchel|Matches|Guidebook|Sun hat'],
            ['Prohibition (1920–1933)', 'Bartender|Taxi driver|Club singer|Shopkeeper', 'Accountant|Mechanic|Reporter|Lawyer', 'Gangster|Bootlegger|Detective|Federal agent', 'Revolver|Shotgun|Submachine gun', 'Ledger|Hip flask|Car keys|Notebook|Matchbook|Cigarette case|Pocket watch|Fountain pen|Cash envelope|Address book|Business cards|Hotel key|Newspaper|Photograph|Flashlight|Leather gloves|Train ticket|Wallet|Pocket comb'],
            ['World War II (1939–1945)', 'Factory worker|Farmer|Refugee|Shopkeeper', 'Medic|Radio operator|Mechanic|Pilot', 'Infantry soldier|Resistance fighter|Officer|Military police', 'Service rifle|Service pistol|Submachine gun', 'Field dressing|Canteen|Map|Field glasses|Identity tags|Mess tin|Ration pack|Entrenching tool|Compass|Signal whistle|Spare socks|Wool blanket|Pencil|Photograph|Matches|Flashlight|Sewing kit|Soap|Canvas pack'],
            ['Korean War (1950–1953)', 'Farmer|Refugee|Merchant|Interpreter', 'Medic|Radio operator|Mechanic|Engineer', 'Infantry soldier|Scout|Officer|Military police', 'Service rifle|Carbine|Service pistol', 'Cold-weather coat|Canteen|Map|Field dressing|Wool gloves|Winter cap|Mess kit|Ration tin|Sleeping bag|Compass|Flashlight|Spare socks|Identity tags|Signal whistle|Pencil|Soap|Canvas pack|Photograph|Hand warmer'],
            ['Vietnam War (1955–1975)', 'Farmer|Merchant|Journalist|Interpreter', 'Medic|Radio operator|Mechanic|Pilot', 'Infantry soldier|Scout|Officer|Guerrilla', 'Service rifle|Carbine|Service pistol', 'Poncho|Canteen|Map|Field dressing|Insect repellent|Mosquito net|Water purification tablets|Ration pack|Compass|Signal mirror|Flashlight|Spare socks|Notebook|Identity tags|Field pack|Rain cover|Sunglasses|Soap|Photograph'],
            ['Cold War (1947–1991)', 'Diplomat|Clerk|Journalist|Businessperson', 'Scientist|Cryptographer|Engineer|Analyst', 'Intelligence agent|Security guard|Soldier|Police officer', 'Service pistol|Carbine', 'Camera|Documents|Radio|Briefcase|Passport|Microfilm envelope|Pocket notebook|Fountain pen|Travel tickets|Road map|Binoculars|Spare batteries|Wallet|Address book|Document folder|Hotel key|Wristwatch|Tape recorder|Newspaper'],
            ['1980s Action', 'Taxi driver|Bartender|Office worker|Shopkeeper', 'Mechanic|Computer technician|Paramedic|Pilot', 'Mercenary|Police officer|Criminal|Bodyguard', 'Pistol|Shotgun|Carbine', 'Pager|Radio|Flashlight|Cassette recorder|Walkie-talkie|Road atlas|Pocket calculator|Wallet|Sunglasses|Disposable camera|Spare batteries|Tool roll|First aid pouch|Work gloves|Keys|Business cards|Wristwatch|Film roll|Water bottle'],
            ['1990s Horror', 'Student|Caretaker|Teacher|Shopkeeper', 'Doctor|Journalist|Mechanic|Researcher', 'Deputy|Security guard|Hunter|Survivalist', 'Flashlight (improvised)|Shotgun|Pistol', 'Pager|Flashlight|First aid kit|Camcorder|Disposable camera|Road atlas|Spare batteries|Pocket notebook|Keys|Wallet|Water bottle|Rain jacket|Cassette player|Whistle|Backpack|Film roll|Work gloves|Emergency blanket|Map'],
            ['Modern Day', 'Retail worker|Driver|Teacher|Office worker', 'Engineer|Paramedic|IT specialist|Scientist', 'Police officer|Security guard|Soldier|Criminal', 'Pistol|Carbine|Baton', 'Smartphone|First aid kit|Flashlight|Multitool|Power bank|Charging cable|Water bottle|Backpack|Notebook|Earbuds|ID card|Work gloves|Rain jacket|Sunglasses|USB drive|Emergency blanket|Hand sanitizer|Reusable shopping bag|Transit card'],
            ['Post-Apocalyptic', 'Settler|Scavenger|Trader|Farmer', 'Mechanic|Healer|Water technician|Engineer', 'Raider|Militia guard|Hunter|Scout', 'Improvised club|Hunting rifle|Knife', 'Water filter|Salvage bag|Rope|Multitool|Canteen|Dried food|Tarp|Duct tape|Scrap wire|Work gloves|Dust mask|Spare batteries|Hand-crank radio|Blanket|Fishing line|Needle and thread|Soap|Tin cup|Repair patches'],
            ['Near-Future Science Fiction', 'Spacer|Dockworker|Colonist|Corporate clerk', 'Systems engineer|Ship medic|Pilot|Robotics technician', 'Marine|Corporate security|Mercenary|Station guard', 'Service pistol|Carbine|Shock baton', 'Hand terminal|Suit patch kit|Comms unit|Diagnostic scanner|Personal ID chip|Portable battery|Water recycler bottle|Emergency oxygen mask|Magnetic tool pouch|Insulated gloves|Pressure gauge|Data storage module|Medical scanner|Emergency beacon|Thermal blanket|Cable ties|Spare seals|Filter cartridge|Ration pack']
        ];
        // NAME TABLES
        // Regional name pools. East Asian names use family-name-first order.
        const namePools = {
            "English-speaking": {
                Male: split("Thomas|James|William|John|Samuel|Edward|Henry|Joseph|Daniel|Robert|George|Charles|Arthur|Benjamin|Michael|David|Andrew|Peter|Richard|Walter|Frederick|Albert|Ernest|Frank|Harold|Jack|Patrick|Owen|Hugh"),
                Female: split("Mary|Elizabeth|Sarah|Anne|Margaret|Jane|Catherine|Alice|Eleanor|Clara|Helen|Rose|Anna|Grace|Lucy|Rebecca|Emma|Edith|Florence|Ruth|Agnes|Martha|Dorothy|Emily|Harriet"),
                family: split("Carter|Bennett|Morgan|Reed|Hayes|Brooks|Ward|Turner|Clarke|Foster|Miller|Sullivan|Walsh|Murphy|Kelly|Campbell|Stewart|Graham|Scott|Taylor|Wilson|Brown|Cooper|Parker|Wright|Evans")
            },
            "French": {
                Male: split("Jean|Pierre|Louis|Jacques|Henri|Charles|François|André|Paul|Émile|Marcel|Antoine|Lucien|René"),
                Female: split("Marie|Jeanne|Louise|Anne|Marguerite|Claire|Élisabeth|Madeleine|Lucie|Sophie|Hélène|Cécile"),
                family: split("Martin|Bernard|Dubois|Thomas|Robert|Petit|Moreau|Laurent|Simon|Michel|Lefebvre|Roux|Girard|Fournier")
            },
            "Spanish-speaking": {
                Male: split("José|Juan|Miguel|Antonio|Francisco|Manuel|Pedro|Luis|Diego|Rafael|Carlos|Ramón|Joaquín|Alejandro"),
                Female: split("María|Ana|Isabel|Teresa|Carmen|Rosa|Juana|Elena|Dolores|Francisca|Inés|Lucía|Pilar"),
                family: split("García|Rodríguez|Martínez|López|Hernández|González|Pérez|Sánchez|Ramírez|Torres|Rivera|Morales|Castillo|Navarro")
            },
            "Portuguese-speaking": {
                Male: split("João|José|Manuel|António|Francisco|Pedro|Luís|Joaquim|Miguel|Paulo|Carlos|Rafael"),
                Female: split("Maria|Ana|Isabel|Teresa|Rosa|Francisca|Helena|Clara|Inês|Joana|Beatriz"),
                family: split("Silva|Santos|Ferreira|Pereira|Costa|Oliveira|Rodrigues|Almeida|Sousa|Gomes|Ribeiro|Carvalho")
            },
            "German-speaking": {
                Male: split("Johann|Friedrich|Wilhelm|Karl|Heinrich|Otto|Ernst|Franz|Hans|Georg|Ludwig|Paul|Walter"),
                Female: split("Anna|Maria|Elisabeth|Margarete|Katharina|Johanna|Clara|Emma|Frieda|Helene|Martha"),
                family: split("Müller|Schmidt|Schneider|Fischer|Weber|Meyer|Wagner|Becker|Hoffmann|Schulz|Koch|Bauer|Richter")
            },
            "Italian": {
                Male: split("Giovanni|Giuseppe|Antonio|Francesco|Luigi|Carlo|Pietro|Marco|Paolo|Angelo|Lorenzo"),
                Female: split("Maria|Anna|Rosa|Lucia|Teresa|Caterina|Francesca|Giulia|Angela|Elena"),
                family: split("Rossi|Russo|Ferrari|Esposito|Bianchi|Romano|Colombo|Ricci|Marino|Greco|Bruno|Conti")
            },
            "Dutch": {
                Male: split("Jan|Pieter|Willem|Hendrik|Jacob|Cornelis|Dirk|Gerrit|Adriaan"),
                Female: split("Anna|Maria|Johanna|Elisabeth|Catharina|Hendrika|Sara|Cornelia"),
                family: split("de Vries|van Dijk|Jansen|Bakker|Visser|Smit|de Jong|van den Berg|Mulder|Bos")
            },
            "Polish": {
                Male: split("Jan|Józef|Stanisław|Piotr|Andrzej|Kazimierz|Władysław|Antoni"),
                Female: split("Anna|Maria|Zofia|Helena|Jadwiga|Katarzyna|Barbara|Irena"),
                family: split("Nowak|Kowalski|Wiśniewski|Wójcik|Kowalczyk|Kamiński|Lewandowski|Zieliński")
            },
            "Russian": {
                Male: split("Ivan|Nikolai|Alexei|Dmitri|Mikhail|Sergei|Pavel|Viktor|Andrei"),
                Female: split("Anna|Maria|Elena|Olga|Natalia|Tatiana|Irina|Vera|Sofia"),
                family: split("Ivanov|Petrov|Smirnov|Volkov|Sokolov|Kuznetsov|Popov|Morozov")
            },
            "Chinese": {
                Male: split("Wei|Jian|Ming|Jun|Yong|Qiang|Hao|Lei|Tao"),
                Female: split("Fang|Li|Mei|Yan|Jing|Hua|Ling|Xiu|Lan"),
                family: split("Wang|Li|Zhang|Liu|Chen|Yang|Huang|Zhao|Wu|Zhou|Xu|Sun")
            },
            "Japanese": {
                Male: split("Hiroshi|Kenji|Akira|Takeshi|Masao|Haruo|Ichiro|Taro"),
                Female: split("Yoko|Keiko|Sachiko|Setsuko|Fumiko|Yoshiko|Haruko"),
                family: split("Sato|Suzuki|Takahashi|Tanaka|Watanabe|Ito|Yamamoto|Nakamura|Kobayashi")
            },
            "Korean": {
                Male: split("Min-su|Jin-ho|Young-ho|Sang-ho|Dong-hyun|Jong-su|Seong-ho"),
                Female: split("Sun-ja|Young-suk|Jeong-suk|Mi-suk|Hye-ja|Sun-hee|Ok-ja"),
                family: split("Kim|Lee|Park|Choi|Jung|Kang|Cho|Yoon|Han|Lim")
            },
            "Vietnamese": {
                Male: split("Minh|Nam|Hùng|Dũng|Hải|Thành|Đức|Quang"),
                Female: split("Lan|Mai|Hoa|Hương|Linh|Thảo|Thu|Hạnh"),
                family: split("Nguyễn|Trần|Lê|Phạm|Hoàng|Huỳnh|Phan|Vũ|Đặng|Bùi")
            },
            "Arabic": {
                Male: split("Ahmad|Muhammad|Ali|Omar|Hassan|Yusuf|Ibrahim|Khalid|Abdullah"),
                Female: split("Fatima|Aisha|Maryam|Zaynab|Layla|Salma|Khadija|Huda"),
                family: split("Haddad|Mansour|Khalil|Saleh|Nasser|Abbas|Hamdan|Rahman")
            },
            "South Asian": {
                Male: split("Arjun|Ravi|Rajesh|Amit|Vikram|Ramesh|Sanjay|Dev"),
                Female: split("Anita|Priya|Meera|Lakshmi|Sita|Asha|Kavita|Sunita"),
                family: split("Sharma|Patel|Singh|Gupta|Rao|Mehta|Joshi|Shah|Das")
            },
            "Yoruba": {
                Male: split("Adekunle|Adebayo|Babatunde|Olusegun|Kayode"),
                Female: split("Yetunde|Folake|Ronke|Funmi|Titilayo"),
                family: split("Adeyemi|Adebisi|Ogunleye|Balogun|Adewale|Oladipo")
            },
            "Igbo": {
                Male: split("Chinedu|Emeka|Chukwuemeka|Obinna|Uche"),
                Female: split("Ngozi|Chioma|Adaeze|Ifeoma|Nneka"),
                family: split("Okafor|Okeke|Nwosu|Eze|Obi|Nnamani")
            }
        };
        // Default name cultures by era (indices match the era table).
        const eraCultures = [
            [0,1,2,3,6], [0,1,5,4,6], [0,2,4,5], [0,2,4,5,9],
            [0,1,4,5,7,8], [0,1,2,3,4,5,13,14,15,16], [0,2,5,7],
            [0,1,4,5,7,8,9,10], [0,9,11], [0,12],
            [0,1,4,8,9,10,13], [0,2,5,8,10,13,14], [0,2,4,5,9,14],
            Object.keys(namePools).map((_, i) => i),
            Object.keys(namePools).map((_, i) => i),
            Object.keys(namePools).map((_, i) => i)
        ];
        // BACKGROUND AND EDGE RULES
        const backgrounds = {
            "Athlete": ["Athletics", "Close Combat", "Finesse"],
            "Artisan": ["Academics", "Crafting", "Finesse"],
            "Bounty Hunter": ["Investigation", "Ranged Combat", "Survival"],
            "Courtesan": ["Influence", "Perception", "Performance"],
            "Criminal": ["Close Combat", "Finesse", "Influence", "Ranged Combat", "Stealth"],
            "Drifter": ["Crafting", "Perception", "Stealth", "Survival"],
            "Entertainer": ["Finesse", "Influence", "Performance"],
            "Entitled/Nobility": ["Academics", "Influence", "Performance"],
            "Explorer": ["Athletics", "Crafting", "Perception", "Survival"],
            "Journalist": ["Influence", "Investigation", "Performance"],
            "Laborer": ["Athletics", "Crafting", "Survival", "Technology", "Vehicle"],
            "Law Enforcement": ["Close Combat", "Investigation", "Ranged Combat", "Perception", "Vehicle"],
            "Merchant": ["Academics", "Crafting", "Influence", "Investigation", "Vehicle"],
            "Official": ["Academics", "Influence", "Investigation"],
            "Physician": ["Academics", "Medicine", "Perception"],
            "Pilot/Driver": ["Perception", "Technology", "Vehicle"],
            "Politician": ["Academics", "Influence", "Performance"],
            "Sailor": ["Athletics", "Survival", "Vehicle"],
            "Scholar": ["Academics", "Investigation", "Technology"],
            "Scientist": ["Crafting", "Investigation", "Medicine", "Technology"],
            "Smuggler": ["Influence", "Stealth", "Vehicle"],
            "Socialite": ["Influence", "Perception", "Performance"],
            "Soldier/Mercenary": ["Athletics", "Close Combat", "Ranged Combat", "Survival"],
            "Spiritualist": ["Academics", "Influence", "Medicine", "Performance"],
            "Teacher": ["Academics", "Influence", "Performance"],
            "Technician": ["Investigation", "Technology", "Vehicle"]
        };
        // COMPLETE EDGE AND HINDRANCE CATALOGS
        const edgeRules = {
    "Battlefield Awareness": {
        "1": "Gain +1 die on Perception Checks to detect ambushes and traps. Once per scene, reroll 1 eligible die on such a check.",
        "2": "Increase the bonus to +2 dice and the reroll allowance to 2 dice. When you successfully detect an ambush or trap, you may immediately warn nearby allies who can hear or see you.",
        "note": "Availability: Character Creation or Advancement"
    },
    "Blind Fighting": {
        "1": "Reduce the dice-pool penalty imposed on your attacks by darkness or the Blinded condition by 1 die.",
        "2": "Ignore attack penalties caused solely by darkness or the Blinded condition when the target's location is otherwise known. You may use hearing and other available senses to locate nearby creatures, subject to an appropriate Perception Check.\n\nThis Edge does not permit sight-dependent activities, such as reading, and does not automatically reveal hidden opponents.",
        "note": "Availability: Character Creation or Advancement"
    },
    "Brawler": {
        "1": "Gain +1 die on Close Combat Checks when making unarmed strikes. Once per scene, reroll 1 eligible die on such a check.",
        "2": "Increase the bonus to +2 dice and the reroll allowance to 2 dice.",
        "note": "Availability: Character Creation or Advancement"
    },
    "Command": {
        "1": "Once per combat round, you may provide a Help reaction to an ally without spending an Action Point, provided you can communicate useful instructions and the normal conditions for Help are satisfied.",
        "2": "When using this free Help reaction, grant the ally +2 dice instead of the normal bonus provided by the reaction.\n\nThe free Help reaction remains subject to the normal restriction on using the same Reaction type more than once per round.",
        "note": "Availability: Character Creation or Advancement"
    },
    "Deadeye Marksman": {
        "1": "Gain +1 die on Ranged Combat attacks made at Long range or greater. Once per scene, reroll 1 eligible die on such an attack.",
        "2": "Increase the bonus to +2 dice and the reroll allowance to 2 dice.",
        "note": "Availability: Character Creation or Advancement"
    },
    "Enhanced Reflex Training": {
        "1": "Gain +1 die on your first Defense roll during combat, provided it occurs before your first turn.",
        "2": "Increase this bonus to +2 dice. You may also use one normally available Reaction before your first turn without spending an Action Point, once per combat.\n\nThis Edge does not grant an additional attack or alter the normal initiative order.",
        "note": "Availability: Character Creation or Advancement"
    },
    "Escape Artist": {
        "1": "Gain +1 die on checks to escape bindings, grapples, or confined spaces. Once per scene, reroll 1 eligible die on such a check.",
        "2": "Increase the bonus to +2 dice and the reroll allowance to 2 dice.",
        "note": "Availability: Character Creation or Advancement"
    },
    "Martial Arts": {
        "1": "You may use Dexterity instead of Strength for Close Combat Checks involving unarmed fighting or suitable martial arts weapons.",
        "2": "When using Dexterity for these Close Combat Checks, gain +1 additional die. You also gain +1 die on Ranged Combat attacks with thrown knives, axes, spears, or similar weapons appropriate to your training.\n\nThrown weapon attacks still use Ranged Combat.",
        "note": "Availability: Character Creation or Advancement"
    },
    "Protective Instinct": {
        "1": "Once per combat round, when an ally within 5 feet makes a Defense roll, you may grant that ally +1 Defense die without spending an Action Point.",
        "2": "Increase the bonus to +2 Defense dice.\n\nYou must be conscious, aware of the attack, and physically capable of assisting. This ability does not move the ally or transfer the attack to you.",
        "note": "Availability: Character Creation or Advancement"
    },
    "Weapon Master": {
        "1": "Gain +1 die on attacks using the chosen weapon type. Once per scene, reroll 1 eligible die on such an attack.",
        "2": "Increase the bonus to +2 dice and the reroll allowance to 2 dice.\n\nA weapon type should be specific enough to represent meaningful specialization, such as longswords, revolvers, or combat knives.",
        "note": "Availability: Character Creation or Advancement\n\nChoose one specific weapon type when acquiring this Edge."
    },
    "Wrestler": {
        "1": "Gain +1 die on Close Combat Checks involving grappling, holding, pinning, or escaping a grapple. Once per scene, reroll 1 eligible die on such a check.",
        "2": "Increase the bonus to +2 dice and the reroll allowance to 2 dice.\n\nThe character may attempt grapples against larger opponents, but the normal size and circumstance modifiers still apply.",
        "note": "Availability: Character Creation or Advancement"
    },
    "Expert Locksmith": {
        "1": "Gain +1 die on Finesse Checks to pick mechanical locks or bypass physical locking mechanisms. Once per scene, reroll 1 eligible die on such a check.",
        "2": "Increase the bonus to +2 dice and the reroll allowance to 2 dice. You may attempt unusually sophisticated mechanical locks without additional penalties solely for their complexity.\n\nElectronic security systems normally require Technology rather than Finesse.",
        "note": "Availability: Character Creation or Advancement"
    },
    "Master Disguise": {
        "1": "Gain +1 die on Performance Checks to conceal your identity or impersonate another person through disguise, mannerisms, or voice. Once per scene, reroll 1 eligible die on such a check.",
        "2": "Increase the bonus to +2 dice and the reroll allowance to 2 dice.\n\nDisguises still require appropriate materials and cannot automatically overcome close inspection or contradictory evidence.",
        "note": "Availability: Character Creation or Advancement"
    },
    "Social Chameleon": {
        "1": "Gain +1 die on Influence Checks when attempting to fit into an unfamiliar social group or culture. Once per scene, reroll 1 eligible die on such a check.",
        "2": "Increase the bonus to +2 dice and the reroll allowance to 2 dice.\n\nThis Edge does not grant knowledge of languages or customs the character has never encountered.",
        "note": "Availability: Character Creation Only"
    },
    "Underworld Connections": {
        "1": "Gain +1 die on Influence Checks when seeking illegal information, black-market goods, or cooperation from criminal contacts. Once per scene, reroll 1 eligible die on such a check.",
        "2": "Increase the bonus to +2 dice and the reroll allowance to 2 dice. Once per session, you may request a significant favor from a criminal contact.\n\nThe contact's willingness and ability to help depend on the circumstances. Favors may carry obligations, costs, or risks.",
        "note": "Availability: Character Creation or Advancement"
    },
    "Enhanced Memory": {
        "1": "Gain +1 die on Academics Checks to recall previously learned information. Once per scene, reroll 1 eligible die on such a check.",
        "2": "Increase the bonus to +2 dice and the reroll allowance to 2 dice. You can recall ordinary details of previously studied documents or witnessed events without a roll when sufficient attention was originally paid.\n\nPerfect recall does not reveal information the character never learned.",
        "note": "Availability: Character Creation Only"
    },
    "Fearless": {
        "1": "Gain +2 dice on Saving Throws against fear and panic. Once per scene, reroll 1 eligible die on such a check.",
        "2": "You automatically resist ordinary, non-supernatural fear that would otherwise require a Saving Throw. Against supernatural fear or similar extraordinary effects, gain +2 dice and may reroll 2 eligible dice once per scene.",
        "note": "Availability: Character Creation Only"
    },
    "Focused Mind": {
        "1": "Gain +1 die on Saving Throws against the Controlled, Dazed, or Distracted conditions when caused by mental interference. Once per scene, reroll 1 eligible die on such a check.",
        "2": "Increase the bonus to +2 dice and the reroll allowance to 2 dice. The bonus also applies to Saving Throws against mental intrusion and other effects that directly impair mental control.",
        "note": "Availability: Character Creation Only"
    },
    "Linguistic Savant": {
        "1": "Learn unfamiliar languages more quickly than ordinary students. Gain +1 die on appropriate Academics or Investigation Checks to interpret unfamiliar language patterns. Once per scene, reroll 1 eligible die on such a check.",
        "2": "Increase the bonus to +2 dice and the reroll allowance to 2 dice. After meaningful exposure, you can recognize basic grammatical structures and communicate simple concepts in unfamiliar languages, subject to GM judgment.\n\nThis Edge does not automatically decipher encrypted messages or translate languages for which the character has no meaningful information.",
        "note": "Availability: Character Creation Only"
    },
    "High Roller": {
        "1": "Gain +1 die on appropriate checks involving games of chance, reading gambling opponents, or bluffing during wagers. Once per scene, reroll 1 eligible die on such a check.",
        "2": "Increase the bonus to +2 dice and the reroll allowance to 2 dice.",
        "note": "Availability: Character Creation Only"
    },
    "Lucky": {
        "1": "Once per in-game day, after making a Skill Check or Combat Check, reroll up to 2 dice showing 2, 3, or 4. This does not trigger Push Your Luck overextension.",
        "2": "Increase the allowance to 3 dice. Once per in-game day, you may use this ability even after already using Push Your Luck, provided the selected dice have not previously been rerolled.\n\nLucky does not automatically convert failures into successes and cannot change dice showing 1, 5, or 6.",
        "note": "Availability: Character Creation Only"
    },
    "Wealth": {
        "1": "Your financial resources exceed those of an ordinary person. Increase your Wealth by one category, subject to the Wealth rules and Game Master approval.",
        "2": "Increase your Wealth by two categories above the rating you would otherwise possess.\n\nThe bonus represents income, assets, investments, property, or access to financial support.\n\nWealth does not automatically grant restricted equipment, military hardware, spacecraft, or resources unavailable in the campaign setting. Acquisitions remain subject to availability, legality, and the established Wealth rules.",
        "note": "Availability: Character Creation or Advancement"
    },
    "Ace Tracker": {
        "1": "Gain +1 die on Survival Checks to track creatures or interpret signs of passage. Once per scene, reroll 1 eligible die on such a check.",
        "2": "Increase the bonus to +2 dice and the reroll allowance to 2 dice. The bonus also applies to Perception or Investigation Checks made specifically to interpret tracks or related evidence.",
        "note": "Availability: Character Creation or Advancement"
    },
    "Ambidextrous": {
        "1": "Reduce the normal off-hand penalty by 1 die.",
        "2": "Ignore the normal off-hand penalty when using either hand.\n\nThis Edge does not eliminate penalties for fighting with two weapons simultaneously.",
        "note": "Availability: Character Creation Only"
    },
    "Athletic Build": {
        "1": "Gain +1 die on Athletics Checks involving lifting, carrying, or pushing heavy objects.",
        "2": "Increase the bonus to +2 dice. Increase ordinary jumping and climbing distances by 50% when sufficient space and suitable conditions permit.\n\nThis Edge does not increase the character's Strength Attribute.",
        "note": "Availability: Character Creation Only"
    },
    "Daredevil": {
        "1": "Gain +1 die on Athletics or Vehicle Checks involving dangerous stunts or acrobatic maneuvers. Once per scene, reroll 1 eligible die on such a check.",
        "2": "Increase the bonus to +2 dice and the reroll allowance to 2 dice. Once per session, ignore up to 2 dice of situational penalties on a qualifying stunt.\n\nThe GM determines whether the attempted action is physically possible.",
        "note": "Availability: Character Creation Only"
    },
    "Expert Climber": {
        "1": "Gain +1 die on Athletics Checks involving climbing. Once per scene, reroll 1 eligible die on such a check. When climbing a suitable surface, move at three-quarters of your normal movement rate rather than the usual rate for Difficult Terrain.",
        "2": "Increase the bonus to +2 dice and the reroll allowance to 2 dice. On suitable surfaces, climb at your normal movement rate.\n\nHazardous surfaces, insufficient handholds, and extreme conditions may still require checks or impose additional penalties.",
        "note": "Availability: Character Creation or Advancement"
    },
    "Explorer's Instinct": {
        "1": "Gain +1 die on Perception Checks to detect hidden paths, hazards, or unusual environmental details in wilderness areas or ruins. Once per scene, reroll 1 eligible die on such a check.",
        "2": "Increase the bonus to +2 dice and the reroll allowance to 2 dice. Once per session, when an ambush or environmental trap is about to occur, the GM may allow you an immediate Perception Check to recognize the danger before it is resolved.",
        "note": "Availability: Character Creation or Advancement"
    },
    "Iron Constitution": {
        "1": "Gain +1 die on Resilience Saving Throws against poison, toxins, alcohol, disease, or physical exhaustion. Once per scene, reroll 1 eligible die on such a check.",
        "2": "Increase the bonus to +2 dice and the reroll allowance to 2 dice.",
        "note": "Availability: Character Creation Only"
    },
    "Navigator": {
        "1": "Gain +1 die on Survival Checks involving navigation and route-finding. Once per scene, reroll 1 eligible die on such a check.",
        "2": "Increase the bonus to +2 dice and the reroll allowance to 2 dice. Once per session, you may make an additional attempt after failing a navigation check, provided new information or a plausible opportunity to reassess the route is available.",
        "note": "Availability: Character Creation or Advancement"
    },
    "Resourceful Scavenger": {
        "1": "Gain +1 die on Investigation or Survival Checks when searching for useful supplies or salvage. Once per scene, reroll 1 eligible die on such a check.",
        "2": "Increase the bonus to +2 dice and the reroll allowance to 2 dice. You may also use Crafting or Technology to repurpose recovered materials, subject to the normal requirements for tools, materials, and time.",
        "note": "Availability: Character Creation or Advancement"
    },
    "Tireless": {
        "1": "Gain +1 die on Saving Throws against fatigue, sleep deprivation, forced marches, and prolonged physical exertion. Once per scene, reroll 1 eligible die on such a check.",
        "2": "Increase the bonus to +2 dice and the reroll allowance to 2 dice.",
        "note": "Availability: Character Creation Only"
    },
    "Animal Handler": {
        "1": "Gain +1 die on Influence, Survival, or Vehicle Checks involving calming, directing, training, or riding domesticated animals and trained creatures. Once per scene, reroll 1 eligible die on such a check.",
        "2": "Increase the bonus to +2 dice and the reroll allowance to 2 dice. You can recognize obvious signs of an animal's temperament, distress, or training through observation.\n\nWild or hostile animals may still resist handling.",
        "note": "Availability: Character Creation or Advancement"
    },
    "Bureaucratic Connections": {
        "1": "Gain +1 die on Influence Checks to gather information, obtain permits, or navigate administrative procedures through official contacts. Once per scene, reroll 1 eligible die on such a check.",
        "2": "Increase the bonus to +2 dice and the reroll allowance to 2 dice. Once per session, you may request a significant administrative favor from an established contact.\n\nA favor cannot automatically override laws, institutional authority, or the contact's personal interests.",
        "note": "Availability: Character Creation or Advancement"
    },
    "Charismatic Negotiator": {
        "1": "Gain +1 die on Influence Checks involving bargaining, purchasing, selling, or negotiating agreements. Once per scene, reroll 1 eligible die on such a check.",
        "2": "Increase the bonus to +2 dice and the reroll allowance to 2 dice.",
        "note": "Availability: Character Creation Only"
    },
    "Resonant Voice": {
        "1": "Gain +1 die on Influence or Performance Checks when addressing a crowd through speech or vocal performance. Once per scene, reroll 1 eligible die on such a check.",
        "2": "Increase the bonus to +2 dice and the reroll allowance to 2 dice.\n\nThis Edge does not eliminate language barriers or allow the character to be heard beyond normal physical limits.",
        "note": "Availability: Character Creation Only"
    },
    "Well-Connected": {
        "1": "Once per session, you may identify and contact a useful acquaintance who could reasonably provide information, introductions, or a minor favor.",
        "2": "Your network is more extensive. Once per session, you may request a substantial favor involving transportation, equipment, introductions, or privileged information.\n\nContacts must be plausible within the campaign setting. Their cooperation may require payment, persuasion, reciprocal assistance, or accepting an obligation.",
        "note": "Availability: Character Creation or Advancement"
    }
};
        const hindranceRules = {
    "Arm Injury": {
        "1": "One arm has reduced strength or mobility. Suffer –1 die on Finesse Checks, climbing checks, and grappling checks when the affected arm is needed.",
        "2": "One arm is severely impaired or unusable. Suffer –2 dice on the affected checks. You cannot perform tasks requiring two functional hands without suitable equipment or assistance.\n\nThe Hindrance does not affect actions that do not require the impaired arm."
    },
    "Blindness": {
        "1": "Your vision is significantly impaired. Suffer –1 die on Ranged Combat attacks and –2 dice on sight-dependent Perception Checks when the impairment is not adequately corrected.",
        "2": "You are blind or have extremely limited functional vision. You cannot automatically identify visual details or targets solely through sight. Attacks against targets whose positions are known suffer –2 dice. You may locate nearby creatures through hearing, touch, or other available senses using appropriate checks.\n\nAssistive equipment and the Blind Fighting Edge may modify these effects where applicable."
    },
    "Clumsy": {
        "1": "The character is physically awkward, accident-prone, and prone to mishaps, particularly when hurried, distracted, or under pressure. Whenever the character fails a Dexterity-based Skill Check, they may experience a minor mishap in addition to the normal consequences of failure. They might drop a carried object, knock something over, or stumble at an inconvenient moment.",
        "2": "The character is physically awkward, may stumble, drop objects, or have difficulty performing tasks requiring balance and precise movements. Whenever the character fails a Dexterity-based Skill Check or a Dexterity-based Attack or Defense Roll, they suffer an additional complication caused by their clumsiness. They might drop their weapon, fall Prone, or require an additional AP to complete an attempted action. \n\nOn a Critical Failure, the mishap becomes more severe, potentially breaking equipment, losing an important item, or exposing the character to immediate danger."
    },
    "Deafness": {
        "1": "Your hearing is reduced. Suffer –2 dice on Perception Checks that depend primarily on hearing.",
        "2": "You cannot detect sounds through ordinary hearing. Hearing-dependent tasks cannot be completed without an alternative method, such as visual observation, vibration, assistive technology, or communication support.\n\nDeafness does not impose a general penalty on unrelated actions or prevent communication through accessible methods."
    },
    "Epilepsy": {
        "1": "You experience occasional neurological episodes associated with agreed-upon triggers. When exposed to a significant trigger, make a Resilience/Acuity Saving Throw at Normal Difficulty (2 successes). On failure, suffer –1 die on Skill Checks, Attack rolls, and Defense rolls for 10 minutes.",
        "2": "Episodes may cause temporary incapacitation. When exposed to a significant trigger, make a Resilience/Acuity Saving Throw at Normal Difficulty (2 successes). On failure, become Unconscious for 1 round. At the end of each subsequent round, repeat the Saving Throw to recover. After recovery, suffer –1 die on Skill Checks, Attack rolls, and Defense rolls for 30 minutes.\n\nThe player and GM should agree on the character's triggers before play. Episodes should not be introduced arbitrarily to punish a player."
    },
    "Fragile Physique": {
        "1": "Suffer –1 die on all Resilience Saving Throws.",
        "2": "Reduce your Minor Wound slots by 1, to a minimum of one. Suffer –2 dice on all Resilience Saving Throws.\n\nThis Hindrance does not change the Resilience Attribute itself."
    },
    "Heavy Sleeper": {
        "1": "You are difficult to awaken. Suffer –1 die on Perception Checks to notice disturbances while sleeping. During the first 5 minutes after awakening, suffer –1 die on Skill Checks and Attack rolls.",
        "2": "You are exceptionally difficult to awaken. Suffer –2 dice on Perception Checks to notice disturbances while sleeping. During the first 10 minutes after awakening, suffer –2 dice on Skill Checks and Attack rolls."
    },
    "Leg Injury": {
        "1": "An injury or impairment reduces your mobility. Reduce your normal movement by 5 feet per Move action.",
        "2": "Your mobility is significantly reduced. Your normal movement is halved, rounding down to the nearest 5 feet.\n\nAppropriate mobility aids or equipment may reduce these restrictions with GM approval."
    },
    "Low Pain Tolerance": {
        "1": "Once per combat, when you mark your second Minor Wound slot, suffer –1 die on Skill Checks, Attack rolls, and Defense rolls until the end of your next turn.",
        "2": "Once per combat, when you mark any Minor Wound slot, make a Resilience Saving Throw at Normal Difficulty (2 successes). On failure, gain the Stunned condition for 1 round. Whether the Saving Throw succeeds or fails, suffer –1 die on Skill Checks, Attack rolls, and Defense rolls until all Minor Wounds have been healed."
    },
    "Slow Reflexes": {
        "1": "During the first round of combat, suffer –1 die on Defense rolls made on your first turn.",
        "2": "During the first round of combat, suffer –2 dice on Defense rolls made on your first turn. Also suffer –1 die on Dexterity Saving Throws that depend on sudden reactions.\n\nThis Hindrance does not change initiative."
    },
    "Addiction": {
        "1": "Choose a specific dependency or recurring vice. When confronted with a significant temptation, make an Acuity/Resilience Saving Throw at Normal Difficulty (2 successes) to resist. On failure, suffer –1 die on Intelligence and Acuity based Skill Checks for the scene if you choose not to indulge.",
        "2": "Your dependency creates substantial difficulties. Make an Acuity/Resilience Saving Throw at Normal Difficulty (2 successes) when exposed to a significant temptation. On failure, suffer –2 dice on Skill Checks and Attack rolls for the scene if you choose not to indulge. Prolonged deprivation may create additional narrative complications agreed upon by the player and GM.\n\nThe specific triggers and effects should be established before play."
    },
    "Arrogant": {
        "1": "Your pride makes cooperation difficult. Suffer –1 die on Influence Checks when dealing with peers or authority figures who perceive your arrogance.",
        "2": "Your arrogance regularly undermines relationships. Suffer –2 dice on Influence Checks involving peers, authority figures, or allies who resent your behavior."
    },
    "Compulsive Behavior": {
        "1": "Choose a recurring habit or ritual and pick a mental Attribute (Intelligence, Acuity, or Presence). When you suffer a Failure using that Attribute during a noncombat Skill Check, become Distracted for 1 minute while dealing with the compulsion.",
        "2": "Your compulsion is more disruptive. Choose a recurring habit or ritual and pick a mental Attribute (Intelligence, Acuity, or Presence). When you suffer a Failure using that attribute during a Skill Check or Combat, become Distracted and feel compelled to perform the chosen behavior. At the end of each turn, you may make an Acuity Saving Throw at Normal Difficulty (2 successes) to end the effect.\n\nThe behavior should be specific and agreed upon before play."
    },
    "Cowardly": {
        "1": "You hesitate when danger becomes immediate. Suffer –1 die on your first Attack roll during each combat encounter.",
        "2": "When directly threatened, make an Acuity/Resilience Saving Throw at Normal Difficulty (2 successes). On failure, gain the Frightened condition for 1 round. This check is required only once per encounter."
    },
    "Curious": {
        "1": "Unanswered mysteries distract you. When you deliberately abandon an accessible and significant mystery, suffer –1 die to any checks for that scene that don't pertain to pursuing the clues.",
        "2": "You find it exceptionally difficult to leave mysteries unresolved. When you abandon an accessible and significant mystery, suffer –2 dice to any checks for that scene that don't pertain to pursuing the clues.\n\nThe player remains free to decide whether pursuing the mystery is worth the danger."
    },
    "Depression": {
        "1": "During a period of significant emotional strain agreed upon by the player and GM, make an Acuity/Resilience Saving Throw at Normal Difficulty (2 successes). On failure, suffer –1 die on noncombat Skill Checks for the scene.",
        "2": "During a period of significant emotional strain, make an Acuity/Resilience Saving Throw. On failure, suffer –1 die on Skill Checks, Attack rolls, and Defense rolls for the scene.\n\nThis Hindrance should not require a daily random roll or be used to remove a character's motivation or participation without the player's agreement."
    },
    "Greedy": {
        "1": "You find valuable opportunities difficult to ignore. When refusing a significant and plausible financial opportunity, make an Acuity/Intelligence Saving Throw at Normal Difficulty (2 successes). On failure, suffer –1 die on your next Skill Check as the missed opportunity distracts you.",
        "2": "Wealth and possessions strongly influence your judgment. When refusing a significant financial opportunity, make an Acuity/Intelligence Saving Throw. On failure, suffer –2 dice on your next Skill Check. You also suffer –1 die on Investigation Checks to recognize financial scams when personal profit is the principal temptation."
    },
    "Obsession": {
        "1": "Choose a particular goal, person, mystery, or pursuit. When you deliberately abandon a meaningful opportunity to pursue your obsession, suffer –1 die on Skill Checks for the remainder of the scene.",
        "2": "Your obsession dominates your attention. Under the same circumstances, suffer –2 dice on Skill Checks for the remainder of the scene.\n\nThe GM may present temptations and complications related to the obsession but does not take control of the character's decisions."
    },
    "Overconfident": {
        "1": "You regularly underestimate danger. When attempting to withdraw from a confrontation you previously insisted on pursuing, make an Acuity/Intelligence Saving Throw at Normal Difficulty (2 successes). On failure, suffer –1 die on your next action because of hesitation.",
        "2": "You find admitting defeat especially difficult. Under the same circumstances, suffer –2 dice on your next action if the Acuity/Intelligence Saving Throw fails.\n\nThe character may still retreat or surrender."
    },
    "Pacifist": {
        "1": "You strongly prefer peaceful solutions. Suffer –1 die on Close Combat and Ranged Combat attacks intended to injure another person.",
        "2": "You are deeply opposed to harming others. Suffer –2 dice on attacks intended to injure another person. You may defend yourself, escape, assist allies, or attempt nonviolent resolutions without this penalty."
    },
    "Paranoia": {
        "1": "The character is deeply suspicious of others, frequently questioning their motives and interpreting innocent actions as potential threats. When the character fails a Social Skill Check involving trust, cooperation, or negotiation, their suspicions create an additional complication. They might accuse someone of dishonesty, refuse reasonable assistance, or reveal information that causes an otherwise friendly person to become suspicious of them.",
        "2": "The character is deeply suspicious of others, struggle to trust strangers, allies, and authority figures, often reacting with hostility, secrecy, or excessive caution. Whenever the character fails a Social Skill Check involving another person's intentions, trust, or cooperation, their paranoia causes a significant complication. They might accuse an ally of betrayal, refuse to cooperate with a trusted companion, or interpret a harmless action as a deliberate threat. \n\nOn a Critical Failure, the character may openly turn against an ally, sabotage a cooperative effort, or provoke a confrontation with someone who meant them no harm."
    },
    "Phobia": {
        "1": "Choose a specific object, creature, place, or situation that provokes intense fear. While directly confronted with the source of your phobia, suffer –1 die on Skill Checks, Attack rolls, and Defense rolls.",
        "2": "When directly confronted with the source of your phobia, make an Acuity/Intelligence Saving Throw at Normal Difficulty (2 successes). On failure, gain the Frightened condition for 1 round. While the source remains present, suffer –1 die on Skill Checks, Attack rolls, and Defense rolls."
    },
    "Self-Doubt": {
        "1": "When attempting a significant action under intense pressure, make a Presence/Acuity Saving Throw at Normal Difficulty (2 successes). On failure, suffer –1 die on the associated Skill Check.",
        "2": "Under the same circumstances, make a Presence/Acuity Saving Throw at Normal Difficulty (2 successes). On failure, suffer –2 dice on the associated Skill Check or Attack roll.\n\nThe Saving Throw is made only once for a particular action."
    },
    "Short Attention Span": {
        "1": "Suffer –1 die on Skill Checks requiring more than 10 minutes of sustained concentration.",
        "2": "Suffer –2 dice on Skill Checks requiring more than 5 minutes of sustained concentration.\n\nThis penalty applies to continuous attention, not simply to activities that take a long time."
    },
    "Unstable Temper": {
        "1": "When you suffer a Failure during a tense social confrontation, make an Acuity/Resilience Saving Throw at Normal Difficulty (2 successes). On failure, suffer –1 die on your next Influence Check as anger interferes with your judgment.",
        "2": "When directly insulted or provoked during a significant confrontation, make an Acuity/Resilience Saving Throw at Normal Difficulty (2 successes). On failure, suffer –2 dice on Influence Checks for the remainder of the scene unless you withdraw from the confrontation or take a meaningful action to regain composure.\n\nThis Hindrance does not require the character to attack another person."
    },
    "Honesty": {
        "1": "You strongly dislike deception. Suffer –1 die on Influence Checks when deliberately lying.",
        "2": "You refuse to knowingly tell direct lies. If you deliberately violate this principle, suffer –2 dice on Influence Checks for the remainder of the scene because of guilt or hesitation.\n\nYou may remain silent, refuse to answer, or attempt to communicate without deception."
    },
    "Inept Communicator": {
        "1": "You have difficulty expressing yourself clearly. Suffer –1 die on Influence and Performance Checks that depend on verbal communication.",
        "2": "Your communication difficulties regularly cause misunderstandings. Suffer –2 dice on Influence and Performance Checks that depend on verbal communication."
    },
    "Poverty/Debt": {
        "1": "You possess limited financial resources. Reduce your starting Wealth by one category, or to the minimum permitted by the Wealth rules. You may also have modest recurring debts or financial obligations.",
        "2": "You have substantial debts or financial obligations. Reduce your starting Wealth by two categories, or to the minimum permitted by the Wealth rules. At least once per adventure, the GM may introduce a significant complication involving repayment, creditors, or financial pressure.\n\nThis Hindrance does not automatically remove essential campaign equipment provided by an employer, military organization, or patron."
    },
    "Social Awkwardness": {
        "1": "You have difficulty interpreting social cues. Suffer –1 die on Influence Checks requiring tact and Perception Checks to interpret subtle social behavior.",
        "2": "You regularly misinterpret or mishandle social situations. Suffer –2 dice on Influence Checks requiring tact and Perception Checks to interpret social behavior."
    },
    "Untrustworthy Reputation": {
        "1": "Your reputation causes others to question your reliability. Suffer –1 die on Influence Checks involving people who know your reputation.",
        "2": "Your reputation is widely known and seriously damages trust. Suffer –2 dice on Influence Checks involving people who know your reputation.\n\nThis penalty does not automatically apply to strangers who have never heard of you."
    },
    "Unreliable Equipment": {
        "1": "Choose one important piece of equipment or a closely related set of equipment. When a Skill Check or Attack roll using that equipment results in a Failure, roll 1d6. On a result of 1, the equipment temporarily malfunctions and requires an appropriate action or repair to restore.",
        "2": "Under the same circumstances, the equipment malfunctions on a 1–3. Restoring it requires an appropriate Crafting or Technology Check, depending on the equipment.\n\nThe Game Master determines the repair Difficulty based on the malfunction. Permanent destruction should result only from a separate, clearly established consequence."
    },
    "Wanted": {
        "1": "A local authority, organization, or individual is actively seeking you. The GM may introduce complications involving identification, questioning, pursuit, or restricted access when the relevant pursuers could reasonably recognize or locate you.",
        "2": "You are pursued by a powerful organization or dangerous adversary with substantial resources. The GM should introduce at least one meaningful complication related to the pursuit during each adventure in which the pursuers can reasonably reach you.\n\nThe player and GM should establish who is pursuing the character, why, and the geographic or institutional reach of the threat."
    }
};
        // BASIC SKILLS
        const basic = [
            'Academics',
            'Athletics',
            'Close Combat',
            'Crafting',
            'Finesse',
            'Influence',
            'Investigation',
            'Medicine',
            'Perception',
            'Performance',
            'Ranged Combat',
            'Stealth',
            'Survival',
            'Technology',
            'Vehicle'
        ];
        
// NARRATIVE TABLES
const narrativeTables = {
    appearance: [
        "Weathered face",
        "Immaculate clothing",
        "Noticeable limp",
        "Tired eyes",
        "Calloused hands",
        "Distinctive scar",
        "Untidy hair",
        "Carefully maintained clothing",
        "Broad shoulders",
        "Slender build",
        "Stocky build",
        "Tall and lanky",
        "Short and sturdy",
        "Freckled cheeks",
        "Deep-set eyes",
        "Prominent nose",
        "Crooked smile",
        "Silver-streaked hair",
        "Close-cropped hair",
        "Long braided hair",
        "Receding hairline",
        "Bushy eyebrows",
        "Clean-shaven face",
        "Neatly trimmed beard",
        "Unkempt beard",
        "Sunburned nose",
        "Wind-chapped skin",
        "Ink-stained fingers",
        "Grease-stained sleeves",
        "Dusty boots",
        "Patched clothing",
        "Brightly colored scarf",
        "Plain practical dress",
        "Elegant posture",
        "Rounded shoulders",
        "Restless hands",
        "Measured gait",
        "Quick purposeful stride",
        "Quiet voice",
        "Booming voice",
        "Distinctive laugh",
        "Carefully polished footwear",
        "Worn travel bag",
        "Unusual jewelry",
        "Family keepsake worn openly",
        "Mismatched clothing",
        "Piercing gaze",
        "Warm smile",
        "Nervous smile",
        "Rough hands",
        "Smooth complexion",
        "Angular face",
        "Round face",
        "High cheekbones",
        "Tightly curled hair",
        "Loose wavy hair",
        "Sleeves rolled up",
        "Always looks freshly groomed"
    ],
    personality: [
        "Cautious",
        "Blunt",
        "Cheerful",
        "Suspicious",
        "Idealistic",
        "Pragmatic",
        "Proud",
        "Soft-spoken",
        "Impatient",
        "Compassionate",
        "Generous",
        "Stubborn",
        "Meticulous",
        "Impulsive",
        "Patient",
        "Dry-witted",
        "Sarcastic",
        "Sentimental",
        "Competitive",
        "Reserved",
        "Talkative",
        "Diplomatic",
        "Skeptical",
        "Trusting",
        "Inventive",
        "Resourceful",
        "Methodical",
        "Adventurous",
        "Cynical",
        "Optimistic",
        "Pessimistic",
        "Loyal",
        "Independent",
        "Protective",
        "Forgiving",
        "Vindictive",
        "Ambitious",
        "Humble",
        "Flamboyant",
        "Frugal",
        "Extravagant",
        "Curious",
        "Dutiful",
        "Playful",
        "Solemn",
        "Tactful",
        "Outspoken",
        "Adaptable",
        "Traditional",
        "Rebellious",
        "Easygoing",
        "Intense",
        "Absent-minded",
        "Observant",
        "Decisive",
        "Indecisive",
        "Secretive",
        "Honorable",
        "Opportunistic",
        "Inquisitive"
    ],
    motivation: [
        "Protect family",
        "Pay off a debt",
        "Earn respect",
        "Find a missing friend",
        "Escape a dangerous obligation",
        "Secure a better future",
        "Expose corruption",
        "Keep a promise",
        "Restore family reputation",
        "Find a lost heirloom",
        "Win a rivalry",
        "Retire in comfort",
        "Learn a rare craft",
        "Make a discovery",
        "Reunite with a sibling",
        "Repay a kindness",
        "Protect a community",
        "Find a mentor",
        "Train a successor",
        "Gain independence",
        "Start a business",
        "Recover stolen property",
        "Clear an accusation",
        "Solve an old mystery",
        "Preserve a tradition",
        "Build a lasting legacy",
        "Prove a theory",
        "Seek adventure",
        "Find a safe home",
        "Win public recognition",
        "Earn a promotion",
        "Fulfill a family obligation",
        "Keep a business afloat",
        "Reconcile with an old friend",
        "Find a new purpose",
        "Protect a valuable resource",
        "Deliver an important message",
        "Escape an unhappy arrangement",
        "Secure passage elsewhere",
        "Find a trustworthy partner",
        "Learn the truth about a disappearance",
        "Prevent a feud",
        "Help a struggling apprentice",
        "Recover a lost fortune",
        "Make amends",
        "Protect a witness",
        "Win a competition",
        "Complete an unfinished project",
        "Find a missing relative",
        "Document a historic event",
        "Establish a new settlement",
        "Restore a damaged landmark",
        "Obtain a rare book",
        "Gain the trust of a rival"
    ],
    attitude: [
        "Friendly",
        "Neutral",
        "Neutral",
        "Wary",
        "Hostile",
        "Welcoming",
        "Polite but distant",
        "Businesslike",
        "Guardedly helpful",
        "Openly distrustful",
        "Dismissive",
        "Curious about the party",
        "Impressed",
        "Unimpressed",
        "Reluctantly cooperative",
        "Eager to impress",
        "Protective",
        "Intimidated",
        "Amused",
        "Annoyed",
        "Resentful",
        "Respectful",
        "Patronizing",
        "Indifferent",
        "Sympathetic",
        "Apologetic",
        "Defensive",
        "Flirtatious",
        "Competitive",
        "Anxious to leave",
        "Suspicious of strangers",
        "Cautiously optimistic",
        "Openly argumentative",
        "Interested in bargaining",
        "Waiting for an introduction",
        "Quietly supportive",
        "Testing the party’s intentions",
        "Overly familiar",
        "Formally courteous",
        "Seeking reassurance"
    ],
    secret: [
        "Owes a dangerous person a favor",
        "Conceals a past failure",
        "Knows a useful local rumor",
        "Protects someone wanted by authorities",
        "Has a hidden source of income",
        "Is considering leaving their occupation",
        "Has no significant secret",
        "Uses an assumed name",
        "Cannot read an important document",
        "Has inherited an unexpected debt",
        "Keeps a hidden diary",
        "Has a secret admirer",
        "Is estranged from family",
        "Has a concealed inheritance",
        "Was falsely accused years ago",
        "Knows a hidden route",
        "Has a second occupation",
        "Has promised help to a rival",
        "Is protecting a family reputation",
        "Has misplaced a valuable object",
        "Knows who forged a document",
        "Has a private agreement with a merchant",
        "Is planning to move away",
        "Has an unclaimed reward",
        "Recognizes a stolen heirloom",
        "Is hiding a failed business",
        "Has witnessed an official taking a bribe",
        "Knows a witness who disappeared",
        "Has a disputed claim to property",
        "Secretly supports a charitable cause",
        "Has been receiving anonymous letters",
        "Is searching for a missing sibling",
        "Has a concealed talent",
        "Has exaggerated past achievements",
        "Is keeping someone else’s confidence",
        "Has a hidden cache of supplies",
        "Has been offered a suspicious job",
        "Knows a local legend is false",
        "Is secretly writing a memoir",
        "Has a longstanding feud",
        "Has a forgotten obligation",
        "Has discovered an error in official records",
        "Is quietly saving for an escape",
        "Has a valuable map",
        "Is being impersonated",
        "Has an unexpected benefactor",
        "Has a private reason to avoid a particular place"
    ],
    hook: [
        "Offers information in exchange for help",
        "Needs an escort to safety",
        "Recognizes someone in the party",
        "Has witnessed a suspicious event",
        "Can introduce a useful contact",
        "Has a dispute with a local rival",
        "Requests help locating a missing parcel",
        "Offers a reward for finding a lost heirloom",
        "Needs a neutral witness to a meeting",
        "Asks the party to deliver a sealed letter",
        "Offers shelter in exchange for a favor",
        "Needs help settling a disputed inheritance",
        "Has found an unfamiliar symbol",
        "Wants an independent opinion on a strange discovery",
        "Can arrange transportation for a price",
        "Requests help finding a missing apprentice",
        "Has received a puzzling invitation",
        "Needs assistance repairing essential equipment",
        "Offers a map with a missing section",
        "Knows of an abandoned building worth investigating",
        "Asks the party to identify a mysterious visitor",
        "Needs someone to verify an alibi",
        "Offers introductions to a professional guild",
        "Wants help returning borrowed property",
        "Has discovered a false entry in a ledger",
        "Needs help negotiating a truce",
        "Offers a job with unclear terms",
        "Requests help recovering a stolen document",
        "Has a message meant for someone else",
        "Wants protection during a public meeting",
        "Offers access to restricted records with permission",
        "Has found evidence of a family connection",
        "Needs a guide through unfamiliar territory",
        "Wants help locating an old friend",
        "Offers a rare item in trade",
        "Has overheard a troubling conversation",
        "Needs help finding a trustworthy courier",
        "Asks the party to investigate a missing shipment",
        "Has a deadline to fulfill a promise",
        "Needs a replacement for an absent colleague",
        "Offers a temporary place to work",
        "Wants help organizing a rescue",
        "Has a disputed account of a recent event",
        "Needs assistance identifying an unusual object",
        "Can provide a useful local introduction",
        "Requests help recovering a lost animal",
        "Has discovered a concealed room",
        "Wants someone to investigate a recurring disturbance",
        "Needs help protecting a community resource",
        "Offers a clue to an unresolved mystery",
        "Has been asked to meet an unknown benefactor"
    ],
};

// OCCUPATIONAL RATINGS — Regular baselines: close, ranged, physical, mental, social.
// These are generator guidelines, not mandatory JTTA formulas.
const opponentProfiles = [
    [/sniper/i, 'Marksman', [2,4,3,3,2]],
    [/martial artist/i, 'Martial artist', [4,2,4,3,2]],
    [/special forces/i, 'Special forces', [4,4,4,3,3]],
    [/intelligence agent|detective|federal agent/i, 'Investigator / agent', [3,3,3,4,4]],
    [/physician|surgeon|doctor|medic|healer/i, 'Medical', [2,2,1,4,3]],
    [/politician|diplomat|lawyer/i, 'Negotiator', [2,2,1,3,4]],
    [/scientist|researcher|professor|scholar|cryptographer|analyst/i, 'Academic', [2,2,1,4,2]],
    [/scout|hunter|tracker|survivalist/i, 'Scout / hunter', [2,4,3,3,2]],
    [/pirate|privateer|raider|criminal|outlaw|gangster|bootlegger|smuggler/i, 'Criminal', [3,2,2,2,2]],
    [/police|sheriff|deputy|guard|security|bodyguard/i, 'Security', [3,3,3,2,3]],
    [/soldier|marine|mercenary|militiaman|trooper|officer|sentry|guerrilla|resistance fighter/i, 'Military', [3,3,3,2,2]],
    [/merchant|trader|shopkeeper|socialite|singer|journalist|reporter|teacher/i, 'Social professional', [2,2,1,2,3]],
    [/engineer|technician|mechanic|operator|pilot|driver|artisan|carpenter|blacksmith/i, 'Technical professional', [2,2,1,3,2]]
];
const defaultOpponentProfiles = {
    Civilian: [2,2,1,2,2],
    Specialist: [2,2,1,3,2],
    Combatant: [3,3,2,2,2]
};
// Shared rank order for all NPC formats.
const competenceRanks = ['Novice', 'Regular', 'Veteran', 'Elite'];
const competenceLevels = [1, 3, 5, 7];
const skillUpgradeCosts = [0, 0, 1, 1, 1, 1];
