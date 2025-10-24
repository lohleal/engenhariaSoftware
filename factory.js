class PagamentoPix {
  exibirDesconto() {
    console.log("💱 Pagamento via PIX: 3% de desconto.");
  }
}

class PagamentoDinheiro {
  exibirDesconto() {
    console.log("💵 Pagamento em Dinheiro: 5% de desconto.");
  }
}

class PagamentoCartao {
  exibirDesconto() {
    console.log("💳 Pagamento com Cartão: sem desconto.");
  }
}

class PagamentoFactory {
  static criar(tipo) {
    if (tipo === "pix") return new PagamentoPix();
    if (tipo === "dinheiro") return new PagamentoDinheiro();
    if (tipo === "cartao") return new PagamentoCartao();
  }
}

console.log("------- CAFETERIA LOMIH ☕ -------\n");

const pagamento1 = PagamentoFactory.criar("pix");
pagamento1.exibirDesconto();

const pagamento2 = PagamentoFactory.criar("dinheiro");
pagamento2.exibirDesconto();

const pagamento3 = PagamentoFactory.criar("cartao");
pagamento3.exibirDesconto();
