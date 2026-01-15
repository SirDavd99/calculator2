// ============================================
// SISTEMA DI TRADUZIONE AUTOMATICA
// ============================================

// Traduzioni italiano/inglese
const translations = {
    it: {
        // Titoli sezioni
        'Monthly Savings': 'Risparmi Mensili',
        'Total Savings': 'Risparmi Totali',
        'Currency Converter': 'Convertitore Valuta',
        'Stock Investment Bot': 'Calcolatore di Investimento in Borsa',
        'Calcolatore di Investimento in Borsa': 'Stock Investment Calculator',
        'Group Savings': 'Risparmi di Gruppo',
        'Individual Savings': 'Risparmi Individuali',
        'Progressive Savings up to 5 Years': 'Risparmi Progressivi fino a 5 Anni',
        
        // Form labels
        'Savers': 'Risparmiatori',
        'People': 'Persone',
        'Per Person (€)': 'Per Persona (€)',
        'Per Person ($)': 'Per Person ($)',
        'Monthly Savings (€)': 'Risparmi Mensili (€)',
        'Monthly Savings ($)': 'Monthly Savings ($)',
        'Number of Years': 'Numero di Anni',
        'Monthly Total': 'Totale Mensile',
        'Total Saved': 'Totale Risparmiato',
        'Monthly Savings:': 'Risparmi Mensili:',
        'Months:': 'Mesi:',
        'Years:': 'Anni:',
        'Calculation based on continuous monthly savings for': 'Calcolo basato su risparmi mensili continui per',
        'years': 'anni',
        'months': 'mesi',
        'without return.': 'senza rendimento.',
        
        // Currency Converter
        'Euro (EUR)': 'Euro (EUR)',
        'Dollars (USD)': 'Dollari (USD)',
        'Exchange Rate:': 'Tasso di Cambio:',
        'Update': 'Aggiorna',
        'Updating...': 'Aggiornamento...',
        'Updated at': 'Aggiornato alle',
        'Automatic update every 5 minutes': 'Aggiornamento automatico ogni 5 minuti',
        'Last update:': 'Ultimo aggiornamento:',
        
        // Investment Bot
        'Fill in your investment details below and the AI bot will generate comprehensive analysis, detailed projections, personalized recommendations, and visual charts to help you make informed investment decisions.': 'Compila i dettagli del tuo investimento qui sotto e il bot AI genererà analisi complete, proiezioni dettagliate, raccomandazioni personalizzate e grafici visivi per aiutarti a prendere decisioni di investimento informate.',
        'Local Time': 'Ora Locale',
        'Monthly Investment (€)': 'Investimento (€)',
        'Monthly Investment ($)': 'Monthly Investment ($)',
        '💰 Monthly Investment (€)': '💶 Investimento (€)',
        '💰 Monthly Investment ($)': '💰 Monthly Investment ($)',
        '💶 Investimento (€)': '💶 Investimento (€)',
        'Investment Years': 'Anni di Investimento',
        'Risk Profile': 'Profilo di Rischio',
        'Investment Strategy': 'Strategia di Investimento',
        'Stock Company': 'Società Azionaria',
        'Analyze Investment': 'Analizza Investimento',
        'Conservative (3-5% annual)': 'Conservativo (3-5% annuo)',
        'Moderate (5-7% annual)': 'Moderato (5-7% annuo)',
        'Aggressive (7-10% annual)': 'Aggressivo (7-10% annuo)',
        'Dollar Cost Averaging (DCA)': 'Media del Costo del Dollaro (DCA)',
        'Lump Sum Investment': 'Investimento a Somma Unica',
        'Monthly Investment': 'Investimento',
        'Growth - Growth Stocks': 'Crescita - Azioni di Crescita',
        
        // Investment Results
        'No advice available at the moment': 'Nessun consiglio disponibile al momento',
        
        // Growth Advice Box - Consigli della lampadina
        'Strong upward trend. Consider holding or gradually increasing positions.': 'Forte trend rialzista. Considera di mantenere o aumentare gradualmente le posizioni.',
        'Bullish momentum detected. Good time to maintain or scale positions.': 'Momentum rialzista rilevato. Buon momento per mantenere o aumentare le posizioni.',
        'Positive trend continues. Monitor for profit-taking opportunities.': 'Trend positivo continua. Monitora le opportunità di realizzo profitti.',
        'Upward trajectory strong. Consider rebalancing portfolio if overexposed.': 'Traiettoria rialzista forte. Considera di ribilanciare il portafoglio se sovraesposto.',
        'Moderate positive trend. Good for long-term investors.': 'Trend positivo moderato. Buono per investitori a lungo termine.',
        'Steady growth pattern. Ideal for consistent accumulation strategy.': 'Pattern di crescita stabile. Ideale per strategia di accumulo costante.',
        'Positive momentum building. Consider Dollar Cost Averaging approach.': 'Momentum positivo in costruzione. Considera approccio Dollar Cost Averaging.',
        'Gradual upward movement. Maintain disciplined investment schedule.': 'Movimento rialzista graduale. Mantieni programma di investimento disciplinato.',
        'Significant downward trend. Exercise caution. Wait for stabilization.': 'Trend ribassista significativo. Usa cautela. Attendi stabilizzazione.',
        'Bearish conditions detected. Consider defensive positioning.': 'Condizioni ribassiste rilevate. Considera posizionamento difensivo.',
        'Strong decline observed. Wait for clear reversal signals.': 'Forte declino osservato. Attendi segnali di inversione chiari.',
        'Downward pressure significant. Preserve capital, wait for better entry.': 'Pressione ribassista significativa. Preserva capitale, attendi ingresso migliore.',
        'Moderate downward trend. Monitor closely for entry opportunities.': 'Trend ribassista moderato. Monitora da vicino per opportunità di ingresso.',
        'Slight decline observed. Could present buying opportunity for patient investors.': 'Lieve declino osservato. Potrebbe presentare opportunità di acquisto per investitori pazienti.',
        'Minor pullback detected. Consider gradual accumulation on weakness.': 'Piccolo ritracciamento rilevato. Considera accumulo graduale sui cali.',
        'Downward movement moderate. Evaluate entry points carefully.': 'Movimento ribassista moderato. Valuta i punti di ingresso attentamente.',
        'Stable market conditions. Good time for Dollar Cost Averaging strategy.': 'Condizioni di mercato stabili. Buon momento per strategia Dollar Cost Averaging.',
        'Range-bound trading. Ideal for systematic accumulation approach.': 'Trading in range. Ideale per approccio di accumulo sistematico.',
        'Sideways movement. Consider consistent investment schedule.': 'Movimento laterale. Considera programma di investimento costante.',
        'Market consolidation phase. Good opportunity for regular contributions.': 'Fase di consolidamento del mercato. Buona opportunità per contributi regolari.',
        'High volatility detected. Expect wider price swings. Use stop-loss orders.': 'Alta volatilità rilevata. Aspettati oscillazioni di prezzo più ampie. Usa ordini stop-loss.',
        'Elevated volatility present. Position sizing is crucial.': 'Volatilità elevata presente. La dimensione della posizione è cruciale.',
        'Volatile conditions. Consider smaller position sizes.': 'Condizioni volatili. Considera dimensioni di posizione più piccole.',
        'High volatility environment. Maintain risk management discipline.': 'Ambiente ad alta volatilità. Mantieni disciplina di gestione del rischio.',
        'Low volatility environment. Stable conditions favor long-term strategies.': 'Ambiente a bassa volatilità. Condizioni stabili favoriscono strategie a lungo termine.',
        'Calm market conditions. Good for steady accumulation.': 'Condizioni di mercato calme. Buone per accumulo costante.',
        'Reduced volatility detected. Favorable for consistent investing.': 'Volatilità ridotta rilevata. Favorevole per investimento costante.',
        'Low volatility period. Ideal for systematic investment approach.': 'Periodo a bassa volatilità. Ideale per approccio di investimento sistematico.',
        'Strong recent momentum. Trend acceleration detected.': 'Forte momentum recente. Accelerazione del trend rilevata.',
        'Positive momentum building. Consider increasing exposure gradually.': 'Momentum positivo in costruzione. Considera di aumentare l\'esposizione gradualmente.',
        'Momentum favors bulls. Monitor for continuation signals.': 'Il momentum favorisce i rialzisti. Monitora i segnali di continuazione.',
        'Negative momentum accelerating. Exercise caution.': 'Momentum negativo in accelerazione. Usa cautela.',
        'Downward momentum strong. Wait for stabilization before adding.': 'Momentum ribassista forte. Attendi stabilizzazione prima di aggiungere.',
        'Momentum turning bearish. Consider defensive measures.': 'Momentum che diventa ribassista. Considera misure difensive.',
        'Volume increasing. Stronger conviction in current trend.': 'Volume in aumento. Maggiore convinzione nel trend attuale.',
        'Rising volume confirms trend. Higher participation detected.': 'Volume in aumento conferma trend. Maggiore partecipazione rilevata.',
        'Volume surge observed. Trend likely to continue.': 'Impennata del volume osservata. Trend probabilmente continuerà.',
        'Volume declining. Trend may be losing steam.': 'Volume in declino. Il trend potrebbe perdere forza.',
        'Lower volume suggests weakening trend. Monitor closely.': 'Volume più basso suggerisce trend indebolito. Monitora da vicino.',
        'Volume contraction detected. Trend may be exhausting.': 'Contrazione del volume rilevata. Il trend potrebbe esaurirsi.',
        'Strong positive movement today. Consider taking partial profits if overexposed.': 'Forte movimento positivo oggi. Considera di prendere profitti parziali se sovraesposto.',
        'Significant daily gain. Monitor for potential reversal signals.': 'Guadagno giornaliero significativo. Monitora segnali di potenziale inversione.',
        'Large daily move up. Evaluate profit-taking opportunities.': 'Grande movimento giornaliero al rialzo. Valuta opportunità di realizzo profitti.',
        'Significant negative movement. Could be temporary dip or start of correction.': 'Movimento negativo significativo. Potrebbe essere calo temporaneo o inizio di correzione.',
        'Large daily decline. Assess if buying opportunity or trend change.': 'Grande declino giornaliero. Valuta se opportunità di acquisto o cambio di trend.',
        'Substantial daily drop. Wait for confirmation before acting.': 'Calo giornaliero sostanziale. Attendi conferma prima di agire.',
        'Wide price range. High volatility suggests active trading opportunities.': 'Ampio range di prezzo. Alta volatilità suggerisce opportunità di trading attivo.',
        'Large price swings detected. Consider range-trading strategies.': 'Grandi oscillazioni di prezzo rilevate. Considera strategie di range-trading.',
        'Extended price range. Volatility creates both risk and opportunity.': 'Range di prezzo esteso. La volatilità crea sia rischio che opportunità.',
        'Positive trend detected. Consider maintaining positions.': 'Trend positivo rilevato. Considera di mantenere le posizioni.',
        'Downward trend observed. Exercise caution.': 'Trend ribassista osservato. Usa cautela.',
        'Stable conditions. Good for consistent investing.': 'Condizioni stabili. Buone per investimento costante.',
        
        // Bot Recommendations - Raccomandazioni del Bot
        'Investment in': 'Investimento in',
        'stocks:': 'azioni:',
        'Excellent! Your investment in': 'Eccellente! Il tuo investimento in',
        'generated a return of': 'ha generato un rendimento del',
        'Good result! Return of': 'Buon risultato! Rendimento del',
        'in': 'in',
        'years with': 'anni con',
        'stocks.': 'azioni.',
        'Moderate return of': 'Rendimento moderato del',
        'Consider a longer time horizon for': 'Considera un orizzonte temporale più lungo per',
        'For large amounts in': 'Per importi elevati in',
        'consider Dollar Cost Averaging to reduce market timing risk.': 'considera Dollar Cost Averaging per ridurre il rischio di timing di mercato.',
        'With a long horizon, you might consider a moderate profile for': 'Con un orizzonte lungo, potresti considerare un profilo moderato per',
        'for higher returns.': 'per rendimenti più elevati.',
        'Aggressive investments in': 'Investimenti aggressivi in',
        'stocks require at least 5-10 years to mitigate volatility.': 'azioni richiedono almeno 5-10 anni per mitigare la volatilità.',
        'is a growth company: stocks can be volatile but offer long-term appreciation potential.': 'è una società di crescita: le azioni possono essere volatili ma offrono potenziale di apprezzamento a lungo termine.',
        'Remember: always diversify your portfolio and only invest what you can afford to lose.': 'Ricorda: diversifica sempre il tuo portafoglio e investi solo ciò che puoi permetterti di perdere.',
        
        // Growth Corporation Description
        'Portafoglio di crescita basato su società tecnologiche leader come Apple, Microsoft, Amazon, Alphabet (Google), Tesla, Nvidia e altre aziende con forte potenziale di crescita. Focus su innovazione tecnologica e espansione di mercato.': 'Growth portfolio based on leading technology companies such as Apple, Microsoft, Amazon, Alphabet (Google), Tesla, Nvidia and other companies with strong growth potential. Focus on technological innovation and market expansion.',
        
        // Data Disclaimer
        '⚠️ Le informazioni visualizzate, inclusi grafici e diagrammi, sono generate a scopo educativo e sperimentale. I risultati si basano su ipotesi e modelli matematici e non riflettono necessariamente l\'andamento reale dei mercati finanziari.': '⚠️ The information displayed, including charts and diagrams, is generated for educational and experimental purposes. Results are based on assumptions and mathematical models and do not necessarily reflect the actual performance of financial markets.',
        'Simulation Results': 'Risultati della Simulazione',
        'Monthly Investment:': 'Investimento:',
        'Final Capital:': 'Capitale Finale:',
        'Total Gain:': 'Guadagno Totale:',
        'Return %:': 'Rendimento %:',
        'Bot Recommendations': 'Raccomandazioni del Bot',
        'Investment Breakdown': 'Dettaglio Investimento',
        'Time Projection - Elliott Waves': 'Proiezione Temporale - Onde di Elliott',
        'Year:': 'Anno:',
        'Year': 'Anno',
        'Change:': 'Variazione:',
        'Invested:': 'Investito:',
        'Gain:': 'Guadagno:',
        'Revenue:': 'Ricavo:',
        'N/A': 'N/D',
        'Loading data...': 'Caricamento dati...',
        'Original Chart - Growth Corporation': 'Grafico Originale - Società di Crescita',
        'Month:': 'Mese:',
        'Price:': 'Prezzo:',
        'Open:': 'Apertura:',
        'Close:': 'Chiusura:',
        'High:': 'Massimo:',
        'Low:': 'Minimo:',
        'Volume:': 'Volume:',
        'Current Price:': 'Prezzo Corrente:',
        '24h Change:': 'Variazione 24h:',
        'Market Cap:': 'Capitalizzazione di Mercato:',
        
        // Individual Savers
        'In 1 year:': 'Tra 1 anno:',
        'In 3 years:': 'Tra 3 anni:',
        'In 5 years:': 'Tra 5 anni:',
        
        // Timeline
        'Total savings of all investors': 'Risparmi totali di tutti gli investitori',
        
        // Placeholders
        'Enter names separated by comma': 'Inserisci i nomi separati da virgola',
        'Number of people': 'Numero di persone',
        'Amount per person': 'Importo per persona',
        'Number of years to calculate total savings': 'Numero di anni per calcolare i risparmi totali',
        'Enter the number of years': 'Inserisci il numero di anni',
        'Monthly amount': 'Importo',
        'Number of years for the investment': 'Numero di anni per l\'investimento',
        'Enter the monthly amount to invest (any amount)': 'Inserisci l\'importo mensile da investire (qualsiasi importo)',
        'Enter the number of years for the investment': 'Inserisci il numero di anni per l\'investimento',
        
        // Months/Years text
        'month': 'mese',
        'months': 'mesi',
        'year': 'anno',
        'years': 'anni',
        '0 months': '0 mesi',
        '0 years': '0 anni',
        
        // Calculation text
        'people': 'persone',
        '/month': '/mese',
        ' × ': ' × '
    },
    en: {} // Inglese è la lingua di default, quindi vuoto
};

// Gestione lingua manuale tramite dropdown
const LANGUAGE_STORAGE_KEY = 'luxiLanguage';
let currentLanguage = 'it'; // Default: italiano

// Carica la lingua salvata dal localStorage
function loadLanguage() {
    const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (savedLanguage === 'it' || savedLanguage === 'en') {
        currentLanguage = savedLanguage;
    } else {
        // Se non c'è una lingua salvata, usa italiano come default
        currentLanguage = 'it';
        localStorage.setItem(LANGUAGE_STORAGE_KEY, currentLanguage);
    }
    return currentLanguage;
}

// Salva la lingua nel localStorage
function saveLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
}

// Inizializza il dropdown della lingua
function setupLanguageSelector() {
    const languageSelect = document.getElementById('languageSelect');
    if (!languageSelect) return;
    
    // Imposta il valore corrente
    languageSelect.value = currentLanguage;
    
    // Gestisci il cambio lingua
    languageSelect.addEventListener('change', function() {
        const selectedLang = this.value;
        saveLanguage(selectedLang);
        
        // Applica le traduzioni immediatamente
        applyTranslations();
        
        // Aggiorna anche i valori dinamici che potrebbero essere già visualizzati
        updateResult();
        
        // Aggiorna il convertitore valuta se necessario
        const eurAmount = parseFloat(document.getElementById('eurAmount').value) || 0;
        if (eurAmount > 0) {
            convertEURtoUSD();
        }
        
        // Aggiorna i risultati dell'investimento se sono visibili
        const investmentResults = document.getElementById('investmentResults');
        if (investmentResults && investmentResults.style.display !== 'none') {
            // Rigenera le raccomandazioni con la nuova lingua
            const investmentForm = document.getElementById('investmentForm');
            if (investmentForm) {
                // Ottieni i valori dal form
                const investmentAmount = parseFloat(document.getElementById('investmentAmount').value) || 0;
                const investmentYears = parseInt(document.getElementById('investmentYears').value) || 0;
                const riskProfile = document.getElementById('riskProfile').value;
                const investmentStrategy = document.getElementById('investmentStrategy').value;
                const companyStock = document.getElementById('companyStock').value;
                
                if (investmentAmount > 0 && investmentYears > 0) {
                    // Ricalcola i risultati
                    let result;
                    if (investmentStrategy === 'dca') {
                        result = calculateDCAInvestment(investmentAmount, investmentYears, riskProfile);
                    } else if (investmentStrategy === 'monthly') {
                        result = calculateMonthlyInvestment(investmentAmount, investmentYears, riskProfile);
                    } else {
                        const totalAmount = investmentAmount * investmentYears * 12;
                        result = calculateLumpSumInvestment(totalAmount, investmentYears, riskProfile);
                    }
                    
                    // Rigenera le raccomandazioni con la nuova lingua
                    const recommendations = generateBotRecommendations(result, riskProfile, investmentStrategy, investmentAmount, investmentYears, companyStock);
                    const messagesDiv = document.getElementById('botMessages');
                    if (messagesDiv) {
                        messagesDiv.innerHTML = recommendations.map(rec => `
                            <div class="bot-message ${rec.type}">
                                <span class="bot-icon">${rec.icon}</span>
                                <span class="bot-text">${rec.text}</span>
                            </div>
                        `).join('');
                    }
                }
            }
        }
        
        // Aggiorna anche il testo del tasso di cambio
        const rateElement = document.getElementById('exchangeRate');
        if (rateElement && exchangeRate) {
            rateElement.textContent = `1 EUR = $${exchangeRate.toFixed(4)}`;
        }
        
        // Aggiorna il testo della casella della lampadina se esiste
        const adviceMainText = document.getElementById('adviceMainText');
        if (adviceMainText && adviceMainText.textContent) {
            const currentAdvice = adviceMainText.textContent.trim();
            if (currentLanguage === 'it') {
                // Traduci da inglese a italiano
                if (translations.it[currentAdvice]) {
                    adviceMainText.textContent = translations.it[currentAdvice];
                }
            } else {
                // Ripristina inglese
                const reverseLang = createReverseTranslations();
                if (reverseLang[currentAdvice]) {
                    adviceMainText.textContent = reverseLang[currentAdvice];
                }
            }
            
            // Se ci sono dati disponibili, rigenera il consiglio con la nuova lingua
            if (window.lastGrowthData) {
                updateGrowthAdvice(
                    window.lastGrowthData.historicalData,
                    window.lastGrowthData.latestData,
                    window.lastGrowthData.dailyChange,
                    window.lastGrowthData.avgPrice
                );
            }
        }
    });
}

// Traduce un testo
function translateText(text) {
    if (currentLanguage === 'it' && translations.it[text]) {
        return translations.it[text];
    }
    return text; // Ritorna il testo originale se non c'è traduzione o se è inglese
}

// Helper per ottenere il testo tradotto di mesi/anni
function getMonthsText() {
    return currentLanguage === 'it' ? 'mesi' : 'months';
}

function getYearsText() {
    return currentLanguage === 'it' ? 'anni' : 'years';
}

function getMonthText() {
    return currentLanguage === 'it' ? 'mese' : 'month';
}

function getYearText() {
    return currentLanguage === 'it' ? 'anno' : 'year';
}

// Helper per ottenere il testo tradotto di "people"
function getPeopleText() {
    return currentLanguage === 'it' ? 'persone' : 'people';
}

// Helper per ottenere il testo tradotto di "/month"
function getPerMonthText() {
    return currentLanguage === 'it' ? '/mese' : '/month';
}

// Genera il testo del calcolo tradotto
function getCalculationText(peopleCount, perPersonAmount, months, totalSaving) {
    const peopleText = getPeopleText();
    const perMonthText = getPerMonthText();
    const monthsText = getMonthsText();
    return `${peopleCount} ${peopleText} × ${formatCurrency(perPersonAmount)}${perMonthText} × ${months} ${monthsText} = ${formatCurrency(totalSaving)}`;
}

// Crea mappatura inversa italiano -> inglese
function createReverseTranslations() {
    const reverse = {};
    Object.keys(translations.it).forEach(key => {
        reverse[translations.it[key]] = key;
    });
    return reverse;
}

