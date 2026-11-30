
function findMax(elements) {
    const numbers = elements.filter(element => typeof element === "number");
    const max = Math.max(...numbers);

    return max;
}

module.exports = findMax;
