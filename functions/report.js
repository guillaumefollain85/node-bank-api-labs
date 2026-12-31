import { getBalance } from "./balance.js";

function escapeHtml(text) {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
  };

  return text.replace(/[&<>"]/g, (char) => map[char]);
}

export const renderReport = (transactions) => {
  let pageHTML = `<!DOCTYPE html><html lang="fr"><body><h1> Solde : ${getBalance(transactions)} €</h1> <ul>`;

  for (const transaction of transactions) {
    pageHTML += `<li> ${transaction.id} ${escapeHtml(transaction.label)} ${escapeHtml(transaction.category)} ${transaction.amount}</li>`;
  }
  pageHTML += `</ul></body></html>`;
  return pageHTML;
};
