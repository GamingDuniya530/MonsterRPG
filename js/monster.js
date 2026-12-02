export class Monster
{
    constructor(name, element) {
        this.name = name;

        this.health = 100;
        this.maxHealth = 100;
        this.defence = 0;

        this.element = element;

        this.monsterUI = document.getElementById("monster_stats_text");
    }

    takeDmg(dmg)
    {
        if(this.health < dmg)
        {
            this.health = 0;
            this.death()
        }
        else
            this.health-=dmg;
    }

    dealDmg(entity)
    {
        entity.takeDmg(20)
    }

    death()
    {
        console.log("Monster Died")
    }

    flashPlayerUI(player)
    {
        const hp = player.playerUI.UIquerySelectorAll("h4")[0];
        hp.classList.add("hp-animation");

        setTimeout(() => {
            hp.classList.remove("hp-animation");
        }, 200);
    }
}