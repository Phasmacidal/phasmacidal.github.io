import {convertJsonToSav, convertSavToJson} from "./src/converter/converter.js";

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
    for (var entry in JSONObj){
        if (entry.name == statName){
            return entry.value;
        }
    }
}

function parseSavJson(filename, jsonFile){
    console.log("Starting file parse...");
    const JSONObj = JSON.Parse(jsonFile);

    //declare all stat vars
    var playtime, magnite, bismor, umanite, croppa, enor, jadiz, errorCube, phazyonite;

    //get playtime and convert to hours
    playtime = Math.floor(getValueByStatName(JSONbj, TotalPlayTimeSeconds)/3600);
    console.log("Found game hours as: " + playtime);

    //get resource counts
    var resourceArray = getValueByStatName(JSONbj, Resources).value;
    console.log("Resource counts: " + resourceArray;
}

document.getElementById("savFileInput").addEventListener("change", loadSavFile);
