import { Player } from "./player.js";
import { Monster } from "./monster.js";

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

function updateStatsUI()
{
    const PLAYER_STATS = PLAYER_STATS_UI.querySelectorAll("h4");
    PLAYER_STATS[0].textContent = `Health: ${PLAYER.health}/${PLAYER.maxHealth}`;
    PLAYER_STATS[1].textContent = `Defence: ${PLAYER.defence}`;
    PLAYER_STATS[2].textContent = `Mana: ${PLAYER.mana}/${PLAYER.maxMana}`;
    PLAYER_STATS[3].textContent = `Atk Multiplier: ${PLAYER.atk_multiplier}`;

    const MONSTER_STATS = MONSTER_STATS_UI.querySelectorAll("h4");
    MONSTER_STATS[0].textContent = `Health: ${currentMonster.health}/${currentMonster.maxHealth}`;
    MONSTER_STATS[1].textContent = `Defence: ${currentMonster.defence}`;
    MONSTER_STATS[2].textContent = `Element: ${currentMonster.element}`;

    console.log("UI Updated")
}

function updateActionsFeedbackUI(feedback)
{
    let h2 = document.createElement("h2");
    h2.textContent = feedback;
    ACTION_FEEDBACK_UI.appendChild(h2);
}

document.getElementById("play_button").addEventListener("click", startGame)

const PLAYER_STATS_UI = document.getElementById("player_stats_text");
const MONSTER_STATS_UI = document.getElementById("monster_stats_text");
const PLAYER_MOVES = document.getElementById("player_moves");

const ACTION_FEEDBACK_UI = document.getElementById("mid_panel").querySelector("h2");

const PLAYER = new Player("Unknown", updateActionsFeedbackUI);
const BLAZE = new Monster("Blaze", "fire");
const SNOW_GOLEM = new Monster("Snow Golem", "ice");

let currentMonster = BLAZE;

updateStatsUI()


document.getElementById("fireball").addEventListener("click", ()=> {
    PLAYER.fireball(currentMonster)
    updateStatsUI()
    PLAYER.flashMonsterUI(currentMonster);
})
document.getElementById("poison").addEventListener("click", ()=> {
    PLAYER.poison(currentMonster, updateStatsUI)
    PLAYER.flashMonsterUI(currentMonster);
})
document.getElementById("sword").addEventListener("click", ()=> {
    PLAYER.sword(currentMonster)
    updateStatsUI()
    PLAYER.flashMonsterUI(currentMonster);
})
document.getElementById("heal").addEventListener("click", ()=> {
    PLAYER.heal()
    updateStatsUI()
})