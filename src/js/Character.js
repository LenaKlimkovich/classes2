export const allowedTypes = ['Bowman', 'Swordsman', 'Magician', 'Daemon', 'Undead', 'Zombie'];

export default class Character {
    constructor(name, type){
this.name = name;
this.type = type;
this.health = 100;
this.level = 1;

if (typeof this.name !== 'string' || this.name.length < 2 || this.name.length > 10){
 throw new Error('Имя должно быть строкой длиной от 2 до 10 символов');
}

if(!allowedTypes.includes(this.type)) {
    throw new Error(`Необходимо выбрать одного из персонажей: ${allowedTypes.join(', ')}`);
}
}

 levelUp() {
    if(this.health !== 0) {
    this.health = 100;
    this.level += 1;
    this.attack *= 1.2;
    this.defence *= 1.2;
    } else {
        throw new Error('Нельзя повысить левел умершего');
    }
}

 damage(points) {
    if (this.health >= 0) {
      this.health -= points * (1 - this.defence / 100);
    } else {
        this.health = 0;
    }
  }
 
}
