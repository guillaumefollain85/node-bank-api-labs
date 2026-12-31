// functions/search.js

/**
 * Garde les opérations d'une catégorie.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @param {string} category - La catégorie à garder
 * @returns {Object[]} Un nouveau tableau, vide si rien ne correspond
 */
export const filterByCategory = (transactions, category) =>
  transactions.filter((transaction) => transaction.category === category);

/**
 * Recherche l'opération identifiée par ID.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @param {string} id - L'id à chercher
 * @returns {Object[]} Un nouveau tableau, vide si rien ne correspond
 */
export const findById = (transactions, id) =>
  transactions.filter((transaction) => transaction.id === id);
