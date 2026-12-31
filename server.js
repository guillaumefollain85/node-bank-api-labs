// server.js

import { createServer } from "node:http";
import { transactions } from "./data/transactions.js";
import { getBalance } from "./functions/balance.js";
import { sendJson } from "./lib/send-json.js";
import { filterByCategory, findById } from "./functions/search.js";

const PORT = 3000;

const server = createServer((req, res) => {
  console.log(req.method, req.url);

  const url = new URL(`http://localhost${req.url}`);
  const pathname = url.pathname; // "/transactions"
  const category = url.searchParams.get("category"); // "courses", ou null si absent

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    sendJson(res, 405, { error: "Méthode non autorisée" });
    return;
  }

  if (pathname === "/") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Bienvenue sur l'API du relevé bancaire");
    return;
  }

  if (pathname === "/health") {
    sendJson(res, 200, { status: "ok" });
    return;
  }

  if (pathname === "/transactions") {
    if (category != null) {
      let transactionsByCat = filterByCategory(transactions, category);
      sendJson(res, 200, transactionsByCat);
      return;
    }

    sendJson(res, 200, transactions);
    return;
  }

  if (pathname.slice(0, pathname.lastIndexOf("/")+1) === "/transactions/") {
    let id = Number(pathname.split("/").pop());
    if (!Number.isInteger(id) || id <= 0) {
      sendJson(res, 400, { error: "Identifiant invalide"});
      return;
    }

    let transactionById = findById(transactions, id);
    if (transactionById.length === 0){
      sendJson(res, 404, { error: "Opération introuvable"});
      return;
    } 
    sendJson(res, 200, transactionById);
    return;
  }

  if (pathname === "/balance") {
    sendJson(res, 200, { balance: getBalance(transactions) });
    return;
  }

  sendJson(res, 404, { error: "Route introuvable" });
});

server.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
