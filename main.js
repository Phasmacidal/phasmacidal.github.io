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
//required highest progress for having the achievement pop, in order
const achievementThresholdsForUnlock = [1000];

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
    const seasonArray = getNestedValue(JSONObj, "SeasonSave-Seasons")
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


  //Get achievement stats for a total count




  //Start section for processing custom awards based on stats (not codes)
  
  
}//end parse

document.getElementById("savFileInput").addEventListener("change", loadSavFile);
