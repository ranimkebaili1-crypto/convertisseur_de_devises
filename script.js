let amount = document.getElementById("amount");
let fromCurrency = document.getElementById("fromCurrency");
let toCurrency = document.getElementById("toCurrency");
let convertBtn = document.getElementById("convertBtn");
let result = document.getElementById("result");


convertBtn.addEventListener("click", function() {

    let value = Number(amount.value);
    let from = fromCurrency.value;
    let to = toCurrency.value;

    if (value <= 0) {
        result.innerHTML = "Enter a valid amount";
    }

    else {

        fetch("https://open.er-api.com/v6/latest/" + from)

        .then(response => response.json())

        .then(data => {

            let rate = data.rates[to];
            let converted = value * rate;

            result.innerHTML =
                value + " " + from + " = " +
                converted.toFixed(2) + " " + to;

            
            localStorage.setItem("from", from);
            localStorage.setItem("to", to);

        })

        .catch(error => {
            result.innerHTML = "Error loading data";
        });

    }

});


if (localStorage.getItem("from")) {
    fromCurrency.value = localStorage.getItem("from");
}

if (localStorage.getItem("to")) {
    toCurrency.value = localStorage.getItem("to");
}
