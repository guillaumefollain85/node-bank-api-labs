import { filterByCategory } from "./functions/search.js";
import { transactions } from "./data/transactions.js";
import { getBalance } from "./functions/balance.js";

const args = process.argv.slice(2);

if (args.length === 0) {
  console.error("Usage : node cli.js <categorie>");
} else {
  const operations = filterByCategory(transactions, args[0]);
  if (operations.length === 0) {
    console.error("Aucune opération pour la catégorie : " + args);
  } else {
    console.log("Liste des opérations pour la catégorie " + args);
    for (const operation of operations) {
      console.log(operation.label + " : " + operation.amount + " €");
    }
    const balance = getBalance(operations);
    console.log("Total : " + balance);
  }
}
