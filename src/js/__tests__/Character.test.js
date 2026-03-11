import { allowedTypes }  from "../Character";
import Character from "../Character";

test('check Character error name', () => {
expect(() => {
const firstCharacter = new Character('gamerhohohohoho', 'Daemon');
}).toThrow('Имя должно быть строкой длиной от 2 до 10 символов');
});


test('check Character error type', () => {
expect(() => {
const secondCharacter = new Character('gamer1', 'Snowman');
}).toThrow(`Необходимо выбрать одного из персонажей: ${allowedTypes.join(', ')}`);
});

test('check Character levelUp health = 0', () => {
    expect(() => {
const thirdCharacter = new Character('gamer1', 'Bowman');
thirdCharacter.health = 0;
thirdCharacter.levelUp();
}).toThrow('Нельзя повысить левел умершего');
});

test('check Character levelUp health = 20', () => {
const thirdCharacter = new Character('gamer1', 'Bowman');
thirdCharacter.health = 20;
thirdCharacter.levelUp();
expect(thirdCharacter.health).toBe(100);
});