// Applica le traduzioni all'interfaccia
function applyTranslations() {
    const lang = currentLanguage === 'it' ? translations.it : {};
    const reverseLang = createReverseTranslations();
    
    // Funzione per tradurre un testo
    function translateText(text, isReverse = false) {
        if (currentLanguage === 'it') {
            return lang[text] || text;
        } else {
            // Se siamo in inglese, ripristina il testo originale se era tradotto
            return isReverse ? (reverseLang[text] || text) : text;
        }
    }
    
    // Funzione helper per tradurre elementi
    function translateElement(selector, attribute = 'textContent') {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => {
            const originalText = el[attribute];
            if (originalText && lang[originalText.trim()]) {
                el[attribute] = lang[originalText.trim()];
            }
        });
    }
    
    // Funzione helper per tradurre per testo contenuto
    function translateByText() {
        const walker = document.createTreeWalker(
            document.body,
            NodeFilter.SHOW_TEXT,
            null,
            false
        );
        
        const textNodes = [];
        let node;
        while (node = walker.nextNode()) {
            if (node.textContent.trim() && node.parentElement && 
                !node.parentElement.closest('script') && 
                !node.parentElement.closest('style')) {
                textNodes.push(node);
            }
        }
        
        textNodes.forEach(textNode => {
            const text = textNode.textContent.trim();
            if (lang[text]) {
                textNode.textContent = lang[text];
            } else {
                // Prova a tradurre parti del testo
                let newText = text;
                Object.keys(lang).forEach(key => {
                    if (newText.includes(key)) {
                        newText = newText.replace(new RegExp(key, 'g'), lang[key]);
                    }
                });
                if (newText !== text) {
                    textNode.textContent = newText;
                }
            }
        });
    }
    
    // Traduci elementi specifici per ID/classe
    const translationsMap = {
        // Titoli
        'h2': ['Monthly Savings', 'Total Savings', 'Currency Converter', 'Stock Investment Bot', 'Stock Investment Calculator', 'Calcolatore di Investimento in Borsa', 'Group Savings', 'Individual Savings', 'Progressive Savings up to 5 Years'],
        // Labels
        'label': ['Savers', 'People', 'Per Person (€)', 'Per Person ($)', 'Monthly Savings (€)', 'Monthly Savings ($)', 'Number of Years', 'Euro (EUR)', 'Dollars (USD)', '💰 Monthly Investment (€)', '💰 Monthly Investment ($)', '💶 Investimento (€)', 'Monthly Investment (€)', 'Monthly Investment ($)', 'Investment Years', 'Risk Profile', 'Investment Strategy', 'Stock Company', 'Local Time'],
        // Altri testi
        '.detail-label': ['Monthly Savings:', 'Months:', 'Years:'],
        '.result-label': ['Total Saved'],
        '.calculated-label': ['Monthly Total'],
        '.rate-label': ['Exchange Rate:'],
        '.summary-label': ['Monthly Investment:', 'Final Capital:', 'Total Gain:', 'Return %:'],
        'h3': ['Simulation Results'],
        'h4': ['Bot Recommendations', 'Investment Breakdown', 'Time Projection - Elliott Waves', 'Original Chart - Growth Corporation'],
        '.saver-amount-label': ['Total Saved'],
        '.saver-detail-label': ['Monthly:', 'In 1 year:', 'In 3 years:', 'In 5 years:'],
        '.section-title': ['Individual Savings'],
        '.timeline-description': ['Total savings of all investors'],
        '.bot-intro p': ['Fill in your investment details below and the AI bot will generate comprehensive analysis, detailed projections, personalized recommendations, and visual charts to help you make informed investment decisions.']
    };
    
    // Traduci elementi per selettore (gestisce entrambe le direzioni)
    Object.keys(translationsMap).forEach(selector => {
        const texts = translationsMap[selector];
        // Ordina i testi per lunghezza decrescente per gestire meglio i casi con emoji/prefix
        const sortedTexts = [...texts].sort((a, b) => b.length - a.length);
        sortedTexts.forEach(text => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(el => {
                const currentText = el.textContent;
                if (currentLanguage === 'it') {
                    // Traduci da inglese a italiano
                    if (currentText.includes(text) && lang[text]) {
                        // Se il testo contiene $, sostituiscilo con €
                        let translatedText = lang[text];
                        if (text.includes('$') && !translatedText.includes('€')) {
                            translatedText = translatedText.replace(/\$/g, '€');
                        }
                        // Se il testo contiene 💰 (sacchetto dollari), sostituiscilo con 💶 (euro) se non è già presente
                        if (text.includes('💰') && !translatedText.includes('💶')) {
                            translatedText = translatedText.replace(/💰/g, '💶');
                        }
                        // Usa escape per caratteri speciali nell'espressione regolare
                        const escapedText = text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                        el.textContent = currentText.replace(new RegExp(escapedText, 'g'), translatedText);
                    }
                } else {
                    // Ripristina da italiano a inglese
                    const italianText = lang[text];
                    if (italianText && currentText.includes(italianText)) {
                        // Se il testo italiano contiene €, sostituiscilo con $ nel testo inglese
                        let englishText = text;
                        if (italianText.includes('€')) {
                            // Se il testo inglese contiene €, sostituiscilo con $
                            if (englishText.includes('€')) {
                                englishText = englishText.replace(/€/g, '$');
                            } else if (!englishText.includes('$')) {
                                // Se non contiene né € né $, aggiungi $ dove c'era € nell'italiano
                                englishText = englishText.replace(/\(/g, '($').replace(/\s*\(\$/g, ' ($');
                            }
                        }
                        // Se il testo italiano contiene 💶 (euro), sostituiscilo con 💰 (sacchetto dollari) se non è già presente
                        if (italianText.includes('💶') && !englishText.includes('💰')) {
                            englishText = englishText.replace(/💶/g, '💰');
                        }
                        // Usa escape per caratteri speciali nell'espressione regolare
                        const escapedItalianText = italianText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                        el.textContent = currentText.replace(new RegExp(escapedItalianText, 'g'), englishText);
                    }
                }
            });
        });
    });
    
    // Traduci placeholder (gestisce entrambe le direzioni)
    const placeholders = {
        'investorNames': 'Enter names separated by comma',
        'peopleCount': 'Number of people',
        'perPersonAmount': 'Amount per person',
        'yearsCount': 'Number of years to calculate total savings',
        'monthlySaving': '500',
        'investmentAmount': 'Monthly amount',
        'investmentYears': 'Number of years for the investment'
    };
    
    Object.keys(placeholders).forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            if (currentLanguage === 'it' && lang[placeholders[id]]) {
                el.placeholder = lang[placeholders[id]];
            } else if (currentLanguage === 'en') {
                // Ripristina placeholder inglese
                el.placeholder = placeholders[id];
            }
        }
    });
    
    // Traduci attributi title (gestisce entrambe le direzioni)
    const titleElements = document.querySelectorAll('[title]');
    titleElements.forEach(el => {
        const title = el.getAttribute('title');
        if (currentLanguage === 'it' && title && lang[title]) {
            el.setAttribute('title', lang[title]);
        } else if (currentLanguage === 'en' && title && reverseLang[title]) {
            el.setAttribute('title', reverseLang[title]);
        }
    });
    
    // Traduci bottoni (gestisce entrambe le direzioni)
    const updateBtn = document.getElementById('updateRateBtn');
    if (updateBtn) {
        if (currentLanguage === 'it' && lang['Update']) {
            updateBtn.textContent = lang['Update'];
        } else if (currentLanguage === 'en' && reverseLang[updateBtn.textContent]) {
            updateBtn.textContent = reverseLang[updateBtn.textContent];
        } else if (currentLanguage === 'en') {
            updateBtn.textContent = '🔄 Update';
        }
    }
    
    const analyzeBtn = document.querySelector('.btn-primary');
    if (analyzeBtn) {
        if (currentLanguage === 'it' && lang['Analyze Investment']) {
            analyzeBtn.innerHTML = `<span>📈</span> ${lang['Analyze Investment']}`;
        } else if (currentLanguage === 'en') {
            analyzeBtn.innerHTML = `<span>📈</span> Analyze Investment`;
        }
    }
    
    // Traduci opzioni select (gestisce entrambe le direzioni)
    const riskSelect = document.getElementById('riskProfile');
    if (riskSelect) {
        Array.from(riskSelect.options).forEach(option => {
            if (currentLanguage === 'it' && lang[option.text]) {
                option.text = lang[option.text];
            } else if (currentLanguage === 'en' && reverseLang[option.text]) {
                option.text = reverseLang[option.text];
            }
        });
    }
    
    const strategySelect = document.getElementById('investmentStrategy');
    if (strategySelect) {
        Array.from(strategySelect.options).forEach(option => {
            if (currentLanguage === 'it' && lang[option.text]) {
                option.text = lang[option.text];
            } else if (currentLanguage === 'en' && reverseLang[option.text]) {
                option.text = reverseLang[option.text];
            }
        });
    }
    
    // Traduci il testo introduttivo del bot (gestisce entrambe le direzioni)
    const botIntroText = document.querySelector('.bot-intro p');
    if (botIntroText) {
        const englishText = 'Fill in your investment details below and the AI bot will generate comprehensive analysis, detailed projections, personalized recommendations, and visual charts to help you make informed investment decisions.';
        const italianText = 'Compila i dettagli del tuo investimento qui sotto e il bot AI genererà analisi complete, proiezioni dettagliate, raccomandazioni personalizzate e grafici visivi per aiutarti a prendere decisioni di investimento informate.';
        
        if (currentLanguage === 'it') {
            if (botIntroText.textContent.includes(englishText) || botIntroText.textContent.trim() === englishText) {
                botIntroText.textContent = italianText;
            }
        } else {
            if (botIntroText.textContent.includes(italianText) || botIntroText.textContent.trim() === italianText) {
                botIntroText.textContent = englishText;
            }
        }
    }
    
    // Traduci la descrizione della Growth Corporation (gestisce entrambe le direzioni)
    const growthCorpDesc = document.getElementById('growthCorporationDescription');
    if (growthCorpDesc) {
        const company = COMPANY_INFO.growth;
        if (currentLanguage === 'it') {
            growthCorpDesc.textContent = company.description;
        } else {
            // Traduci in inglese
            const englishDesc = 'Growth portfolio based on leading technology companies such as Apple, Microsoft, Amazon, Alphabet (Google), Tesla, Nvidia and other companies with strong growth potential. Focus on technological innovation and market expansion.';
            growthCorpDesc.textContent = englishDesc;
        }
    }
    
    // Traduci la dicitura di disclaimer (gestisce entrambe le direzioni)
    const dataDisclaimerText = document.getElementById('dataDisclaimerText');
    if (dataDisclaimerText) {
        const italianText = '⚠️ Le informazioni visualizzate, inclusi grafici e diagrammi, sono generate a scopo educativo e sperimentale. I risultati si basano su ipotesi e modelli matematici e non riflettono necessariamente l\'andamento reale dei mercati finanziari.';
        const englishText = '⚠️ The information displayed, including charts and diagrams, is generated for educational and experimental purposes. Results are based on assumptions and mathematical models and do not necessarily reflect the actual performance of financial markets.';
        
        if (currentLanguage === 'it') {
            dataDisclaimerText.textContent = italianText;
        } else {
            dataDisclaimerText.textContent = englishText;
        }
    }
    
    // Traduci il testo della casella della lampadina (gestisce entrambe le direzioni)
    const adviceMainText = document.getElementById('adviceMainText');
    if (adviceMainText) {
        const currentAdvice = adviceMainText.textContent.trim();
        if (currentLanguage === 'it') {
            // Traduci da inglese a italiano
            if (translations.it[currentAdvice]) {
                adviceMainText.textContent = translations.it[currentAdvice];
            }
        } else {
            // Ripristina inglese
            const reverseLang = createReverseTranslations();
            if (reverseLang[currentAdvice]) {
                adviceMainText.textContent = reverseLang[currentAdvice];
            }
        }
    }
    
    // Traduci il testo del risultato (gestisce entrambe le direzioni)
    const resultInfo = document.querySelector('.result-info p');
    if (resultInfo) {
        let text = resultInfo.innerHTML;
        if (currentLanguage === 'it') {
            if (lang['Calculation based on continuous monthly savings for']) {
                text = text.replace('Calculation based on continuous monthly savings for', lang['Calculation based on continuous monthly savings for']);
                text = text.replace(/\byears\b/g, lang['years']);
                text = text.replace(/\bmonths\b/g, lang['months']);
                text = text.replace('without return.', lang['without return.']);
            }
        } else {
            // Ripristina inglese
            if (reverseLang['Calcolo basato su risparmi mensili continui per']) {
                text = text.replace('Calcolo basato su risparmi mensili continui per', 'Calculation based on continuous monthly savings for');
                text = text.replace(/\banni\b/g, 'years');
                text = text.replace(/\bmesi\b/g, 'months');
                text = text.replace('senza rendimento.', 'without return.');
            }
        }
        resultInfo.innerHTML = text;
    }
    
    // Aggiorna l'attributo lang dell'HTML
    document.documentElement.lang = currentLanguage;
    
    // Aggiorna anche l'attributo lang del tag html
    const htmlTag = document.querySelector('html');
    if (htmlTag) {
        htmlTag.setAttribute('lang', currentLanguage);
    }
    
    // Aggiorna i testi dinamici (mesi/anni) che potrebbero essere già visualizzati
    updateDynamicTexts();
    
    // Aggiorna tutti i valori di valuta quando cambia la lingua
    updateCurrencyValues();
    
    // Aggiorna specificamente il simbolo della valuta nei label
    updateCurrencySymbolsInLabels();
}

// Aggiorna i simboli di valuta nei label
function updateCurrencySymbolsInLabels() {
    // Aggiorna il label dell'investimento mensile (gestisce anche l'emoji 💰/💶)
    const investmentLabel = document.querySelector('label[for="investmentAmount"]');
    if (investmentLabel) {
        let labelText = investmentLabel.textContent.trim();
        
        if (currentLanguage === 'it') {
            // Cambia l'emoji del sacchetto di dollari (💰) con l'emoji dell'euro (💶)
            if (labelText.includes('💰')) {
                labelText = labelText.replace(/💰/g, '💶');
            }
            // Se contiene $, sostituiscilo con €
            if (labelText.includes('$')) {
                labelText = labelText.replace(/\$/g, '€');
            }
            // Assicurati che il testo italiano abbia € se contiene "Investimento"
            if (labelText.includes('Investimento') && !labelText.includes('€') && !labelText.includes('$')) {
                // Aggiungi € se manca
                if (labelText.match(/Investimento\s*\(/)) {
                    labelText = labelText.replace(/Investimento\s*\(/g, 'Investimento (€');
                }
            }
            investmentLabel.textContent = labelText;
        } else {
            // Cambia l'emoji dell'euro (💶) con l'emoji del sacchetto di dollari (💰)
            if (labelText.includes('💶')) {
                labelText = labelText.replace(/💶/g, '💰');
            }
            // Se contiene €, sostituiscilo con $
            if (labelText.includes('€')) {
                labelText = labelText.replace(/€/g, '$');
            }
            // Assicurati che il testo inglese abbia $ se contiene "Investment"
            if (labelText.includes('Investment') && !labelText.includes('€') && !labelText.includes('$')) {
                // Aggiungi $ se manca
                if (labelText.match(/Investment\s*\(/)) {
                    labelText = labelText.replace(/Investment\s*\(/g, 'Investment ($');
                }
            }
            investmentLabel.textContent = labelText;
        }
    }
    
    // Aggiorna anche altri label che potrebbero contenere simboli di valuta
    const allLabels = document.querySelectorAll('label');
    allLabels.forEach(label => {
        // Salta il label già gestito sopra
        if (label.getAttribute('for') === 'investmentAmount') return;
        
        let labelText = label.textContent.trim();
        if (currentLanguage === 'it') {
            // Sostituisci $ con € nei label italiani
            if (labelText.includes('$') && (labelText.includes('Monthly') || labelText.includes('Investimento') || labelText.includes('Savings') || labelText.includes('Risparmi'))) {
                labelText = labelText.replace(/\$/g, '€');
                label.textContent = labelText;
            }
        } else {
            // Sostituisci € con $ nei label inglesi
            if (labelText.includes('€') && (labelText.includes('Monthly') || labelText.includes('Investment') || labelText.includes('Savings'))) {
                labelText = labelText.replace(/€/g, '$');
                label.textContent = labelText;
            }
        }
    });
}

// Aggiorna tutti i valori di valuta quando cambia la lingua
function updateCurrencyValues() {
    // Aggiorna tutti gli elementi che contengono valori di valuta
    const currencyElements = document.querySelectorAll('[id*="Investment"], [id*="Capital"], [id*="Gain"], [id*="Total"], [id*="Price"], [id*="Open"], [id*="Close"], [id*="High"], [id*="Low"], [id*="Invested"], [id*="Revenue"], [id*="calculatedTotal"], [id*="totalSaved"], [id*="monthlySavingDisplay"]');
    
    currencyElements.forEach(element => {
        const currentText = element.textContent;
        // Se contiene un valore numerico con simbolo valuta, riformatta
        const match = currentText.match(/([€$]?)([\d,\.]+)/);
        if (match) {
            const amount = parseFloat(match[2].replace(/,/g, ''));
            if (!isNaN(amount)) {
                element.textContent = formatCurrency(amount);
            }
        }
    });
    
    // Aggiorna anche i valori nei grafici se sono visualizzati
    const investmentResults = document.getElementById('investmentResults');
    if (investmentResults && investmentResults.style.display !== 'none') {
        // Rigenera i grafici con la nuova valuta
        const monthlyInvestment = parseFloat(document.getElementById('monthlyInvestment')?.textContent?.replace(/[€$,]/g, '') || '0');
        const finalCapital = parseFloat(document.getElementById('finalCapital')?.textContent?.replace(/[€$,]/g, '') || '0');
        const totalGain = parseFloat(document.getElementById('totalGain')?.textContent?.replace(/[€$,]/g, '') || '0');
        
        if (monthlyInvestment > 0) {
            document.getElementById('monthlyInvestment').textContent = formatCurrency(monthlyInvestment);
        }
        if (finalCapital > 0) {
            document.getElementById('finalCapital').textContent = formatCurrency(finalCapital);
        }
        if (totalGain > 0) {
            document.getElementById('totalGain').textContent = formatCurrency(totalGain);
        }
    }
}

// Aggiorna i testi dinamici (mesi, anni, ecc.)
function updateDynamicTexts() {
    // Aggiorna monthsDisplay e yearsDisplay se esistono
    const monthsDisplay = document.getElementById('monthsDisplay');
    const yearsDisplay = document.getElementById('yearsDisplay');
    
    if (monthsDisplay && monthsDisplay.textContent) {
        const monthsMatch = monthsDisplay.textContent.match(/(\d+)\s*(mesi|months)/);
        if (monthsMatch) {
            const num = monthsMatch[1];
            monthsDisplay.textContent = `${num} ${getMonthsText()}`;
        }
    }
    
    if (yearsDisplay && yearsDisplay.textContent) {
        const yearsMatch = yearsDisplay.textContent.match(/(\d+)\s*(anni|years)/);
        if (yearsMatch) {
            const num = yearsMatch[1];
            yearsDisplay.textContent = `${num} ${getYearsText()}`;
        }
    }
    
    // Aggiorna anche i dettagli dei risparmiatori individuali
    for (let i = 1; i <= 4; i++) {
        const saverMonthly = document.getElementById(`saverMonthly${i}`);
        const saver1Year = document.getElementById(`saver1Year${i}`);
        const saver3Years = document.getElementById(`saver3Years${i}`);
        const saver5Years = document.getElementById(`saver5Years${i}`);
        
        // Traduci le etichette se necessario
        const detailLabels = document.querySelectorAll(`#saverCard${i} .saver-detail-label`);
        detailLabels.forEach(label => {
            const text = label.textContent.trim();
            if (currentLanguage === 'it') {
                if (text === 'Monthly:') label.textContent = 'Mensile:';
                else if (text === 'In 1 year:') label.textContent = 'Tra 1 anno:';
                else if (text === 'In 3 years:') label.textContent = 'Tra 3 anni:';
                else if (text === 'In 5 years:') label.textContent = 'Tra 5 anni:';
            } else {
                if (text === 'Mensile:') label.textContent = 'Monthly:';
                else if (text === 'Tra 1 anno:') label.textContent = 'In 1 year:';
                else if (text === 'Tra 3 anni:') label.textContent = 'In 3 years:';
                else if (text === 'Tra 5 anni:') label.textContent = 'In 5 years:';
            }
        });
    }
}

// Gestione del localStorage
const STORAGE_KEY = 'monthlySaving';

// Carica il risparmio mensile salvato
function loadMonthlySaving() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
}

// Salva il risparmio mensile
function saveMonthlySaving(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// Formatta valuta
function formatCurrency(amount) {
    const locale = currentLanguage === 'it' ? 'it-IT' : 'en-US';
    const currency = currentLanguage === 'it' ? 'EUR' : 'USD';
    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: currency
    }).format(amount);
}

// Formatta valuta USD
function formatCurrencyUSD(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

// Gestione convertitore valuta EUR/USD
let exchangeRate = 1.08; // Tasso di cambio di default (1 EUR = 1.08 USD)
const EXCHANGE_RATE_CACHE_KEY = 'eurUsdExchangeRate';
const EXCHANGE_RATE_CACHE_TIMESTAMP_KEY = 'eurUsdExchangeRateTimestamp';
const EXCHANGE_RATE_CACHE_DURATION = 5 * 60 * 1000; // 5 minuti (ridotto da 1 ora per aggiornamenti più frequenti)
const EXCHANGE_RATE_UPDATE_INTERVAL = 5 * 60 * 1000; // Aggiorna ogni 5 minuti
let exchangeRateUpdateInterval = null; // Riferimento all'intervallo di aggiornamento

// Recupera il tasso di cambio EUR/USD dal web
async function fetchExchangeRate() {
    // Controlla la cache
    const cachedRate = localStorage.getItem(EXCHANGE_RATE_CACHE_KEY);
    const cachedTimestamp = localStorage.getItem(EXCHANGE_RATE_CACHE_TIMESTAMP_KEY);
    
    if (cachedRate && cachedTimestamp) {
        const now = Date.now();
        if (now - parseInt(cachedTimestamp) < EXCHANGE_RATE_CACHE_DURATION) {
            return parseFloat(cachedRate);
        }
    }
    
    try {
        // Usa exchangerate-api.com (gratuito, senza API key per EUR/USD)
        const response = await fetch('https://api.exchangerate-api.com/v4/latest/EUR');
        if (!response.ok) {
            throw new Error('Error retrieving exchange rate');
        }
        
        const data = await response.json();
        if (data.rates && data.rates.USD) {
            const rate = data.rates.USD;
            // Salva in cache
            localStorage.setItem(EXCHANGE_RATE_CACHE_KEY, rate.toString());
            localStorage.setItem(EXCHANGE_RATE_CACHE_TIMESTAMP_KEY, Date.now().toString());
            return rate;
        }
    } catch (error) {
        console.warn('Errore nel recupero tasso di cambio:', error);
        // Usa il valore di default o dalla cache anche se vecchio
        if (cachedRate) {
            return parseFloat(cachedRate);
        }
    }
    
    return exchangeRate; // Tasso di default
}

// Aggiorna il tasso di cambio (forza l'aggiornamento anche se la cache è valida)
async function updateExchangeRate(forceUpdate = false) {
    let rate;
    
    if (forceUpdate) {
        // Forza l'aggiornamento ignorando la cache
        try {
            const response = await fetch('https://api.exchangerate-api.com/v4/latest/EUR');
            if (response.ok) {
                const data = await response.json();
                if (data.rates && data.rates.USD) {
                    rate = data.rates.USD;
                    // Salva in cache
                    localStorage.setItem(EXCHANGE_RATE_CACHE_KEY, rate.toString());
                    localStorage.setItem(EXCHANGE_RATE_CACHE_TIMESTAMP_KEY, Date.now().toString());
                } else {
                    rate = await fetchExchangeRate();
                }
            } else {
                rate = await fetchExchangeRate();
            }
        } catch (error) {
            console.warn('Error retrieving exchange rate:', error);
            rate = await fetchExchangeRate();
        }
    } else {
        rate = await fetchExchangeRate();
    }
    
    const previousRate = exchangeRate;
    exchangeRate = rate;
    const rateElement = document.getElementById('exchangeRate');
    const indicatorElement = document.getElementById('rateUpdateIndicator');
    
    if (rateElement) {
        // Mostra il nuovo tasso con animazione
        rateElement.style.opacity = '0.5';
        const now = new Date();
        const locale = currentLanguage === 'it' ? 'it-IT' : 'en-US';
        const timeString = now.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
        rateElement.textContent = `1 EUR = $${rate.toFixed(4)}`;
        
        // Aggiorna il tooltip e il testo dell'ultimo aggiornamento
        const lastUpdateElement = document.getElementById('rateLastUpdate');
        if (indicatorElement) {
            const updateText = currentLanguage === 'it' ? 'Ultimo aggiornamento' : 'Last update';
            const autoUpdateText = currentLanguage === 'it' ? 'Aggiornamento automatico ogni 5 minuti' : 'Automatic update every 5 minutes';
            indicatorElement.title = `${updateText}: ${timeString} - ${autoUpdateText}`;
            
            // Aggiungi indicatore visivo se il tasso è cambiato
            if (Math.abs(rate - previousRate) > 0.0001) {
                indicatorElement.style.color = '#27ae60';
                indicatorElement.style.animation = 'none';
                setTimeout(() => {
                    indicatorElement.style.animation = 'pulse 2s ease-in-out infinite';
                }, 10);
            }
        }
        
        if (lastUpdateElement) {
            const updatedText = currentLanguage === 'it' ? 'Aggiornato alle' : 'Updated at';
            lastUpdateElement.textContent = `${updatedText} ${timeString}`;
        }
        
        setTimeout(() => {
            rateElement.style.transition = 'opacity 0.3s ease';
            rateElement.style.opacity = '1';
        }, 100);
    }
    
    // Ricalcola la conversione se c'è un valore inserito
    const eurAmount = parseFloat(document.getElementById('eurAmount').value) || 0;
    if (eurAmount > 0) {
        convertEURtoUSD();
    }
    
    return rate;
}

// Converte EUR a USD
function convertEURtoUSD() {
    const eurAmount = parseFloat(document.getElementById('eurAmount').value) || 0;
    const usdAmount = eurAmount * exchangeRate;
    document.getElementById('usdAmount').value = usdAmount.toFixed(2);
}

// Converte USD a EUR
function convertUSDtoEUR() {
    const usdAmount = parseFloat(document.getElementById('usdAmount').value) || 0;
    const eurAmount = usdAmount / exchangeRate;
    document.getElementById('eurAmount').value = eurAmount.toFixed(2);
}

// Inizializza il convertitore valuta
function setupCurrencyConverter() {
    const eurInput = document.getElementById('eurAmount');
    const usdInput = document.getElementById('usdAmount');
    const updateRateBtn = document.getElementById('updateRateBtn');
    const quickConvertBtns = document.querySelectorAll('.btn-quick-convert');
    
    if (!eurInput || !usdInput) return;
    
    // Carica il tasso di cambio iniziale (forza l'aggiornamento)
    updateExchangeRate(true);
    
    // Avvia l'aggiornamento automatico periodico
    if (exchangeRateUpdateInterval) {
        clearInterval(exchangeRateUpdateInterval);
    }
    exchangeRateUpdateInterval = setInterval(() => {
        updateExchangeRate(true); // Forza l'aggiornamento ogni 5 minuti
    }, EXCHANGE_RATE_UPDATE_INTERVAL);
    
    // Pulisci l'intervallo quando la pagina viene chiusa o ricaricata
    window.addEventListener('beforeunload', () => {
        if (exchangeRateUpdateInterval) {
            clearInterval(exchangeRateUpdateInterval);
        }
        if (adviceBoxUpdateInterval) {
            clearInterval(adviceBoxUpdateInterval);
        }
        if (growthChartUpdateInterval) {
            clearInterval(growthChartUpdateInterval);
        }
        if (botClockInterval) {
            clearInterval(botClockInterval);
        }
    });
    
    // Event listener per conversione EUR -> USD
    eurInput.addEventListener('input', function() {
        convertEURtoUSD();
    });
    
    // Event listener per conversione USD -> EUR (se l'utente modifica manualmente)
    usdInput.addEventListener('input', function() {
        if (!usdInput.hasAttribute('readonly')) {
            convertUSDtoEUR();
        }
    });
    
    // Aggiorna il tasso di cambio manualmente
    if (updateRateBtn) {
        updateRateBtn.addEventListener('click', async function() {
            updateRateBtn.textContent = '⏳ Updating...';
            updateRateBtn.disabled = true;
            await updateExchangeRate(true); // Force update
            updateRateBtn.textContent = '🔄 Update';
            updateRateBtn.disabled = false;
        });
    }
    
    // Pulsanti rapidi per importi comuni
    quickConvertBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const amount = parseFloat(this.getAttribute('data-amount'));
            eurInput.value = amount;
            convertEURtoUSD();
        });
    });
}

