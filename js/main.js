import { Player } from "./player.js";
import { Monster } from "./enemy.js";

//  TEST  //
startGame()
console.log("Working")

// TEST END //

function startGame()
{
    document.getElementById("main_menu").style.display = "none";
    document.body.style.backgroundColor = "white";
    document.body.style.background = "none";

    document.getElementById("root_in_game").style.display = "grid";
}

export function updateUI()
{
    PLAYER_STATS_UI.innerHTML = `
        <h4>Health:${PLAYER.health}/${PLAYER.maxHealth}</h4>
        <h4>Mana:80/100</h4>
    `;
    ENEMY_UI.innerHTML = `
        <img src="assets/blaze_face.png">
        <h4>Blaze</h4>
        <h4>HP: ${currentMonster.health}/${currentMonster.maxHealth}</h4>
    `;

    console.log("UI Updated")
}

document.getElementById("play_button").addEventListener("click", startGame)

const PLAYER_STATS_UI = document.getElementById("player_stats");
const ENEMY_UI = document.getElementById("enemy_card");
const PLAYER_MOVES = document.getElementById("player_moves");


const PLAYER = new Player("Unknown")
const BLAZE = new Monster("Blaze", "fire")
const SNOW_GOLEM = new Monster("Snow Golem", "ice")

let currentMonster = BLAZE;

updateUI()

document.getElementById("fireball").addEventListener("click", ()=> {
    PLAYER.fireball(currentMonster)
    updateUI()
    PLAYER.flashEnemyUI(currentMonster);
})
document.getElementById("poison").addEventListener("click", ()=> {
    PLAYER.poison(currentMonster)
    PLAYER.flashEnemyUI(currentMonster);
})
document.getElementById("sword").addEventListener("click", ()=> {
    PLAYER.sword(currentMonster)
    updateUI()
    PLAYER.flashEnemyUI(currentMonster);
})
document.getElementById("heal").addEventListener("click", ()=> {
    PLAYER.heal()
    updateUI()
})