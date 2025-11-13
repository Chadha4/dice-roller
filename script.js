document.addEventListener('DOMContentLoaded', () => {
    const rollButton = document.getElementById('rollButton');
    const diceDisplay = document.getElementById('diceDisplay');
    const diceCountSelect = document.getElementById('diceCount');
    const rollHistory = document.getElementById('rollHistory');
    const averageRollElem = document.getElementById('averageRoll');
    const mostCommonRollElem = document.getElementById('mostCommonRoll');

    let allRolls = [];
    function getRandomDieRoll() {
        return Math.floor(Math.random() * 6) + 1;
    }

    function updateDiceDisplay(dieValues) {
        diceDisplay.innerHTML = '';
        dieValues.forEach(value => {
            const die = document.createElement('img');
            die.className = 'die';
            die.src = `dice${value}.png`;
            die.alt = `Dice ${value}`;
            diceDisplay.appendChild(die);
        });
    }

    function updateRollHistory(dieValues) {
        const listItem = document.createElement('li');
        listItem.textContent = `Rolled: ${dieValues.join(', ')}`;
        rollHistory.appendChild(listItem);
    }

    function updateStatistics() {
        if (allRolls.length === 0) {
            averageRollElem.textContent = 0;
            mostCommonRollElem.textContent = 0;
            return;
        }


        const sum = allRolls.reduce((a, b) => a + b, 0);
        const avg = (sum / allRolls.length).toFixed(2);
        averageRollElem.textContent = avg;
        const counts = {};
        allRolls.forEach(val => {
            counts[val] = (counts[val] || 0) + 1;
        });
        let maxCount = 0;
        let mostCommon = 0;
        for (let key in counts) {
            if (counts[key] > maxCount) {
                maxCount = counts[key];
                mostCommon = key;
            }
        }
        mostCommonRollElem.textContent = mostCommon;
    }

    rollButton.addEventListener('click', () => {
        const count = parseInt(diceCountSelect.value);
        const dieValues = Array.from({ length: count }, getRandomDieRoll);
        updateDiceDisplay(dieValues);
        updateRollHistory(dieValues);

        allRolls.push(...dieValues); 
        updateStatistics();
    });

    diceCountSelect.addEventListener('change', () => {
        const count = parseInt(diceCountSelect.value);
        const dieValues = Array.from({ length: count }, getRandomDieRoll);
        updateDiceDisplay(dieValues);
    });

    const initialRoll = [getRandomDieRoll()];
    updateDiceDisplay(initialRoll);
    allRolls.push(...initialRoll);
    updateStatistics();
});