// Gestione checkbox risparmio di gruppo
function setupGroupSavingToggle() {
    const checkbox = document.getElementById('groupSaving');
    const groupFields = document.getElementById('groupFields');
    const individualFields = document.getElementById('individualFields');
    const monthlySavingInput = document.getElementById('monthlySaving');
    
    if (!checkbox || !groupFields || !individualFields) return;
    
    checkbox.addEventListener('change', function() {
        if (this.checked) {
            groupFields.style.display = 'block';
            individualFields.style.display = 'none';
            monthlySavingInput.required = false;
            updateCalculatedTotal();
        } else {
            groupFields.style.display = 'none';
            individualFields.style.display = 'block';
            monthlySavingInput.required = true;
        }
    });
    
    // Calcola totale quando cambiano i valori
    const peopleCountInput = document.getElementById('peopleCount');
    const perPersonAmountInput = document.getElementById('perPersonAmount');
    const investorNamesInput = document.getElementById('investorNames');
    
    if (peopleCountInput) {
        peopleCountInput.addEventListener('input', function() {
            // Salva il valore nel localStorage quando l'utente lo inserisce
            const savedData = loadMonthlySaving() || {};
            savedData.peopleCount = parseInt(this.value) || null;
            saveMonthlySaving(savedData);
            updateCalculatedTotal();
        });
    }
    if (perPersonAmountInput) {
        perPersonAmountInput.addEventListener('input', function() {
            // Salva il valore nel localStorage quando l'utente lo inserisce
            const savedData = loadMonthlySaving() || {};
            savedData.perPersonAmount = parseFloat(this.value) || null;
            saveMonthlySaving(savedData);
            updateCalculatedTotal();
        });
    }
    if (investorNamesInput) {
        investorNamesInput.addEventListener('input', function() {
            // Salva il valore nel localStorage quando l'utente lo inserisce
            const savedData = loadMonthlySaving() || {};
            savedData.investorNames = this.value.trim() || '';
            saveMonthlySaving(savedData);
            
            // Conta i nomi inseriti (separati da virgola)
            const namesText = this.value.trim();
            let namesCount = 0;
            
            if (namesText) {
                // Dividi per virgola e conta solo i nomi non vuoti
                const names = namesText.split(',').map(n => n.trim()).filter(n => n.length > 0);
                namesCount = names.length;
            }
            
            // Aggiorna automaticamente il campo "Numero di persone"
            const peopleCountInput = document.getElementById('peopleCount');
            if (peopleCountInput) {
                if (namesCount > 0) {
                    peopleCountInput.value = namesCount;
                } else {
                    // Se non ci sono nomi, lascia vuoto o 0
                    peopleCountInput.value = '';
                }
            }
            
            // Aggiorna i risultati se il risparmio di gruppo è attivo
            if (document.getElementById('groupSaving').checked) {
                const peopleCount = namesCount > 0 ? namesCount : (parseInt(document.getElementById('peopleCount').value) || 0);
                const perPersonAmount = parseFloat(document.getElementById('perPersonAmount').value) || 0;
                const monthlyTotal = peopleCount * perPersonAmount;
                if (monthlyTotal > 0) {
                    updateResultsInRealTime(monthlyTotal, peopleCount, perPersonAmount);
                }
                // Aggiorna anche il totale calcolato
                updateCalculatedTotal();
            }
        });
    }
    if (monthlySavingInput) {
        monthlySavingInput.addEventListener('input', function() {
            // Salva il valore nel localStorage quando l'utente lo inserisce
            const savedData = loadMonthlySaving() || {};
            savedData.monthlySaving = parseFloat(this.value) || null;
            saveMonthlySaving(savedData);
            
            if (!document.getElementById('groupSaving').checked) {
                const monthlySaving = parseFloat(this.value) || 0;
                const years = getYearsCount();
                const months = years * 12;
                if (monthlySaving > 0 && years > 0) {
                    const totalSaving = calculateTotalSaving(monthlySaving);
                    document.getElementById('totalSaved').textContent = formatCurrency(totalSaving);
                    document.getElementById('monthlySavingDisplay').textContent = formatCurrency(monthlySaving);
                    document.getElementById('monthsDisplay').textContent = `${months} ${getMonthsText()}`;
                    document.getElementById('yearsDisplay').textContent = `${years} ${getYearsText()}`;
                    document.getElementById('yearsInfo').textContent = years;
                    document.getElementById('monthsInfo').textContent = months;
                    document.getElementById('groupResultCard').style.display = 'none';
                    
                    // Il campo "Capitale da Investire" viene lasciato vuoto per permettere inserimento manuale
                } else {
                    document.getElementById('totalSaved').textContent = formatCurrency(0);
                    document.getElementById('monthlySavingDisplay').textContent = formatCurrency(monthlySaving || 0);
                    document.getElementById('monthsDisplay').textContent = years > 0 ? `${months} ${getMonthsText()}` : `0 ${getMonthsText()}`;
                    document.getElementById('yearsDisplay').textContent = years > 0 ? `${years} ${getYearsText()}` : `0 ${getYearsText()}`;
                    document.getElementById('yearsInfo').textContent = years || 0;
                    document.getElementById('monthsInfo').textContent = months || 0;
                }
            }
        });
    }
    
    // Aggiorna quando cambiano gli anni e salva nel localStorage
    const yearsInput = document.getElementById('yearsCount');
    if (yearsInput) {
        yearsInput.addEventListener('input', function() {
            // Salva il valore nel localStorage quando l'utente lo inserisce
            const savedData = loadMonthlySaving() || {};
            savedData.years = parseInt(this.value) || null;
            saveMonthlySaving(savedData);
            
            updateResult();
            // Se è attivo il risparmio di gruppo, aggiorna anche quello
            const isGroup = document.getElementById('groupSaving').checked;
            if (isGroup) {
                const peopleCount = parseInt(document.getElementById('peopleCount').value) || 0;
                const perPersonAmount = parseFloat(document.getElementById('perPersonAmount').value) || 0;
                const monthlyTotal = peopleCount * perPersonAmount;
                if (monthlyTotal > 0) {
                    updateResultsInRealTime(monthlyTotal, peopleCount, perPersonAmount);
                    // Aggiorna la timeline
                    updateTimeline(monthlyTotal);
                }
            } else {
                const monthlySaving = parseFloat(document.getElementById('monthlySaving').value) || 0;
                    const years = getYearsCount();
                if (monthlySaving > 0 && years > 0) {
                    const months = years * 12;
                    const totalSaving = calculateTotalSaving(monthlySaving);
                    document.getElementById('totalSaved').textContent = formatCurrency(totalSaving);
                    document.getElementById('monthsDisplay').textContent = `${months} ${getMonthsText()}`;
                    document.getElementById('yearsDisplay').textContent = `${years} ${getYearsText()}`;
                    document.getElementById('yearsInfo').textContent = years;
                    document.getElementById('monthsInfo').textContent = months;
                    
                    // Aggiorna la timeline
                    updateTimeline(monthlySaving);
                } else {
                    // Se gli anni sono 0 o non inseriti, mostra 0
                    document.getElementById('totalSaved').textContent = formatCurrency(0);
                    document.getElementById('monthsDisplay').textContent = `0 ${getMonthsText()}`;
                    document.getElementById('yearsDisplay').textContent = `0 ${getYearsText()}`;
                    document.getElementById('yearsInfo').textContent = years || 0;
                    document.getElementById('monthsInfo').textContent = 0;
                    
                    const timelineCard = document.getElementById('timelineCard');
                    if (timelineCard) timelineCard.style.display = 'none';
                }
            }
        });
    }
}

// Aggiorna il totale calcolato e i risultati
function updateCalculatedTotal() {
    const peopleCount = parseInt(document.getElementById('peopleCount').value) || 0;
    const perPersonAmount = parseFloat(document.getElementById('perPersonAmount').value) || 0;
    const total = peopleCount * perPersonAmount;
    
    const calculatedTotalElement = document.getElementById('calculatedTotal');
    if (calculatedTotalElement) {
        calculatedTotalElement.textContent = formatCurrency(total);
    }
    
    // Aggiorna anche i risultati se il risparmio di gruppo è attivo
    const isGroup = document.getElementById('groupSaving').checked;
    if (isGroup && total > 0) {
        updateResultsInRealTime(total, peopleCount, perPersonAmount);
        // Aggiorna anche le caselle individuali
        if (perPersonAmount > 0) {
            updateIndividualSaversInRealTime(perPersonAmount);
        }
    }
}

// Aggiorna i risultati in tempo reale
function updateResultsInRealTime(monthlyTotal, peopleCount, perPersonAmount) {
    const years = getYearsCount();
    const months = years * 12;
    
    // Se gli anni non sono inseriti, mostra 0
    const totalSaving = years > 0 ? calculateTotalSaving(monthlyTotal) : 0;
    const perPersonTotal = years > 0 ? calculateTotalSaving(perPersonAmount) : 0;
    
    // Aggiorna il risultato principale
    document.getElementById('totalSaved').textContent = formatCurrency(totalSaving);
    document.getElementById('monthlySavingDisplay').textContent = formatCurrency(monthlyTotal);
    document.getElementById('monthsDisplay').textContent = years > 0 ? `${months} ${getMonthsText()}` : `0 ${getMonthsText()}`;
    document.getElementById('yearsDisplay').textContent = years > 0 ? `${years} ${getYearsText()}` : `0 ${getYearsText()}`;
    document.getElementById('yearsInfo').textContent = years || 0;
    document.getElementById('monthsInfo').textContent = months || 0;
    
    // Il campo "Capitale da Investire" viene lasciato vuoto per permettere inserimento manuale
    
    // Aggiorna la sezione gruppo se esiste
    const groupResultCard = document.getElementById('groupResultCard');
    if (groupResultCard) {
        groupResultCard.style.display = 'block';
        
        document.getElementById('groupTotal5Years').textContent = formatCurrency(totalSaving);
        document.getElementById('groupTotalBreakdown').textContent = formatCurrency(totalSaving);
        document.getElementById('groupMonthlyTotal').textContent = formatCurrency(monthlyTotal);
        document.getElementById('groupPerPersonMonthly').textContent = formatCurrency(perPersonAmount);
        document.getElementById('groupPeopleCount').textContent = peopleCount;
        document.getElementById('perPersonTotal').textContent = formatCurrency(perPersonTotal);
        
        // Aggiorna il calcolo
        if (years > 0) {
        const calculationText = getCalculationText(peopleCount, perPersonAmount, months, totalSaving);
            const calculationElement = document.getElementById('groupCalculation');
            if (calculationElement) {
                calculationElement.textContent = calculationText;
            }
        }
        
        // Aggiorna i nomi se disponibili, usa default se vuoto
        const investorNamesInput = document.getElementById('investorNames');
        const defaultNames = ['L', 'X', 'Y', 'D'];
        let names = defaultNames;
        if (investorNamesInput && investorNamesInput.value && investorNamesInput.value.trim()) {
            // Sostituisci Pietro con X, Simone/Michela con L, Leo con L, Davide con D prima di riordinare
            let namesString = investorNamesInput.value
                .replace(/Pietro/gi, 'X')
                .replace(/Simone/gi, 'L')
                .replace(/Michela/gi, 'L')
                .replace(/Leo/gi, 'L')
                .replace(/Davide/gi, 'D');
            names = reorderNames(namesString);
            // Se dopo il riordino non ci sono nomi, usa i default
            if (!names || names.length === 0) {
                names = defaultNames;
            }
            const membersList = document.getElementById('groupMembersList');
            if (membersList) {
                membersList.innerHTML = names.map(name => 
                    `<span class="member-tag">${name}</span>`
                ).join('');
            }
        }
        
        // Aggiorna le caselle individuali
        updateIndividualSavers(perPersonAmount, names);
        
        // Aggiorna la timeline fino a 5 anni
        updateTimeline(monthlyTotal);
    } else {
        document.getElementById('individualSaversSection').style.display = 'none';
        document.getElementById('timelineCard').style.display = 'none';
    }
}

// Aggiorna la timeline del risparmio progressivo fino a 5 anni
function updateTimeline(monthlySaving) {
    const timelineCard = document.getElementById('timelineCard');
    const timelineGrid = document.getElementById('timelineGrid');
    
    if (!timelineCard || !timelineGrid || !monthlySaving || monthlySaving <= 0) {
        if (timelineCard) timelineCard.style.display = 'none';
        return;
    }
    
    timelineCard.style.display = 'block';
    timelineGrid.innerHTML = '';
    
    // Crea una card per ogni anno da 1 a 5
    for (let year = 1; year <= 5; year++) {
        const months = year * 12;
        const totalSaved = calculateSavingForPeriod(monthlySaving, year);
        const isHighlight = year === 5;
        
        const yearCard = document.createElement('div');
        yearCard.className = `timeline-year-card ${isHighlight ? 'highlight-year' : ''}`;
        yearCard.innerHTML = `
            <div class="timeline-year-header">
                <div class="timeline-year-number">${year}</div>
                <div class="timeline-year-label">${year === 1 ? 'Year' : 'Years'}</div>
            </div>
            <div class="timeline-year-content">
                <div class="timeline-year-amount">${formatCurrency(totalSaved)}</div>
                <div class="timeline-year-details">
                    <div class="timeline-detail-item">
                        <span class="timeline-detail-label">Months:</span>
                        <span class="timeline-detail-value">${months}</span>
                    </div>
                    <div class="timeline-detail-item">
                        <span class="timeline-detail-label">Mensile:</span>
                        <span class="timeline-detail-value">${formatCurrency(monthlySaving)}</span>
                    </div>
                </div>
            </div>
        `;
        
        timelineGrid.appendChild(yearCard);
    }
}

// Aggiorna le caselle individuali quando cambiano i valori in tempo reale
function updateIndividualSaversInRealTime(perPersonAmount) {
    const investorNamesInput = document.getElementById('investorNames');
    const defaultNames = ['L', 'X', 'Y', 'D'];
    let names = defaultNames;
    if (investorNamesInput && investorNamesInput.value && investorNamesInput.value.trim()) {
        // Sostituisci Pietro con X, Simone/Michela con L prima di riordinare
        let namesString = investorNamesInput.value
            .replace(/Pietro/gi, 'X')
            .replace(/Simone/gi, 'L')
            .replace(/Michela/gi, 'L')
            .replace(/Leo/gi, 'L')
            .replace(/Davide/gi, 'D');
        names = reorderNames(namesString);
        // Se dopo il riordino non ci sono nomi, usa i default
        if (!names || names.length === 0) {
            names = defaultNames;
        }
    }
    updateIndividualSavers(perPersonAmount, names);
}

// Ottieni il numero di anni dal campo
function getYearsCount() {
    const yearsInput = document.getElementById('yearsCount');
    const years = yearsInput ? parseInt(yearsInput.value) : 0;
    return years > 0 ? years : 0;
}

// Calcola il risparmio per un periodo specifico
function calculateSavingForPeriod(monthlySaving, years) {
    const months = years * 12;
    return monthlySaving * months;
}

// Calcola il risparmio totale per gli anni selezionati
function calculateTotalSaving(monthlySaving) {
    const years = getYearsCount();
    return calculateSavingForPeriod(monthlySaving, years);
}

// Riordina i nomi per mettere X al centro, Y a destra di X, e L a destra di Y
function reorderNames(names) {
    if (!Array.isArray(names)) {
        names = names.split(',').map(n => n.trim()).filter(n => n);
    }
    
    // Sostituisci Pietro con X se presente
    names = names.map(n => n.replace(/Pietro/gi, 'X'));
    
    // Trova le posizioni dei nomi (cerca esattamente i nomi, case-insensitive)
    const dIndex = names.findIndex(n => n.toLowerCase() === 'd' || n.toLowerCase() === 'davide');
    const lIndex = names.findIndex(n => n.toLowerCase() === 'l' || n.toLowerCase() === 'leo');
    const xIndex = names.findIndex(n => n.toLowerCase() === 'x');
    const yIndex = names.findIndex(n => n.toLowerCase() === 'y');
    
    // Costruisci l'array con i nomi trovati nell'ordine corretto
    const reordered = [];
    if (lIndex !== -1) reordered.push(names[lIndex]);
    if (xIndex !== -1) reordered.push(names[xIndex]);
    if (yIndex !== -1) reordered.push(names[yIndex]);
    if (dIndex !== -1) reordered.push(names[dIndex]);
    
    // Aggiungi eventuali altri nomi non standard nell'ordine in cui compaiono
    names.forEach((name, index) => {
        const lowerName = name.toLowerCase();
        if (lowerName !== 'd' && lowerName !== 'davide' && lowerName !== 'l' && lowerName !== 'leo' && lowerName !== 'x' && lowerName !== 'y' && lowerName !== 'pietro') {
            if (!reordered.includes(name)) {
                reordered.push(name);
            }
        }
    });
    
    return reordered;
}

