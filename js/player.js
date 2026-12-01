import { updateUI } from "./main.js";

export class Player {
    constructor(name) {
        this.name = name;

        this.health = 100;
        this.maxHealth = 100;

        this.mana = 80;
        this.maxMana = 100;

        this.atk_multiplier = 1;

        this.playerUI = document.getElementById("player_stats");

        this.moves = {
            fireball: 20,
            poison: 15,
            sword: 10,
            heal: 25
        };
    }
    // Moves Function

    fireball(monster) {
        if (monster.element == "fire")
            console.log(`Dealt ${0} damage`);
        else if (monster.element == "ice")
            console.log(`Dealt ${(this.moves.fireball * 2) * this.atk_multiplier} damage`);
        else
            console.log(`Dealt ${this.moves.fireball * this.atk_multiplier} damage`);
    }
    poison(monster) {
        let counter = 0;

        const tickDmg = setInterval(() => {
            counter++;

            monster.takeDmg(5 * this.atk_multiplier);
            updateUI();
            this.flashEnemyUI(monster);

            if (counter >= 5) {
                clearInterval(tickDmg);
            }
        }, 500);
    }
    sword(monster) {
        monster.takeDmg(25 * this.atk_multiplier);
    }
    heal() {
        console.log("Heal called!");

        this.health += 20;

        const playerStats = document.getElementById("player_stats");
        console.log("Player stats:", playerStats);

        const hp = playerStats?.querySelectorAll("h4")[0];
        console.log("HP element:", hp);

        if (!hp) return;

        hp.textContent = "fk";

        hp.classList.add("hp-animation-heal");

        setTimeout(() => {
            hp.classList.remove("hp-animation-heal");
        }, 200);
    }

    takeDmg(dmg) {
        if (this.health < dmg) {
            this.health = 0;
            this.death()
        }
        else
            this.health -= dmg;
    }
    death() {
        console.log("You Died")
    }

    flashEnemyUI(monster) {
        const hp = monster.enemyUI.querySelectorAll("h4")[1];
        hp.classList.add("hp-animation");

        setTimeout(() => {
            hp.classList.remove("hp-animation");
        }, 200);
    }
}