const {
  calculateShipping,
  formatCurrency,
  regionNames
} = window.shippingRules;

const form = document.querySelector("#shipping-form");
const totalPrice = document.querySelector("#total-price");
const resultMessage = document.querySelector("#result-message");
const regionPrice = document.querySelector("#region-price");
const weightPrice = document.querySelector("#weight-price");
const expressPrice = document.querySelector("#express-price");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const weight = Number(formData.get("weight"));
  const region = formData.get("region");
  const deliveryType = formData.get("delivery");

  if (!Number.isFinite(weight) || weight < 0) {
    resultMessage.textContent = "Informe um peso valido para continuar.";
    return;
  }

  const result = calculateShipping(weight, region, deliveryType);

  totalPrice.textContent = formatCurrency(result.total);
  regionPrice.textContent = formatCurrency(result.basePrice);
  weightPrice.textContent = formatCurrency(result.weightAdditional);
  expressPrice.textContent = formatCurrency(result.expressAdditional);

  const deliveryLabel = deliveryType === "expressa" ? "expressa" : "normal";
  resultMessage.textContent = `Entrega ${deliveryLabel} para ${regionNames[region]} com ${weight.toLocaleString("pt-BR")} kg.`;
});