// Aggiorna le caselle individuali dei risparmiatori
function updateIndividualSavers(perPersonAmount, investorNames) {
    const individualSection = document.getElementById('individualSaversSection');
    if (!individualSection) return;
    
    if (!perPersonAmount || perPersonAmount <= 0) {
        individualSection.style.display = 'none';
        return;
    }
    
    individualSection.style.display = 'block';
    
    // Estrai i nomi e riordina, usa nomi di default se non ci sono nomi
    const defaultNames = ['L', 'X', 'Y', 'D'];
    const names = investorNames && investorNames.length > 0
        ? reorderNames(investorNames)
        : defaultNames;
    
    // Ottieni gli anni selezionati
    const totalYears = getYearsCount();
    
    // Calcola i risparmi per ogni periodo
    const monthly = perPersonAmount;
    const oneYear = calculateSavingForPeriod(monthly, 1);
    const threeYears = calculateSavingForPeriod(monthly, 3);
    const totalSaving = calculateSavingForPeriod(monthly, totalYears);
    
    // Aggiorna le 4 caselle
    for (let i = 0; i < 4; i++) {
        const name = names[i] || '';
        const saverIndex = i + 1;
        
        // Aggiorna nome
        document.getElementById(`saverName${saverIndex}`).textContent = name;
        
        // Aggiorna valori
        document.getElementById(`saverTotal${saverIndex}`).textContent = formatCurrency(totalSaving);
        document.getElementById(`saverMonthly${saverIndex}`).textContent = formatCurrency(monthly);
        document.getElementById(`saver1Year${saverIndex}`).textContent = formatCurrency(oneYear);
        document.getElementById(`saver3Years${saverIndex}`).textContent = formatCurrency(threeYears);
        document.getElementById(`saver5Years${saverIndex}`).textContent = formatCurrency(totalSaving);
    }
}

// Aggiorna il risultato
function updateResult() {
    const savedData = loadMonthlySaving();
    const years = getYearsCount();
    const months = years * 12;
    
    // Controlla se il risparmio di gruppo è attivo
    const isGroup = document.getElementById('groupSaving').checked;
    let monthlySaving = 0;
    
    if (isGroup) {
        // Se il risparmio di gruppo è attivo, calcola dal form
        const peopleCount = parseInt(document.getElementById('peopleCount').value) || 0;
        const perPersonAmount = parseFloat(document.getElementById('perPersonAmount').value) || 0;
        monthlySaving = peopleCount * perPersonAmount;
        
        if (monthlySaving > 0 && years > 0) {
            updateResultsInRealTime(monthlySaving, peopleCount, perPersonAmount);
            return; // updateResultsInRealTime aggiorna già tutto
        }
    } else {
        // Risparmio individuale
        const monthlySavingInput = document.getElementById('monthlySaving');
        if (monthlySavingInput && monthlySavingInput.value) {
            monthlySaving = parseFloat(monthlySavingInput.value) || 0;
        } else if (savedData && savedData.monthlySaving) {
            monthlySaving = savedData.monthlySaving;
        }
    }
    
    // Se non c'è risparmio mensile o anni non inseriti, resetta tutto
    if (!monthlySaving || monthlySaving === 0 || years === 0) {
        document.getElementById('totalSaved').textContent = formatCurrency(0);
        document.getElementById('monthlySavingDisplay').textContent = formatCurrency(monthlySaving || 0);
        document.getElementById('monthsDisplay').textContent = years > 0 ? `${months} ${getMonthsText()}` : `60 ${getMonthsText()}`;
        document.getElementById('yearsDisplay').textContent = years > 0 ? `${years} ${getYearsText()}` : `5 ${getYearsText()}`;
        document.getElementById('yearsInfo').textContent = years || 5;
        document.getElementById('monthsInfo').textContent = months || 60;
        document.getElementById('groupResultCard').style.display = 'none';
        
        const timelineCard = document.getElementById('timelineCard');
        if (timelineCard) timelineCard.style.display = 'none';
        return;
    }
    
    const totalSaved = calculateTotalSaving(monthlySaving);
    
    document.getElementById('totalSaved').textContent = formatCurrency(totalSaved);
    document.getElementById('monthlySavingDisplay').textContent = formatCurrency(monthlySaving);
    document.getElementById('monthsDisplay').textContent = `${months} ${getMonthsText()}`;
    document.getElementById('yearsDisplay').textContent = `${years} ${getYearsText()}`;
    document.getElementById('yearsInfo').textContent = years;
    document.getElementById('monthsInfo').textContent = months;
    
    // Aggiorna la sezione risparmio di gruppo se applicabile
    if (savedData && savedData.isGroup && savedData.peopleCount && savedData.perPersonAmount) {
        updateGroupResult(savedData);
    } else {
        document.getElementById('groupResultCard').style.display = 'none';
        document.getElementById('individualSaversSection').style.display = 'none';
    }
    
    // Aggiorna sempre la timeline se c'è un risparmio mensile
    if (monthlySaving > 0) {
        updateTimeline(monthlySaving);
    } else {
        const timelineCard = document.getElementById('timelineCard');
        if (timelineCard) timelineCard.style.display = 'none';
    }
}

// Aggiorna la sezione risparmio di gruppo
function updateGroupResult(data) {
    const groupResultCard = document.getElementById('groupResultCard');
    if (!groupResultCard) return;
    
    groupResultCard.style.display = 'block';
    
    const years = getYearsCount();
    const months = years * 12;
    const monthlyTotal = data.monthlySaving;
    const perPersonMonthly = data.perPersonAmount;
    const peopleCount = data.peopleCount;
    const totalSaving = calculateTotalSaving(monthlyTotal);
    const perPersonTotal = calculateTotalSaving(perPersonMonthly);
    
    // Aggiorna i valori principali
    document.getElementById('groupTotal5Years').textContent = formatCurrency(totalSaving);
    document.getElementById('groupTotalBreakdown').textContent = formatCurrency(totalSaving);
    document.getElementById('groupMonthlyTotal').textContent = formatCurrency(monthlyTotal);
    document.getElementById('groupPerPersonMonthly').textContent = formatCurrency(perPersonMonthly);
    document.getElementById('groupPeopleCount').textContent = peopleCount;
    document.getElementById('perPersonTotal').textContent = formatCurrency(perPersonTotal);
    
    // Aggiorna il calcolo
    const calculationText = getCalculationText(peopleCount, perPersonMonthly, months, totalSaving);
    document.getElementById('groupCalculation').textContent = calculationText;
    
    // Aggiorna la lista dei risparmiatori
    const membersList = document.getElementById('groupMembersList');
    const defaultNames = ['L', 'X', 'Y', 'D'];
    let names = defaultNames;
    if (membersList && data.investorNames && data.investorNames.trim()) {
        names = reorderNames(data.investorNames);
        
        if (names.length > 0) {
            membersList.innerHTML = names.map(name => 
                `<span class="member-tag">${name}</span>`
            ).join('');
        } else {
            names = defaultNames;
            membersList.innerHTML = names.map(name => 
                `<span class="member-tag">${name}</span>`
            ).join('');
        }
    } else if (membersList) {
        membersList.innerHTML = names.map(name => 
            `<span class="member-tag">${name}</span>`
        ).join('');
    }
    
    // Aggiorna le caselle individuali
    updateIndividualSavers(perPersonMonthly, names);
    
    // Aggiorna sempre la timeline se c'è un risparmio mensile
    if (monthlyTotal > 0) {
        updateTimeline(monthlyTotal);
    } else {
        const timelineCard = document.getElementById('timelineCard');
        if (timelineCard) timelineCard.style.display = 'none';
    }
}

// Il form ora si aggiorna automaticamente senza bisogno di un pulsante di submit
// I calcoli vengono eseguiti in tempo reale tramite gli event listener sugli input

// ========== BOT DI INVESTIMENTO IN BORSA ==========

// Profili di rischio con rendimenti annui attesi
const RISK_PROFILES = {
    conservative: {
        minReturn: 0.03,
        maxReturn: 0.05,
        volatility: 0.08,
        description: "Investimenti sicuri come obbligazioni governative e ETF a basso rischio"
    },
    moderate: {
        minReturn: 0.05,
        maxReturn: 0.07,
        volatility: 0.12,
        description: "Mix bilanciato tra azioni e obbligazioni, ETF diversificati"
    },
    aggressive: {
        minReturn: 0.07,
        maxReturn: 0.10,
        volatility: 0.18,
        description: "Portafoglio azionario aggressivo, ETF settoriali, crescita elevata"
    }
};

// Calcola il rendimento annuale basato sul profilo di rischio
function calculateAnnualReturn(riskProfile, year) {
    const profile = RISK_PROFILES[riskProfile];
    const baseReturn = (profile.minReturn + profile.maxReturn) / 2;
    // Simula volatilità annuale
    const volatility = (Math.random() - 0.5) * profile.volatility;
    return baseReturn + volatility;
}

// Calcola investimento con strategia DCA (Dollar Cost Averaging)
function calculateDCAInvestment(monthlyAmount, years, riskProfile) {
    // Usa il risparmio mensile totale dei 4 investitori come investimento mensile, oppure il valore inserito
    const monthlyInvestment = getCurrentMonthlySaving() || monthlyAmount;
    let totalInvested = 0;
    let currentValue = 0;
    
    for (let month = 0; month < years * 12; month++) {
        totalInvested += monthlyInvestment;
        const year = Math.floor(month / 12);
        const annualReturn = calculateAnnualReturn(riskProfile, year);
        const monthlyReturn = Math.pow(1 + annualReturn, 1/12) - 1;
        currentValue = (currentValue + monthlyInvestment) * (1 + monthlyReturn);
    }
    
    return {
        totalInvested: totalInvested,
        finalValue: currentValue,
        gain: currentValue - totalInvested
    };
}

// Calcola investimento unico (lump sum)
function calculateLumpSumInvestment(amount, years, riskProfile) {
    let currentValue = amount;
    
    for (let year = 0; year < years; year++) {
        const annualReturn = calculateAnnualReturn(riskProfile, year);
        currentValue = currentValue * (1 + annualReturn);
    }
    
    return {
        totalInvested: amount,
        finalValue: currentValue,
        gain: currentValue - amount
    };
}

// Calcola investimento mensile ricorrente
function calculateMonthlyInvestment(monthlyAmount, years, riskProfile) {
    // Usa il risparmio mensile totale dei 4 investitori come investimento mensile, oppure il valore inserito
    const monthlyInvestment = getCurrentMonthlySaving() || monthlyAmount;
    let totalInvested = 0;
    let currentValue = 0;
    
    for (let month = 0; month < years * 12; month++) {
        totalInvested += monthlyInvestment;
        const year = Math.floor(month / 12);
        const annualReturn = calculateAnnualReturn(riskProfile, year);
        const monthlyReturn = Math.pow(1 + annualReturn, 1/12) - 1;
        currentValue = currentValue * (1 + monthlyReturn) + monthlyInvestment;
    }
    
    return {
        totalInvested: totalInvested,
        finalValue: currentValue,
        gain: currentValue - totalInvested
    };
}

// Informazioni sulle società
const COMPANY_INFO = {
    growth: {
        name: 'Growth',
        fullName: 'Growth Corporation',
        description: 'Portafoglio di crescita basato su società tecnologiche leader come Apple, Microsoft, Amazon, Alphabet (Google), Tesla, Nvidia e altre aziende con forte potenziale di crescita. Focus su innovazione tecnologica e espansione di mercato.',
        sector: 'Tecnologia e Crescita',
        volatility: 1.2, // Volatilità leggermente superiore per azioni di crescita
        symbol: 'VUG' // Simbolo reale per recuperare dati: Vanguard Growth ETF (esempio di ETF crescita)
    }
};

// Cache per i dati delle azioni (per evitare troppe chiamate API)
const stockDataCache = {
    data: null,
    timestamp: null,
    cacheDuration: 2 * 60 * 1000 // 2 minutes cache (reduced for more frequent updates)
};

// Interval for automatic Growth chart updates
const GROWTH_CHART_UPDATE_INTERVAL = 2 * 60 * 1000; // Update every 2 minutes
let growthChartUpdateInterval = null; // Reference to update interval

// Advice box update interval (more frequent)
const ADVICE_BOX_UPDATE_INTERVAL = 7 * 1000; // Update every 7 seconds
let adviceBoxUpdateInterval = null; // Reference to advice box update interval

