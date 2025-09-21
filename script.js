let countryName = "Brasil";
let strategicProduct = "Café";
let exportPrice = 200;
let alliances = [];
let feedbackText = "";

function negotiate() {
  feedbackText = "Você iniciou uma negociação com outro país. Defina os termos de seu acordo comercial.";
  updateFeedback();
}

function formAlliance() {
  if (alliances.length < 3) {
    let newAlly = prompt("Digite o nome do país aliado:");
    if (newAlly && !alliances.includes(newAlly)) {
      alliances.push(newAlly);
      feedbackText = `${newAlly} agora é seu aliado comercial!`;
    } else {
      feedbackText = "Aliado inválido ou já existente.";
    }
  } else {
    feedbackText = "Você já tem o máximo de aliados possíveis.";
  }
  updateFeedback();
  updateAlliances();
}

function setExportPrice() {
  let newPrice = prompt("Defina o novo preço de exportação:");
  if (newPrice && !isNaN(newPrice)) {
    exportPrice = parseInt(newPrice);
    feedbackText = `Você definiu o novo preço de exportação para ${exportPrice} USD.`;
  } else {
    feedbackText = "Preço inválido. Tente novamente.";
  }
  updateFeedback();
}

function endTurn() {
  feedbackText = "Você finalizou seu turno. A próxima rodada começa agora.";
  updateFeedback();
  resetTurn();
}

function updateFeedback() {
  document.getElementById("feedback").textContent = feedbackText;
}

function updateAlliances() {
  document.getElementById("alliances").textContent = "Aliados Comerciais: " + alliances.join(", ");
}

function resetTurn() {
  // Resetar para a próxima rodada (pode incluir outras lógicas como mudanças no mercado global)
  countryName = "Brasil";
  strategicProduct = "Café";
  exportPrice = 200;
  alliances = [];
  document.getElementById("country-name").textContent = countryName;
  document.getElementById("strategic-product").textContent = strategicProduct;
  document.getElementById("export-price").textContent = exportPrice;
  updateAlliances();
  updateFeedback();
}