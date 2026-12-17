const longsleeves = [
  { naam: "What if this all works out", maat: "S", kleur: "chocolate sunfaded" },
  { naam: "Societe Equalite", maat: "M", kleur: "black" },
  { naam: "You're so bored", maat: "L", kleur: "phantom black" },
  { naam: "NEED MONEY FOR DVN", maat: "S", kleur: "black" },
  { naam: "Numbers don't", maat: "M", kleur: "grey sunfaded" }
];

for (const longsleeve of longsleeves) {
  console.log("Kledingstuk:");

  for (const [sleutel, waarde] of Object.entries(longsleeve)) {
    console.log(`${sleutel}: ${waarde}`);
  }
}