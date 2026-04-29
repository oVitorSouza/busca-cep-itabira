// Função assíncrona para buscar o CEP (usa 'async' pois depende de uma resposta da internet)
async function buscarCEP() {
    // Pega o valor do input e o .trim() remove espaços inúteis no começo/fim
    const rua = document.getElementById('rua').value.trim();
    const resultadoDiv = document.getElementById('resultado');
    
    // Mostra um texto temporário enquanto a busca é feita
    resultadoDiv.innerHTML = "Carregando...";

    // Validação: a API ViaCEP exige pelo menos 3 caracteres para busca por nome
    if (rua.length < 3) {
        resultadoDiv.innerHTML = "<p class='erro'>Digite pelo menos 3 letras do nome da rua.</p>";
        return; // Interrompe a função aqui
    }

    // Configuração dos parâmetros para a cidade de Itabira
    const uf = "MG";
    const cidade = "Itabira";
    // Monta a URL da API seguindo o padrão: viacep.com.br/ws/UF/CIDADE/RUA/json/
    const url = `https://viacep.com.br/ws/${uf}/${cidade}/${rua}/json/`;

    try {
        // Faz a requisição para a URL e espera (await) a resposta
        const response = await fetch(url);
        // Converte a resposta bruta em um objeto JSON (lista de endereços)
        const dados = await response.json();

        // Se a lista vier vazia, avisa o usuário
        if (dados.length === 0) {
            resultadoDiv.innerHTML = "<p class='erro'>Nenhum CEP encontrado para esta rua em Itabira.</p>";
            return;
        }

        // Limpa o texto "Carregando..." para colocar os resultados reais
        resultadoDiv.innerHTML = ""; 

        // Como a API retorna um Array (lista), usamos o forEach para percorrer cada item
        dados.forEach(item => {
            // Adiciona um novo bloco de HTML para cada endereço encontrado
            resultadoDiv.innerHTML += `
                <div class="item-resultado">
                    <p><strong>Rua:</strong> ${item.logradouro}</p>
                    <p><strong>Bairro:</strong> ${item.bairro}</p>
                    <p><strong>CEP:</strong> ${item.cep}</p>
                </div>
            `;
        });

    } catch (error) {
        // Caso ocorra algum erro de conexão ou na API, cai aqui
        resultadoDiv.innerHTML = "<p class='erro'>Erro ao consultar o servidor. Tente novamente.</p>";
        console.error("Erro na requisição:", error);
    }
}

// Função para resetar a tela
function limparCampos() {
    // Limpa o texto da caixa de entrada
    document.getElementById('rua').value = "";
    // Remove todos os resultados da tela
    document.getElementById('resultado').innerHTML = "";
    // Coloca o cursor de digitação de volta no campo de busca
    document.getElementById('rua').focus();
}