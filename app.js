const app = document.getElementById('app');

const templates = {
    home: `
        <section id="quem-somos" class="card">
            <h2><i class="fas fa-paw icon-cute"></i> Quem Somos?</h2>
            <p>Somos o Planeta Pata, uma ONG movida pelo amor e pelo respeito à vida. 🌎 Nossa missão é simples, mas poderosa: dar voz e esperança aos animais que mais precisam.</p>
            <p>Nascemos do sonho de um grupo de pessoas apaixonadas pela natureza e pelos animais, que acreditam que cada gesto de compaixão transforma o mundo. Desde então, trabalhamos incansavelmente no resgate, cuidado e reabilitação de animais abandonados, além de promover adoção responsável e educação sobre bem-estar animal.</p>
            <p>Mais do que uma causa, o Planeta Pata é uma família - formada por voluntários, apoiadores e corações que batem juntos pela mesma razão: criar um planeta onde toda pata possa deixar sua marca com dignidade e amor.</p>
            <a href="#voluntario" class="btn btn-primary">Seja Voluntário!</a>
            <div class="image-gallery" style="justify-content: center;">
                <img src="moçaedog.jpeg" alt="Cachorro feliz" class="cute-img"> 
                <img src="dogs.jpeg" alt="Gato brincando" class="cute-img"> 
            </div>
        </section>

        <section id="objetivo" class="card">
            <h2><i class="fas fa-bullseye icon-cute"></i> Qual o nosso Objetivo?</h2>
            <p>Resgatamos, cuidamos e damos uma nova chance a animais em situação de abandono, sempre com carinho e responsabilidade.</p>
            <p>Acreditamos que cada gesto de empatia cria um mundo melhor - um planeta onde toda pata pode caminhar em paz.</p>
            <p><b>💚 Planeta Pata — porque amor e respeito também têm quatro patas.</b></p>
            <a href="#projetos" class="btn btn-secondary">Conheça Nossos Projetos</a>
        </section>
        
        <section id="contato-mini" class="card">
            <h2><i class="fas fa-envelope icon-cute"></i> Entre em Contato:</h2>
            <address>Rua da Imaginação, 654, Altos Sonhos, SP</address>
            <p>Telefone: <a href="tel:+5511900000000">(01) 90000-0000</a></p>
            <p>E-mail: <a href="mailto:planetapatacontato@gmail.com">planetapatacontato@gmail.com</a></p>
            <div class="social-icons">
                <a href="#" class="social-link" target="_blank" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
                <a href="#" class="social-link" target="_blank" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
                <a href="#" class="social-link" target="_blank" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
            </div>
        </section>
    `,

    projetos: `
        <section id="apresentacao-projetos" class="card">
            <h2><i class="fas fa-sitemap icon-cute"></i> Nossos Projetos</h2>
            <p>No Planeta Pata, nossos projetos são o coração do nosso trabalho. Cada iniciativa é cuidadosamente planejada para garantir o bem-estar dos animais e promover a conscientização sobre a importância do cuidado responsável.</p>
        </section>

        <section id="resgate-reabilitacao" class="card">
            <h2><i class="fas fa-clinic-medical icon-cute"></i> 1. Resgate e Reabilitação</h2>
            <p>Nosso principal projeto envolve o resgate de animais em situação de abandono ou maus-tratos. Trabalhamos com uma equipe dedicada de veterinários e voluntários para oferecer cuidados médicos, alimentação adequada e um ambiente seguro para a recuperação desses animais.</p>
            <div class="image-gallery" style="justify-content: center;">
                <img src="img2.jpeg" alt="Resgate de Animais" class="cute-img">
            </div>
        </section>
        
        <section id="adocao-responsavel" class="card">
            <h2><i class="fas fa-home icon-cute"></i> 2. Adoção Responsável</h2>
            <p>Promovemos a adoção responsável como uma forma de dar novos lares amorosos aos animais resgatados. Realizamos eventos de adoção e campanhas educativas para garantir que cada adoção seja feita com consciência e compromisso.</p>
            <div class="image-gallery" style="justify-content: center;">
                <img src="img4.jpeg" alt="Adoção Responsável" class="cute-img">
            </div>
        </section>
        
        <section id="doacoes" class="card">
            <h2><i class="fas fa-heart icon-cute"></i> Doe Amor, Transforme Vidas</h2>
            <p>Com a sua ajuda, o Planeta Pata continua resgatando, cuidando e oferecendo um novo lar para animais que precisam de amor. Cada doação — grande ou pequena — faz toda a diferença. 💫</p>
            <p>🌎 Ajude como puder:<br>
            💳 Pix: doacoes@planetapata.org<br>
            🏦 Conta Bancária: Banco Esperança - Ag. 1234 | Cc. 56789-0<br>
            📦 Doe ração, medicamentos ou cobertores: Rua dos Girassóis, 42 - Bairro Aurora</p>
            <p>💚 Doe amor. Doe esperança. Doe para o Planeta Pata.</p>
            <a href="#doacao-cartao" class="btn btn-primary">Doar Agora (Cartão)</a>
        </section>
    `,

    "doacao-cartao": `
        <section id="doacao-cartao-form" class="card">
            <h2><i class="fas fa-credit-card icon-cute"></i> Doação por Cartão</h2>
            <p>Sua contribuição é segura. Utilize seu cartão de débito ou crédito para doar de forma rápida e segura. Escolha o valor e preencha os dados abaixo.</p>

            <form action="#doacao-enviada" method="POST">
                
                <h3>Valor da Doação</h3>
                <label for="valor_doacao">Escolha o Valor (R$):</label><br>
                <select id="valor_doacao" name="valor_doacao" required>
                    <option value="" disabled selected>Selecione a quantia da doação</option>
                    <option value="20">R$ 20,00 - Uma vacina</option>
                    <option value="50">R$ 50,00 - Ração para uma semana</option>
                    <option value="100">R$ 100,00 - Um dia de tratamento veterinário</option>
                    <option value="200">R$ 200,00 - Ajuda no resgate</option>
                    <option value="personalizado">Outro valor</option>
                </select><br><br>

                <div id="campo_outro_valor" style="display: none;">
                    <label for="outro_valor">Digite o valor (R$):</label><br>
                    <input id="outro_valor" type="number" step="0.01" min="1" placeholder="Ex: 50.50"><br><br>
                </div>

                <h3>Dados do Cartão</h3>

                <label for="numero_cartao">Número do Cartão:</label><br>
                <input id="numero_cartao" type="text" placeholder="XXXX XXXX XXXX XXXX" required maxlength="19"><br><br>
                
                <label for="nome_titular">Nome do Titular (Como no cartão):</label><br>
                <input id="nome_titular" type="text" placeholder="Nome Completo" required><br><br>

                <label for="validade">Validade:</label>
                <label for="cvv" style="margin-left: 100px;">CVV:</label><br>

                <input id="validade" type="text" placeholder="MM/AA" required style="width: 120px;" maxlength="5">
                <input id="cvv" type="text" placeholder="XXX" required style="width: 80px; margin-left: 20px;" maxlength="4"><br><br>

                <h3>Informações Pessoais</h3>

                <label for="email_doador">E-mail para Confirmação:</label><br>
                <input id="email_doador" type="email" placeholder="seu.email@exemplo.com" required><br><br>

                <label for="cpf_doador">CPF (Obrigatório para emissão da nota):</label><br>
                <input id="cpf_doador" type="text" placeholder="000.000.000-00" required maxlength="14"><br><br>
                
                <input type="submit" value="Finalizar Doação" class="btn btn-primary">
            </form>
            
            <p style="text-align: center; margin-top: 20px; font-size: 0.9em; color: #888;">
                *Este é um formulário de demonstração. O processamento real requer um Gateway de Pagamentos.
            </p>

            <a href="#projetos" class="btn btn-secondary" style="margin-top: 20px; display: inline-block;">Voltar para Projetos</a>
        </section>
    `,

    voluntario: `
        <section id="cadastro-info" class="card">
            <h2><i class="fas fa-hand-holding-heart icon-cute"></i> Sua Missão de Amor</h2>
            <p>Junte-se a nós e ajude a transformar vidas — uma pata de cada vez.</p>
            <p>No Planeta Pata, cada voluntário é uma peça fundamental na construção de um mundo mais justo e amoroso para os animais. Sua contribuição faz toda a diferença.</p>
            
            <div class="image-gallery" style="justify-content: center;">
                <img src="voluntarios.jpeg" alt="pessoas voluntárias cuidando de cachorros e gatos" class="cute-img">
                
            </div>

            <p style="text-align: center;"><b>🌎 Cadastre-se no Planeta Pata e faça parte dessa missão de amor.</b></p>
        </section>

        <section id="formulario-cadastro" class="card">
            <h2><i class="fas fa-user-plus icon-cute"></i> Formulário de Cadastro</h2>
            
            <form action="#voluntario-enviado" method="POST">
                <h3>Dados Pessoais</h3>
                
                <label for="campo_nome">Nome Completo:</label><br>
                <input id="campo_nome" type="text" placeholder="Digite seu Nome Completo" required><br><br>
                
                <label for="campo_email">E-mail:</label><br>
                <input id="campo_email" type="email" placeholder="Digite seu E-mail" required><br><br>
                
                <label for="telefone">Telefone:</label><br>
                <input type="tel" id="telefone" name="telefone" placeholder="(XX) XXXXX-XXXX" required><br><br>

                <h3>Endereço</h3>
                <label for="campo_cep">CEP:</label><br>
                <input id="campo_cep" type="text" placeholder="Digite seu CEP" required><br><br> 
                
                <label for="estado">Estado:</label><br>
                <select id="estado" required>
                    <option value="" disabled selected>Selecione o estado</option>
                    <option value="SP">São Paulo</option>
                    <option value="RJ">Rio de Janeiro</option>
                </select><br><br>

                <label for="cidade">Cidade:</label><br>
                <select id="cidade" required>
                    <option value="" disabled selected>Selecione a cidade</option>
                    <option value="SaoPaulo">São Paulo</option>
                    <option value="RioDeJaneiro">Rio de Janeiro</option>
                </select><br><br>

                <h3>Sexo</h3>
                <input id="feminino" type="radio" name="Sexo" value="Feminino">
                <label for="feminino">Feminino</label><br>
                <label><input type="radio" name="Sexo" value="masculino">Masculino</label><br><br>

                <input type="submit" value="Enviar Cadastro" class="btn btn-primary">
            </form>
        </section>
    `,
    
    contato: `
        <section id="contato-full" class="card">
            <h2><i class="fas fa-envelope icon-cute"></i> Entre em Contato com a Gente:</h2>
            <address>Endereço: Rua da Imaginação, 654, Altos Sonhos, SP, CEP: 00000-001</address>
            <p>Telefone: <a href="tel:+5511900000000">(01) 90000-0000</a></p>
            <p>E-mail: <a href="mailto:planetapatacontato@gmail.com">planetapatacontato@gmail.com</a></p>
            <div class="social-icons">
                <a href="#" class="social-link" target="_blank" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
                <a href="#" class="social-link" target="_blank" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
                <a href="#" class="social-link" target="_blank" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
            </div>
            <a href="#home" class="btn btn-secondary" style="margin-top: 20px; display: inline-block;">Voltar para o Início</a>
        </section>
    `
};

function renderContent(templateKey) {
    app.innerHTML = '';
    const htmlContent = templates[templateKey] || templates.home;
    app.innerHTML = htmlContent;
    window.scrollTo(0, 0); 
}

function router() {
    let hash = window.location.hash.slice(1) || 'home';

    renderContent(hash);

    if (hash === 'voluntario') {
        const form = document.querySelector('#formulario-cadastro form');
        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                alert('Cadastro de Voluntário enviado com sucesso (simulação)!');
                window.location.hash = 'home';
            });
        }
    } else if (hash === 'doacao-cartao') {
        const valorSelect = document.getElementById('valor_doacao');
        const outroValorDiv = document.getElementById('campo_outro_valor');
        
        if (valorSelect) {
            valorSelect.addEventListener('change', function() {
                outroValorDiv.style.display = (this.value === 'personalizado') ? 'block' : 'none';
            });
        }

        const form = document.querySelector('#doacao-cartao-form form');
        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                alert('Doação processada com sucesso (simulação)! Obrigado!');
                window.location.hash = 'projetos';
            });
        }
    }
}

document.addEventListener('DOMContentLoaded', router);
window.addEventListener('hashchange', router);