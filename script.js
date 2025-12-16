const amount = document.getElementById("amount");
const currency = document.getElementById("currency");
const form = document.querySelector("form");
const footer = document.querySelector("main footer");
const description = document.getElementById("description"); 
const result = document.getElementById("result");

// Cotação de moedas do dia.
const USD = 4.87;
const EUR = 5.32;
const GBP = 6.08;

// Manipulando o input amount para receber apenas números
amount.addEventListener("input", () => {
  const hasCharactersRegex = /\D+/g;
  amount.value = amount.value.replace(hasCharactersRegex, "");
});

// Resgatando o valor da moeda selecionada no envio do formulário
form.onsubmit = (event) => {
  event.preventDefault();

  switch (currency.value) {
    case "USD":
      convertCurrency(amount.value, USD, "$");
      break;
    case "EUR":
      convertCurrency(amount.value, EUR, "€");
      break;
    case "GBP":
      convertCurrency(amount.value, GBP, "£");
      break;
  }
};

// Função para converter a moeda
function convertCurrency(amount, price, symbol) {
  try {
    // Exibindo a cotação no footer
    description.textContent = `${symbol}1 = ${formatCurrencyBRL(price)}`; 

    // Calcula o valor total
    let total = amount * price;

    // Exibindo o resultado formatado em reais
    result.textContent = formatCurrencyBRL(total);

    // Aplica a classe do footer para mostrar o resultado.
    footer.classList.add("show-result");
  } catch (error) {
    // Remove a classe do footer em caso de erro.
    footer.classList.remove("show-result");
    console.log(error);
    alert("Ocorreu um erro na conversão. Tente novamente.");
  } finally {
    console.log("Conversão finalizada.");
  }
}

// Formata o valor para o padrão brasileiro
function formatCurrencyBRL(value) {
  // Converte para numero para utilizar o toLocaleString
  return Number(value).toLocaleString("pt-BR", {
    style: "currency", // moeda
    currency: "BRL" // tipo de moeda
  });
}

