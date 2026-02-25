const players = [
  "Messi - Forward - 25",
  "Ronaldo - Forward - 30",
  "Neymar - Forward - 18",
  "De Bruyne - Midfielder - 8",
  "Kante - Midfielder - 2",
  "Van Dijk - Defender - 5",
  "Alisson - Goalkeeper - 0",
];
function getReversedNames(playerList) {
  const names = playerList.map(function(item) {
    return item.split(" - ")[0];
  });
  return [...names].reverse();
}
const result = getReversedNames(players);
console.log(result);