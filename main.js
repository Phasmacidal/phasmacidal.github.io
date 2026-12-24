import {convertJsonToSav, convertSavToJson} from "./converter/converter.js";

//for number formatting
const compact = new Intl.NumberFormat('en-US', {
  notation: 'compact',
  maximumFractionDigits: 2,
});

//STAT VAR DECLARES START
var magnite, bismor, umanite, croppa, enor, jadiz, 
    errorCube, phazyonite, blankOC,
    barleybulb, maltStar, starchNut, yeastCone,
    credits;

var seasonlvls = [0, 0, 0, 0, 0, 0, 0];
//pairs of claimed, total
var seasonTrees = [[0, 80], [0, 91], [0, 91], [0, 90], [0, 90], [0, 88], [0, 84]];
// lists of character stats, ordered as Driller, Gunner, Engi, Scout
var classPromos = [0, 0, 0, 0];
var totalEnemiesKilled = 0;
var achievementsCompleted = 0;
//if any of these are wrong, I'm gonna melee a bulk det irl
var achList = [
    {
        guid: "a2783772ea24b041be354096418318ea",
        name: "Drill-by Shooting",
        threshold: 15,
        stat: -1
    },
    {
        guid: "f6a3356bf8658f4994a8b9dfef41d2ec",
        name: "Total Makeover",
        threshold: 1,
        stat: -1
    },
    {
        guid: "ca86613ae25c9e4da35e7ba6d27e9b61",
        name: "Movin' On Up",
        threshold: 1,
        stat: -1
    },
    {
        guid: "bb37dc965570fa44b60b48752fa2a142",
        name: "Corporate Climber",
        threshold: 2,
        stat: -1
    },
    {
        guid: "d09c1103fea7fb4b9a32e23f228976c5",
        name: "Hat Trick",
        threshold: 3,
        stat: -1
    },
    {
        guid: "5d02236c0025ba43ac8868facc0d98fc",
        name: "Full Team Ahead",
        threshold: 4,
        stat: -1
    },
    {
        guid: "ea74e459c28bda43a69efb67af8de6d9",
        name: "Performance Matters",
        threshold: 10,
        stat: -1
    },
    {
        guid: "a1324733a54b7145af0db61f1fd188ab",
        name: "Management Approves",
        threshold: 25,
        stat: -1
    },
    {
        guid: "a69586371d3e824a92fd6706fd478605",
        name: "Feelin' Perky",
        threshold: 10,
        stat: -1
    },
    {
        guid: "8b71131f0f31c944b7ea38604eba0aaa",
        name: "Barrel Rider",
        threshold: 3,
        stat: -1
    },
    {
        guid: "53b4c7d69299d047a9f4262022dc80eb",
        name: "Exploring My Options",
        threshold: 1,
        stat: -1
    },
    {
        guid: "2388651b00f36445ad6dfe13bae2bfba",
        name: "State Of The Art",
        threshold: 1,
        stat: -1
    },
    {
        guid: "d26f4f10b0076a409299cdfd2a22d861",
        name: "Advanced Robotics",
        threshold: 1,
        stat: -1
    },
    {
        guid: "c63bf80204a76e44bb98bee4b5a8f506",
        name: "Big Spender",
        threshold: 25,
        stat: -1
    },
    {
        guid: "0fe7a916e72954448c4603366d44ef0a",
        name: "Self Control",
        threshold: 10,
        stat: -1
    },
    {
        guid: "533553af0a70c5469ca1edc521e1a48c",
        name: "Hit 'em Where It Hurts",
        threshold: 1000,
        stat: -1
    },
    {
        guid: "1ff7824a882c424eadf637b70d97ce19",
        name: "I Like It Down Here",
        threshold: 3600,
        stat: -1
    },
    {
        guid: "f79f1477c263be4fbf3617d438b9a8cd",
        name: "Legendary Miner",
        threshold: 500,
        stat: -1
    },
    {
        guid: "40510143a0594343b6a8089d029143f1",
        name: "Miner",
        threshold: 1,
        stat: -1
    },
    {
        guid: "a6b2002ba57afa43a043fa04e1865e72",
        name: "Expert Miner",
        threshold: 100,
        stat: -1
    },
    {
        guid: "820cc277e86f2340a7cdb1cdcc105a2c",
        name: "It's My Party",
        threshold: 50,
        stat: -1
    },
    {
        guid: "e31db9dad6d2434c96e07e720edf8487",
        name: "Hi Ho, Silver - Away!",
        threshold: 30,
        stat: -1
    },
    {
        guid: "c3ca8cf3b8041f46a4d7d9c16f70cff7",
        name: "Mutated Scavenger",
        threshold: 20,
        stat: -1
    },
    {
        guid: "590e204ac182824a81b46c3c661bbaf8",
        name: "Stepping It Up",
        threshold: 1,
        stat: -1
    },
    {
        guid: "ed03b1978d0bf44db2237bce0bd0d7c3",
        name: "Consistent Performance",
        threshold: 3,
        stat: -1
    },
    {
        guid: "e70f405cc1b620418bf2100542b8f328",
        name: "Mustacho",
        threshold: 5,
        stat: -1
    },
    {
        guid: "6899ffbf886c934387fc6ee6744fa244",
        name: "See You Later, Detonator!",
        threshold: 20,
        stat: -1
    },
    {
        guid: "e9f5908b27b29c41938ec73c290cc56d",
        name: "Now We Have A BET-C",
        threshold: 1,
        stat: -1
    },
    {
        guid: "1e96a9730683ca4cb09940faf21e49c4",
        name: "Approved Greenbeard",
        threshold: 1,
        stat: -1
    },
    {
        guid: "a888e206fb7eb64eb6deadbda98d2155",
        name: "Good Shepherd",
        threshold: 25,
        stat: -1
    },
    {
        guid: "ac399dfb9e12d34dbc4e41d8bdf98897",
        name: "Big Game Hunter",
        threshold: 40,
        stat: -1
    },
    {
        guid: "77310fbd62ee9441b0336b283a8f8e0b",
        name: "Prospector",
        threshold: 20,
        stat: -1
    },
    {
        guid: "65648fa7aef5164f95dbd8fa12304fd7",
        name: "Jeweler",
        threshold: 10,
        stat: -1
    },
    {
        guid: "94c44170708d6844bc561b8f8564ccaa",
        name: "Mini Fixer",
        threshold: 50,
        stat: -1
    },
    {
        guid: "415ac8e8cacee549b7b20a7490de988e",
        name: "Thick-Skinned",
        threshold: 1,
        stat: -1
    },
    {
        guid: "eb71c9219004ac4984b7f24c65b7b913",
        name: "Employee Of The Month",
        threshold: 4,
        stat: -1
    },
    {
        guid: "28b00a0947e6704d865081a553674304",
        name: "Happy Feet",
        threshold: 3600,
        stat: -1
    },
    {
        guid: "25a208f6aa22ad4fa21d019229c0ed55",
        name: "Disc Jockey",
        threshold: 25,
        stat: -1
    },
    {
        guid: "f6306ae726b69f4fb47b2608627e22bc",
        name: "Barrel Kicker",
        threshold: 10,
        stat: -1
    },
    {
        guid: "79ee0cec15644645a4e671a052c7f954",
        name: "Farmer",
        threshold: 30,
        stat: -1
    },
    {
        guid: "2393ffc4385cd44a9a48a32366d96756",
        name: "If Only I Got Paid For This...",
        threshold: 3000,
        stat: -1
    },
    {
        guid: "839268bc20bff145a6ae8ef097e8d916",
        name: "Bring Your A-Game",
        threshold: 1,
        stat: -1
    },
    {
        guid: "e7b9b91801c6374abe337dd9bc870ab3",
        name: "Darwin Award",
        threshold: 1,
        stat: -1
    },
    {
        guid: "305a18283eb4264a90f98dd07c47cf5c",
        name: "What Are These Things?",
        threshold: 5,
        stat: -1
    },
    {
        guid: "29046d060563e14d86f708de0c7c8aec",
        name: "Rock Solid",
        threshold: 5,
        stat: -1
    },
    {
        guid: "8cb8e41aad9ed046a37a435992cd1692",
        name: "Going Deeper",
        threshold: 1,
        stat: -1
    },
    {
        guid: "4c4d42c88955e14dbec2b7c831609707",
        name: "Veteran Diver",
        threshold: 5,
        stat: -1
    },
    {
        guid: "d42843cd2aa93e479b7d24f4825ee4a8",
        name: "Silver-Tier Employee",
        threshold: 1,
        stat: -1
    },
    {
        guid: "c56038580c65a241af4ecb964aaf7b31",
        name: "Pro-Team",
        threshold: 4,
        stat: -1
    },
    {
        guid: "8d5e2d9224cd214797386385c7a67c46",
        name: "The A-Team",
        threshold: 1,
        stat: -1
    },
    {
        guid: "6b5f113c97d12241a6742177db580f61",
        name: "Time Well Spent",
        threshold: 1,
        stat: -1
    },
    {
        guid: "321437b370bfb9479fdc3878d5d8401a",
        name: "Going Lethal",
        threshold: 1,
        stat: -1
    },
    {
        guid: "bc0b6119de3e5c49a54045d050f5a3c7",
        name: "Foreign Objects in the Launch Bay",
        threshold: 1,
        stat: -1
    },
    {
        guid: "32fd4ed01ce8e7489455790680eab3f7",
        name: "That's Not How You Play This Game",
        threshold: 1,
        stat: -1
    },
    {
        guid: "e319ee3c5f8c29489c827badce902504",
        name: "Elite Diver",
        threshold: 1,
        stat: -1
    },
    {
        guid: "ca462ac4436a3342a6bc654a896a99ca",
        name: "Deep For Speed",
        threshold: 1,
        stat: -1
    },
    {
        guid: "58197bd38d5f3d4b8b85b32a1877006a",
        name: "Karl Would Be Proud",
        threshold: 1,
        stat: -1
    },
    {
        guid: "cdc8ea7780efa94a96ea595adc7a2c68",
        name: "Gold-Tier Employee",
        threshold: 1,
        stat: -1
    },
    {
        guid: "737cdbea54f3ae4db141e979c70c18fa",
        name: "Legendary-Team",
        threshold: 4,
        stat: -1
    },
    {
        guid: "0000dc1469864f47bb0c6019a13c363a",
        name: "Bosco, You're The Best",
        threshold: 100,
        stat: -1
    },
    {
        guid: "5a4f00f2d02e3f439dc2cfc8af3096d8",
        name: "Lone Wolf",
        threshold: 10,
        stat: -1
    },
    {
        guid: "e98bbdecbc31044cbe28030b082645b8",
        name: "Car Pool",
        threshold: 5,
        stat: -1
    },
    {
        guid: "a73db495602b4849aae0b45e7bb18271",
        name: "Party Time!",
        threshold: 4,
        stat: -1
    },
    {
        guid: "bf5ad2236d937f46b3f07b80b6e372a3",
        name: "Pest Control",
        threshold: 1,
        stat: -1
    },
    {
        guid: "3c88571960270141a04860b42665157c",
        name: "Just Another Bug Hunt",
        threshold: 1,
        stat: -1
    },
    {
        guid: "eefc465058e8624ebe7e95b1a517639a",
        name: "Designated Decoy",
        threshold: 1,
        stat: -1
    },
    {
        guid: "af0c92872d775e4f893f5b42b9280273",
        name: "Without A Paddle",
        threshold: 1,
        stat: -1
    },
    {
        guid: "4a3269972962c047b378e1cba4bfe031",
        name: "Like A Well-Oiled Machine",
        threshold: 1,
        stat: -1
    },
    {
        guid: "6fe5308a785d304ea84b2e46b25e8ccb",
        name: "Roller Coaster",
        threshold: 120,
        stat: -1
    }
];
var statList = [
  {
    "guid": "00b4ce05ae3fb64faad54777f20fc3ba",
    "name": "Weekly Promotion Assignments",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "fb6def697d7dc446945be089ff5757b0",
    "name": "Facility Unlock Assignment",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "a5d5468d10057f4e89dc740e6a29e1f1",
    "name": "Weapon License Assignments",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "25b829f99213ee4a9869ec16569d241f",
    "name": "Total Credits Tipped",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "3796ad72af4695419f71d5a88c485a64",
    "name": "Bone Fragments (S06)",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "f165765dd92a2341a956b7ab7e342570",
    "name": "Azure Weald",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "c8d72ca0bd467d4f92bee1cb8f09975f",
    "name": "Crystalline Caverns",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "527833fc053c9e47a20c71c739279263",
    "name": "Deep Dives Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "ac1fc6081fe17d4daaeffc8c64aad9c8",
    "name": "Best Deep Dive Time",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "007683095fcff84595d6475228d78133",
    "name": "Deep Scans",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "c4897a0f90059c41a5e1b778fcf859af",
    "name": "Driller",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "39f41f8b87eed544b757ad3084db4a56",
    "name": "Egg Hunts",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "ff10aa15b8bb8f49983b634c1dfe2cc7",
    "name": "Eliminations",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "05fae951892e934f8ca22582e4874338",
    "name": "Elite Deep Dives Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "f7203594bca8654b8749b62a5d683aa2",
    "name": "Best Elite Deep Dive Time",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "d6e1ba9c5d23fa4ab36466778f13da71",
    "name": "Engineer",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "d786609e70dcf747ad2bbfe093708618",
    "name": "Escort Duties",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "4439a4587274144d8ea7871d78bf413f",
    "name": "Industrial Sabotage",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "67b04c64c431c44297b3a24820163e54",
    "name": "Fungus Bogs",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "22249055a35db74eb1fe1f32a5047593",
    "name": "Gunner",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "b0ab4b4701a5594da74b7a19419604cb",
    "name": "Hazard 3+",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "cb53ca795698c64d8e0e017737a2fe88",
    "name": "Hazard 5",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "a128c89baecd5b4ca55e591ea1657604",
    "name": "Heavy Extractions",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "06ae65fe33c85146a8c0d80304e51e3a",
    "name": "Hollow Bough",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "baaceec8b58dfd48846bd67c16d56b90",
    "name": "Glacial Strata",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "f782a6a2aeffae418731fe13541fd8cf",
    "name": "Dense Biozone",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "86fd5f6246223f4e8abe7bb6554d049e",
    "name": "Magma Core",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "a8b3d4e6f87eb549bbdfd70959dc18d4",
    "name": "Mining Expeditions",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "4d9fe46706252a42ab5ced528f37b437",
    "name": "Ossuary Depths",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "fd41463ad3932f4ba378132078b3890f",
    "name": "Point Extractions",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "b787a9dfd242934786b39534939d3e17",
    "name": "Radioactive Exclusion Zone",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "b8a82208f7d6ca45a97ca5c44023e640",
    "name": "On-Site Refining",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "cadd2557633002469cce14ba34dcda05",
    "name": "Salt Pits",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "c282e05dcd38e5468ac2ba9a8c35de5e",
    "name": "Salvage Operations",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "66f2d5273af4cb41bf9bf65907671d9a",
    "name": "Sandblasted Corridors",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "e3e825fc837f354889075523949c2e1a",
    "name": "Scout",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "3c419ab137e6724b9d1756eb82ec84c9",
    "name": "Season Challenges Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "ae890e3a5304604da04cc52959de8a77",
    "name": "Season Events Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "1303e451de761d4796cd0bd5e2a682e0",
    "name": "Secondary Missions Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "75381c780da5e640b49d7f1fffa098ef",
    "name": "Assignment Missions Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "b6c420076d16cc4aa68fa7950cdec328",
    "name": "Assignments Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "d839bca48ae243468b5da06e7bd0e4c8",
    "name": "Missions Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "53f7fe1c000efb439e4d0e11698887ec",
    "name": "Solo Missions Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "11871ba21556ee41b4564d82cb6e6409",
    "name": "Tutorials Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "f59d016eb340534a9b392ac17f734598",
    "name": "Core Rifts Closed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "7c278cd58280dd44972fa08b283906c7",
    "name": "Cosmetic Mastery Levels",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "0d3fa6b2aa694f45808ac6cc42fe1616",
    "name": "Cosmetics Forged",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "ca6cc44c8148554dbd469f2224870718",
    "name": "Forging Mastery Levels",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "3a0ceefa38e9dc49bc0bf2b80d387fae",
    "name": "Weapon Overclocks Forged",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "ef9bfe8e66c7064fbcbf260ff058fd39",
    "name": "Weapon Skins Forged",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "b770e8ab5f0ffa48aa764d839c092f5d",
    "name": "Data Cells Collected",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "fcc4bdafb0400b4caba6b30c506e5b19",
    "name": "Total Downs",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "8fa187f7d6c09a4bb2128d39ca723e36",
    "name": "Downs While Drunk",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "f803c36f7517bf479202063bbe5b68c6",
    "name": "Distance Travelled",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "da7ff06c61da374da5f526e10a9b0629",
    "name": "Special Beers Unlocked",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "111bdae028b21c409579d6f7ff5be606",
    "name": "Beverages Consumed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "2e4784bfaff4614cb340dea1b8611743",
    "name": "Beverage Rounds Ordered",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "34b679e5fc836d458c5e839d9075c06e",
    "name": "Equipment Upgrades Purchased",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "ab69dd4c2fb28842a666841e9b43cb8a",
    "name": "Credits Spent on Jetty Boot",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "e77ad95bdfa17d438e5bfe1ca6bf690a",
    "name": "Enemies Killed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "f86b76d826b95b45a16467936927db1b",
    "name": "Character Level-Ups",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "d0fc16584756b541b8708ffc3c2ac6a2",
    "name": "Minerals Mined",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "5c98d1fe116d004da8d159bd322386ff",
    "name": "Plague Hearts (S04)",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "aefccea9b9762b418b7402de9b27117a",
    "name": "Plague Cleaned",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "bdcc3f1f8121004f95b22c23d1881082",
    "name": "Apoca Bloom",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "f06c98a0b831064f814768b1777bcdff",
    "name": "Boolo Cap",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "a9610daa691fe84aadaee9fd5c750c76",
    "name": "Bha Barnacle",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "fd8044909d293c4abb6a30c4c8d16c65",
    "name": "Glyphid Eggs",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "e66bb4ba96efe1458bda728f1005013e",
    "name": "Dystrum",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "c375787852e61f4bae94b13995d73bc4",
    "name": "Ebonut",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "d6845a5cfad9e6439cf98a66d80c5d73",
    "name": "Gunk Seed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "56ae355d474ec94b9c7eb4eb39d786b0",
    "name": "Fossils",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "fc637f52ca5f664998ccc36dfc83a388",
    "name": "Hollomite",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "6c4d21996eb2644690dcd3618b5b9c27",
    "name": "Fester Fleas",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "57f21f5d735f1944b08a63395ccd6da7",
    "name": "Mission Time",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "dc257ebd58cfd045abcc98c930eaed5e",
    "name": "Accessory Items Purchased",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "c863ff5dd6d4b94d8c171f20e164b5c3",
    "name": "Duck and Covers Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "b2f6d678359a8a4a9f5b54f90b9d1d39",
    "name": "Cave Leech Clusters Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "4b5cae9d52e2b349b2f259b70ce8be1c",
    "name": "Core Corruptions Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "1e703d2914ea704a91674e765e705119",
    "name": "Double Warnings Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "c44aa131f5b988438a19ebadf8d3a354",
    "name": "Exploder Infestations Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "0b5091cc41a0b548b7f26d35fc87a4a8",
    "name": "Haunted Caves Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "ac92c0f444d4954b99ee8e3d0e0d8c3e",
    "name": "Elite Threats Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "d1dab4224a7bca4393275e1efdb285af",
    "name": "Parasites Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "ddf8ebb0b8558047a286d72057aadf33",
    "name": "Lethal Enemies Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "ed18ff9ba468d842905bdc5d6a3af753",
    "name": "Mactera Plagues Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "85beb1807e055947aa4b5e43a2372374",
    "name": "Low Oxygens Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "1705bd8e32402e4e8a4dcda5e21a4974",
    "name": "Shield Disruptions Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "e60541cdf7be654ca7c78df075bcd925",
    "name": "Pit Jaw Colony Missions Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "1fe5c65555717c4a8ecf25a7dea1a71e",
    "name": "Lithophage Outbreaks Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "234d524a08825842a100bcdd77f20476",
    "name": "Regenerative Bugs Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "3e11ee7791d88346bd0e1324827c04ef",
    "name": "Rival Presences Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "1fbb5aefa41b9d469cfd00a899401bda",
    "name": "Ebonite Outbreaks Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "a72ef40e61b7104cb2199b81dceb307e",
    "name": "Scrab Nesting Grounds Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "2b58f4d1b7fecf4db68169e50bc63cc3",
    "name": "Swarmageddons Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "314ec8797cc6444ea8683416d9e394f3",
    "name": "S7 - unknown",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "be48185532f49d45be45a4bf5efaa4cc",
    "name": "S7 - unknown",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "9a51034d7d1037439a4d94df581ab2a7",
    "name": "S7 - unknown",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "bf3edad61b89e5468788004c449f1014",
    "name": "S7 - unknown",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "c8b681e71cca9c45bdd91ac6c4ead4f6",
    "name": "S7 - unknown",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "1a28cd31c745b94b8f151c6efce6e5e1",
    "name": "High Gravity Missions Completed",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  },
  {
    "guid": "c8fa5ecc7aa8df4c9095a4496ec10a21",
    "name": "Nitra Debt",
    "driller": -1,
    "scout": -1,
    "engi": -1,
    "gunner": -1
  }
];

