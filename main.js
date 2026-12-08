import {convertJsonToSav, convertSavToJson} from "./src/converter/converter.js";

function loadSavFile() {
    const fileReader = new FileReader();
    fileReader.fileName = this.files[0].name;

    fileReader.onload = function (e) {
        parseSavJson(fileReader.fileName + ".json", convertSavToJson(new Uint8Array(e.target.result)));
    };

    fileReader.readAsArrayBuffer(this.files[0]);
}

function getValueByStatName(JSONObj, statName){
    for (var entry in JSONObj){
        if (entry.name == statName){
            return entry.value;
        }
    }
}

function parseSavJson(filename, jsonFile){
    console.log("Starting file parse...");
    const JSONObj = JSON.Pasrse(jsonFile);

    //declare all stat vars
    var playtime;

    //get playtime and convert to hours
    playtime = Math.floor(getValueByStatName(JSONbj, TotalPlayTimeSeconds)/3600);
    console.log(playtime);
}

document.getElementById("savFileInput").addEventListener("change", loadSavFile);
