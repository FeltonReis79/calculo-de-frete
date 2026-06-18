const assert = require("assert/strict");
const { calculateShipping } = require("../public/shippingRules");

const testCases = [
  {
    id: "DT-01",
    partition: "peso ate 5kg, regiao base R$ 10, entrega normal",
    input: { weight: 5, region: "sul", deliveryType: "normal" },
    expected: { basePrice: 10, weightAdditional: 0, expressAdditional: 0, total: 10 }
  },
  {
    id: "DT-02",
    partition: "peso ate 5kg, regiao base R$ 10, entrega expressa",
    input: { weight: 5, region: "sul", deliveryType: "expressa" },
    expected: { basePrice: 10, weightAdditional: 0, expressAdditional: 5, total: 15 }
  },
  {
    id: "DT-03",
    partition: "peso acima de 5kg, regiao base R$ 10, entrega normal",
    input: { weight: 8, region: "sudeste", deliveryType: "normal" },
    expected: { basePrice: 10, weightAdditional: 6, expressAdditional: 0, total: 16 }
  },
  {
    id: "DT-04",
    partition: "peso acima de 5kg, regiao base R$ 10, entrega expressa",
    input: { weight: 8, region: "sudeste", deliveryType: "expressa" },
    expected: { basePrice: 10, weightAdditional: 6, expressAdditional: 8, total: 24 }
  },
  {
    id: "DT-05",
    partition: "peso ate 5kg, regiao base R$ 15, entrega normal",
    input: { weight: 5, region: "centro-oeste", deliveryType: "normal" },
    expected: { basePrice: 15, weightAdditional: 0, expressAdditional: 0, total: 15 }
  },
  {
    id: "DT-06",
    partition: "peso ate 5kg, regiao base R$ 15, entrega expressa",
    input: { weight: 5, region: "centro-oeste", deliveryType: "expressa" },
    expected: { basePrice: 15, weightAdditional: 0, expressAdditional: 7.5, total: 22.5 }
  },
  {
    id: "DT-07",
    partition: "peso acima de 5kg, regiao base R$ 15, entrega normal",
    input: { weight: 8, region: "centro-oeste", deliveryType: "normal" },
    expected: { basePrice: 15, weightAdditional: 6, expressAdditional: 0, total: 21 }
  },
  {
    id: "DT-08",
    partition: "peso acima de 5kg, regiao base R$ 15, entrega expressa",
    input: { weight: 8, region: "centro-oeste", deliveryType: "expressa" },
    expected: { basePrice: 15, weightAdditional: 6, expressAdditional: 10.5, total: 31.5 }
  },
  {
    id: "DT-09",
    partition: "peso ate 5kg, regiao base R$ 20, entrega normal",
    input: { weight: 5, region: "norte", deliveryType: "normal" },
    expected: { basePrice: 20, weightAdditional: 0, expressAdditional: 0, total: 20 }
  },
  {
    id: "DT-10",
    partition: "peso ate 5kg, regiao base R$ 20, entrega expressa",
    input: { weight: 5, region: "norte", deliveryType: "expressa" },
    expected: { basePrice: 20, weightAdditional: 0, expressAdditional: 10, total: 30 }
  },
  {
    id: "DT-11",
    partition: "peso acima de 5kg, regiao base R$ 20, entrega normal",
    input: { weight: 8, region: "nordeste", deliveryType: "normal" },
    expected: { basePrice: 20, weightAdditional: 6, expressAdditional: 0, total: 26 }
  },
  {
    id: "DT-12",
    partition: "peso acima de 5kg, regiao base R$ 20, entrega expressa",
    input: { weight: 8, region: "nordeste", deliveryType: "expressa" },
    expected: { basePrice: 20, weightAdditional: 6, expressAdditional: 13, total: 39 }
  }
];

console.log("Tabela de decisao aplicada:");
console.table(
  testCases.map(({ id, partition, input, expected }) => ({
    id,
    partition,
    peso: input.weight,
    regiao: input.region,
    entrega: input.deliveryType,
    totalEsperado: expected.total
  }))
);

for (const testCase of testCases) {
  const actual = calculateShipping(
    testCase.input.weight,
    testCase.input.region,
    testCase.input.deliveryType
  );

  assert.deepEqual(
    {
      basePrice: actual.basePrice,
      weightAdditional: actual.weightAdditional,
      expressAdditional: actual.expressAdditional,
      total: actual.total
    },
    testCase.expected,
    `${testCase.id} falhou: ${testCase.partition}`
  );

  console.log(`PASS ${testCase.id} - ${testCase.partition}`);
}

console.log(`${testCases.length}/${testCases.length} casos da tabela de decisao passaram.`);
