// Função assíncrona para buscar o país na API
async function searchCountry(countryName) {
    try {
        const response = await fetch(`https://restcountries.com/v3.1/name/${countryName}`);
        if (!response.ok) {
            throw new Error('País não encontrado');
        }
        const data = await response.json();
        return data;
    }
    catch (error) {
        throw error;
    }
}
// Função para exibir as informações do país no HTML
function displayCountry(country) {
    const resultDiv = document.getElementById('result');
    if (!resultDiv)
        return;
    const capital = country.capital ? country.capital[0] : 'Não informada';
    const population = country.population.toLocaleString('pt-BR');
    resultDiv.innerHTML = `
        <div class="country-card">
            <h2>
                <img src="${country.flags.png}" alt="Bandeira de ${country.name.common}">
                ${country.name.common}
            </h2>
            <div class="country-info">
                <p><strong>Nome Oficial:</strong> ${country.name.official}</p>
                <p><strong>Capital:</strong> ${capital}</p>
                <p><strong>População:</strong> ${population} habitantes</p>
                <p><strong>Região:</strong> ${country.region}</p>
            </div>
        </div>
    `;
}
// Função para exibir mensagem de erro
function displayError(message) {
    const resultDiv = document.getElementById('result');
    if (!resultDiv)
        return;
    resultDiv.innerHTML = `
        <div class="error">
            ❌ ${message}
        </div>
    `;
}
// Função para exibir loading
function displayLoading() {
    const resultDiv = document.getElementById('result');
    if (!resultDiv)
        return;
    resultDiv.innerHTML = `
        <div class="loading">
            🔍 Buscando país...
        </div>
    `;
}
// Função principal que coordena a busca
async function handleSearch() {
    const input = document.getElementById('countryInput');
    const countryName = input.value.trim();
    if (!countryName) {
        displayError('Por favor, digite o nome de um país!');
        return;
    }
    displayLoading();
    try {
        const countries = await searchCountry(countryName);
        if (countries[0]) {
            displayCountry(countries[0]);
        }
        else {
            displayError('País não encontrado. Tente novamente com outro nome (em inglês).');
        }
    }
    catch (error) {
        displayError('País não encontrado. Tente novamente com outro nome (em inglês).');
    }
}
// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    const searchButton = document.getElementById('searchButton');
    const input = document.getElementById('countryInput');
    if (searchButton) {
        searchButton.addEventListener('click', handleSearch);
    }
    if (input) {
        input.addEventListener('keypress', (event) => {
            if (event.key === 'Enter') {
                handleSearch();
            }
        });
    }
});
export {};
//# sourceMappingURL=index.js.map