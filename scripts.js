// Inicializar arrays com os valores do exemplo
let dividas = [];
let saldo = [];
let gastosFixos = 2220.14;

// Função para calcular soma de uma lista
function calc(lista) {
    if (lista.length === 0) return 0;
    const sum = lista.reduce((accumulator, currentValue) => accumulator + currentValue.valor, 0);
    return sum;
}

// Adicionar valores de exemplo
document.addEventListener('DOMContentLoaded', function() {
    // Adicionar valores iniciais de exemplo
    saldo.push({valor: 1252.20, descricao: "Cofrinho Inter"});
    saldo.push({valor: 6000, descricao: "Elaidson"});
    dividas.push({valor: 8754.97, descricao: "Cartão Inter"});
    dividas.push({valor: 2730.83, descricao: "Cartão Smiles"});
    
    atualizarDashboard();
});

// Atualizar o dashboard
function atualizarDashboard() {
    // Calcular totais
    const totalDividas = calc(dividas);
    const totalSaldo = calc(saldo);
    const saldoDisponivel = totalSaldo - totalDividas - gastosFixos;
    
    // Atualizar exibição dos totais
    document.getElementById('totalSaldos').textContent = `R$ ${totalSaldo.toFixed(2).replace('.', ',')}`;
    document.getElementById('totalDividas').textContent = `R$ ${totalDividas.toFixed(2).replace('.', ',')}`;
    document.getElementById('totalGastosFixos').textContent = `R$ ${gastosFixos.toFixed(2).replace('.', ',')}`;
    
    // Atualizar saldo disponível
    const valueElement = document.getElementById('value');
    valueElement.textContent = `R$ ${saldoDisponivel.toFixed(2).replace('.', ',')}`;
    
    // Adicionar classe correta para positivo/negativo
    valueElement.className = 'total-value';
    if (saldoDisponivel > 0) {
        valueElement.classList.add('positive');
    } else if (saldoDisponivel < 0) {
        valueElement.classList.add('negative');
    }
    
    // Atualizar lista de saldos
    const saldosList = document.getElementById('saldos');
    saldosList.innerHTML = '';
    saldo.forEach((item, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${item.descricao ? item.descricao : 'Saldo'} - R$ ${item.valor.toFixed(2).replace('.', ',')}</span>
            <button class="delete-btn" onclick="removerSaldo(${index})"><i class="fas fa-times"></i></button>
        `;
        saldosList.appendChild(li);
    });
    
    // Atualizar lista de dívidas
    const dividasList = document.getElementById('dividas');
    dividasList.innerHTML = '';
    dividas.forEach((item, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${item.descricao ? item.descricao : 'Dívida'} - R$ ${item.valor.toFixed(2).replace('.', ',')}</span>
            <button class="delete-btn" onclick="removerDivida(${index})"><i class="fas fa-times"></i></button>
        `;
        dividasList.appendChild(li);
    });
    
    // Atualizar valor dos gastos fixos
    document.getElementById('gastosFixos').value = gastosFixos;
}

// Adicionar saldo
document.getElementById('saldoForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const valor = parseFloat(document.getElementById('saldoValor').value);
    const descricao = document.getElementById('saldoDescricao').value;
    
    if (valor && valor > 0) {
        saldo.push({valor: valor, descricao: descricao});
        document.getElementById('saldoValor').value = '';
        document.getElementById('saldoDescricao').value = '';
        atualizarDashboard();
    }
});

// Adicionar dívida
document.getElementById('dividaForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const valor = parseFloat(document.getElementById('dividaValor').value);
    const descricao = document.getElementById('dividaDescricao').value;
    
    if (valor && valor > 0) {
        dividas.push({valor: valor, descricao: descricao});
        document.getElementById('dividaValor').value = '';
        document.getElementById('dividaDescricao').value = '';
        atualizarDashboard();
    }
});

// Atualizar gastos fixos
document.getElementById('gastosFixos').addEventListener('change', function() {
    gastosFixos = parseFloat(this.value) || 0;
    atualizarDashboard();
});

// Limpar saldos
document.getElementById('limparSaldos').addEventListener('click', function() {
    if (confirm('Tem certeza que deseja limpar todos os saldos?')) {
        saldo = [];
        atualizarDashboard();
    }
});

// Limpar dívidas
document.getElementById('limparDividas').addEventListener('click', function() {
    if (confirm('Tem certeza que deseja limpar todas as dívidas?')) {
        dividas = [];
        atualizarDashboard();
    }
});

// Reiniciar sistema
document.getElementById('resetAll').addEventListener('click', function() {
    if (confirm('Tem certeza que deseja reiniciar todo o sistema? Todos os dados serão perdidos.')) {
        saldo = [];
        dividas = [];
        gastosFixos = 1800;
        atualizarDashboard();
    }
});

// Funções para remover itens individuais
function removerSaldo(index) {
    if (confirm('Remover este saldo?')) {
        saldo.splice(index, 1);
        atualizarDashboard();
    }
}

function removerDivida(index) {
    if (confirm('Remover esta dívida?')) {
        dividas.splice(index, 1);
        atualizarDashboard();
    }
}