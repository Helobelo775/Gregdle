let secretTarget;
let ended = false;
let guessedList = [];

function calcVolume(dimStr) {
    return dimStr.split('x').map(Number).reduce((a, b) => a * b, 1);
}

function checkIO(guessVal, targetVal) {
    if (guessVal === targetVal) return "correct";
    if (guessVal === "Both" || targetVal === "Both") return "partial";
    return "wrong";
}

function startNewGame() {
    secretTarget = db[Math.floor(Math.random() * db.length)];
    ended = false;
    guessedList = [];
    document.getElementById("gridBody").innerHTML = "";
    document.getElementById("statusOutput").innerText = "";
    document.getElementById("resetBtn").style.display = "none";
    document.getElementById("submitBtn").disabled = false;
    document.getElementById("machineInput").value = "";
    document.getElementById("machineInput").disabled = false;
    hideSuggestions();
}

function filterInput() {
    const inputVal = document.getElementById("machineInput").value.toLowerCase().trim();
    const sugBox = document.getElementById("suggestions");
    sugBox.innerHTML = "";

    if (!inputVal) {
        sugBox.style.display = "none";
        return;
    }

    const filtered = db.filter((machine) => {
        const matchesName = machine.name.toLowerCase().includes(inputVal);
        const matchesAlias = machine.aliases && machine.aliases.some((alias) => alias.toLowerCase().includes(inputVal));
        const matchesPurpose = machine.purpose && machine.purpose.toLowerCase().includes(inputVal);
        const notGuessed = !guessedList.includes(machine.name.toLowerCase());
        return (matchesName || matchesAlias || matchesPurpose) && notGuessed;
    });

    if (filtered.length === 0) {
        sugBox.style.display = "none";
        return;
    }

    filtered.forEach((item) => {
        const div = document.createElement("div");
        div.className = "suggestion-item";

        const nameSpan = document.createElement("span");
        nameSpan.innerText = item.name;
        div.appendChild(nameSpan);

        if (item.aliases && item.aliases.length > 0) {
            const aliasSpan = document.createElement("span");
            aliasSpan.className = "alias-hint";
            aliasSpan.innerText = `(${item.aliases.join(", ").toUpperCase()})`;
            div.appendChild(aliasSpan);
        }

        div.onclick = () => {
            document.getElementById("machineInput").value = item.name;
            hideSuggestions();
        };

        sugBox.appendChild(div);
    });

    sugBox.style.display = "block";
}

function hideSuggestions() {
    document.getElementById("suggestions").style.display = "none";
}

function submitGuess() {
    if (ended) return;

    const inputVal = document.getElementById("machineInput").value.toLowerCase().trim();
    const guess = db.find((machine) =>
        machine.name.toLowerCase() === inputVal ||
        (machine.aliases && machine.aliases.map((alias) => alias.toLowerCase()).includes(inputVal))
    );

    if (!guess) return;

    guessedList.push(guess.name.toLowerCase());

    const row = document.createElement("tr");

    const cName = document.createElement("td");
    cName.innerText = guess.name;
    cName.className = guess.name === secretTarget.name ? "correct" : "wrong";
    row.appendChild(cName);

    const cTier = document.createElement("td");
    const gIdx = tierOrder.indexOf(guess.tier);
    const tIdx = tierOrder.indexOf(secretTarget.tier);
    cTier.className = gIdx === tIdx ? "correct" : "wrong";
    cTier.innerText = guess.tier + (gIdx === tIdx ? "" : (gIdx < tIdx ? " ↑" : " ↓"));
    row.appendChild(cTier);

    const cStruct = document.createElement("td");
    cStruct.innerText = guess.struct;
    cStruct.className = guess.struct === secretTarget.struct ? "correct" : "wrong";
    row.appendChild(cStruct);

    const cPurpose = document.createElement("td");
    cPurpose.innerText = guess.purpose || "Unknown";
    cPurpose.className = guess.purpose === secretTarget.purpose ? "correct" : "wrong";
    row.appendChild(cPurpose);

    const cDim = document.createElement("td");
    cDim.innerText = guess.dim;
    if (guess.dim === secretTarget.dim) {
        cDim.className = "correct";
    } else {
        cDim.className = "wrong";
        cDim.innerText += calcVolume(guess.dim) < calcVolume(secretTarget.dim) ? " ↑" : " ↓";
    }
    row.appendChild(cDim);

    const cCoils = document.createElement("td");
    cCoils.innerText = guess.coils;
    cCoils.className = guess.coils === secretTarget.coils ? "correct" : "wrong";
    row.appendChild(cCoils);

    const cIn = document.createElement("td");
    cIn.innerText = guess.inType;
    cIn.className = checkIO(guess.inType, secretTarget.inType);
    row.appendChild(cIn);

    const cOut = document.createElement("td");
    cOut.innerText = guess.outType;
    cOut.className = checkIO(guess.outType, secretTarget.outType);
    row.appendChild(cOut);

    document.getElementById("gridBody").appendChild(row);
    document.getElementById("machineInput").value = "";

    if (guess.name === secretTarget.name) {
        document.getElementById("statusOutput").innerText = "nice";
        document.getElementById("statusOutput").style.color = "#4caf50";
        document.getElementById("submitBtn").disabled = true;
        document.getElementById("machineInput").disabled = true;
        document.getElementById("resetBtn").style.display = "block";
        ended = true;
    }
}

document.addEventListener("click", function (event) {
    if (event.target.id !== "machineInput") hideSuggestions();
});

document.getElementById("machineInput").addEventListener("keydown", function (event) {
    if (event.key === "Enter") submitGuess();
});

startNewGame();