//custom awards each has level 0-3 or 0/1, name, desc
var awards = {
  specialist: {
    level: 0,
    name: "Specialist",
    description: "You know your stuff on one specific class.  The other classes, maybe not so much.",
  },
  balanced: {
    level: 0,
    name: "Balanced",
    description: "The true jack of all trades, you play every class roughly evenly.",
  },
  drillerPlayer: {
    level: 0,
    name: "Driller Player",
    description: "You’ve promoted Driller to at least silver.",
  },
  gunnerPlayer: {
    level: 0,
    name: "Gunner Player",
    description: "You’ve promoted Gunner to at least silver.",
  },
  engiPlayer: {
    level: 0,
    name: "Engineer Player",
    description: "You’ve promoted Engineer to at least silver.",
  },
  scoutPlayer: {
    level: 0,
    name: "Scout Player",
    description: "You’ve promoted scout to at least silver.",
  },
  tutorialCompleted: {
    level: 0,
    name: "Tutorial Completed",
    description: "You completed the tutorial.  Now you can play the game.",
  },
  achievementHunter: {
    level: 0,
    name: "Achievement Hunter",
    description: "You got x/69 of the achievements.  Nice.",
  },
  contentCreator: {
    level: 0,
    name: "ContentCreator",
    description: "Wait a minute, have I seen your name somewhere?",
  },
  dlcCon: {
    level: 0,
    name: "DLC Connoisseur",
    description: "You’ve obtained x/14 of the DLCs.  A true drip connoisseur.",
  },
  supporter: {
    level: 0,
    name: "Supporter",
    description: "You’ve got at least one of the supporter upgrades.",
  },
  phasmacordian: {
    level: 0,
    name: "Phasmacord Member",
    description: "Hey, I know you!",
  },
  hoxxesHiveclear: {
    level: 0,
    name: "Hoxxes HiveClearer",
    description: "You’ve completed Phasmacidal’s Hoxxes HiveClearing challenge.  Hoxxes bends to your will.",
  },
  wereRichPI: {
    level: 0,
    name: "We’re Rich: π",
    description: "You’ve collected 3,141,592 credits or more.",
  },
  wereRichNormal: {
    level: 0,
    name: "We’re Rich!",
    description: "You’ve got some credits in your pouch.",
  },
  lloydsRegular: {
    level: 0,
    name: "Lloyd’s Regular",
    description: "You’ve bought some drinks at the bar.",
  },
  strangeThing: {
    level: 0,
    name: "Strange Thing",
    description: "You’ve found a few ERR://23¤Y%/…  What the heck is this?",
  },
  youtuber: {
    level: 0,
    name: "YOUTUBER",
    description: "You post DRG content on your Youtube Channel at ",
  },
  gsg: {
    level: 0,
    name: "GSG",
    description: "Part of the ship, part of the crew.",
  },
  fomo: {
    level: 0,
    name: "FOMO Enjoyer",
    description: "You got x/13 of the FOMO cosmetics and all you got was this lousy badge.",
  },
  seasonedSeasoner: {
    level: 0,
    name: "Seasoned Seasoner",
    description: "You’ve completed some season passes and trees.",
  },
  seriousOvertime: {
    level: 0,
    name: "Serious Overtime",
    description: "You put some extra hours into a particular season pass.",
  },
  technicalPlayer: {
    level: 0,
    name: "Technical Player",
    description: "You know that the base game is easy, and probably some obscure facts.",
  },
  timeWellSpent: {
    level: 0,
    name: "Time Well Spent",
    description: "You’ve spent some time in the mines.  Time for a shower, miner.",
  },
  blueLevel: {
    level: 0,
    name: "Blue Level go BRR",
    description: "You know that the player level must go up.",
  },
  bismor: {
    level: 0,
    name: "BISMOR",
    description: "Your admiration for bismor knows no bounds.",
  },
  boscoYTB: {
    level: 0,
    name: "Bosco, You’re The Best!",
    description: "You’ve done quite a few solo missions.",
  },
  exterminator: {
    level: 0,
    name: "Exterminator",
    description: "The bug population has been thinned a bit because of you.",
  },
  playercardContributor: {
    level: 0,
    name: "PlayerCard Contributor",
    description: "You’ve suggested a feature that got implemented or pointed out a bug that got squashed.  Thanks :)",
  },
  certifiedGreenbeard: {
    level: 0,
    name: "Certified Greenbeard",
    description: "You’re just getting started.  Welcome to the team.",
  },
  forgeMaster: {
    level: 0,
    name: "forgeMaster",
    description: "You’ve forged all of the overclocks currently in the game.",
  },
  fancyPants: {
    level: 0,
    name: "Fancy Pants",
    description: "You’ve bought out the cosmetic shop.",
  },
  perkedUp: {
    level: 0,
    name: "Perked Up",
    description: "The perk tree never stood a chance.",
  },
  jettyBootMaster: {
    level: 0,
    name: "Jetty Boot Master",
    description: "The Jetty Boot high score in your lobby is 90 or above.",
  },
  barrelHoopMaster: {
    level: 0,
    name: "Barrel Hoop Master",
    description: "Your barrel hoop 100-kick highscore is impressive.",
  },
  barrelArmor: {
    level: 0,
    name: "Barrel Armor",
    description: "You have all of the barrel-related achievements.  Nicely done.",
  },
  deepDiveDoer: {
    level: 0,
    name: "Deep Dive Doer",
    description: "You’ve completed some deep dives.",
  },
  fullMinersManual: {
    level: 0,
    name: "Full Miner’s Manual",
    description: "You have every entry in the miner’s manual unlocked.  Knowledge is power!",
  },
  mushroom: {
    level: 0,
    name: "Mushroom",
    description: "Mushroom.",
  }
};
//STAT VARS END


