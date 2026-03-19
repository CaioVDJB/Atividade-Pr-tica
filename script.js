/**
 * Atividade Prática - Fundamentos da Programação Web
 * Script para validação de formulário e troca de tema
 */

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form-contato');
    const btnTheme = document.getElementById('toggle-theme');

    // 1. Validação do Formulário [cite: 59, 60]
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede o envio real

        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();

        // Verifica se os campos estão preenchidos [cite: 59]
        if (!nome || !email || !mensagem) {
            alert("Erro: Preencha todos os campos antes de enviar!");
            return;
        }

        // Validação simples de formato de e-mail [cite: 60]
        if (!email.includes("@") || !email.includes(".")) {
            alert("Erro: Informe um e-mail válido!");
            return;
        }

        // Simulação de sucesso [cite: 61]
        alert("Mensagem enviada com sucesso!");
        form.reset();
    });

    // 2. Funcionalidade de Tema Claro/Escuro [cite: 64]
    btnTheme.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
    });
});