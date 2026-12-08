import {convertJsonToSav, convertSavToJson} from "./src/converter/converter.js";

function loadSavFile() {
    const fileReader = new FileReader();
    fileReader.fileName = this.files[0].name;

    fileReader.onload = function (e) {
        downloadJson(fileReader.fileName + ".json", convertSavToJson(new Uint8Array(e.target.result)));
    };

    fileReader.readAsArrayBuffer(this.files[0]);
}

document.getElementById("savFileInput").addEventListener("change", loadSavFile);
