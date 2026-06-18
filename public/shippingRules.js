(function (root, factory) {
  const rules = factory();

  if (typeof module === "object" && module.exports) {
    module.exports = rules;
  }

  root.shippingRules = rules;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const regionPrices = {
    sul: 10,
    sudeste: 10,
    "centro-oeste": 15,
    norte: 20,
    nordeste: 20
  };

  const regionNames = {
    sul: "Sul",
    sudeste: "Sudeste",
    "centro-oeste": "Centro-Oeste",
    norte: "Norte",
    nordeste: "Nordeste"
  };

  function formatCurrency(value) {
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  }

  function calculateShipping(weight, region, deliveryType) {
    const basePrice = regionPrices[region];
    const extraWeight = Math.max(weight - 5, 0);
    const weightAdditional = extraWeight * 2;
    const subtotal = basePrice + weightAdditional;
    const expressAdditional = deliveryType === "expressa" ? subtotal * 0.5 : 0;
    const total = subtotal + expressAdditional;

    return {
      basePrice,
      extraWeight,
      weightAdditional,
      expressAdditional,
      total
    };
  }

  return {
    regionPrices,
    regionNames,
    formatCurrency,
    calculateShipping
  };
});
