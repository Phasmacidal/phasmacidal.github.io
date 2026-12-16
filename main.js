import {convertJsonToSav, convertSavToJson} from "./converter/converter.js";

//for number formatting
const compact = new Intl.NumberFormat('en-US', {
  notation: 'compact',
  maximumFractionDigits: 2,
});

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
    var JSONObj = JSON.parse(jsonFile);
    console.log(JSONObj);

    //STAT VAR DECLARES START
    var magnite, bismor, umanite, croppa, enor, jadiz, 
        errorCube, phazyonite, blankOC,
        barleybulb, maltStar, starchNut, yeastCone,
        credits;

    var seasonlvls = [0, 0, 0, 0, 0, 0, 0];
    //pairs of claimed, total
    var seasonTrees = [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]];
    //pair of completed, total
    var achievements = [0, 0];
    // lists of character stats, ordered as Driller, Gunner, Engi, Scout
    var classPromos = [0, 0, 0, 0];
    var totalEnemiesKilled = 0;
    //STAT VARS END

    //get resource counts
    var resourceArray = getValueByStatName(JSONObj, "Resources")[0].value;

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
    var seasonArray = getNestedValue(JSONObj, "SeasonSave-Seasons")
    //console.log("Got seasons: " + seasonArray);
    for (const seasonEntry in seasonArray){
      const seasonID = seasonArray[seasonEntry][0];
      const seasonLvl = Math.floor(Number(getValueByStatName(seasonArray[seasonEntry][1], "XP"))/5000);
      const seasonTreeArray = getValueByStatName(seasonArray[seasonEntry][1], "NodesBought");
      const seasonNodeTotal = 0;
      const seasonNodeClaimed = 0;
      for (const nodeEntry in seasonTreeArray){
        if(seasonTreeArray[nodeEntry][1] == true){
            seasonNodeClaimed ++;
        }
        seasonNodeTotal++;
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
                seasonTrees[0] = [seasonNodeClaimed, seasonNodeTotal];
                break;
          case "b860b55f1d1bb54d8ee2e41fda9f5838":
                seasonlvls[1] = seasonLvl;
                seasonTrees[1] = [seasonNodeClaimed, seasonNodeTotal];
                break;
          case "d8810f6c76d374419ae6a18ef5b3ba26":
                seasonlvls[2] = seasonLvl;
                seasonTrees[2] = [seasonNodeClaimed, seasonNodeTotal];
                break;
          case "0a3ae2198ca5b649b56e4e11d6762ac6":
                seasonlvls[3] = seasonLvl;
                seasonTrees[3] = [seasonNodeClaimed, seasonNodeTotal];
                break;
          case "82f3091744bbde4db1a0c6766c0716ef":
                seasonlvls[4] = seasonLvl;
                seasonTrees[4] = [seasonNodeClaimed, seasonNodeTotal];
                break;
          case "e1bf9763d4582e4fb4f6de7f40554632":
                seasonlvls[5] = seasonLvl;
                seasonTrees[5] = [seasonNodeClaimed, seasonNodeTotal];
                break;
          case "ffbb9b9722b47b46b3e678cb06ebe1ec":
                seasonlvls[6] = seasonLvl;
                seasonTrees[6] = [seasonNodeClaimed, seasonNodeTotal];
                break;
          default:
                console.log("Unknown season: " + seasonID + ", " + seasonLvl + ", " + seasonNodeClaimed);
      }
    }

  //console.log("Got seasons levels as: " + seasonlvls);
  console.log(seasonTrees);

  //get class promos
    var classArray = getValueByStatName(JSONObj, "CharacterSaves");
    for (const classEntry in classArray){
      const classID = getValueByStatName(classArray[classEntry], "SavegameID");
      const classPromo = getValueByStatName(classArray[classEntry], "TimesRetired");

      // Driller: 9edd56f1eebcc5488d5b5e5b80b62db4
      // Gunner: ae56e180fec0c44d96fa29c28366b97b ??
      // Engi: 85ef626c65f1024a8dfeb5d0f3909d2e ??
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
  var enemyKillsArray = getValueByStatName(JSONObj, "EnemiesKilled");
  for (const enemyEntry in enemyKillsArray){
    totalEnemiesKilled += enemyKillsArray[enemyEntry][1];
  }
  //console.log("Got total bug kills as: " + totalEnemiesKilled);
  
}//end parse

document.getElementById("savFileInput").addEventListener("change", loadSavFile);
