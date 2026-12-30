// server.js
import { transactions } from "./data/transactions.js";
import { getBalance } from "./functions/balance.js";
import { createServer } from "node:http";
import { sendJson } from "./lib/send-json.js";

const PORT = 3000;

const server = createServer((req, res) => {
  console.log(req.method, req.url);

  if (req.method != "GET") {
    const code = 405;
    const data = { error: "Méthode non autorisée" };
    res.setHeader("Allow", "GET");
    sendJson(res, code, data);
    return;
  }

  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Bienvenue sur l'API du relevé bancaire");
    return;
  }

  if (req.url === "/health") {
    const code = 200;
    const data = { status: "OK" };
    sendJson(res, code, data);
    return;
  }

  if (req.url === "/transactions") {
    const code = 200;
    //transforme le tableau en texte
    sendJson(res, code, transactions);
    return;
  }

  if (req.url === "/balance") {
    const code = 200;
    const balance = { balance: getBalance(transactions) };
    sendJson(res, code, balance);
    return;
  }

  const code = 404;
  const data = { error: "Route introuvable" };
  sendJson(res, code, data);
});

server.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
