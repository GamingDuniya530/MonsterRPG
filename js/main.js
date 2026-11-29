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

document.getElementById("play_button").addEventListener("click", startGame)


const player = new Player("Unknown")
const blaze = new Monster("Blaze", "fire")
const snow_golem = new Monster("Snow Golem", "ice")


player.Fireball(blaze)
player.Fireball(snow_golem)