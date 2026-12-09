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
    for (const entry in JSONObj){
        console.log(JSONObj[entry]);
        if (JSONObj[entry].name == statName){
            console.log("GETVALUE found: " + statName + JSONObj[entry].value);
            return JSONObj[entry].value;
        }
    }
    return "NOT FOUND";
}

function getNestedValue(JSONObj, NameStack){
    if(NameStack.indexof("-") != -1){
        const stack = NameStack.split("-");
        for (const entry in JSONObj){
            if (JSONObj[entry].name == stack[0]){
                console.log("GETNESTEDVALUE found: " + stack[0] + JSONObj[entry].value);
                return getNestedValue(JSONObj[entry].value, NameStack.substring(NameStack.indexof("-")+1));
            }
    }
    } else {
        return getValueByStatName(JSONObj, NameStack)
    }
}

function parseSavJson(filename, jsonFile){
    console.log("Starting file parse...");
    var JSONObj = JSON.parse(jsonFile);
    console.log(JSONObj);

    //declare all stat vars
    var magnite, bismor, umanite, croppa, enor, jadiz, errorCube, phazyonite, barleybulb, maltStar, starchNut, yeastCone,
        credits;

    //get resource counts
    var resourceArray = getValueByStatName(JSONObj, "Resources")[0].value;
    console.log("Resource counts: " + resourceArray);

    
    //magnite aaded8766c227d408032afd18d63561e
    //bismor af0dc4fe8361bb48b32c92cc97e21de7
    //umanite 5f2bcf8347760a42a23b6edc07c0941d
    //croppa 8aa7fb43293a0b49b8be42ffe068a44c
    //enor 488d05146f5f754ba3d4610d08c0603e
    //jadiz 22bc4f7d07d13e43bfca81bd9c14b1af
    //errorCube 5828652c9a5de845a9e2e1b8b463c516
    //phazyonite 67668aae828fdb48a9111e1b912dbfa4
    //barleyBulb
    //maltStar
    //starchNut
    //yeastCone
    //blankOC
    // Iterate through the resource array and match each resource ID to the name above
    for (const resEntry in resourceArray){
        const ID = resourceArray[resEntry][0];
        const count = Number(resourceArray[resEntry][1]);

        switch (ID){
            case "aaded8766c227d408032afd18d63561e":
                magnite = count;
            case "af0dc4fe8361bb48b32c92cc97e21de7":
                bismor = count;
            case "5f2bcf8347760a42a23b6edc07c0941d":
                umanite = count;
            case "8aa7fb43293a0b49b8be42ffe068a44c":
                croppa = count;
            case "488d05146f5f754ba3d4610d08c0603e":
                enor = count;
            case "22bc4f7d07d13e43bfca81bd9c14b1af":
                jadiz = count;
            case "5828652c9a5de845a9e2e1b8b463c516":
                errorCube = count;
            case "67668aae828fdb48a9111e1b912dbfa4":
                phazyonite = count;
            default:
                console.log("Unknown resource: " + ID + ", " + count);
        }
    }

    //get credit count
    credits = Number(getValueByStatName(JSONObj, "Credits"));
    console.log("Got credits: " + credits);
    
}

document.getElementById("savFileInput").addEventListener("change", loadSavFile);