function loadSavFile() {
    const fileReader = new FileReader();
    fileReader.fileName = this.files[0].name;

    fileReader.onload = function (e) {
        parseSavJson(fileReader.fileName + ".json", convertSavToJson(new Uint8Array(e.target.result)));
    };

    fileReader.readAsArrayBuffer(this.files[0]);
}

//Search the SAV file by name field and return value (may be number or further structure)
function getValueByStatName(JSONObj, statName){
    for (const entry in JSONObj){
        if (JSONObj[entry].name == statName){
            //console.log("GETVALUE found: " + statName + " " + JSONObj[entry].value);
            return JSONObj[entry].value;
        }
    }
    return "NOT FOUND";
}

function getNestedValue(JSONPass, NameStack){
    if(NameStack.indexOf("-") != -1){
        const stack = NameStack.split("-");
        for (const entry in JSONPass){
            if (JSONPass[entry].name == stack[0]){
                //console.log("GETNESTEDVALUE found: " + stack[0] + JSONPass[entry].value);
                return getNestedValue(JSONPass[entry].value, NameStack.substring(NameStack.indexOf("-")+1));
            }
    }
    } else {
        return getValueByStatName(JSONPass, NameStack)
    }
}

function parseSavJson(filename, jsonFile){
    console.log("Starting file parse...");
    const JSONObj = JSON.parse(jsonFile);
    console.log(JSONObj);

    //get resource counts
    const resourceArray = getValueByStatName(JSONObj, "Resources")[0].value;

    //magnite aaded8766c227d408032afd18d63561e
    //bismor af0dc4fe8361bb48b32c92cc97e21de7
    //umanite 5f2bcf8347760a42a23b6edc07c0941d
    //croppa 8aa7fb43293a0b49b8be42ffe068a44c
    //enor 488d05146f5f754ba3d4610d08c0603e
    //jadiz 22bc4f7d07d13e43bfca81bd9c14b1af
    //errorCube 5828652c9a5de845a9e2e1b8b463c516
    //phazyonite 67668aae828fdb48a9111e1b912dbfa4
    //barleyBulb 22daa757ad7a8049891b17edcc2fe098
    //maltStar 41ea550c1d46c54bbe2e9ca5a7accb06
    //starchNut 72312204e287bc41815540a0cf881280
    //yeastCone 078548b93232c04085f892e084a74100
    //blankOC a10cb2853871fb499ac854a1cde2202c
    // Iterate through the resource array and match each resource ID to the name above
    for (const resEntry in resourceArray){
        const resID = resourceArray[resEntry][0];
        const count = Number(resourceArray[resEntry][1]);
        
        switch (resID){
            case "aaded8766c227d408032afd18d63561e":
                magnite = count;
                //console.log("magnite as " + magnite);
                break;
            case "af0dc4fe8361bb48b32c92cc97e21de7":
                bismor = count;
                //console.log("bismor as " + bismor);
                break;
            case "5f2bcf8347760a42a23b6edc07c0941d":
                umanite = count;
                //console.log("umanite as " + umanite);
                break;
            case "8aa7fb43293a0b49b8be42ffe068a44c":
                croppa = count;
                //console.log("croppa as " + croppa);
                break;
            case "488d05146f5f754ba3d4610d08c0603e":
                enor = count;
                //console.log("enor as " + enor);
                break;
            case "22bc4f7d07d13e43bfca81bd9c14b1af":
                jadiz = count;
                //console.log("jadiz as " + jadiz);
                break;
            case "5828652c9a5de845a9e2e1b8b463c516":
                errorCube = count;
                //console.log("errorCube as " + errorCube);
                break;
            case "67668aae828fdb48a9111e1b912dbfa4":
                phazyonite = count;
                //console.log("phazyonite as " + phazyonite);
                break;
            case "22daa757ad7a8049891b17edcc2fe098":
                barleybulb = count;
                //console.log("barleybulb as " + barleybulb);
                break;
            case "41ea550c1d46c54bbe2e9ca5a7accb06":
                maltStar = count;
                //console.log("maltStar as " + maltStar);
                break;
            case "72312204e287bc41815540a0cf881280":
                starchNut = count;
                //console.log("starchNut as " + starchNut);
                break;
            case "078548b93232c04085f892e084a74100":
                yeastCone = count;
                //console.log("yeastCone as " + yeastCone);
                break;
            case "a10cb2853871fb499ac854a1cde2202c":
                blankOC = count;
                //console.log("blankOC as " + blankOC);
                break;
            default:
                console.log("Unknown resource: " + resID + ", " + count);
        }
    }

    //get credit count
    credits = compact.format(Number(getValueByStatName(JSONObj, "Credits")));
    //console.log("Got credits: " + credits);

    //get season levels and trees
    const seasonArray = getNestedValue(JSONObj, "SeasonSave-Seasons");
    //console.log("Got seasons: " + seasonArray);
    for (const seasonEntry in seasonArray){
      const seasonID = seasonArray[seasonEntry][0];
      const seasonLvl = Math.floor(Number(getValueByStatName(seasonArray[seasonEntry][1], "XP"))/5000);
      const seasonTreeArray = getValueByStatName(seasonArray[seasonEntry][1], "NodesBought");
      var seasonNodeClaimed = 0;
      for (const nodeEntry in seasonTreeArray){
        if(seasonTreeArray[nodeEntry][1] == true){
            seasonNodeClaimed ++;
        }
      }

      //Season IDS in order
      //a47d407ec0e4364892ce2e03de7df0b3
      //b860b55f1d1bb54d8ee2e41fda9f5838
      //d8810f6c76d374419ae6a18ef5b3ba26
      //0a3ae2198ca5b649b56e4e11d6762ac6
      //82f3091744bbde4db1a0c6766c0716ef
      //e1bf9763d4582e4fb4f6de7f40554632
      //??
      switch (seasonID){
          case "a47d407ec0e4364892ce2e03de7df0b3":
                seasonlvls[0] = seasonLvl;
                seasonTrees[0][0] = seasonNodeClaimed;
                break;
          case "b860b55f1d1bb54d8ee2e41fda9f5838":
                seasonlvls[1] = seasonLvl;
                seasonTrees[1][0] = seasonNodeClaimed;
                break;
          case "d8810f6c76d374419ae6a18ef5b3ba26":
                seasonlvls[2] = seasonLvl;
                seasonTrees[2][0] = seasonNodeClaimed;
                break;
          case "0a3ae2198ca5b649b56e4e11d6762ac6":
                seasonlvls[3] = seasonLvl;
                seasonTrees[3][0] = seasonNodeClaimed;
                break;
          case "82f3091744bbde4db1a0c6766c0716ef":
                seasonlvls[4] = seasonLvl;
                seasonTrees[4][0] = seasonNodeClaimed;
                break;
          case "e1bf9763d4582e4fb4f6de7f40554632":
                seasonlvls[5] = seasonLvl;
                seasonTrees[5][0] = seasonNodeClaimed;
                break;
          case "ffbb9b9722b47b46b3e678cb06ebe1ec":
                seasonlvls[6] = seasonLvl;
                seasonTrees[6][0] = seasonNodeClaimed;
                break;
          default:
                console.log("Unknown season: " + seasonID + ", " + seasonLvl + ", " + seasonNodeClaimed);
      }
    }

  //console.log("Got seasons levels as: " + seasonlvls);
  //console.log(seasonTrees);

  //get class promos
    const classArray = getValueByStatName(JSONObj, "CharacterSaves");
    for (const classEntry in classArray){
      const classID = getValueByStatName(classArray[classEntry], "SavegameID");
      const classPromo = getValueByStatName(classArray[classEntry], "TimesRetired");

      // Driller: 9edd56f1eebcc5488d5b5e5b80b62db4
      // Gunner: ae56e180fec0c44d96fa29c28366b97b 
      // Engi: 85ef626c65f1024a8dfeb5d0f3909d2e 
      // Scout: 30d8ea17d8fbba4c95306de9655c2f8c
      // Null: 6e68d5d66fe647458ecec5462768b128

      switch (classID){
          case "9edd56f1eebcc5488d5b5e5b80b62db4":
                classPromos[0] = classPromo;
                break;
          case "ae56e180fec0c44d96fa29c28366b97b":
                classPromos[1] = classPromo;
                break;
          case "85ef626c65f1024a8dfeb5d0f3909d2e":
                classPromos[2] = classPromo;
                break;
          case "30d8ea17d8fbba4c95306de9655c2f8c":
                classPromos[3] = classPromo;
                break;
          case "6e68d5d66fe647458ecec5462768b128":
                //This is the class save template, do nothing
                break;        
          default:
                console.log("Unknown class: " + classID + ", " + classPromo);
      }
    }

  //console.log("Got class promos as: " + classPromos);

  //Get enemies killed
  const enemyKillsArray = getValueByStatName(JSONObj, "EnemiesKilled");
  for (const enemyEntry in enemyKillsArray){
    totalEnemiesKilled += enemyKillsArray[enemyEntry][1];
  }
  //console.log("Got total bug kills as: " + totalEnemiesKilled);


  //Get achievements and see how many are unlocked
  const achievementArray = getNestedValue(JSONObj, "AchievementSave-AchievementEntries");
  var achFlag; //use this to mark that a match was found
  for (const achEntry in achievementArray){
    achFlag = 0;
    const achID = getValueByStatName(achievementArray[achEntry], "AchievementSaveID");
    const achStat = getValueByStatName(achievementArray[achEntry], "HighestSavedProgress");

    //this is inefficient af, who cares
    for (const achListEntry in achList){
      if (achList[achListEntry].guid == achID){
        achList[achListEntry].stat = achStat;
        if(achStat >= achList[achListEntry].threshold){
          achievementsCompleted++;
        }
        achFlag = 1;
        break;
      }
    }
    if (!achFlag){
      console.log("Unknown achievement: " + achID + ", " + achStat);
    }
  }
  console.log("Got achievement progress as: " + achievementsCompleted + "/69");
  for (const achListEntry in achList){
    if (achList[achListEntry].stat == -1){
      console.log("Didn't get data for: " + achList[achListEntry].name);
    } else {
      console.log("Got data for: " + achList[achListEntry].name + ", " + achList[achListEntry].stat + "/" + achList[achListEntry].threshold);
    }
  }

  //get statistics per class as saved by the game
  const statArray = getNestedValue(JSONObj, "MissionStatsSave-Counters");
  var statFlag;
  for (const statEntry in statArray){
    statFlag = 0;
    const statID = getValueByStatName(statArray[statEntry], "MissionStatID");
    const classID = getValueByStatName(statArray[statEntry], "PlayerClassID");
    const statVal = getValueByStatName(statArray[statEntry], "Value");
    
    //this is inefficient af, who cares (again!)
    for (const statListEntry in statList){
      if (statList[statListEntry].guid == statID){
        //found the right stat, now match to the class
        switch (classID){
          case "9edd56f1eebcc5488d5b5e5b80b62db4":
                statList[statListEntry].driller = statVal;
                break;
          case "ae56e180fec0c44d96fa29c28366b97b":
                statList[statListEntry].gunner = statVal;
                break;
          case "85ef626c65f1024a8dfeb5d0f3909d2e":
                statList[statListEntry].engi = statVal;
                break;
          case "30d8ea17d8fbba4c95306de9655c2f8c":
                statList[statListEntry].scout = statVal;
                break;
          case "6e68d5d66fe647458ecec5462768b128":
                //This is the class save template, do nothing
                break;        
          default:
                console.log("Unknown class: " + classID);
          }
        
        statFlag = 1;
        break;
      }
    }
    if (!statFlag){
      console.log("Unknown statistic: " + statID + ", " + classID + ", " + statVal);
    }    
  }
  //console.log(statList);

  //Start section for processing custom awards based on stats (not codes)
  
  
}//end parse

document.getElementById("savFileInput").addEventListener("change", loadSavFile);
