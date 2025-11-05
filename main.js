const prompt = require("prompt-sync")();
const moneda = prompt("Ingrese las siglas de un país (USD, MXN, ARS, etc): ").toUpperCase();
const url = `https://api.exchangerate.fun/latest?base=USD`;

async function datos() {
  const res = await fetch(url);
  const data = await res.json();

  if (data.rates[moneda]) {
    console.log(`El valor de (${moneda}) está cotizado en: $${data.rates[moneda]}`);
  } else {
    console.log(`No se encontró la moneda ${moneda}.`);
  }
}

datos();