// Recupera dati reali delle azioni dal web (force update option)
async function fetchStockData(symbol, forceUpdate = false) {
    // Controlla la cache solo se non si forza l'aggiornamento
    if (!forceUpdate && stockDataCache.data && stockDataCache.timestamp) {
        const now = Date.now();
        if (now - stockDataCache.timestamp < stockDataCache.cacheDuration) {
            return stockDataCache.data;
        }
    }
    
    try {
        // Usa Yahoo Finance API pubblica tramite proxy CORS per evitare problemi di CORS
        // Alternativa: usa un proxy CORS o un servizio come Alpha Vantage con API key
        const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(`https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?interval=1mo&range=1y`)}`;
        
        const response = await fetch(proxyUrl);
        if (!response.ok) {
            throw new Error('Error retrieving data');
        }
        
        const proxyData = await response.json();
        const data = JSON.parse(proxyData.contents);
        
        if (data.chart && data.chart.result && data.chart.result[0]) {
            const result = data.chart.result[0];
            const timestamps = result.timestamp || [];
            const quotes = result.indicators?.quote?.[0] || {};
            
            const historicalData = [];
            const opens = quotes.open || [];
            const highs = quotes.high || [];
            const lows = quotes.low || [];
            const closes = quotes.close || [];
            const volumes = quotes.volume || [];
            
            // Prendi gli ultimi 12 mesi disponibili e mappali all'anno corrente (da gennaio a dicembre)
            const startIndex = Math.max(0, timestamps.length - 12);
            const tempData = [];
            
            for (let i = startIndex; i < timestamps.length; i++) {
                const date = new Date(timestamps[i] * 1000);
                const month = date.getMonth() + 1; // 1-12
                
                // Verifica che i dati siano validi
                if (opens[i] && closes[i] && highs[i] && lows[i]) {
                    tempData.push({
                        month: month,
                        open: opens[i],
                        high: highs[i],
                        low: lows[i],
                        close: closes[i],
                        volume: volumes[i] || 0,
                        date: date
                    });
                }
            }
            
            // Ordina per mese (da gennaio=1 a dicembre=12)
            tempData.sort((a, b) => a.month - b.month);
            
            // Se abbiamo dati, mappali ai mesi dell'anno corrente (da gennaio a dicembre)
            // Se non abbiamo dati o ne abbiamo meno di 12, completa con dati simulati
            if (tempData.length > 0) {
                // Mappa i dati disponibili ai mesi dell'anno corrente
                for (let i = 0; i < 12; i++) {
                    const monthIndex = i + 1; // 1 = gennaio, 12 = dicembre
                    const dataForMonth = tempData.find(d => d.month === monthIndex);
                    
                    if (dataForMonth) {
                        historicalData.push({
                            month: monthIndex,
                            open: dataForMonth.open,
                            high: dataForMonth.high,
                            low: dataForMonth.low,
                            close: dataForMonth.close,
                            volume: dataForMonth.volume,
                            date: dataForMonth.date
                        });
                    } else {
                        // Se non ci sono dati per questo mese, usa l'ultimo prezzo disponibile
                        const lastData = tempData[tempData.length - 1];
                        const basePrice = lastData ? lastData.close : 150;
                        
                        historicalData.push({
                            month: monthIndex,
                            open: basePrice,
                            high: basePrice * 1.05,
                            low: basePrice * 0.95,
                            close: basePrice,
                            volume: lastData ? lastData.volume : 2000000,
                            date: new Date(new Date().getFullYear(), monthIndex - 1, 1)
                        });
                    }
                }
            } else {
                // Se non abbiamo dati reali, genera dati simulati per tutti i 12 mesi
                const basePrice = 150;
                let currentPrice = basePrice;
                
                for (let month = 0; month < 12; month++) {
                    const monthlyChange = (Math.random() - 0.4) * 0.15;
                    currentPrice = currentPrice * (1 + monthlyChange);
                    
                    const high = currentPrice * (1 + Math.random() * 0.05);
                    const low = currentPrice * (1 - Math.random() * 0.05);
                    const open = month === 0 ? basePrice : historicalData[month - 1].close;
                    const close = currentPrice;
                    
                    historicalData.push({
                        month: month + 1,
                        open: open,
                        high: high,
                        low: low,
                        close: close,
                        volume: Math.floor(Math.random() * 5000000 + 2000000),
                        date: new Date(new Date().getFullYear(), month, 1)
                    });
                }
            }
            
            // Se abbiamo dati validi, salvali in cache
            if (historicalData.length > 0) {
                stockDataCache.data = historicalData;
                stockDataCache.timestamp = Date.now();
                return historicalData;
            }
        }
        
        return null;
    } catch (error) {
        console.warn('Error retrieving stock data from web:', error);
        // Ritorna null per usare dati simulati come fallback
        return null;
    }
}

// Genera raccomandazioni del bot
function generateBotRecommendations(result, riskProfile, strategy, amount, years, companyStock = 'growth') {
    const profile = RISK_PROFILES[riskProfile];
    const company = COMPANY_INFO[companyStock] || COMPANY_INFO.growth;
    const returnPercentage = (result.gain / result.totalInvested) * 100;
    const messages = [];
    
    // Funzione helper per tradurre i messaggi
    const translate = (text) => {
        if (currentLanguage === 'it' && translations.it[text]) {
            return translations.it[text];
        }
        return text;
    };
    
    // Informazioni sulla società - ora visualizzate sopra nel growth-corporation-info
    // Non aggiungere più qui per evitare duplicazioni
    
    // Analisi del rendimento
    if (returnPercentage > 50) {
        if (currentLanguage === 'it') {
            messages.push({
                type: 'success',
                icon: '✅',
                text: `Eccellente! Il tuo investimento in ${company.name} ha generato un rendimento del ${returnPercentage.toFixed(2)}%.`
            });
        } else {
        messages.push({
            type: 'success',
            icon: '✅',
            text: `Excellent! Your investment in ${company.name} generated a return of ${returnPercentage.toFixed(2)}%.`
        });
        }
    } else if (returnPercentage > 20) {
        if (currentLanguage === 'it') {
            messages.push({
                type: 'info',
                icon: '📊',
                text: `Buon risultato! Rendimento del ${returnPercentage.toFixed(2)}% in ${years} anni con azioni ${company.name}.`
            });
        } else {
        messages.push({
            type: 'info',
            icon: '📊',
            text: `Good result! Return of ${returnPercentage.toFixed(2)}% in ${years} years with ${company.name} stocks.`
        });
        }
    } else {
        if (currentLanguage === 'it') {
            messages.push({
                type: 'warning',
                icon: '⚠️',
                text: `Rendimento moderato del ${returnPercentage.toFixed(2)}%. Considera un orizzonte temporale più lungo per ${company.name}.`
            });
    } else {
        messages.push({
            type: 'warning',
            icon: '⚠️',
            text: `Moderate return of ${returnPercentage.toFixed(2)}%. Consider a longer time horizon for ${company.name}.`
        });
        }
    }
    
    // Suggerimenti strategici specifici per azioni
    if (strategy === 'lump' && amount > 50000) {
        if (currentLanguage === 'it') {
            messages.push({
                type: 'info',
                icon: '💡',
                text: `Per importi elevati in ${company.name}, considera Dollar Cost Averaging per ridurre il rischio di timing di mercato.`
            });
        } else {
        messages.push({
            type: 'info',
            icon: '💡',
            text: `For large amounts in ${company.name}, consider Dollar Cost Averaging to reduce market timing risk.`
        });
        }
    }
    
    if (riskProfile === 'conservative' && years > 10) {
        if (currentLanguage === 'it') {
            messages.push({
                type: 'suggestion',
                icon: '🎯',
                text: `Con un orizzonte lungo, potresti considerare un profilo moderato per ${company.name} per rendimenti più elevati.`
            });
        } else {
        messages.push({
            type: 'suggestion',
            icon: '🎯',
            text: `With a long horizon, you might consider a moderate profile for ${company.name} for higher returns.`
        });
        }
    }
    
    if (riskProfile === 'aggressive' && years < 3) {
        if (currentLanguage === 'it') {
            messages.push({
                type: 'warning',
                icon: '⚠️',
                text: `Investimenti aggressivi in azioni ${company.name} richiedono almeno 5-10 anni per mitigare la volatilità.`
            });
        } else {
        messages.push({
            type: 'warning',
            icon: '⚠️',
            text: `Aggressive investments in ${company.name} stocks require at least 5-10 years to mitigate volatility.`
        });
        }
    }
    
    // Raccomandazioni specifiche per azioni di crescita
    if (companyStock === 'growth') {
        if (currentLanguage === 'it') {
            messages.push({
                type: 'tip',
                icon: '📈',
                text: `${company.name} è una società di crescita: le azioni possono essere volatili ma offrono potenziale di apprezzamento a lungo termine.`
            });
        } else {
        messages.push({
            type: 'tip',
            icon: '📈',
            text: `${company.name} is a growth company: stocks can be volatile but offer long-term appreciation potential.`
        });
        }
    }
    
    // Raccomandazioni generali
    messages.push({
        type: 'tip',
        icon: '📚',
        text: profile.description
    });
    
    if (currentLanguage === 'it') {
        messages.push({
            type: 'tip',
            icon: '🔄',
            text: 'Ricorda: diversifica sempre il tuo portafoglio e investi solo ciò che puoi permetterti di perdere.'
        });
    } else {
    messages.push({
        type: 'tip',
        icon: '🔄',
        text: 'Remember: always diversify your portfolio and only invest what you can afford to lose.'
    });
    }
    
    return messages;
}

// Genera proiezione annuale
function generateYearlyProjection(monthlyAmount, years, riskProfile, strategy) {
    const projection = [];
    let currentValue = 0;
    let totalInvested = 0;
    
    // Usa il risparmio mensile totale dei 4 investitori come investimento mensile, oppure il valore inserito
    const monthlyInvestment = getCurrentMonthlySaving() || monthlyAmount;
    
    for (let year = 1; year <= years; year++) {
        let yearResult;
        
        if (strategy === 'dca') {
            const monthsThisYear = Math.min(12, (years * 12) - (year - 1) * 12);
            let yearValue = currentValue;
            
            for (let month = 0; month < monthsThisYear; month++) {
                totalInvested += monthlyInvestment;
                const annualReturn = calculateAnnualReturn(riskProfile, year - 1);
                const monthlyReturn = Math.pow(1 + annualReturn, 1/12) - 1;
                yearValue = (yearValue + monthlyInvestment) * (1 + monthlyReturn);
            }
            
            currentValue = yearValue;
            yearResult = {
                year: year,
                invested: totalInvested,
                value: currentValue,
                gain: currentValue - totalInvested
            };
        } else if (strategy === 'monthly') {
            const monthsThisYear = Math.min(12, (years * 12) - (year - 1) * 12);
            let yearValue = currentValue;
            
            for (let month = 0; month < monthsThisYear; month++) {
                totalInvested += monthlyInvestment;
                const annualReturn = calculateAnnualReturn(riskProfile, year - 1);
                const monthlyReturn = Math.pow(1 + annualReturn, 1/12) - 1;
                yearValue = yearValue * (1 + monthlyReturn) + monthlyInvestment;
            }
            
            currentValue = yearValue;
            yearResult = {
                year: year,
                invested: totalInvested,
                value: currentValue,
                gain: currentValue - totalInvested
            };
        } else {
            // Per lump sum, calcola come se avesse investito tutto il capitale totale iniziale
            const totalAmount = monthlyInvestment * years * 12;
            if (year === 1) {
                currentValue = totalAmount;
                totalInvested = totalAmount;
            }
            const annualReturn = calculateAnnualReturn(riskProfile, year - 1);
            currentValue = currentValue * (1 + annualReturn);
            yearResult = {
                year: year,
                invested: totalInvested,
                value: currentValue,
                gain: currentValue - totalInvested
            };
        }
        
        projection.push(yearResult);
    }
    
    return projection;
}

// Ottiene il risparmio mensile totale corrente
function getCurrentMonthlySaving() {
    // Prova prima con il risparmio di gruppo
    const calculatedTotalElement = document.getElementById('calculatedTotal');
    if (calculatedTotalElement) {
        const calculatedTotalText = calculatedTotalElement.textContent;
        const calculatedTotal = parseFloat(calculatedTotalText.replace(/[^\d.,]/g, '').replace(',', '.')) || 0;
        if (calculatedTotal > 0) {
            return calculatedTotal;
        }
    }
    
    // Se non c'è risparmio di gruppo, prova con il risparmio individuale
    const monthlySavingInput = document.getElementById('monthlySaving');
    if (monthlySavingInput) {
        const monthlySaving = parseFloat(monthlySavingInput.value) || 0;
        if (monthlySaving > 0) {
            return monthlySaving;
        }
    }
    
    // Se non c'è nulla, prova con il display
    const monthlySavingDisplay = document.getElementById('monthlySavingDisplay');
    if (monthlySavingDisplay) {
        const monthlySavingText = monthlySavingDisplay.textContent;
        const monthlySaving = parseFloat(monthlySavingText.replace(/[^\d.,]/g, '').replace(',', '.')) || 0;
        if (monthlySaving > 0) {
            return monthlySaving;
        }
    }
    
    return 0;
}

// Visualizza i risultati dell'investimento
function displayInvestmentResults(result, riskProfile, strategy, amount, years, companyStock = 'growth') {
    const resultsDiv = document.getElementById('investmentResults');
    resultsDiv.style.display = 'block';
    
    // Assicura che la casella di consigli sia visibile
    const adviceBox = document.getElementById('growthAdviceBox');
    if (adviceBox) {
        adviceBox.style.display = 'flex';
        adviceBox.style.visibility = 'visible';
        adviceBox.style.opacity = '1';
        adviceBox.style.position = 'absolute';
        adviceBox.style.top = '10px';
        adviceBox.style.right = '10px';
        adviceBox.style.zIndex = '1000';
    }
    
    // Avvia aggiornamenti frequenti della casella di consigli
    startFrequentAdviceUpdates(companyStock);
    
    // Ottieni informazioni sulla società
    const company = COMPANY_INFO[companyStock] || COMPANY_INFO.growth;
    
    // Aggiorna la descrizione della Growth Corporation sotto la frase rossa
    const growthCorpDesc = document.getElementById('growthCorporationDescription');
    if (growthCorpDesc) {
        growthCorpDesc.textContent = company.description;
    }
    
    // Mostra informazioni sulla società
    const companyInfoDiv = document.getElementById('companyInfo');
    if (companyInfoDiv) {
        companyInfoDiv.innerHTML = `
            <div class="company-badge">
                <span class="company-name">🏢 ${company.fullName}</span>
                <span class="company-sector">${company.sector}</span>
            </div>
        `;
    }
    
    // Usa il risparmio mensile totale dei 4 investitori come investimento mensile, oppure il valore inserito
    const monthlyInvestment = getCurrentMonthlySaving() || amount;
    
    // Aggiorna summary
    const monthlyInvestmentElement = document.getElementById('monthlyInvestment');
    if (monthlyInvestmentElement) {
        monthlyInvestmentElement.textContent = monthlyInvestment > 0 
            ? formatCurrency(monthlyInvestment) 
            : (currentLanguage === 'it' ? 'N/D' : 'N/A');
    }
    
    const finalCapitalElement = document.getElementById('finalCapital');
    if (finalCapitalElement) {
        finalCapitalElement.textContent = formatCurrency(result.finalValue);
    }
    
    const totalGainElement = document.getElementById('totalGain');
    if (totalGainElement) {
        totalGainElement.textContent = formatCurrency(result.gain);
    }
    
    const returnPercentageElement = document.getElementById('returnPercentage');
    if (returnPercentageElement) {
        const returnPercentage = (result.gain / result.totalInvested) * 100;
        returnPercentageElement.textContent = `${returnPercentage.toFixed(2)}%`;
    }
    
    // Genera raccomandazioni (amount è ora l'importo mensile)
    const recommendations = generateBotRecommendations(result, riskProfile, strategy, amount, years, companyStock);
    const messagesDiv = document.getElementById('botMessages');
    messagesDiv.innerHTML = recommendations.map(rec => `
        <div class="bot-message ${rec.type}">
            <span class="bot-icon">${rec.icon}</span>
            <span class="bot-text">${rec.text}</span>
        </div>
    `).join('');
    
    // Genera breakdown annuale (amount è l'importo mensile)
    const projection = generateYearlyProjection(amount, years, riskProfile, strategy);
    const breakdownDiv = document.getElementById('investmentBreakdown');
    breakdownDiv.innerHTML = projection.map(proj => {
        const returnPercentage = (proj.gain / proj.invested) * 100;
        // Logica corretta: quando compriamo azioni, i soldi che mettiamo sono l'investimento
        // Se le vendiamo a più di quanto abbiamo speso, la differenza è il guadagno
        // Quindi: Guadagno = Ricavo dalla vendita - Investimento iniziale
        // proj.value = valore totale quando vendiamo le azioni (Ricavo)
        // proj.invested = quanto abbiamo speso per comprare (Investimento)
        // proj.gain = proj.value - proj.invested (Guadagno)
        const revenue = proj.value; // Ricavo = valore totale dalla vendita delle azioni
        const gain = proj.value - proj.invested; // Guadagno = Ricavo - Investimento
        const yearText = currentLanguage === 'it' ? 'Anno' : 'Year';
        const investedText = currentLanguage === 'it' ? 'Investito:' : 'Invested:';
        const gainText = currentLanguage === 'it' ? 'Guadagno:' : 'Gain:';
        const revenueText = currentLanguage === 'it' ? 'Ricavo:' : 'Revenue:';
        
        return `
        <div class="breakdown-year-card">
            <div class="year-header">${yearText} ${proj.year}</div>
            <div class="year-details">
                <div class="year-detail-item">
                    <span class="year-label">${investedText}</span>
                    <span class="year-value">${formatCurrency(proj.invested)}</span>
                </div>
                <div class="year-detail-item">
                    <span class="year-label">${gainText}</span>
                    <span class="year-value profit">${formatCurrency(revenue)}</span>
                </div>
                <div class="year-detail-item highlight">
                    <span class="year-label">${revenueText}</span>
                    <span class="year-value profit">${formatCurrency(gain)} (${returnPercentage.toFixed(2)}%)</span>
                </div>
            </div>
        </div>
    `;
    }).join('');
    
    // Genera diagramma delle onde di Elliott
    renderElliottWaveChart(projection);
    
    // Genera diagramma originale della società Growth (con dati reali dal web)
    renderGrowthCompanyChart(companyStock, true); // Force initial update
    
    // Abilita zoom sui grafici appena renderizzati
    setTimeout(() => {
        enableChartZoom();
    }, 500);
    
    // Start automatic updates for Growth chart
    if (growthChartUpdateInterval) {
        clearInterval(growthChartUpdateInterval);
    }
    growthChartUpdateInterval = setInterval(() => {
        renderGrowthCompanyChart(companyStock, true); // Force update every 2 minutes
    }, GROWTH_CHART_UPDATE_INTERVAL);
    window.growthChartUpdateInterval = growthChartUpdateInterval;
    
    // Avvia aggiornamenti frequenti della casella di consigli
    startFrequentAdviceUpdates(companyStock);
    
    // Scrolla ai risultati
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Genera le onde di Elliott basate sulla proiezione
function generateElliottWaves(projection) {
    if (!projection || projection.length === 0) return [];
    
    const waves = [];
    const totalYears = projection.length;
    
    // Calcola i cambiamenti percentuali anno per anno
    const changes = projection.map((proj, index) => {
        if (index === 0) return 0;
        const prevValue = projection[index - 1].value;
        const change = ((proj.value - prevValue) / prevValue) * 100;
        return change;
    });
    
    // Pattern onde di Elliott: 5 onde impulsive + 3 correttive
    // Adattiamo il pattern ai dati disponibili
    const wavePattern = [];
    let waveIndex = 0;
    
    for (let i = 0; i < totalYears; i++) {
        const year = projection[i].year;
        const value = projection[i].value;
        const change = changes[i] || 0;
        
        // Assegna le onde secondo il pattern di Elliott
        let waveType;
        if (i < totalYears * 0.625) {
            // Prime 5 onde (impulsive)
            const phase = Math.floor((i / (totalYears * 0.625)) * 5);
            waveType = ['1', '2', '3', '4', '5'][phase] || '5';
        } else {
            // Ultime 3 onde (correttive)
            const phase = Math.floor(((i - totalYears * 0.625) / (totalYears * 0.375)) * 3);
            waveType = ['A', 'B', 'C'][phase] || 'C';
        }
        
        wavePattern.push({
            year: year,
            value: value,
            change: change,
            waveType: waveType,
            index: i,
            invested: projection[i].invested
        });
    }
    
    return wavePattern;
}

// Renderizza il diagramma delle onde di Elliott
function renderElliottWaveChart(projection) {
    const svg = document.getElementById('elliottWaveChart');
    const slider = document.getElementById('waveTimeSlider');
    if (!svg || !slider) return;
    
    const waves = generateElliottWaves(projection);
    if (waves.length === 0) return;
    
    const width = 1000;
    const height = 500;
    const padding = { top: 60, right: 80, bottom: 80, left: 100 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;
    
    svg.setAttribute('width', width);
    svg.setAttribute('height', height);
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    svg.innerHTML = '';
    
    // Trova min e max per la scala
    const values = waves.map(w => w.value);
    const minValue = Math.min(...values);
    const maxValue = Math.max(...values);
    const valueRange = maxValue - minValue || 1;
    
    // Funzione per convertire valore in coordinata Y
    const scaleY = (value) => {
        return chartHeight - ((value - minValue) / valueRange) * chartHeight + padding.top;
    };
    
    // Funzione per convertire indice in coordinata X
    const scaleX = (index) => {
        return (index / (waves.length - 1)) * chartWidth + padding.left;
    };
    
    // Crea gruppo per gli elementi di sfondo
    const bgGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    bgGroup.setAttribute('class', 'chart-background');
    
    // Disegna griglia orizzontale (linee di valore)
    const gridLines = 8;
    for (let i = 0; i <= gridLines; i++) {
        const value = minValue + (valueRange / gridLines) * i;
        const y = scaleY(value);
        
        const gridLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        gridLine.setAttribute('x1', padding.left);
        gridLine.setAttribute('y1', y);
        gridLine.setAttribute('x2', width - padding.right);
        gridLine.setAttribute('y2', y);
        gridLine.setAttribute('stroke', '#e0e0e0');
        gridLine.setAttribute('stroke-width', '1');
        gridLine.setAttribute('stroke-dasharray', '2,2');
        bgGroup.appendChild(gridLine);
        
        // Etichetta valore
        const valueLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        valueLabel.setAttribute('x', padding.left - 10);
        valueLabel.setAttribute('y', y + 4);
        valueLabel.setAttribute('text-anchor', 'end');
        valueLabel.setAttribute('font-size', '11');
        valueLabel.setAttribute('fill', '#666');
        valueLabel.setAttribute('font-family', 'Georgia, serif');
        valueLabel.textContent = formatCurrency(value);
        bgGroup.appendChild(valueLabel);
    }
    
    // Disegna griglia verticale (linee temporali)
    waves.forEach((wave, index) => {
        const x = scaleX(index);
        const gridLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        gridLine.setAttribute('x1', x);
        gridLine.setAttribute('y1', padding.top);
        gridLine.setAttribute('x2', x);
        gridLine.setAttribute('y2', height - padding.bottom);
        gridLine.setAttribute('stroke', '#f0f0f0');
        gridLine.setAttribute('stroke-width', '1');
        bgGroup.appendChild(gridLine);
    });
    
    svg.appendChild(bgGroup);
    
    // Disegna area sotto le onde (riempimento)
    const areaPathData = waves.map((wave, index) => {
        const x = scaleX(index);
        const y = scaleY(wave.value);
        return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ') + 
    ` L ${scaleX(waves.length - 1)} ${scaleY(minValue)} L ${scaleX(0)} ${scaleY(minValue)} Z`;
    
    const areaPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    areaPath.setAttribute('d', areaPathData);
    areaPath.setAttribute('fill', 'url(#waveGradient)');
    areaPath.setAttribute('opacity', '0.2');
    svg.appendChild(areaPath);
    
    // Definisci gradiente per l'area
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    gradient.setAttribute('id', 'waveGradient');
    gradient.setAttribute('x1', '0%');
    gradient.setAttribute('y1', '0%');
    gradient.setAttribute('x2', '0%');
    gradient.setAttribute('y2', '100%');
    const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop1.setAttribute('offset', '0%');
    stop1.setAttribute('stop-color', '#3949ab');
    const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop2.setAttribute('offset', '100%');
    stop2.setAttribute('stop-color', '#d4af37');
    gradient.appendChild(stop1);
    gradient.appendChild(stop2);
    defs.appendChild(gradient);
    svg.insertBefore(defs, svg.firstChild);
    
    // Disegna le onde con linea più spessa
    const pathData = waves.map((wave, index) => {
        const x = scaleX(index);
        const y = scaleY(wave.value);
        return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
    
    const wavePath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    wavePath.setAttribute('d', pathData);
    wavePath.setAttribute('fill', 'none');
    wavePath.setAttribute('stroke', '#1a237e');
    wavePath.setAttribute('stroke-width', '4');
    wavePath.setAttribute('class', 'elliott-wave-path');
    svg.appendChild(wavePath);
    
    // Disegna i punti delle onde con più dettagli
    waves.forEach((wave, index) => {
        const x = scaleX(index);
        const y = scaleY(wave.value);
        
        // Cerchio esterno per evidenziare
        const outerCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        outerCircle.setAttribute('cx', x);
        outerCircle.setAttribute('cy', y);
        outerCircle.setAttribute('r', '8');
        outerCircle.setAttribute('fill', 'rgba(212, 175, 55, 0.2)');
        outerCircle.setAttribute('class', 'wave-point-outer');
        svg.appendChild(outerCircle);
        
        // Punto principale
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', x);
        circle.setAttribute('cy', y);
        circle.setAttribute('r', '6');
        circle.setAttribute('fill', '#3949ab');
        circle.setAttribute('stroke', '#d4af37');
        circle.setAttribute('stroke-width', '2');
        circle.setAttribute('class', 'wave-point');
        circle.setAttribute('data-index', index);
        svg.appendChild(circle);
        
        // Etichetta onda con sfondo
        const labelBg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        labelBg.setAttribute('x', x - 12);
        labelBg.setAttribute('y', y - 35);
        labelBg.setAttribute('width', '24');
        labelBg.setAttribute('height', '18');
        labelBg.setAttribute('rx', '3');
        labelBg.setAttribute('fill', '#d4af37');
        labelBg.setAttribute('opacity', '0.9');
        svg.appendChild(labelBg);
        
        const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        label.setAttribute('x', x);
        label.setAttribute('y', y - 22);
        label.setAttribute('text-anchor', 'middle');
        label.setAttribute('font-size', '13');
        label.setAttribute('font-weight', 'bold');
        label.setAttribute('fill', '#1a237e');
        label.setAttribute('font-family', 'Georgia, serif');
        label.textContent = wave.waveType;
        svg.appendChild(label);
        
        // Valore del punto
        const valueTextBg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        valueTextBg.setAttribute('x', x - 35);
        valueTextBg.setAttribute('y', y - 55);
        valueTextBg.setAttribute('width', '70');
        valueTextBg.setAttribute('height', '16');
        valueTextBg.setAttribute('rx', '3');
        valueTextBg.setAttribute('fill', 'white');
        valueTextBg.setAttribute('opacity', '0.9');
        valueTextBg.setAttribute('stroke', '#1a237e');
        valueTextBg.setAttribute('stroke-width', '1');
        svg.appendChild(valueTextBg);
        
        const valueText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        valueText.setAttribute('x', x);
        valueText.setAttribute('y', y - 42);
        valueText.setAttribute('text-anchor', 'middle');
        valueText.setAttribute('font-size', '10');
        valueText.setAttribute('font-weight', '600');
        valueText.setAttribute('fill', '#1a237e');
        valueText.setAttribute('font-family', 'Georgia, serif');
        valueText.textContent = formatCurrency(wave.value);
        svg.appendChild(valueText);
        
        // Etichetta anno con sfondo
        const yearBg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        yearBg.setAttribute('x', x - 25);
        yearBg.setAttribute('y', height - padding.bottom + 5);
        yearBg.setAttribute('width', '50');
        yearBg.setAttribute('height', '20');
        yearBg.setAttribute('rx', '3');
        yearBg.setAttribute('fill', '#1a237e');
        yearBg.setAttribute('opacity', '0.1');
        svg.appendChild(yearBg);
        
        const yearLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        yearLabel.setAttribute('x', x);
        yearLabel.setAttribute('y', height - padding.bottom + 20);
        yearLabel.setAttribute('text-anchor', 'middle');
        yearLabel.setAttribute('font-size', '11');
        yearLabel.setAttribute('font-weight', '600');
        yearLabel.setAttribute('fill', '#1a237e');
        yearLabel.setAttribute('font-family', 'Georgia, serif');
        yearLabel.textContent = `Year ${wave.year}`;
        svg.appendChild(yearLabel);
    });
    
    // Assi del grafico
    // Asse Y
    const yAxis = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    yAxis.setAttribute('x1', padding.left);
    yAxis.setAttribute('y1', padding.top);
    yAxis.setAttribute('x2', padding.left);
    yAxis.setAttribute('y2', height - padding.bottom);
    yAxis.setAttribute('stroke', '#1a237e');
    yAxis.setAttribute('stroke-width', '2');
    svg.insertBefore(yAxis, svg.firstChild.nextSibling);
    
    // Asse X
    const xAxis = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    xAxis.setAttribute('x1', padding.left);
    xAxis.setAttribute('y1', height - padding.bottom);
    xAxis.setAttribute('x2', width - padding.right);
    xAxis.setAttribute('y2', height - padding.bottom);
    xAxis.setAttribute('stroke', '#1a237e');
    xAxis.setAttribute('stroke-width', '2');
    svg.insertBefore(xAxis, svg.firstChild.nextSibling);
    
    // Etichette assi
    const yAxisLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    yAxisLabel.setAttribute('x', 15);
    yAxisLabel.setAttribute('y', height / 2);
    yAxisLabel.setAttribute('transform', `rotate(-90, 15, ${height / 2})`);
    yAxisLabel.setAttribute('text-anchor', 'middle');
    yAxisLabel.setAttribute('font-size', '12');
    yAxisLabel.setAttribute('font-weight', '600');
    yAxisLabel.setAttribute('fill', '#1a237e');
    yAxisLabel.setAttribute('font-family', 'Georgia, serif');
    yAxisLabel.textContent = currentLanguage === 'it' ? 'Valore Investimento (€)' : 'Investment Value ($)';
    svg.appendChild(yAxisLabel);
    
    const xAxisLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    xAxisLabel.setAttribute('x', width / 2);
    xAxisLabel.setAttribute('y', height - 15);
    xAxisLabel.setAttribute('text-anchor', 'middle');
    xAxisLabel.setAttribute('font-size', '12');
    xAxisLabel.setAttribute('font-weight', '600');
    xAxisLabel.setAttribute('fill', '#1a237e');
    xAxisLabel.setAttribute('font-family', 'Georgia, serif');
    xAxisLabel.textContent = 'Time (Years)';
    svg.appendChild(xAxisLabel);
    
    // Linea guida verticale per il cursore
    const guideLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    guideLine.setAttribute('class', 'wave-guide-line');
    guideLine.setAttribute('stroke', '#d4af37');
    guideLine.setAttribute('stroke-width', '3');
    guideLine.setAttribute('stroke-dasharray', '8,4');
    guideLine.setAttribute('opacity', '0');
    svg.appendChild(guideLine);
    
    // Punto guida sul cursore
    const guidePoint = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    guidePoint.setAttribute('class', 'wave-guide-point');
    guidePoint.setAttribute('r', '10');
    guidePoint.setAttribute('fill', '#d4af37');
    guidePoint.setAttribute('stroke', 'white');
    guidePoint.setAttribute('stroke-width', '3');
    guidePoint.setAttribute('opacity', '0');
    svg.appendChild(guidePoint);
    
    // Tooltip per informazioni dettagliate
    const tooltip = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    tooltip.setAttribute('class', 'wave-tooltip');
    tooltip.setAttribute('opacity', '0');
    
    const tooltipBg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    tooltipBg.setAttribute('width', '180');
    tooltipBg.setAttribute('height', '80');
    tooltipBg.setAttribute('rx', '5');
    tooltipBg.setAttribute('fill', '#1a237e');
    tooltipBg.setAttribute('opacity', '0.95');
    tooltip.appendChild(tooltipBg);
    
    const tooltipTitle = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    tooltipTitle.setAttribute('x', '10');
    tooltipTitle.setAttribute('y', '20');
    tooltipTitle.setAttribute('font-size', '12');
    tooltipTitle.setAttribute('font-weight', 'bold');
    tooltipTitle.setAttribute('fill', 'white');
    tooltipTitle.setAttribute('font-family', 'Georgia, serif');
    tooltipTitle.textContent = currentLanguage === 'it' ? 'Anno: 0' : 'Year: 0';
    tooltip.appendChild(tooltipTitle);
    
    const tooltipValue = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    tooltipValue.setAttribute('x', '10');
    tooltipValue.setAttribute('y', '40');
    tooltipValue.setAttribute('font-size', '11');
    tooltipValue.setAttribute('fill', '#d4af37');
    tooltipValue.setAttribute('font-family', 'Georgia, serif');
    const currencySymbol = currentLanguage === 'it' ? '€' : '$';
    tooltipValue.textContent = currentLanguage === 'it' ? `Valore: ${currencySymbol}0.00` : `Value: ${currencySymbol}0.00`;
    tooltip.appendChild(tooltipValue);
    
    const tooltipChange = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    tooltipChange.setAttribute('x', '10');
    tooltipChange.setAttribute('y', '60');
    tooltipChange.setAttribute('font-size', '11');
    tooltipChange.setAttribute('fill', 'white');
    tooltipChange.setAttribute('font-family', 'Georgia, serif');
    tooltipChange.textContent = currentLanguage === 'it' ? 'Variazione: 0%' : 'Change: 0%';
    tooltip.appendChild(tooltipChange);
    
    svg.appendChild(tooltip);
    
    // Aggiorna slider
    slider.setAttribute('max', waves.length - 1);
    slider.setAttribute('value', '0');
    
    // Funzione per aggiornare la posizione del cursore
    function updateWaveCursor(value) {
        const index = parseInt(value);
        const wave = waves[index];
        if (!wave) return;
        
        const x = scaleX(index);
        const y = scaleY(wave.value);
        
        // Aggiorna linea guida
        guideLine.setAttribute('x1', x);
        guideLine.setAttribute('y1', padding.top);
        guideLine.setAttribute('x2', x);
        guideLine.setAttribute('y2', height - padding.bottom);
        guideLine.setAttribute('opacity', '1');
        
        // Aggiorna punto guida
        guidePoint.setAttribute('cx', x);
        guidePoint.setAttribute('cy', y);
        guidePoint.setAttribute('opacity', '1');
        
        // Aggiorna tooltip
        const yearLabel = currentLanguage === 'it' ? 'Anno' : 'Year';
        const changeLabel = currentLanguage === 'it' ? 'Variazione' : 'Change';
        const valoreLabel = currentLanguage === 'it' ? 'Valore' : 'Value';
        const investedLabelText = currentLanguage === 'it' ? 'Investito' : 'Invested';
        const gainLabelText = currentLanguage === 'it' ? 'Guadagno' : 'Gain';
        
        tooltipTitle.textContent = `${yearLabel}: ${wave.year}`;
        tooltipValue.textContent = `${valoreLabel}: ${formatCurrency(wave.value)}`;
        const changeText = wave.change >= 0 
            ? `+${wave.change.toFixed(2)}%` 
            : `${wave.change.toFixed(2)}%`;
        tooltipChange.textContent = `${changeLabel}: ${changeText}`;
        
        // Posiziona tooltip
        const tooltipX = Math.min(x + 20, width - 200);
        const tooltipY = Math.max(y - 100, padding.top + 20);
        tooltip.setAttribute('transform', `translate(${tooltipX}, ${tooltipY})`);
        tooltip.setAttribute('opacity', '1');
        
        // Aggiorna etichette controllo
        document.getElementById('waveTimeLabel').textContent = `${yearLabel}: ${wave.year}`;
        document.getElementById('waveChangeLabel').textContent = `${changeLabel}: ${changeText}`;
        
        // Calcola informazioni aggiuntive
        const investedLabel = document.getElementById('waveInvestedLabel');
        if (investedLabel) {
            investedLabel.textContent = `${investedLabelText}: ${formatCurrency(wave.invested || projection[index]?.invested || 0)}`;
        }
        
        const gainLabel = document.getElementById('waveGainLabel');
        if (gainLabel) {
            const gain = wave.value - (wave.invested || projection[index]?.invested || 0);
            gainLabel.textContent = `${gainLabelText}: ${formatCurrency(gain)}`;
        }
        
        // Evidenzia il punto corrente
        document.querySelectorAll('.wave-point').forEach((point, i) => {
            if (i === index) {
                point.setAttribute('r', '10');
                point.setAttribute('fill', '#d4af37');
                point.setAttribute('stroke-width', '3');
            } else {
                point.setAttribute('r', '6');
                point.setAttribute('fill', '#3949ab');
                point.setAttribute('stroke-width', '2');
            }
        });
        
        document.querySelectorAll('.wave-point-outer').forEach((point, i) => {
            if (i === index) {
                point.setAttribute('r', '15');
                point.setAttribute('opacity', '0.4');
            } else {
                point.setAttribute('r', '8');
                point.setAttribute('opacity', '0.2');
            }
        });
    }
    
    // Event listener per il cursore - supporto migliorato per mobile
    function handleSliderChange(e) {
        updateWaveCursor(e.target.value);
    }
    
    slider.addEventListener('input', handleSliderChange);
    slider.addEventListener('change', handleSliderChange);
    
    // Supporto touch migliorato per mobile (senza interferire con lo zoom)
    let isDragging = false;
    let initialTouchDistance = 0;
    
    slider.addEventListener('touchstart', function(e) {
        // Se ci sono 2 o più dita, è un pinch gesture - non interferire
        if (e.touches.length >= 2) {
            isDragging = false;
            return;
        }
        
        // Calcola la distanza iniziale per rilevare pinch
        if (e.touches.length === 2) {
            const touch1 = e.touches[0];
            const touch2 = e.touches[1];
            initialTouchDistance = Math.hypot(
                touch2.clientX - touch1.clientX,
                touch2.clientY - touch1.clientY
            );
            isDragging = false;
            return;
        }
        
        isDragging = true;
        const touch = e.touches[0];
        const rect = slider.getBoundingClientRect();
        const percent = (touch.clientX - rect.left) / rect.width;
        const value = Math.max(0, Math.min(100, percent * 100));
        slider.value = value;
        updateWaveCursor(value);
    }, { passive: true });
    
    slider.addEventListener('touchmove', function(e) {
        // Se ci sono 2 o più dita, è un pinch gesture - non interferire
        if (e.touches.length >= 2) {
            isDragging = false;
            return;
        }
        
        // Verifica se è un pinch gesture controllando la distanza
        if (e.touches.length === 2 && initialTouchDistance > 0) {
            const touch1 = e.touches[0];
            const touch2 = e.touches[1];
            const currentDistance = Math.hypot(
                touch2.clientX - touch1.clientX,
                touch2.clientY - touch1.clientY
            );
            // Se la distanza cambia significativamente, è un pinch
            if (Math.abs(currentDistance - initialTouchDistance) > 10) {
                isDragging = false;
                return;
            }
        }
        
        if (isDragging && e.touches.length === 1) {
            e.preventDefault();
            const touch = e.touches[0];
            const rect = slider.getBoundingClientRect();
            const percent = (touch.clientX - rect.left) / rect.width;
            const value = Math.max(0, Math.min(100, percent * 100));
            slider.value = value;
            updateWaveCursor(value);
        }
    }, { passive: false });
    
    slider.addEventListener('touchend', function(e) {
        isDragging = false;
        initialTouchDistance = 0;
    });
    
    // Inizializza
    updateWaveCursor(0);
}

// Renderizza il diagramma originale della società Growth
async function renderGrowthCompanyChart(companyStock = 'growth', forceUpdate = false) {
    const svg = document.getElementById('growthCompanyChart');
    if (!svg) return;
    
    const company = COMPANY_INFO[companyStock] || COMPANY_INFO.growth;
    
    // Mostra indicatore di caricamento solo se non ci sono dati già visualizzati
    const hasExistingData = svg.querySelector('g.chart-content');
    if (!hasExistingData || forceUpdate) {
        const loadingText = currentLanguage === 'it' ? 'Caricamento dati...' : 'Loading data...';
        svg.innerHTML = `<text x="500" y="200" text-anchor="middle" font-size="16" fill="#666">${loadingText}</text>`;
    }
    
    // Prova a recuperare dati reali dal web (forza aggiornamento se richiesto)
    let historicalData = null;
    if (company.symbol) {
        historicalData = await fetchStockData(company.symbol, forceUpdate);
    }
    
    // Se non ci sono dati reali, usa dati simulati come fallback con oscillazioni più frequenti
    if (!historicalData || historicalData.length === 0) {
        historicalData = [];
        const basePrice = 150; // Simulated base price
        let currentPrice = basePrice;
        
        // Get last price from cache if available for continuity
        if (stockDataCache.data && stockDataCache.data.length > 0) {
            currentPrice = stockDataCache.data[stockDataCache.data.length - 1].close;
        }
        
        for (let month = 0; month < 12; month++) {
            // Simulate realistic monthly variations with more frequent oscillations
            const monthlyChange = (Math.random() - 0.4) * 0.15; // Variation between -5% and +10%
            currentPrice = currentPrice * (1 + monthlyChange);
            
            const high = currentPrice * (1 + Math.random() * 0.05);
            const low = currentPrice * (1 - Math.random() * 0.05);
            const open = month === 0 ? basePrice : historicalData[month - 1].close;
            const close = currentPrice;
            
            historicalData.push({
                month: month + 1,
                open: open,
                high: high,
                low: low,
                close: close,
                volume: Math.floor(Math.random() * 5000000 + 2000000)
            });
        }
    }
    
    const width = 1000;
    const height = 400;
    const padding = { top: 50, right: 60, bottom: 70, left: 100 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;
    
    svg.setAttribute('width', width);
    svg.setAttribute('height', height);
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    svg.innerHTML = '';
    
    // Trova min e max per la scala
    const allPrices = historicalData.flatMap(d => [d.high, d.low]);
    const minPrice = Math.min(...allPrices);
    const maxPrice = Math.max(...allPrices);
    const priceRange = maxPrice - minPrice || 1;
    
    // Funzione per convertire prezzo in coordinata Y
    const scaleY = (price) => {
        return chartHeight - ((price - minPrice) / priceRange) * chartHeight + padding.top;
    };
    
    // Funzione per convertire mese in coordinata X
    const scaleX = (monthIndex) => {
        return (monthIndex / (historicalData.length - 1)) * chartWidth + padding.left;
    };
    
    // Crea gruppo per gli elementi di sfondo
    const bgGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    bgGroup.setAttribute('class', 'chart-background');
    
    // Disegna griglia orizzontale
    const gridLines = 6;
    for (let i = 0; i <= gridLines; i++) {
        const price = minPrice + (priceRange / gridLines) * i;
        const y = scaleY(price);
        
        const gridLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        gridLine.setAttribute('x1', padding.left);
        gridLine.setAttribute('y1', y);
        gridLine.setAttribute('x2', width - padding.right);
        gridLine.setAttribute('y2', y);
        gridLine.setAttribute('stroke', '#e0e0e0');
        gridLine.setAttribute('stroke-width', '1');
        gridLine.setAttribute('stroke-dasharray', '2,2');
        bgGroup.appendChild(gridLine);
        
        // Etichetta prezzo
        const priceLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        priceLabel.setAttribute('x', padding.left - 10);
        priceLabel.setAttribute('y', y + 4);
        priceLabel.setAttribute('text-anchor', 'end');
        priceLabel.setAttribute('font-size', '11');
        priceLabel.setAttribute('fill', '#666');
        priceLabel.setAttribute('font-family', 'Georgia, serif');
        const currencySymbol = currentLanguage === 'it' ? '€' : '$';
        priceLabel.textContent = `${currencySymbol}${price.toFixed(2)}`;
        bgGroup.appendChild(priceLabel);
    }
    
    svg.appendChild(bgGroup);
    
    // Crea gruppo per le candele
    const candlesGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    candlesGroup.setAttribute('class', 'candles-group');
    
    // Disegna candele giapponesi per ogni mese con più dettagli
    historicalData.forEach((data, index) => {
        const x = scaleX(index);
        const openY = scaleY(data.open);
        const closeY = scaleY(data.close);
        const highY = scaleY(data.high);
        const lowY = scaleY(data.low);
        
        const isUp = data.close >= data.open;
        const color = isUp ? '#4caf50' : '#f44336';
        const change = ((data.close - data.open) / data.open) * 100;
        
        // Crea gruppo per questa candela
        const candleGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        candleGroup.setAttribute('class', 'candle-group');
        candleGroup.setAttribute('data-index', index);
        
        // Linea verticale (high-low) più spessa
        const wick = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        wick.setAttribute('x1', x);
        wick.setAttribute('y1', highY);
        wick.setAttribute('x2', x);
        wick.setAttribute('y2', lowY);
        wick.setAttribute('stroke', color);
        wick.setAttribute('stroke-width', '3');
        wick.setAttribute('class', 'candle-wick');
        candleGroup.appendChild(wick);
        
        // Corpo della candela più grande
        const bodyHeight = Math.abs(closeY - openY) || 3;
        const bodyY = Math.min(openY, closeY);
        const bodyWidth = chartWidth / historicalData.length * 0.7;
        
        const body = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        body.setAttribute('x', x - bodyWidth / 2);
        body.setAttribute('y', bodyY);
        body.setAttribute('width', bodyWidth);
        body.setAttribute('height', bodyHeight);
        body.setAttribute('fill', color);
        body.setAttribute('stroke', '#1a237e');
        body.setAttribute('stroke-width', '1.5');
        body.setAttribute('opacity', '0.85');
        body.setAttribute('class', 'candle-body');
        body.setAttribute('rx', '2');
        candleGroup.appendChild(body);
        
        // Punti per evidenziare open e close
        const openPoint = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        openPoint.setAttribute('cx', x);
        openPoint.setAttribute('cy', openY);
        openPoint.setAttribute('r', '3');
        openPoint.setAttribute('fill', '#1a237e');
        openPoint.setAttribute('stroke', 'white');
        openPoint.setAttribute('stroke-width', '1');
        openPoint.setAttribute('class', 'candle-point');
        candleGroup.appendChild(openPoint);
        
        const closePoint = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        closePoint.setAttribute('cx', x);
        closePoint.setAttribute('cy', closeY);
        closePoint.setAttribute('r', '3');
        closePoint.setAttribute('fill', '#1a237e');
        closePoint.setAttribute('stroke', 'white');
        closePoint.setAttribute('stroke-width', '1');
        closePoint.setAttribute('class', 'candle-point');
        candleGroup.appendChild(closePoint);
        
        candlesGroup.appendChild(candleGroup);
        
        // Etichetta mese con sfondo
        const monthBg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        monthBg.setAttribute('x', x - 20);
        monthBg.setAttribute('y', height - padding.bottom + 5);
        monthBg.setAttribute('width', '40');
        monthBg.setAttribute('height', '18');
        monthBg.setAttribute('rx', '3');
        monthBg.setAttribute('fill', '#1a237e');
        monthBg.setAttribute('opacity', '0.1');
        svg.appendChild(monthBg);
        
        const monthLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        monthLabel.setAttribute('x', x);
        monthLabel.setAttribute('y', height - padding.bottom + 18);
        monthLabel.setAttribute('text-anchor', 'middle');
        monthLabel.setAttribute('font-size', '11');
        monthLabel.setAttribute('font-weight', '600');
        monthLabel.setAttribute('fill', '#1a237e');
        monthLabel.setAttribute('font-family', 'Georgia, serif');
        const monthNames = ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'];
        monthLabel.textContent = monthNames[data.month - 1] || `M${data.month}`;
        svg.appendChild(monthLabel);
    });
    
    svg.appendChild(candlesGroup);
    
    // Linea di tendenza (media mobile)
    const trendPath = historicalData.map((data, index) => {
        const x = scaleX(index);
        const avgPrice = (data.open + data.close) / 2;
        const y = scaleY(avgPrice);
        return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
    
    const trendLine = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    trendLine.setAttribute('d', trendPath);
    trendLine.setAttribute('fill', 'none');
    trendLine.setAttribute('stroke', '#d4af37');
    trendLine.setAttribute('stroke-width', '3');
    trendLine.setAttribute('stroke-dasharray', '5,5');
    trendLine.setAttribute('opacity', '0.7');
    svg.appendChild(trendLine);
    
    // Assi del grafico
    const yAxis = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    yAxis.setAttribute('x1', padding.left);
    yAxis.setAttribute('y1', padding.top);
    yAxis.setAttribute('x2', padding.left);
    yAxis.setAttribute('y2', height - padding.bottom);
    yAxis.setAttribute('stroke', '#1a237e');
    yAxis.setAttribute('stroke-width', '2');
    svg.insertBefore(yAxis, svg.firstChild.nextSibling);
    
    const xAxis = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    xAxis.setAttribute('x1', padding.left);
    xAxis.setAttribute('y1', height - padding.bottom);
    xAxis.setAttribute('x2', width - padding.right);
    xAxis.setAttribute('y2', height - padding.bottom);
    xAxis.setAttribute('stroke', '#1a237e');
    xAxis.setAttribute('stroke-width', '2');
    svg.insertBefore(xAxis, svg.firstChild.nextSibling);
    
    // Etichette assi
    const yAxisLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    yAxisLabel.setAttribute('x', 15);
    yAxisLabel.setAttribute('y', height / 2);
    yAxisLabel.setAttribute('transform', `rotate(-90, 15, ${height / 2})`);
    yAxisLabel.setAttribute('text-anchor', 'middle');
    yAxisLabel.setAttribute('font-size', '12');
    yAxisLabel.setAttribute('font-weight', '600');
    yAxisLabel.setAttribute('fill', '#1a237e');
    yAxisLabel.setAttribute('font-family', 'Georgia, serif');
    yAxisLabel.textContent = currentLanguage === 'it' ? 'Prezzo Azione (€)' : 'Stock Price ($)';
    svg.appendChild(yAxisLabel);
    
    const xAxisLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    xAxisLabel.setAttribute('x', width / 2);
    xAxisLabel.setAttribute('y', height - 20);
    xAxisLabel.setAttribute('text-anchor', 'middle');
    xAxisLabel.setAttribute('font-size', '12');
    xAxisLabel.setAttribute('font-weight', '600');
    xAxisLabel.setAttribute('fill', '#1a237e');
    xAxisLabel.setAttribute('font-family', 'Georgia, serif');
    xAxisLabel.textContent = 'Time (Last 12 Months)';
    svg.appendChild(xAxisLabel);
    
    // Linea guida verticale per il cursore
    const guideLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    guideLine.setAttribute('class', 'company-guide-line');
    guideLine.setAttribute('stroke', '#d4af37');
    guideLine.setAttribute('stroke-width', '3');
    guideLine.setAttribute('stroke-dasharray', '8,4');
    guideLine.setAttribute('opacity', '0');
    svg.appendChild(guideLine);
    
    // Punto guida sul cursore
    const guidePoint = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    guidePoint.setAttribute('class', 'company-guide-point');
    guidePoint.setAttribute('r', '8');
    guidePoint.setAttribute('fill', '#d4af37');
    guidePoint.setAttribute('stroke', 'white');
    guidePoint.setAttribute('stroke-width', '3');
    guidePoint.setAttribute('opacity', '0');
    svg.appendChild(guidePoint);
    
    // Tooltip per informazioni dettagliate
    const tooltip = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    tooltip.setAttribute('class', 'company-tooltip');
    tooltip.setAttribute('opacity', '0');
    
    const tooltipBg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    tooltipBg.setAttribute('width', '200');
    tooltipBg.setAttribute('height', '120');
    tooltipBg.setAttribute('rx', '5');
    tooltipBg.setAttribute('fill', '#1a237e');
    tooltipBg.setAttribute('opacity', '0.95');
    tooltip.appendChild(tooltipBg);
    
    const tooltipTitle = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    tooltipTitle.setAttribute('x', '10');
    tooltipTitle.setAttribute('y', '20');
    tooltipTitle.setAttribute('font-size', '13');
    tooltipTitle.setAttribute('font-weight', 'bold');
    tooltipTitle.setAttribute('fill', 'white');
    tooltipTitle.setAttribute('font-family', 'Georgia, serif');
    tooltipTitle.textContent = currentLanguage === 'it' ? 'Mese: Gennaio' : 'Month: January';
    tooltip.appendChild(tooltipTitle);
    
    const tooltipOpen = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    tooltipOpen.setAttribute('x', '10');
    tooltipOpen.setAttribute('y', '40');
    tooltipOpen.setAttribute('font-size', '11');
    tooltipOpen.setAttribute('fill', '#d4af37');
    tooltipOpen.setAttribute('font-family', 'Georgia, serif');
    const currencySymbol = currentLanguage === 'it' ? '€' : '$';
    tooltipOpen.textContent = currentLanguage === 'it' ? `Apertura: ${currencySymbol}0.00` : `Open: ${currencySymbol}0.00`;
    tooltip.appendChild(tooltipOpen);
    
    const tooltipClose = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    tooltipClose.setAttribute('x', '10');
    tooltipClose.setAttribute('y', '60');
    tooltipClose.setAttribute('font-size', '11');
    tooltipClose.setAttribute('fill', '#d4af37');
    tooltipClose.setAttribute('font-family', 'Georgia, serif');
    tooltipClose.textContent = currentLanguage === 'it' ? `Chiusura: ${currencySymbol}0.00` : `Close: ${currencySymbol}0.00`;
    tooltip.appendChild(tooltipClose);
    
    const tooltipHigh = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    tooltipHigh.setAttribute('x', '10');
    tooltipHigh.setAttribute('y', '80');
    tooltipHigh.setAttribute('font-size', '11');
    tooltipHigh.setAttribute('fill', 'white');
    tooltipHigh.setAttribute('font-family', 'Georgia, serif');
    tooltipHigh.textContent = currentLanguage === 'it' ? `Massimo: ${currencySymbol}0.00` : `High: ${currencySymbol}0.00`;
    tooltip.appendChild(tooltipHigh);
    
    const tooltipLow = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    tooltipLow.setAttribute('x', '10');
    tooltipLow.setAttribute('y', '100');
    tooltipLow.setAttribute('font-size', '11');
    tooltipLow.setAttribute('fill', 'white');
    tooltipLow.setAttribute('font-family', 'Georgia, serif');
    tooltipLow.textContent = currentLanguage === 'it' ? `Minimo: ${currencySymbol}0.00` : `Low: ${currencySymbol}0.00`;
    tooltip.appendChild(tooltipLow);
    
    svg.appendChild(tooltip);
    
    // Aggiorna slider
    const slider = document.getElementById('companyTimeSlider');
    if (slider) {
        slider.setAttribute('max', historicalData.length - 1);
        slider.setAttribute('value', '0');
        
        // Funzione per aggiornare la posizione del cursore
        function updateCompanyCursor(value) {
            const index = parseInt(value);
            const data = historicalData[index];
            if (!data) return;
            
            const x = scaleX(index);
            const closeY = scaleY(data.close);
            const monthNames = currentLanguage === 'it' 
                ? ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 
                   'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre']
                : ['January', 'February', 'March', 'April', 'May', 'June', 
                   'July', 'August', 'September', 'October', 'November', 'December'];
            
            // Aggiorna linea guida
            guideLine.setAttribute('x1', x);
            guideLine.setAttribute('y1', padding.top);
            guideLine.setAttribute('x2', x);
            guideLine.setAttribute('y2', height - padding.bottom);
            guideLine.setAttribute('opacity', '1');
            
            // Aggiorna punto guida
            guidePoint.setAttribute('cx', x);
            guidePoint.setAttribute('cy', closeY);
            guidePoint.setAttribute('opacity', '1');
            
            // Aggiorna tooltip
            const monthLabel = currentLanguage === 'it' ? 'Mese' : 'Month';
            const openLabel = currentLanguage === 'it' ? 'Apertura' : 'Open';
            const closeLabel = currentLanguage === 'it' ? 'Chiusura' : 'Close';
            const highLabel = currentLanguage === 'it' ? 'Massimo' : 'High';
            const lowLabel = currentLanguage === 'it' ? 'Minimo' : 'Low';
            const priceLabel = currentLanguage === 'it' ? 'Prezzo' : 'Price';
            const volumeLabel = currentLanguage === 'it' ? 'Volume' : 'Volume';
            
            tooltipTitle.textContent = `${monthLabel}: ${monthNames[data.month - 1] || `${monthLabel} ${data.month}`}`;
            tooltipOpen.textContent = `${openLabel}: ${formatCurrency(data.open)}`;
            tooltipClose.textContent = `${closeLabel}: ${formatCurrency(data.close)}`;
            tooltipHigh.textContent = `${highLabel}: ${formatCurrency(data.high)}`;
            tooltipLow.textContent = `${lowLabel}: ${formatCurrency(data.low)}`;
            
            // Posiziona tooltip
            const tooltipX = Math.min(x + 20, width - 220);
            const tooltipY = Math.max(closeY - 140, padding.top + 20);
            tooltip.setAttribute('transform', `translate(${tooltipX}, ${tooltipY})`);
            tooltip.setAttribute('opacity', '1');
            
            // Aggiorna etichette controllo
            document.getElementById('companyMonthLabel').textContent = `${monthLabel}: ${monthNames[data.month - 1] || `${monthLabel} ${data.month}`}`;
            document.getElementById('companyPriceLabel').textContent = `${priceLabel}: ${formatCurrency(data.close)}`;
            document.getElementById('companyOpenLabel').textContent = `${openLabel}: ${formatCurrency(data.open)}`;
            document.getElementById('companyCloseLabel').textContent = `${closeLabel}: ${formatCurrency(data.close)}`;
            document.getElementById('companyHighLabel').textContent = `${highLabel}: ${formatCurrency(data.high)}`;
            document.getElementById('companyLowLabel').textContent = `${lowLabel}: ${formatCurrency(data.low)}`;
            document.getElementById('companyVolumeLabel').textContent = `${volumeLabel}: ${(data.volume / 1000000).toFixed(2)}M`;
            
            const change = ((data.close - data.open) / data.open) * 100;
            const changeText = change >= 0 
                ? `+${change.toFixed(2)}%` 
                : `${change.toFixed(2)}%`;
            document.getElementById('companyChangeLabel').textContent = `Variazione: ${changeText}`;
            document.getElementById('companyChangeLabel').style.color = change >= 0 ? '#4caf50' : '#f44336';
            
            // Evidenzia la candela corrente
            document.querySelectorAll('.candle-group').forEach((candle, i) => {
                const body = candle.querySelector('.candle-body');
                const wick = candle.querySelector('.candle-wick');
                if (i === index) {
                    body.setAttribute('stroke-width', '3');
                    body.setAttribute('opacity', '1');
                    wick.setAttribute('stroke-width', '4');
                } else {
                    body.setAttribute('stroke-width', '1.5');
                    body.setAttribute('opacity', '0.85');
                    wick.setAttribute('stroke-width', '3');
                }
            });
        }
        
        // Event listener per il cursore - supporto migliorato per mobile
        function handleCompanySliderChange(e) {
            updateCompanyCursor(e.target.value);
        }
        
        slider.addEventListener('input', handleCompanySliderChange);
        slider.addEventListener('change', handleCompanySliderChange);
        
        // Supporto touch migliorato per mobile (senza interferire con lo zoom)
        let isCompanyDragging = false;
        let initialCompanyTouchDistance = 0;
        
        slider.addEventListener('touchstart', function(e) {
            // Se ci sono 2 o più dita, è un pinch gesture - non interferire
            if (e.touches.length >= 2) {
                isCompanyDragging = false;
                return;
            }
            
            // Calcola la distanza iniziale per rilevare pinch
            if (e.touches.length === 2) {
                const touch1 = e.touches[0];
                const touch2 = e.touches[1];
                initialCompanyTouchDistance = Math.hypot(
                    touch2.clientX - touch1.clientX,
                    touch2.clientY - touch1.clientY
                );
                isCompanyDragging = false;
                return;
            }
            
            isCompanyDragging = true;
            const touch = e.touches[0];
            const rect = slider.getBoundingClientRect();
            const max = parseInt(slider.getAttribute('max')) || 100;
            const percent = (touch.clientX - rect.left) / rect.width;
            const value = Math.max(0, Math.min(max, Math.round(percent * max)));
            slider.value = value;
            updateCompanyCursor(value);
        }, { passive: true });
        
        slider.addEventListener('touchmove', function(e) {
            // Se ci sono 2 o più dita, è un pinch gesture - non interferire
            if (e.touches.length >= 2) {
                isCompanyDragging = false;
                return;
            }
            
            // Verifica se è un pinch gesture controllando la distanza
            if (e.touches.length === 2 && initialCompanyTouchDistance > 0) {
                const touch1 = e.touches[0];
                const touch2 = e.touches[1];
                const currentDistance = Math.hypot(
                    touch2.clientX - touch1.clientX,
                    touch2.clientY - touch1.clientY
                );
                // Se la distanza cambia significativamente, è un pinch
                if (Math.abs(currentDistance - initialCompanyTouchDistance) > 10) {
                    isCompanyDragging = false;
                    return;
                }
            }
            
            if (isCompanyDragging && e.touches.length === 1) {
                e.preventDefault();
                const touch = e.touches[0];
                const rect = slider.getBoundingClientRect();
                const max = parseInt(slider.getAttribute('max')) || 100;
                const percent = (touch.clientX - rect.left) / rect.width;
                const value = Math.max(0, Math.min(max, Math.round(percent * max)));
                slider.value = value;
                updateCompanyCursor(value);
            }
        }, { passive: false });
        
        slider.addEventListener('touchend', function(e) {
            isCompanyDragging = false;
            initialCompanyTouchDistance = 0;
        });
        
        // Inizializza
        updateCompanyCursor(0);
    }
    
    // Aggiorna statistiche generali
    const latestData = historicalData[historicalData.length - 1];
    const previousData = historicalData[historicalData.length - 2] || historicalData[0];
    const dailyChange = ((latestData.close - previousData.close) / previousData.close) * 100;
    const totalVolume = historicalData.reduce((sum, d) => sum + d.volume, 0);
    const avgPrice = historicalData.reduce((sum, d) => sum + d.close, 0) / historicalData.length;
    const marketCap = latestData.close * 10000000; // Simulato
    
    document.getElementById('currentPrice').textContent = formatCurrency(latestData.close);
    const changeText = dailyChange >= 0 
        ? `+${dailyChange.toFixed(2)}%` 
        : `${dailyChange.toFixed(2)}%`;
    document.getElementById('dailyChange').textContent = changeText;
    document.getElementById('dailyChange').style.color = dailyChange >= 0 ? '#4caf50' : '#f44336';
    document.getElementById('volume').textContent = `${(totalVolume / 1000000).toFixed(1)}M`;
    document.getElementById('marketCap').textContent = formatCurrency(marketCap);
    
    // Generate and update Growth market advice
    if (historicalData && historicalData.length > 0 && latestData) {
        updateGrowthAdvice(historicalData, latestData, dailyChange, avgPrice);
        
        // Store data globally for frequent advice updates
        window.lastGrowthData = {
            historicalData: historicalData,
            latestData: latestData,
            dailyChange: dailyChange,
            avgPrice: avgPrice
        };
    } else {
        // Mostra messaggio di default se non ci sono dati
        updateGrowthAdvice(null, null, 0, 0);
    }
    
    // Update last update indicator
    const updateIndicator = document.getElementById('growthChartUpdateIndicator');
    const lastUpdateElement = document.getElementById('growthChartLastUpdate');
    if (lastUpdateElement) {
        const now = new Date();
        const locale = currentLanguage === 'it' ? 'it-IT' : 'en-US';
        const timeString = now.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
        lastUpdateElement.textContent = `Updated at ${timeString}`;
    }
    if (updateIndicator) {
        const locale = currentLanguage === 'it' ? 'it-IT' : 'en-US';
        const updateText = currentLanguage === 'it' ? 'Ultimo aggiornamento' : 'Last update';
        const autoUpdateText = currentLanguage === 'it' ? 'Aggiornamento automatico ogni 2 minuti' : 'Automatic update every 2 minutes';
        updateIndicator.title = `${updateText}: ${new Date().toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' })} - ${autoUpdateText}`;
        // Visual indicator animation
        updateIndicator.style.animation = 'none';
        setTimeout(() => {
            updateIndicator.style.animation = 'pulse 2s ease-in-out infinite';
        }, 10);
    }
    
    // Set automatic updates every 2 minutes for frequent market oscillations
    if (growthChartUpdateInterval) {
        clearInterval(growthChartUpdateInterval);
    }
    
    // Start automatic updates every 2 minutes
    growthChartUpdateInterval = setInterval(() => {
        renderGrowthCompanyChart(companyStock, true); // Force update to reflect market oscillations
    }, GROWTH_CHART_UPDATE_INTERVAL);
    
    // Store interval reference globally for cleanup
    window.growthChartUpdateInterval = growthChartUpdateInterval;
    
    // Avvia anche gli aggiornamenti frequenti della casella di consigli
    startFrequentAdviceUpdates(companyStock);
}

