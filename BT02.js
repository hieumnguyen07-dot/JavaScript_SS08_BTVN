const playerNames = [
  "Messi",
  "Ronaldo",
  "Neymar",
  "De Bruyne",
  "Kante",
  "Van Dijk",
  "Alisson",
];
function getUpperNames(players) {
  return players.map(function(name) {
    return name.toUpperCase();
  });
}
const upperNames = getUpperNames(playerNames);
console.log(upperNames);