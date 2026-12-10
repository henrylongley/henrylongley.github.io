let playerCount = 0;
let selectedPlayers = [];

function addPlayer(name) {
    if (selectedPlayers.includes(name)) {
        document.getElementById("player-count").textContent =
            "You already selected this player!";
    } else if (playerCount < 3) {
        selectedPlayers.push(name);

        document.getElementById("selected-players").textContent =
    selectedPlayers.join(", ");

        playerCount = playerCount + 1;
        document.getElementById("player-count").textContent =
            playerCount + " of 3 players selected";
    } else {
        document.getElementById("player-count").textContent =
            "Your Big Three is full!";
    }
}

function resetPlayers() {
    selectedPlayers = [];
    playerCount = 0;
    document.getElementById("player-count").textContent =
        "0 of 3 players selected";
    document.getElementById("selected-players").textContent = "";
}