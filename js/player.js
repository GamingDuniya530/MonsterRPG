export class Player {
    constructor(name, actionFeedbackUpdateUI) {
        this.name = name;

        this.health = 100;
        this.maxHealth = 100;
        this.defence = 0;

        this.mana = 100;
        this.maxMana = 100;

        this.atk_multiplier = 1;

        this.playerUI = document.getElementById("player_stats_text");

        this.actionFeedbackUpdate = actionFeedbackUpdateUI;
    }

    manacost = {
        fireball_cost: 20,
        poison_cost: 30,
        sword_cost: 0,
        heal_cost: 40,
    }

    // Moves Function

    fireball(monster) {
        this.mana-=this.manacost.fireball_cost;
        
        let dmg;

        if (monster.element == "fire")
        {
            console.log(`Dealt ${0} damage`);
            dmg = 0;
        }
        else if (monster.element == "ice")
        {
            console.log(`Dealt ${(this.moves.fireball * 2) * this.atk_multiplier} damage`);
            dmg = (this.moves.fireball * 2) * this.atk_multiplier;
        }
        else
        {
            console.log(`Dealt ${this.moves.fireball * this.atk_multiplier} damage`);
            dmg = this.moves.fireball * this.atk_multiplier;
        }

        this.actionFeedbackUpdate(`${this.name} dealt ${dmg} using fireball`);
    }
    poison(monster, onTickUpdateUI) {
        this.mana-=this.manacost.poison_cost;

        let counter = 0;

        const tickDmg = setInterval(() => {
            counter++;

            monster.takeDmg(5 * this.atk_multiplier);
            onTickUpdateUI();
            this.flashMonsterUI(monster);

            this.actionFeedbackUpdate(`${this.name} dealt ${5*this.atk_multiplier} using poison`);

            if (counter >= 5) {
                clearInterval(tickDmg);
            }
        }, 500);

    }
    sword(monster) {
        const dmg = 25*this.atk_multiplier;
        this.mana-=this.manacost.sword_cost;
        monster.takeDmg(dmg);

        this.actionFeedbackUpdate(`${this.name} slashed ${monster.name} dealing ${dmg}dmg using sword`);
    }
    heal() {
        this.mana-=this.manacost.heal_cost;
        console.log("Heal called!");

        const heal_amount = 20*this.atk_multiplier;
        this.health += heal_amount;
        this.flashHealUI();
        this.actionFeedbackUpdate(`${this.name} healed herself for ${heal_amount}hp`);
    }

    flashMonsterUI(monster) {
        const hp = monster.monsterUI.querySelectorAll("h4")[0];
        hp.classList.add("hp-animation");

        setTimeout(() => {
            hp.classList.remove("hp-animation");
        }, 200);
    }

    flashHealUI() {
        const hp = this.playerUI.querySelectorAll("h4")[0];
        hp.classList.add("hp-animation-heal");

        setTimeout(() => {
            hp.classList.remove("hp-animation-heal");
        }, 200);
    }
}