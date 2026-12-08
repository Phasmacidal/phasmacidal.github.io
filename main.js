import {convertJsonToSav, convertSavToJson} from "./src/converter/converter.js";

function loadSavFile() {
    const fileReader = new FileReader();
    fileReader.fileName = this.files[0].name;

    fileReader.onload = function (e) {
        parseSavJson(fileReader.fileName + ".json", convertSavToJson(new Uint8Array(e.target.result)));
    };

    fileReader.readAsArrayBuffer(this.files[0]);
}

function parseSavJson(filename, jsonFile){
    console.log(jsonFile);
}

document.getElementById("savFileInput").addEventListener("change", loadSavFile);
