function contains(obj, property) {
    if (
        obj === null ||
        Array.isArray(obj) ||
        typeof obj !== "object"
    ) {
        return false;
    }
    for (const x in obj) {
        if (x === property) {
            return true;
        }
    }
    return false;
}

module.exports = contains;
