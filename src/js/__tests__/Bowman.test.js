import Bowman from "../Bowman";

test('check Bowman is created', () => {
const newBw = new Bowman('gamer', 'Bowman');
expect(newBw).toEqual(
{
name: 'gamer',
type: 'Bowman',
health: 100,
level: 1,
attack: 25,
defence: 25,
},
);
});


test('check Bowman levelUp attack', () => {
const thirdCharacter = new Bowman ('gamer1', 'Bowman');
thirdCharacter.levelUp();
expect(thirdCharacter.attack).toBe(30);
});


test('check Bowman damage(0)', () => {
const thirdCharacter = new Bowman('gamer1', 'Bowman');
thirdCharacter.damage(0);
expect(thirdCharacter.health).toEqual(100);
});

test('check Bowman damage(40)', () => {
const thirdCharacter = new Bowman('gamer1', 'Bowman');
thirdCharacter.health = -5;
thirdCharacter.damage(40);
expect(thirdCharacter.health).toEqual(0);
});