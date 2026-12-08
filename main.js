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
    console.log("Resource counts: " + resourceArray);

    //magnite aaded8766c227d408032afd18d63561e
    //bismor af0dc4fe8361bb48b32c92cc97e21de7
    //umanite 5f2bcf8347760a42a23b6edc07c0941d
    //croppa 8aa7fb43293a0b49b8be42ffe068a44c
    //enor 488d05146f5f754ba3d4610d08c0603e
    //jadiz 22bc4f7d07d13e43bfca81bd9c14b1af
    //errorCube 5828652c9a5de845a9e2e1b8b463c516
    // phazyonite 67668aae828fdb48a9111e1b912dbfa4
}

document.getElementById("savFileInput").addEventListener("change", loadSavFile);
