export class Player
{
    constructor(name) {
        this.name = name;

        this.health = 100;
        this.maxHealth = 100;

        this.mana = 80;
        this.maxMana = 100;

        this.atk_multiplier = 1;

        this.moves = {
            fireball: 20,
            poison: 15,
            sword: 10,
            heal: 25
        };
    }
        // Moves Function

    Fireball(monster)
    {
        if(monster.element == "fire")
            console.log(`Dealt ${0} damage`);
        else if(monster.element == "ice")
            console.log(`Dealt ${(this.moves.fireball * 2) * this.atk_multiplier} damage`);
        else
            console.log(`Dealt ${this.moves.fireball * this.atk_multiplier} damage`);
    }
}