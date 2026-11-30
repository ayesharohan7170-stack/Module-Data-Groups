function dedupe(numbers) {
const unique = [...new Set(numbers)];
return(unique);
}
module.exports = dedupe;