// Genera consigli basati sull'andamento di Growth
function updateGrowthAdvice(historicalData, latestData, dailyChange, avgPrice) {
    const adviceBox = document.getElementById('growthAdviceBox');
    const adviceMainText = document.getElementById('adviceMainText');
    const adviceStatusIndicator = document.getElementById('adviceStatusIndicator');
    
    if (!adviceBox || !adviceMainText || !adviceStatusIndicator) return;
    
    // Assicura che la casella sia sempre visibile
    adviceBox.style.display = 'flex';
    adviceBox.style.visibility = 'visible';
    adviceBox.style.opacity = '1';
    
    // Se non ci sono dati sufficienti, mostra messaggio di default
    if (!historicalData || historicalData.length < 3 || !latestData || !avgPrice) {
        const defaultMessage = currentLanguage === 'it' 
            ? translations.it['No advice available at the moment'] 
            : 'No advice available at the moment';
        adviceMainText.textContent = defaultMessage;
        // Icona SVG già presente nell'HTML, non serve cambiarla
        if (adviceStatusIndicator) {
            adviceStatusIndicator.style.opacity = '0.6';
        }
            return;
        }
        
    // Se i dati vengono passati, aggiorna anche i dati globali
    if (historicalData && latestData) {
        window.lastGrowthData = {
            historicalData: historicalData,
            latestData: latestData,
            dailyChange: dailyChange,
            avgPrice: avgPrice
        };
    }
        
    // Analizza i dati per generare consigli
    const currentPrice = latestData.close;
    const priceChange = ((currentPrice - avgPrice) / avgPrice) * 100;
    
    // Calcola la volatilità (deviazione standard dei prezzi)
    const prices = historicalData.map(d => d.close);
    const mean = prices.reduce((a, b) => a + b, 0) / prices.length;
    const variance = prices.reduce((sum, price) => sum + Math.pow(price - mean, 2), 0) / prices.length;
    const volatility = Math.sqrt(variance);
    const volatilityPercent = (volatility / mean) * 100;
    
    // Analizza il trend (ultimi 3 mesi vs primi 3 mesi)
    const recentMonths = historicalData.slice(-3);
    const earlyMonths = historicalData.slice(0, 3);
    const recentAvg = recentMonths.reduce((sum, d) => sum + d.close, 0) / recentMonths.length;
    const earlyAvg = earlyMonths.reduce((sum, d) => sum + d.close, 0) / earlyMonths.length;
    const trendChange = ((recentAvg - earlyAvg) / earlyAvg) * 100;
    
    // Determina il consiglio basato sull'analisi (testo compatto per casella quadrata)
    let advice = '';
    // Icona SVG già presente nell'HTML, non serve cambiarla dinamicamente
    
    // Calcola momentum (variazione recente)
    const recent3Months = historicalData.slice(-3);
    const momentum = ((recent3Months[recent3Months.length - 1].close - recent3Months[0].close) / recent3Months[0].close) * 100;
    
    // Calcola volume trend
    const recentVolume = recent3Months.reduce((sum, d) => sum + d.volume, 0) / recent3Months.length;
    const earlyVolume = historicalData.slice(0, 3).reduce((sum, d) => sum + d.volume, 0) / 3;
    const volumeChange = ((recentVolume - earlyVolume) / earlyVolume) * 100;
    
    // Determina il range di prezzo
    const priceRange = Math.max(...prices) - Math.min(...prices);
    const priceRangePercent = (priceRange / mean) * 100;
    
    // Genera consigli variati basati su diverse combinazioni di fattori
    const adviceOptions = [];
    
    // Consigli basati sul trend principale
    if (trendChange > 10) {
        adviceOptions.push(
            'Strong upward trend. Consider holding or gradually increasing positions.',
            'Bullish momentum detected. Good time to maintain or scale positions.',
            'Positive trend continues. Monitor for profit-taking opportunities.',
            'Upward trajectory strong. Consider rebalancing portfolio if overexposed.'
        );
        // Icona SVG già presente nell'HTML
    } else if (trendChange > 3) {
        adviceOptions.push(
            'Moderate positive trend. Good for long-term investors.',
            'Steady growth pattern. Ideal for consistent accumulation strategy.',
            'Positive momentum building. Consider Dollar Cost Averaging approach.',
            'Gradual upward movement. Maintain disciplined investment schedule.'
        );
    } else if (trendChange < -10) {
        adviceOptions.push(
            'Significant downward trend. Exercise caution. Wait for stabilization.',
            'Bearish conditions detected. Consider defensive positioning.',
            'Strong decline observed. Wait for clear reversal signals.',
            'Downward pressure significant. Preserve capital, wait for better entry.'
        );
    } else if (trendChange < -3) {
        adviceOptions.push(
            'Moderate downward trend. Monitor closely for entry opportunities.',
            'Slight decline observed. Could present buying opportunity for patient investors.',
            'Minor pullback detected. Consider gradual accumulation on weakness.',
            'Downward movement moderate. Evaluate entry points carefully.'
        );
    } else {
        adviceOptions.push(
            'Stable market conditions. Good time for Dollar Cost Averaging strategy.',
            'Range-bound trading. Ideal for systematic accumulation approach.',
            'Sideways movement. Consider consistent investment schedule.',
            'Market consolidation phase. Good opportunity for regular contributions.'
        );
    }
    
    // Aggiungi consigli basati sulla volatilità
    if (volatilityPercent > 15) {
        adviceOptions.push(
            'High volatility detected. Expect wider price swings. Use stop-loss orders.',
            'Elevated volatility present. Position sizing is crucial.',
            'Volatile conditions. Consider smaller position sizes.',
            'High volatility environment. Maintain risk management discipline.'
        );
    } else if (volatilityPercent < 5) {
        adviceOptions.push(
            'Low volatility environment. Stable conditions favor long-term strategies.',
            'Calm market conditions. Good for steady accumulation.',
            'Reduced volatility detected. Favorable for consistent investing.',
            'Low volatility period. Ideal for systematic investment approach.'
        );
    }
    
    // Aggiungi consigli basati sul momentum
    if (momentum > 5) {
        adviceOptions.push(
            'Strong recent momentum. Trend acceleration detected.',
            'Positive momentum building. Consider increasing exposure gradually.',
            'Momentum favors bulls. Monitor for continuation signals.'
        );
    } else if (momentum < -5) {
        adviceOptions.push(
            'Negative momentum accelerating. Exercise caution.',
            'Downward momentum strong. Wait for stabilization before adding.',
            'Momentum turning bearish. Consider defensive measures.'
        );
    }
    
    // Aggiungi consigli basati sul volume
    if (volumeChange > 20) {
        adviceOptions.push(
            'Volume increasing. Stronger conviction in current trend.',
            'Rising volume confirms trend. Higher participation detected.',
            'Volume surge observed. Trend likely to continue.'
        );
    } else if (volumeChange < -20) {
        adviceOptions.push(
            'Volume declining. Trend may be losing steam.',
            'Lower volume suggests weakening trend. Monitor closely.',
            'Volume contraction detected. Trend may be exhausting.'
        );
    }
    
    // Aggiungi consigli basati sul cambio giornaliero
    if (dailyChange > 5) {
        adviceOptions.push(
            'Strong positive movement today. Consider taking partial profits if overexposed.',
            'Significant daily gain. Monitor for potential reversal signals.',
            'Large daily move up. Evaluate profit-taking opportunities.'
        );
    } else if (dailyChange < -5) {
        adviceOptions.push(
            'Significant negative movement. Could be temporary dip or start of correction.',
            'Large daily decline. Assess if buying opportunity or trend change.',
            'Substantial daily drop. Wait for confirmation before acting.'
        );
    }
    
    // Aggiungi consigli basati sul range di prezzo
    if (priceRangePercent > 20) {
        adviceOptions.push(
            'Wide price range. High volatility suggests active trading opportunities.',
            'Large price swings detected. Consider range-trading strategies.',
            'Extended price range. Volatility creates both risk and opportunity.'
        );
    }
    
    // Seleziona un consiglio casuale dalla lista (per varietà)
    // Usa un indice basato sul tempo per variare i consigli nel tempo
    const timeIndex = Math.floor(Date.now() / 5000) % adviceOptions.length;
    advice = adviceOptions[timeIndex] || adviceOptions[0];
    
    // Se non ci sono opzioni, usa un consiglio di default basato sul trend
    if (!advice || adviceOptions.length === 0) {
        if (trendChange > 3) {
            advice = 'Positive trend detected. Consider maintaining positions.';
        } else if (trendChange < -3) {
            advice = 'Downward trend observed. Exercise caution.';
        } else {
            advice = 'Stable conditions. Good for consistent investing.';
        }
    }
    
    // Traduci anche i consigli di default se necessario
    if (currentLanguage === 'it' && translations.it[advice]) {
        advice = translations.it[advice];
    }
    
    // Traduci il consiglio se la lingua è italiana
    let translatedAdvice = advice;
    if (currentLanguage === 'it' && translations.it[advice]) {
        translatedAdvice = translations.it[advice];
    }
    
    // Aggiorna gli elementi della casella
    adviceMainText.textContent = translatedAdvice;
    // Icona SVG già presente nell'HTML, assicura che sia visibile
    if (adviceStatusIndicator) {
        adviceStatusIndicator.style.opacity = '1';
    }
    
    // Aggiungi animazione per indicare aggiornamento
    adviceBox.style.opacity = '0.7';
    setTimeout(() => {
        adviceBox.style.transition = 'opacity 0.3s ease';
        adviceBox.style.opacity = '1';
    }, 100);
}

