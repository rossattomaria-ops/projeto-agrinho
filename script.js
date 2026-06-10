// Dispara um alerta simples ao clicar no botão da seção principal
function mostrarMensagem() {
    alert("Obrigado pelo interesse! Estamos transformando o agronegócio com responsabilidade ambiental.");
}

// Executa a criação do gráfico apenas quando todo o HTML estiver carregado na tela
document.addEventListener('DOMContentLoaded', () => {
    const canvasElement = document.getElementById('graficoAgro');
    
    // Verifica se o canvas realmente existe na página antes de renderizar
    if (canvasElement) {
        const ctx = canvasElement.getContext('2d');
        
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['2021', '2022', '2023', '2024', '2025', '2026'],
                datasets: [
                    {
                        label: 'Redução do Uso de Água (%)',
                        data:,
                        borderColor: '#2d6a4f',
                        backgroundColor: 'rgba(82, 183, 136, 0.2)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.3
                    },
                    {
                        label: 'Uso de Energia Limpa (%)',
                        data:,
                        borderColor: '#52b788',
                        backgroundColor: 'rgba(216, 243, 220, 0.2)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.3
                    }
                ]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                }
            }
        });
    }
});
