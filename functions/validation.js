export const getTransactionErrors = (data) => {
  let msgTab = [];

  if (data.label === undefined) {
    msgTab.push("Le libellé est obligatoire");
  }

  if (data.category === undefined) {
    msgTab.push("La catégorie est obligatoire");
  }

  if (data.amount === undefined) {
    msgTab.push("Le montant doit être un nombre différent de 0");
  }

  if (typeof data.label === "string") {
    if (data.label.length === 0 || data.label.trim() === "") {
      msgTab.push("Le libellé est obligatoire");
    }
  }

  if (typeof data.category === "string") {
    if (data.category.length === 0 || data.category.trim() === "") {
      msgTab.push("La catégorie est obligatoire");
    } 
  }

  if (Number(data.amount) === 0 || !Number.isFinite(data.amount)) {
    msgTab.push("Le montant doit être un nombre différent de 0");
  }

  return msgTab;
};