// Funzione per aggiornare frequentemente la casella di consigli
function startFrequentAdviceUpdates(companyStock = 'growth') {
    // Clear existing interval if any
    if (adviceBoxUpdateInterval) {
        clearInterval(adviceBoxUpdateInterval);
    }
    
    // Update immediately
    updateAdviceFromStoredData(companyStock);
    
    // Start frequent updates every 5 seconds
    adviceBoxUpdateInterval = setInterval(() => {
        updateAdviceFromStoredData(companyStock);
    }, ADVICE_BOX_UPDATE_INTERVAL);
    
    // Store interval reference globally for cleanup
    window.adviceBoxUpdateInterval = adviceBoxUpdateInterval;
}

// Aggiorna i consigli usando i dati memorizzati (più veloce)
function updateAdviceFromStoredData(companyStock = 'growth') {
    if (!window.lastGrowthData) {
        // Se non ci sono dati memorizzati, prova a recuperarli
        const company = COMPANY_INFO[companyStock] || COMPANY_INFO.growth;
        if (company.symbol) {
            fetchStockData(company.symbol, false).then(historicalData => {
                if (historicalData && historicalData.length > 0) {
                    const latestData = historicalData[historicalData.length - 1];
                    const previousData = historicalData[historicalData.length - 2] || historicalData[0];
                    const dailyChange = ((latestData.close - previousData.close) / previousData.close) * 100;
                    const avgPrice = historicalData.reduce((sum, d) => sum + d.close, 0) / historicalData.length;
                    updateGrowthAdvice(historicalData, latestData, dailyChange, avgPrice);
                }
            }).catch(() => {
                // Se fallisce, mostra messaggio di default
                updateGrowthAdvice(null, null, 0, 0);
            });
        }
            return;
        }
    
    // Usa i dati memorizzati per aggiornare rapidamente
    const { historicalData, latestData, dailyChange, avgPrice } = window.lastGrowthData;
    
    // Simula piccole variazioni per rendere l'aggiornamento più dinamico
    // (opzionale: puoi anche ricontrollare i dati reali se necessario)
    updateGrowthAdvice(historicalData, latestData, dailyChange, avgPrice);
}

