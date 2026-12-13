// Track the number of selected players and store their information.
let playerCount = 0;
let selectedPlayers = [];

// Add a player while preventing duplicates and limiting selections to three.
function addPlayer(name, position) {
    // Create a player object with its name, position and display method.
    const player = {
        name: name,
        position: position,

        getLabel() {
            return this.name + " (" + this.position + ")";
        }
    };

    let alreadySelected = false;

    for (let i = 0; i < selectedPlayers.length; i++) {
        if (selectedPlayers[i].name === name) {
            alreadySelected = true;
        }
    }

    if (alreadySelected) {
        document.getElementById("player-count").textContent =
            "You already selected this player!";
    } else if (playerCount < 3) {
        selectedPlayers.push(player);
        playerCount = playerCount + 1;
        savePlayers();

        let remainingSpots = 3 - playerCount;
        let playerList = "";

        for (let i = 0; i < selectedPlayers.length; i++) {
            if (i > 0) {
                playerList = playerList + ", ";
            }

            playerList = playerList + selectedPlayers[i].getLabel();
        }

        document.getElementById("selected-players").textContent =
            playerList;

        document.getElementById("player-count").textContent =
            playerCount + " of 3 players selected. " +
            remainingSpots + " spots remaining.";
    } else {
        document.getElementById("player-count").textContent =
            "Your Big Three is full!";
    }
}

// Clear all selected players and reset the count.
function resetPlayers() {
    selectedPlayers = [];
    playerCount = 0;
    savePlayers();
    document.getElementById("player-count").textContent =
        "0 of 3 players selected";
    document.getElementById("selected-players").textContent = "";
}

// Filter player profiles by name and offensive or defensive position.
function searchPlayers() {
    let search = document.getElementById("player-search").value.toLowerCase();
    let filter = document.getElementById("position-filter").value;
    let players = document.getElementsByClassName("player");
    let matches = 0;

    for (let i = 0; i < players.length; i++) {
        let name = players[i].querySelector("h2").textContent.toLowerCase();
        let side = players[i].dataset.side;

        if (name.includes(search) && (filter === "all" || filter === side)) {
            players[i].style.display = "";
            matches = matches + 1;
        } else {
            players[i].style.display = "none";
        }
    }

    document.getElementById("search-feedback").textContent =
        matches + " matching players";
}

// Find and remove a specific player from the selected players array.
function removePlayer(name) {
    let index = selectedPlayers.findIndex(function (player) {
        return player.name === name;
    });

    if (index !== -1) {
        selectedPlayers.splice(index, 1);
        playerCount = playerCount - 1;
        savePlayers();

        let remainingSpots = 3 - playerCount;
        let playerList = "";

        for (let i = 0; i < selectedPlayers.length; i++) {
            if (i > 0) {
                playerList = playerList + ", ";
            }

            playerList = playerList + selectedPlayers[i].getLabel();
        }

        document.getElementById("selected-players").textContent =
            playerList;

        document.getElementById("player-count").textContent =
            playerCount + " of 3 players selected. " +
            remainingSpots + " spots remaining.";
    } else {
        document.getElementById("player-count").textContent =
            "This player is not selected!";
    }
}

// Save the selected players in browser storage.
function savePlayers() {
    try {
        localStorage.setItem("eaglesBigThree", JSON.stringify(selectedPlayers));
    } catch (error) {
        console.log("Unable to save players.");
    }
}

// Restore previously selected players when the page loads.
function loadPlayers() {
    try {
        let saved = localStorage.getItem("eaglesBigThree");

        if (saved !== null) {
            let savedPlayers = JSON.parse(saved);

            for (let i = 0; i < savedPlayers.length; i++) {
                addPlayer(savedPlayers[i].name, savedPlayers[i].position);
            }
        }
    } catch (error) {
        console.log("Unable to load saved players.");
    }
}

loadPlayers();