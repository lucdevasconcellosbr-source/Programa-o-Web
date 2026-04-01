// preços organizados em objeto (substitui switch)
const precos = {
    gasolina: 6.69,
    etanol: 4.30,
    diesel: 6.03
};

// função para formatar moeda (arrow function)
const formatarMoeda = (valor) =>
    "R$ " + valor.toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

// função principal
const atualizarValor = () => {
    const tipo = document.getElementById("combustivel").value;
    const litrosInput = document.getElementById("litros").value;
    const resultado = document.getElementById("resultado");

    // validação de combustível
    if (!tipo) {
        resultado.textContent = "Escolha um combustível";
        return;
    }

    // validação de litros
    if (litrosInput === "") {
        resultado.textContent = "Informe a quantidade";
        return;
    }

    const litros = parseFloat(litrosInput);

    if (isNaN(litros)) {
        alert("Digite um número válido!");
        return;
    }

    if (litros <= 0) {
        alert("A quantidade deve ser maior que zero!");
        return;
    }

    calcularAbastecimento(precos[tipo], litros);
};

// função de cálculo (arrow function)
const calcularAbastecimento = (preco, litros) => {
    const valorTotal = preco * litros;
    document.getElementById("resultado").textContent = formatarMoeda(valorTotal);
};

// eventos
const tipoCombustivel = document.getElementById("combustivel");
const litros = document.getElementById("litros");

tipoCombustivel.addEventListener("change", atualizarValor);
litros.addEventListener("input", atualizarValor);

// função anônima convertida para arrow
litros.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        event.preventDefault();
        atualizarValor();
    }
});