// Gestione form investimento
const investmentForm = document.getElementById('investmentForm');
if (investmentForm) {
    investmentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const monthlyAmount = parseFloat(document.getElementById('investmentAmount').value);
        const years = parseInt(document.getElementById('investmentYears').value);
        const riskProfile = document.getElementById('riskProfile').value;
        const strategy = document.getElementById('investmentStrategy').value;
        const companyStock = document.getElementById('companyStock').value || 'growth';
        
        if (!monthlyAmount || monthlyAmount <= 0) {
            const currencySymbol = currentLanguage === 'it' ? '€' : '$';
            alert(currentLanguage === 'it' ? `Inserisci un importo mensile valido (maggiore di ${currencySymbol}0)` : `Enter a valid monthly amount (greater than ${currencySymbol}0)`);
            return;
        }
        
        if (!years || years < 1) {
            alert('Enter a valid number of years');
            return;
        }
        
        let result;
        const totalAmount = monthlyAmount * years * 12; // Capitale totale per strategia lump
        
        switch(strategy) {
            case 'dca':
                result = calculateDCAInvestment(monthlyAmount, years, riskProfile);
                break;
            case 'monthly':
                result = calculateMonthlyInvestment(monthlyAmount, years, riskProfile);
                break;
            case 'lump':
            default:
                // Per lump sum, calcola come se avesse investito tutto il capitale totale iniziale
                result = calculateLumpSumInvestment(totalAmount, years, riskProfile);
                break;
        }
        
        displayInvestmentResults(result, riskProfile, strategy, monthlyAmount, years, companyStock);
    });
}

// Aggiorna i nomi nei dati salvati se contengono "Simone", "Michela" o "Pietro"
function updateSavedNames(data) {
    if (!data) return data;
    
    if (data.investorNames) {
        // Sostituisci "Simone" o "Michela" con "L", "Pietro" con "X", "Leo" con "L", "Davide" con "D" nei nomi salvati
        if (typeof data.investorNames === 'string') {
            data.investorNames = data.investorNames
                .replace(/Simone/gi, 'L')
                .replace(/Michela/gi, 'L')
                .replace(/Pietro/gi, 'X')
                .replace(/Leo/gi, 'L')
                .replace(/Davide/gi, 'D');
        } else if (Array.isArray(data.investorNames)) {
            data.investorNames = data.investorNames.map(name => 
                name.replace(/Simone/gi, 'L')
                    .replace(/Michela/gi, 'L')
                    .replace(/Pietro/gi, 'X')
                    .replace(/Leo/gi, 'L')
                    .replace(/Davide/gi, 'D')
            );
        }
        // Salva i dati aggiornati
        saveMonthlySaving(data);
    }
    
    return data;
}

// Rileva se è un dispositivo mobile
function isMobileDevice() {
    // Controlla user agent
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);
    
    // Controlla dimensioni schermo
    const isMobileSize = window.innerWidth <= 768 || window.innerHeight <= 768;
    
    // Controlla touch support
    const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    return isMobileUA || (isMobileSize && hasTouch);
}

// Migliora lo scroll orizzontale per i grafici su mobile (senza bloccare lo zoom)
function enhanceHorizontalScroll() {
    if (!isMobileDevice()) return;
    
    const scrollContainers = document.querySelectorAll('.elliott-wave-container, .company-chart-container');
    scrollContainers.forEach(container => {
        let isScrolling = false;
        let startX = 0;
        let scrollLeft = 0;
        let initialPinchDistance = 0;
        let isPinching = false;
        
        container.addEventListener('touchstart', (e) => {
            // Rileva se è un pinch gesture (2 o più dita)
            if (e.touches.length >= 2) {
                isPinching = true;
                isScrolling = false;
                const touch1 = e.touches[0];
                const touch2 = e.touches[1];
                initialPinchDistance = Math.hypot(
                    touch2.clientX - touch1.clientX,
                    touch2.clientY - touch1.clientY
                );
                return; // Permetti lo zoom nativo
            }
            
            isPinching = false;
            isScrolling = true;
            startX = e.touches[0].pageX - container.offsetLeft;
            scrollLeft = container.scrollLeft;
            container.style.scrollBehavior = 'auto';
        }, { passive: true });
        
        container.addEventListener('touchmove', (e) => {
            // Se è un pinch gesture, non interferire (permetti zoom)
            if (e.touches.length >= 2) {
                isPinching = true;
                isScrolling = false;
                // Verifica se la distanza cambia (zoom)
                if (initialPinchDistance > 0) {
                    const touch1 = e.touches[0];
                    const touch2 = e.touches[1];
                    const currentDistance = Math.hypot(
                        touch2.clientX - touch1.clientX,
                        touch2.clientY - touch1.clientY
                    );
                    // Se la distanza cambia significativamente, è uno zoom
                    if (Math.abs(currentDistance - initialPinchDistance) > 10) {
                        return; // Permetti zoom nativo
                    }
                }
                return;
            }
            
            if (!isScrolling || isPinching) return;
            
            // Solo per scroll orizzontale con un dito
            const x = e.touches[0].pageX - container.offsetLeft;
            const walk = (x - startX) * 2; // Velocità scroll
            container.scrollLeft = scrollLeft - walk;
        }, { passive: true });
        
        container.addEventListener('touchend', (e) => {
            // Se ci sono ancora dita sul touchscreen, potrebbe essere ancora un pinch
            if (e.touches.length >= 1) {
                return;
            }
            
            isScrolling = false;
            isPinching = false;
            initialPinchDistance = 0;
            container.style.scrollBehavior = 'smooth';
        }, { passive: true });
    });
}

// Abilita zoom sui grafici SVG su mobile
function enableChartZoom() {
    if (!isMobileDevice()) return;
    
    const charts = document.querySelectorAll('.elliott-wave-svg, .company-chart-svg');
    charts.forEach(chart => {
        // Assicura che lo zoom sia abilitato
        chart.style.touchAction = 'auto';
        chart.style.webkitUserSelect = 'none';
        chart.style.userSelect = 'none';
        chart.style.webkitTouchCallout = 'none';
        
        // Rimuovi listener esistenti per evitare duplicati
        const newChart = chart.cloneNode(true);
        chart.parentNode.replaceChild(newChart, chart);
        
        // Non aggiungere listener che interferiscono - lascia che il browser gestisca lo zoom nativo
    });
    
    // Assicura che i contenitori permettano lo zoom
    const containers = document.querySelectorAll('.elliott-wave-container, .company-chart-container, .chart-container');
    containers.forEach(container => {
        container.style.touchAction = 'auto';
        container.style.webkitOverflowScrolling = 'touch';
        container.style.overflow = 'auto';
    });
}

// Ottimizza i bottoni per touch su mobile
function optimizeTouchTargets() {
    if (!isMobileDevice()) return;
    
    const buttons = document.querySelectorAll('button, .btn-primary, .btn-update-rate, .btn-quick-convert');
    buttons.forEach(btn => {
        // Assicura che i bottoni abbiano almeno 44x44px per touch
        if (btn.offsetHeight < 44) {
            btn.style.minHeight = '44px';
        }
        if (btn.offsetWidth < 44) {
            btn.style.minWidth = '44px';
        }
    });
}

// Previeni lo zoom su input quando si fa focus (iOS Safari)
function preventZoomOnInput() {
    if (!isMobileDevice()) return;
    
    const inputs = document.querySelectorAll('input[type="number"], input[type="text"]');
    inputs.forEach(input => {
        // Assicura che font-size sia almeno 16px per prevenire zoom
        const computedStyle = window.getComputedStyle(input);
        if (parseFloat(computedStyle.fontSize) < 16) {
            input.style.fontSize = '16px';
        }
    });
}

// Migliora la visualizzazione dei tooltip su mobile
function enhanceMobileTooltips() {
    if (!isMobileDevice()) return;
    
    // Aumenta la dimensione dei tooltip SVG su mobile
    const style = document.createElement('style');
    style.textContent = `
        @media (max-width: 768px) {
            .wave-tooltip rect,
            .company-tooltip rect {
                width: 200px !important;
            }
            .wave-tooltip text,
            .company-tooltip text {
                font-size: 12px !important;
            }
        }
    `;
    document.head.appendChild(style);
}

// Inizializza l'applicazione
// Funzione per pulire completamente la cache del browser per i campi di investimento
function clearBrowserCacheForInvestment() {
    try {
        // Pulisci tutto il localStorage
        const localStorageKeys = [];
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key) {
                localStorageKeys.push(key);
            }
        }
        localStorageKeys.forEach(key => {
            try {
                const value = localStorage.getItem(key);
                // Rimuovi se contiene riferimenti a investment o valori 800/25
                if (key.includes('investment') || key.includes('Investment') || 
                    (value && (value.includes('800') || value.includes('25')))) {
                    localStorage.removeItem(key);
                }
            } catch (e) {
                // Ignora errori
            }
        });
        
        // Pulisci tutto il sessionStorage
        const sessionStorageKeys = [];
        for (let i = 0; i < sessionStorage.length; i++) {
            const key = sessionStorage.key(i);
            if (key) {
                sessionStorageKeys.push(key);
            }
        }
        sessionStorageKeys.forEach(key => {
            try {
                const value = sessionStorage.getItem(key);
                if (key.includes('investment') || key.includes('Investment') || 
                    (value && (value.includes('800') || value.includes('25')))) {
                    sessionStorage.removeItem(key);
                }
            } catch (e) {
                // Ignora errori
            }
        });
        
        // Pulisci i dati salvati nel nostro sistema
    const savedData = loadMonthlySaving();
    if (savedData) {
            delete savedData.investmentAmount;
            delete savedData.investmentYears;
            delete savedData.investmentMonthlyAmount;
            delete savedData.investmentYearsCount;
            saveMonthlySaving(savedData);
        }
        
        // Tenta di rimuovere i dati dall'autocomplete del browser
        const investmentAmountInput = document.getElementById('investmentAmount');
        const investmentYearsInput = document.getElementById('investmentYears');
        
        if (investmentAmountInput) {
            // Cambia temporaneamente il nome/id per forzare il browser a dimenticare i valori
            const oldName = investmentAmountInput.name;
            const oldId = investmentAmountInput.id;
            investmentAmountInput.name = oldName + '_cleared_' + Date.now();
            investmentAmountInput.id = oldId + '_cleared_' + Date.now();
            setTimeout(() => {
                investmentAmountInput.name = oldName;
                investmentAmountInput.id = oldId;
            }, 100);
            
            // Forza il valore a essere vuoto
            investmentAmountInput.value = '';
            investmentAmountInput.setAttribute('value', '');
            investmentAmountInput.removeAttribute('value');
            
            // Rimuovi anche dall'autocomplete
            if (investmentAmountInput.form) {
                investmentAmountInput.form.reset();
                investmentAmountInput.value = '';
            }
        }
        
        if (investmentYearsInput) {
            // Cambia temporaneamente il nome/id per forzare il browser a dimenticare i valori
            const oldName = investmentYearsInput.name;
            const oldId = investmentYearsInput.id;
            investmentYearsInput.name = oldName + '_cleared_' + Date.now();
            investmentYearsInput.id = oldId + '_cleared_' + Date.now();
            setTimeout(() => {
                investmentYearsInput.name = oldName;
                investmentYearsInput.id = oldId;
            }, 100);
            
            // Forza il valore a essere vuoto
            investmentYearsInput.value = '';
            investmentYearsInput.setAttribute('value', '');
            investmentYearsInput.removeAttribute('value');
            
            // Rimuovi anche dall'autocomplete
            if (investmentYearsInput.form) {
                investmentYearsInput.form.reset();
                investmentYearsInput.value = '';
            }
        }
        
        console.log('Browser cache cleared for investment fields');
    } catch (e) {
        console.error('Error clearing cache:', e);
    }
}

// Esponi la funzione globalmente per permettere la pulizia manuale
window.clearInvestmentCache = clearBrowserCacheForInvestment;

// Funzione per pulire i valori di default del bot di investimento
function clearInvestmentDefaults() {
    const investmentAmountInput = document.getElementById('investmentAmount');
    const investmentYearsInput = document.getElementById('investmentYears');
    
    // Forza i valori a essere vuoti se corrispondono ai default
    if (investmentAmountInput) {
        const amountValue = parseFloat(investmentAmountInput.value);
        const amountStr = String(investmentAmountInput.value).trim();
        if (amountValue === 800 || amountStr === '800' || amountStr === '800.0' || amountStr === '800.00') {
            investmentAmountInput.value = '';
            investmentAmountInput.setAttribute('value', '');
            investmentAmountInput.removeAttribute('value');
        }
    }
    if (investmentYearsInput) {
        const yearsValue = parseInt(investmentYearsInput.value);
        const yearsStr = String(investmentYearsInput.value).trim();
        if (yearsValue === 25 || yearsStr === '25' || yearsStr === '25.0') {
            investmentYearsInput.value = '';
            investmentYearsInput.setAttribute('value', '');
            investmentYearsInput.removeAttribute('value');
        }
    }
}

// Monitora i cambiamenti agli input per prevenire l'impostazione dei valori di default
function setupInvestmentDefaultsMonitor() {
    const investmentAmountInput = document.getElementById('investmentAmount');
    const investmentYearsInput = document.getElementById('investmentYears');
    
    if (investmentAmountInput && !investmentAmountInput.dataset.monitored) {
        investmentAmountInput.dataset.monitored = 'true';
        
        // Aggiungi listener per monitorare i cambiamenti
        investmentAmountInput.addEventListener('input', function() {
            const val = parseFloat(this.value);
            if (val === 800) {
                this.value = '';
            }
        });
        
        // Aggiungi listener per quando il campo riceve focus (per prevenire autocomplete)
        investmentAmountInput.addEventListener('focus', function() {
            const val = parseFloat(this.value);
            if (val === 800) {
                this.value = '';
            }
        });
        
        // Aggiungi listener per quando il campo perde il focus
        investmentAmountInput.addEventListener('blur', function() {
            const val = parseFloat(this.value);
            if (val === 800) {
                this.value = '';
            }
        });
    }
    
    if (investmentYearsInput && !investmentYearsInput.dataset.monitored) {
        investmentYearsInput.dataset.monitored = 'true';
        
        // Aggiungi listener per monitorare i cambiamenti
        investmentYearsInput.addEventListener('input', function() {
            const val = parseInt(this.value);
            if (val === 25) {
                this.value = '';
            }
        });
        
        // Aggiungi listener per quando il campo riceve focus (per prevenire autocomplete)
        investmentYearsInput.addEventListener('focus', function() {
            const val = parseInt(this.value);
            if (val === 25) {
                this.value = '';
            }
        });
        
        // Aggiungi listener per quando il campo perde il focus
        investmentYearsInput.addEventListener('blur', function() {
            const val = parseInt(this.value);
            if (val === 25) {
                this.value = '';
            }
        });
    }
}

// Funzioni di pulizia disabilitate - valori di default ripristinati
// if (document.readyState === 'loading') {
//     document.addEventListener('DOMContentLoaded', function() {
//         clearBrowserCacheForInvestment();
//         clearInvestmentDefaults();
//     });
// } else {
//     clearBrowserCacheForInvestment();
//     clearInvestmentDefaults();
// }

// Usa MutationObserver per monitorare i cambiamenti agli attributi value
function setupInvestmentValueObserver() {
    const investmentAmountInput = document.getElementById('investmentAmount');
    const investmentYearsInput = document.getElementById('investmentYears');
    
    if (investmentAmountInput) {
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'attributes' && mutation.attributeName === 'value') {
                    const val = parseFloat(investmentAmountInput.value);
                    if (val === 800) {
                        investmentAmountInput.value = '';
                        investmentAmountInput.removeAttribute('value');
                    }
                }
            });
        });
        observer.observe(investmentAmountInput, { attributes: true, attributeFilter: ['value'] });
    }
    
    if (investmentYearsInput) {
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'attributes' && mutation.attributeName === 'value') {
                    const val = parseInt(investmentYearsInput.value);
                    if (val === 25) {
                        investmentYearsInput.value = '';
                        investmentYearsInput.removeAttribute('value');
                    }
                }
            });
        });
        observer.observe(investmentYearsInput, { attributes: true, attributeFilter: ['value'] });
    }
}

// Funzione per aggiornare l'orologio nella sezione del bot di investimento
function updateBotClock() {
    const clockElement = document.getElementById('botClock');
    const timezoneElement = document.getElementById('botTimezone');
    
    if (!clockElement || !timezoneElement) return;
    
    const now = new Date();
    
    // Formatta l'orario con ore:minuti:secondi (24h)
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    clockElement.textContent = `${hours}:${minutes}:${seconds}`;
    
    // Ottieni il fuso orario locale
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const timeZoneOffset = -now.getTimezoneOffset() / 60;
    const offsetSign = timeZoneOffset >= 0 ? '+' : '';
    const offsetHours = String(Math.floor(Math.abs(timeZoneOffset))).padStart(2, '0');
    const offsetMinutes = String(Math.abs(timeZoneOffset % 1) * 60).padStart(2, '0');
    
    timezoneElement.textContent = `${timeZone} (UTC${offsetSign}${offsetHours}:${offsetMinutes})`;
}

// Inizializza e aggiorna l'orologio ogni secondo
let botClockInterval = null;

function setupBotClock() {
    // Aggiorna immediatamente
    updateBotClock();
    
    // Aggiorna ogni secondo
    botClockInterval = setInterval(updateBotClock, 1000);
}

document.addEventListener('DOMContentLoaded', function() {
    // Mostra banner temporaneo su mobile per 2 secondi
    const pcBanner = document.querySelector('.pc-recommendation-banner');
    if (pcBanner && window.innerWidth <= 768) {
        // Mostra il banner
        pcBanner.classList.add('show');
        
        // Nascondi dopo 2 secondi
        setTimeout(() => {
            pcBanner.classList.add('hide');
            setTimeout(() => {
                pcBanner.style.display = 'none';
            }, 300); // Tempo dell'animazione
        }, 2000);
    }
    
    // Carica la lingua salvata e applica le traduzioni
    loadLanguage();
    setupLanguageSelector();
    applyTranslations();
    
    setupGroupSavingToggle();
    setupCurrencyConverter();
    setupBotClock();
    
    // Funzioni di pulizia disabilitate - valori di default ripristinati
    // clearBrowserCacheForInvestment();
    // clearInvestmentDefaults();
    
    // Monitoraggio disabilitato - valori di default ripristinati
    // setTimeout(() => {
    //     setupInvestmentDefaultsMonitor();
    //     setupInvestmentValueObserver();
    //     clearInvestmentDefaults(); // Esegui di nuovo dopo un breve delay
    // }, 100);
    
    // Funzioni di pulizia disabilitate - valori di default ripristinati
    // setTimeout(() => {
    //     clearInvestmentDefaults();
    // }, 500);
    
    // Funzioni di pulizia disabilitate - valori di default ripristinati
    // let checkCount = 0;
    // const checkInterval = setInterval(() => {
    //     clearInvestmentDefaults();
    //     checkCount++;
    //     if (checkCount >= 10) {
    //         clearInterval(checkInterval);
    //     }
    // }, 500);
    
    // La pulizia completa della cache è già stata eseguita da clearBrowserCacheForInvestment()
    // Esegui un'ulteriore pulizia per sicurezza
    clearBrowserCacheForInvestment();
    
    // Miglioramenti per mobile
    if (isMobileDevice()) {
        enhanceHorizontalScroll();
        enableChartZoom();
        optimizeTouchTargets();
        preventZoomOnInput();
        enhanceMobileTooltips();
        
        // Aggiungi classe mobile al body per styling specifico
        document.body.classList.add('mobile-device');
        
        // Migliora lo scroll smooth su mobile
        document.documentElement.style.scrollBehavior = 'smooth';
    }
    
    // Carica i dati salvati dal localStorage ma NON li visualizza nella pagina
    // I valori rimangono nel localStorage per essere riutilizzati in futuro
    let savedData = loadMonthlySaving();
    
    // NON caricare i valori nella pagina all'avvio
    // Mantieni i valori nel localStorage per uso futuro
    // Gli input rimangono vuoti fino a quando l'utente non inserisce nuovi valori
    
    // Inizializza i campi come vuoti
    document.getElementById('investorNames').value = '';
    document.getElementById('peopleCount').value = '';
    document.getElementById('perPersonAmount').value = '';
    document.getElementById('yearsCount').value = '';
    document.getElementById('monthlySaving').value = '';
    document.getElementById('investmentAmount').value = '';
    document.getElementById('investmentYears').value = '';
    
    // Reset dei risultati iniziali (usa traduzioni)
    const monthsText = currentLanguage === 'it' ? 'mesi' : 'months';
    const yearsText = currentLanguage === 'it' ? 'anni' : 'years';
    document.getElementById('calculatedTotal').textContent = formatCurrency(0);
    document.getElementById('totalSaved').textContent = formatCurrency(0);
    document.getElementById('monthlySavingDisplay').textContent = formatCurrency(0);
    document.getElementById('monthsDisplay').textContent = `0 ${monthsText}`;
    document.getElementById('yearsDisplay').textContent = `0 ${yearsText}`;
    document.getElementById('yearsInfo').textContent = '0';
    document.getElementById('monthsInfo').textContent = '0';
    
    // I valori di default (L, X, Y, D, 4, 200, 5, 800, 25) rimangono nel localStorage
    // ma non vengono visualizzati nella pagina fino a quando l'utente non li inserisce manualmente
    // Quando l'utente inserisce valori, questi verranno salvati normalmente nel localStorage
    
    updateResult();
    
    // Applica nuovamente le traduzioni dopo che tutto è stato caricato
    setTimeout(() => {
        applyTranslations();
    }, 100);
});
