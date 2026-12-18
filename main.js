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
        guid: "9c14fd95ce14f94f936ed566840b9f29",
        altGuid: "a2783772ea24b041be354096418318ea",
        name: "Drill-by Shooting",
        threshold: 15,
        stat: -1
    },
    {
        guid: "70c4f5ff65655d42a1b8f28efd907219",
        altGuid: "f6a3356bf8658f4994a8b9dfef41d2ec",
        name: "Total Makeover",
        threshold: 1,
        stat: -1
    },
    {
        guid: "b421a958d865484fa59fa3377866029b",
        altGuid: "ca86613ae25c9e4da35e7ba6d27e9b61",
        name: "Movin' On Up",
        threshold: 1,
        stat: -1
    },
    {
        guid: "87b710c023c80a4daa9b2ede09ba6029",
        altGuid: "bb37dc965570fa44b60b48752fa2a142",
        name: "Corporate Climber",
        threshold: 2,
        stat: -1
    },
    {
        guid: "7269259dce51514c83b31a44f0575c80",
        altGuid: "d09c1103fea7fb4b9a32e23f228976c5",
        name: "Hat Trick",
        threshold: 3,
        stat: -1
    },
    {
        guid: "97930cc035ca144b9a95d1546d6b9862",
        altGuid: "5d02236c0025ba43ac8868facc0d98fc",
        name: "Full Team Ahead",
        threshold: 4,
        stat: -1
    },
    {
        guid: "a3ec0a736e9e8b4f9610a236f4e99cad",
        altGuid: "ea74e459c28bda43a69efb67af8de6d9",
        name: "Performance Matters",
        threshold: 10,
        stat: -1
    },
    {
        guid: "fe734c41162f754abf0d1ab02b226813",
        altGuid: "a1324733a54b7145af0db61f1fd188ab",
        name: "Management Approves",
        threshold: 25,
        stat: -1
    },
    {
        guid: "3a9d7f191b7afa4b8cd2b8c2248f37e5",
        altGuid: "a69586371d3e824a92fd6706fd478605",
        name: "Feelin' Perky",
        threshold: 10,
        stat: -1
    },
    {
        guid: "3bda1bfedff6ea48b29ad0c7e29d58e7",
        altGuid: "8b71131f0f31c944b7ea38604eba0aaa",
        name: "Barrel Rider",
        threshold: 3,
        stat: -1
    },
    {
        guid: "c47e8be70a35bd4dbe878416d2bae55a",
        altGuid: "53b4c7d69299d047a9f4262022dc80eb",
        name: "Exploring My Options",
        threshold: 1,
        stat: -1
    },
    {
        guid: "0f41e0cc9668b44bb90f7d4262ca1d1f",
        altGuid: "2388651b00f36445ad6dfe13bae2bfba",
        name: "State Of The Art",
        threshold: 1,
        stat: -1
    },
    {
        guid: "595928f1eeaa5c478d84e9bb756657ec",
        altGuid: "d26f4f10b0076a409299cdfd2a22d861",
        name: "Advanced Robotics",
        threshold: 1,
        stat: -1
    },
    {
        guid: "b7e9fb51ac36bb4f860b2d3bdd9943b8",
        altGuid: "c63bf80204a76e44bb98bee4b5a8f506",
        name: "Big Spender",
        threshold: 25,
        stat: -1
    },
    {
        guid: "3137f3d5389b1a4a9db503718b28d858",
        altGuid: "0fe7a916e72954448c4603366d44ef0a",
        name: "Self Control",
        threshold: 10,
        stat: -1
    },
    {
        guid: "c6590f4258e6564f8ea72f998d0f2003",
        altGuid: "533553af0a70c5469ca1edc521e1a48c",
        name: "Hit 'em Where It Hurts",
        threshold: 1000,
        stat: -1
    },
    {
        guid: "ff3e8435c9ac5e40ae58aef09e0b4a0a",
        altGuid: "1ff7824a882c424eadf637b70d97ce19",
        name: "I Like It Down Here",
        threshold: 3600,
        stat: -1
    },
    {
        guid: "de6d8a976e960c40a16a324fbf9a2505",
        altGuid: "f79f1477c263be4fbf3617d438b9a8cd",
        name: "Legendary Miner",
        threshold: 500,
        stat: -1
    },
    {
        guid: "7284a85f7333e24bb3c393a697a7b3ad",
        altGuid: "40510143a0594343b6a8089d029143f1",
        name: "Miner",
        threshold: 1,
        stat: -1
    },
    {
        guid: "7bdbaa485f93584bbd80366754818ff9",
        altGuid: "a6b2002ba57afa43a043fa04e1865e72",
        name: "Expert Miner",
        threshold: 100,
        stat: -1
    },
    {
        guid: "3d9d9ffecb6bc245bc4c99f5c22cd6c4",
        altGuid: "820cc277e86f2340a7cdb1cdcc105a2c",
        name: "It's My Party",
        threshold: 50,
        stat: -1
    },
    {
        guid: "ac6b814f73c7bb4b9f79c011e0a0b5f7",
        altGuid: "e31db9dad6d2434c96e07e720edf8487",
        name: "Hi Ho, Silver - Away!",
        threshold: 30,
        stat: -1
    },
    {
        guid: "e4bb310bd292334f84a2f7d184e193fe",
        altGuid: "c3ca8cf3b8041f46a4d7d9c16f70cff7",
        name: "Mutated Scavenger",
        threshold: 20,
        stat: -1
    },
    {
        guid: "eb3abf873d9eb540b48e10816fe619c9",
        altGuid: "590e204ac182824a81b46c3c661bbaf8",
        name: "Stepping It Up",
        threshold: 1,
        stat: -1
    },
    {
        guid: "f8c93f3b603277439aa2e55cb229073d",
        altGuid: "ed03b1978d0bf44db2237bce0bd0d7c3",
        name: "Consistent Performance",
        threshold: 3,
        stat: -1
    },
    {
        guid: "b69030a1803a9a40a3524360b432d292",
        altGuid: "e70f405cc1b620418bf2100542b8f328",
        name: "Mustacho",
        threshold: 5,
        stat: -1
    },
    {
        guid: "7d2d460b92fa1b4a8a5df37dfca3d98d",
        altGuid: "6899ffbf886c934387fc6ee6744fa244",
        name: "See You Later, Detonator!",
        threshold: 20,
        stat: -1
    },
    {
        guid: "843520149f0c9b4fb6a4c2e19294394a",
        altGuid: "e9f5908b27b29c41938ec73c290cc56d",
        name: "Now We Have A BET-C",
        threshold: 1,
        stat: -1
    },
    {
        guid: "ccaf853548966349b93856a700e7b466",
        altGuid: "1e96a9730683ca4cb09940faf21e49c4",
        name: "Approved Greenbeard",
        threshold: 1,
        stat: -1
    },
    {
        guid: "2b69d540855ef145985bde38a92be7c6",
        altGuid: "a888e206fb7eb64eb6deadbda98d2155",
        name: "Good Shepherd",
        threshold: 25,
        stat: -1
    },
    {
        guid: "a923d5b1279b014b86f5a66eb3b1a736",
        altGuid: "ac399dfb9e12d34dbc4e41d8bdf98897",
        name: "Big Game Hunter",
        threshold: 40,
        stat: -1
    },
    {
        guid: "7dc00639d32f574b9aa4873c7d890a17",
        altGuid: "77310fbd62ee9441b0336b283a8f8e0b",
        name: "Prospector",
        threshold: 20,
        stat: -1
    },
    {
        guid: "9b9662318408684e84145cfabb78f119",
        altGuid: "65648fa7aef5164f95dbd8fa12304fd7",
        name: "Jeweler",
        threshold: 10,
        stat: -1
    },
    {
        guid: "c1c72594656bf14f98bb3731439af9fb",
        altGuid: "94c44170708d6844bc561b8f8564ccaa",
        name: "Mini Fixer",
        threshold: 50,
        stat: -1
    },
    {
        guid: "9e1603d08e6e19409af98f70be3086c2",
        altGuid: "415ac8e8cacee549b7b20a7490de988e",
        name: "Thick-Skinned",
        threshold: 1,
        stat: -1
    },
    {
        guid: "81e111ac3e7f624d962200cb24964da4",
        altGuid: "eb71c9219004ac4984b7f24c65b7b913",
        name: "Employee Of The Month",
        threshold: 4,
        stat: -1
    },
    {
        guid: "a2d9e703d8c51f4ca229802e1d065415",
        altGuid: "28b00a0947e6704d865081a553674304",
        name: "Happy Feet",
        threshold: 3600,
        stat: -1
    },
    {
        guid: "b55165d119a8414482405478d6a6fd04",
        altGuid: "25a208f6aa22ad4fa21d019229c0ed55",
        name: "Disc Jockey",
        threshold: 25,
        stat: -1
    },
    {
        guid: "1119fda06127474eaf6baa5479cfe85a",
        altGuid: "f6306ae726b69f4fb47b2608627e22bc",
        name: "Barrel Kicker",
        threshold: 10,
        stat: -1
    },
    {
        guid: "129e8dd789ede74a93a359f15e3eb4d5",
        altGuid: "79ee0cec15644645a4e671a052c7f954",
        name: "Farmer",
        threshold: 30,
        stat: -1
    },
    {
        guid: "5ed2ad31e4daaa4b885f318cdf4661cc",
        altGuid: "2393ffc4385cd44a9a48a32366d96756",
        name: "If Only I Got Paid For This...",
        threshold: 3000,
        stat: -1
    },
    {
        guid: "69a3f8dcdd5492449dcacebfe8e0717d",
        altGuid: "839268bc20bff145a6ae8ef097e8d916",
        name: "Bring Your A-Game",
        threshold: 1,
        stat: -1
    },
    {
        guid: "434ff6e2d148cb41a6455701407a2cad",
        altGuid: "e7b9b91801c6374abe337dd9bc870ab3",
        name: "Darwin Award",
        threshold: 1,
        stat: -1
    },
    {
        guid: "06a441eafc7a8c4aa77f24cd1e37cd17",
        altGuid: "305a18283eb4264a90f98dd07c47cf5c",
        name: "What Are These Things?",
        threshold: 5,
        stat: -1
    },
    {
        guid: "e70c12ec1619a54aa440f71c39082b20",
        altGuid: "29046d060563e14d86f708de0c7c8aec",
        name: "Rock Solid",
        threshold: 5,
        stat: -1
    },
    {
        guid: "1c1d43ac801a5f4cae9aec5ec36109c2",
        altGuid: "8cb8e41aad9ed046a37a435992cd1692",
        name: "Going Deeper",
        threshold: 1,
        stat: -1
    },
    {
        guid: "41ea90571c0e95478e75ee5a29aa2bb4",
        altGuid: "4c4d42c88955e14dbec2b7c831609707",
        name: "Veteran Diver",
        threshold: 5,
        stat: -1
    },
    {
        guid: "9d1493651cef434aa197cbeea0c29d65",
        altGuid: "d42843cd2aa93e479b7d24f4825ee4a8",
        name: "Silver-Tier Employee",
        threshold: 1,
        stat: -1
    },
    {
        guid: "4dabc1bacae791429e29b1b245730af5",
        altGuid: "c56038580c65a241af4ecb964aaf7b31",
        name: "Pro-Team",
        threshold: 4,
        stat: -1
    },
    {
        guid: "f4c39cf4a968ec48b4ca1ff1ee929b32",
        altGuid: "8d5e2d9224cd214797386385c7a67c46",
        name: "The A-Team",
        threshold: 1,
        stat: -1
    },
    {
        guid: "b8c43d17a855a249ab3bf50de3afee62",
        altGuid: "6b5f113c97d12241a6742177db580f61",
        name: "Time Well Spent",
        threshold: 1,
        stat: -1
    },
    {
        guid: "7644986eb0540347957c51cb5d7b1128",
        altGuid: "321437b370bfb9479fdc3878d5d8401a",
        name: "Going Lethal",
        threshold: 1,
        stat: -1
    },
    {
        guid: "25c1974ae2518e4ba2aced40dfec3bb6",
        altGuid: "bc0b6119de3e5c49a54045d050f5a3c7",
        name: "Foreign Objects in the Launch Bay",
        threshold: 1,
        stat: -1
    },
    {
        guid: "9e02eeb2e4c49c48ae3854c749b18943",
        altGuid: "32fd4ed01ce8e7489455790680eab3f7",
        name: "That's Not How You Play This Game",
        threshold: 1,
        stat: -1
    },
    {
        guid: "8062669518b2e847ad711cc538aa4566",
        altGuid: "e319ee3c5f8c29489c827badce902504",
        name: "Elite Diver",
        threshold: 1,
        stat: -1
    },
    {
        guid: "3d8f03dcda3dff4e9a80d903f24205a4",
        altGuid: "ca462ac4436a3342a6bc654a896a99ca",
        name: "Deep For Speed",
        threshold: 1,
        stat: -1
    },
    {
        guid: "52e01201422d604b9b7de74a372f8d05",
        altGuid: "58197bd38d5f3d4b8b85b32a1877006a",
        name: "Karl Would Be Proud",
        threshold: 1,
        stat: -1
    },
    {
        guid: "e3e3c7651fc9bd40bf495e6af4bbef43",
        altGuid: "cdc8ea7780efa94a96ea595adc7a2c68",
        name: "Gold-Tier Employee",
        threshold: 1,
        stat: -1
    },
    {
        guid: "5b7e56c8bd0eb64ab36601f8fc2d59c4",
        altGuid: "737cdbea54f3ae4db141e979c70c18fa",
        name: "Legendary-Team",
        threshold: 4,
        stat: -1
    },
    {
        guid: "df3d85911d1fba4285d10158256b7ff7",
        altGuid: "0000dc1469864f47bb0c6019a13c363a",
        name: "Bosco, You're The Best",
        threshold: 100,
        stat: -1
    },
    {
        guid: "31779879a3957846a992c72fbee8c789",
        altGuid: "5a4f00f2d02e3f439dc2cfc8af3096d8",
        name: "Lone Wolf",
        threshold: 10,
        stat: -1
    },
    {
        guid: "7a92c0af10fee842931dbd8b50f15343",
        altGuid: "e98bbdecbc31044cbe28030b082645b8",
        name: "Car Pool",
        threshold: 5,
        stat: -1
    },
    {
        guid: "5ad17b6aa94e5746a2d82bda1f4bd0e1",
        altGuid: "a73db495602b4849aae0b45e7bb18271",
        name: "Party Time!",
        threshold: 4,
        stat: -1
    },
    {
        guid: "f106d206129e244ea416f77485383df6",
        altGuid: "6f8f7008bfbec4468789a47f55e83801",
        name: "Pest Control",
        threshold: 1,
        stat: -1
    },
    {
        guid: "4530503b942b59428bc8dd66177e35c9",
        altGuid: "62fc668d4f006a43906c9be16a45a741",
        name: "Just Another Bug Hunt",
        threshold: 1,
        stat: -1
    },
    {
        guid: "414c775b59ff4e43a886ae3f1e06c249",
        altGuid: "560e467542b482419f24594b2e34fd03",
        name: "Designated Decoy",
        threshold: 1,
        stat: -1
    },
    {
        guid: "b3605953df93fa4cb834b8624269f29f",
        altGuid: "af0c92872d775e4f893f5b42b9280273",
        name: "Without A Paddle",
        threshold: 1,
        stat: -1
    },
    {
        guid: "2a3e9eb5eaa1f049ad168bb79dcb2643",
        altGuid: "4a3269972962c047b378e1cba4bfe031",
        name: "Like A Well-Oiled Machine",
        threshold: 1,
        stat: -1
    },
    {
        guid: "f9c9e31bba17b34195c16558afcb8ec7",
        altGuid: "6fe5308a785d304ea84b2e46b25e8ccb",
        name: "Roller Coaster",
        threshold: 120,
        stat: -1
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
      if (achList[achListEntry].guid == achID || achList[achListEntry].altGuid == achID ||){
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
    }
  }


  //Start section for processing custom awards based on stats (not codes)
  
  
}//end parse

document.getElementById("savFileInput").addEventListener("change", loadSavFile);
