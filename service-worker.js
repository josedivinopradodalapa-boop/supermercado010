// A PONTE DE COMUNICAÇÃO
const canalVendas = new BroadcastChannel('010_REDE_SUPERMERCADO');

// FUNÇÃO DE VENDA ALTERADA PARA "GRITAR" PARA O COMPUTADOR
function addAoCarrinho(nome, preco) {
    pedido.push({ nome, preco: parseFloat(preco) });
    renderizarCarrinho();
    atualizarVisor();
    
    // O Server Walk envia o sinal para o computador aqui
    canalVendas.postMessage({
        acao: 'MOSTRAR_NO_CAIXA',
        item: nome,
        valor: preco,
        total: document.getElementById('totalDisplay').innerText
    });
}
