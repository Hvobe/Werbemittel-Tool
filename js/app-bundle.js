/**
 * Validierungs-Modul für das Werbemittel Tool
 * 
 * Enthält Funktionen zur Validierung von:
 * - ISIN (International Securities Identification Number)
 * - WKN (Wertpapierkennnummer)
 * - E-Mail-Adressen
 * - Pflichtfeldern
 */

/**
 * Validiert eine ISIN (International Securities Identification Number)
 * @param {HTMLInputElement} input - Das Input-Element mit der zu validierenden ISIN
 * @returns {boolean} - true wenn die ISIN gültig ist, false wenn nicht
 * 
 * ISIN-Format: 2 Buchstaben (Ländercode) + 10 alphanumerische Zeichen
 * Beispiel: DE0005190003 (BMW AG)
 * 
 * Die Funktion:
 * - Prüft das Format der ISIN
 * - Zeigt visuelle Rückmeldung durch farbige Rahmen (grün/rot)
 * - Zeigt/versteckt Fehlermeldungen
 */
function validateISIN(input) {
    const value = input.value.trim();
    const errorElement = document.getElementById('isinError');
    
    // Leere Eingabe - roter Rahmen, keine Fehlermeldung
    if (value === '') {
        input.style.borderColor = '#d32f2f';
        errorElement.style.display = 'none';
        return false;
    }
    
    // ISIN-Format prüfen: 2 Großbuchstaben + 10 alphanumerische Zeichen
    const isinRegex = /^[A-Z]{2}[A-Z0-9]{10}$/;
    
    if (isinRegex.test(value)) {
        // Gültige ISIN - grüner Rahmen
        input.style.borderColor = '#4caf50';
        errorElement.style.display = 'none';
        return true;
    } else {
        // Ungültige ISIN - roter Rahmen und Fehlermeldung
        input.style.borderColor = '#d32f2f';
        errorElement.style.display = 'block';
        return false;
    }
}

/**
 * Validiert eine WKN (Wertpapierkennnummer)
 * @param {string} value - Die zu validierende WKN
 * @returns {boolean} - true wenn die WKN gültig ist, false wenn nicht
 * 
 * WKN-Format: 6 alphanumerische Zeichen
 * Beispiel: 519000 (BMW AG)
 */
function validateWKN(value) {
    // WKN-Format: 6 alphanumerische Zeichen (Großbuchstaben und Ziffern)
    const wknRegex = /^[A-Z0-9]{6}$/;
    return wknRegex.test(value);
}

/**
 * Validiert eine E-Mail-Adresse
 * @param {string} email - Die zu validierende E-Mail-Adresse
 * @returns {boolean} - true wenn die E-Mail gültig ist, false wenn nicht
 * 
 * Prüft auf grundlegendes E-Mail-Format: text@domain.tld
 */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Prüft ob ein Pflichtfeld ausgefüllt ist
 * @param {string} value - Der zu prüfende Wert
 * @returns {boolean} - true wenn das Feld ausgefüllt ist, false wenn nicht
 * 
 * Berücksichtigt auch Leerzeichen - ein Feld nur mit Leerzeichen gilt als leer
 */
function validateRequired(value) {
    return value && value.trim().length > 0;
}

/**
 * Erweiterte ISIN-Validierung mit Prüfziffer-Berechnung (ISO 6166)
 * @param {string} isin - Die zu validierende ISIN
 * @returns {boolean} - true wenn die ISIN inklusive Prüfziffer gültig ist
 * 
 * Diese Funktion implementiert den vollständigen ISIN-Validierungsalgorithmus
 * inklusive der Prüfziffer-Berechnung nach ISO 6166 Standard
 * 
 * Hinweis: Diese erweiterte Validierung wird aktuell noch nicht verwendet,
 * kann aber bei Bedarf aktiviert werden für strengere Validierung
 */
function validateISINWithChecksum(isin) {
    if (!isin || isin.length !== 12) return false;
    
    // Konvertiere Buchstaben zu Zahlen (A=10, B=11, ..., Z=35)
    let digits = '';
    for (let i = 0; i < isin.length - 1; i++) {
        const char = isin[i];
        if (isNaN(char)) {
            digits += (char.charCodeAt(0) - 55).toString();
        } else {
            digits += char;
        }
    }
    
    // Luhn-Algorithmus anwenden
    let sum = 0;
    let alternate = false;
    
    for (let i = digits.length - 1; i >= 0; i--) {
        let n = parseInt(digits[i], 10);
        if (alternate) {
            n *= 2;
            if (n > 9) n -= 9;
        }
        sum += n;
        alternate = !alternate;
    }
    
    // Prüfziffer berechnen
    const checkDigit = (10 - (sum % 10)) % 10;
    
    // Mit letzter Ziffer der ISIN vergleichen
    return checkDigit === parseInt(isin[11], 10);
}

/**
 * Modal-Verwaltung für das Werbemittel Tool
 * 
 * Dieses Modul steuert:
 * - Öffnen und Schließen des Werbemittel-Konfigurationsmodals
 * - Dynamische Formular-Generierung basierend auf ausgewählten Werbemitteln
 * - Verwaltung von Templates (Vorlagen)
 * - Vorschau-Funktionalität
 * - Multi-ISIN Unterstützung
 */


// Speichert die aktuellen Artikel-Informationen
let currentArticle = null;

/**
 * Öffnet das Werbemittel-Konfigurationsmodal
 * @param {string} title - Titel des News-Artikels
 * @param {string} isin - ISIN(s) des Wertpapiers (kann mehrere enthalten, getrennt durch ; oder ,)
 * @param {string} wkn - WKN des Wertpapiers
 * @param {string} company - Name des Unternehmens
 * 
 * Diese Funktion wird vom "WM" Button in der News-Liste aufgerufen
 * Unterstützt mehrere ISINs durch Trennung mit Komma oder Semikolon
 */
function openWerbemittelModal(title, isin, wkn, company) {
    // ISIN kann mehrere Werte enthalten, getrennt durch Komma oder Semikolon
    const isins = isin ? isin.split(/[,;]/).map(i => i.trim()).filter(i => i) : [];
    
    // Speichere Artikel-Informationen für spätere Verwendung
    currentArticle = { title, isin: isins[0] || isin, wkn, company, allIsins: isins };
    
    // Formular mit Artikel-Daten vorbefüllen (mit kleiner Verzögerung für DOM-Rendering)
    setTimeout(() => {
        const titleInput = document.getElementById('titel');
        const wertpapierInput = document.getElementById('wertpapier');
        const isinConfirmInput = document.getElementById('isinConfirm');
        const isinSelectContainer = document.getElementById('isinSelectContainer');
        
        // Titel immer übernehmen
        if (titleInput) titleInput.value = title;
        
        // Mehrere ISINs gefunden - zeige Auswahlfeld
        if (isins.length > 1 && isinSelectContainer) {
            // Auswahlfeld-Container anzeigen
            isinSelectContainer.style.display = 'block';
            
            // Select-Element erstellen oder wiederverwenden
            let selectElement = document.getElementById('isinSelect');
            if (!selectElement) {
                selectElement = document.createElement('select');
                selectElement.id = 'isinSelect';
                selectElement.className = 'form-control';
                
                // Bei Auswahl einer ISIN, beide Felder aktualisieren
                selectElement.onchange = function() {
                    const selectedIsin = this.value;
                    if (wertpapierInput) wertpapierInput.value = selectedIsin;
                    if (isinConfirmInput) {
                        isinConfirmInput.value = selectedIsin;
                        validateISIN(isinConfirmInput);
                    }
                };
                isinSelectContainer.appendChild(selectElement);
            }
            
            // Select-Element mit allen ISINs befüllen
            selectElement.innerHTML = '<option value="">-- ISIN auswählen --</option>';
            isins.forEach(isinValue => {
                const option = document.createElement('option');
                option.value = isinValue;
                option.textContent = isinValue;
                selectElement.appendChild(option);
            });
            
            // Erste ISIN als Standard auswählen
            selectElement.value = isins[0];
            if (wertpapierInput) wertpapierInput.value = isins[0];
            if (isinConfirmInput) {
                isinConfirmInput.value = isins[0];
                validateISIN(isinConfirmInput);
            }
        } else {
            // Nur eine ISIN - Auswahlfeld verstecken
            if (isinSelectContainer) isinSelectContainer.style.display = 'none';
            if (wertpapierInput) wertpapierInput.value = isin;
            if (isinConfirmInput) {
                isinConfirmInput.value = isin;
                validateISIN(isinConfirmInput);
            }
        }
    }, 100);
    
    // Modal anzeigen
    const modal = document.getElementById('werbemittelModal');
    if (modal) modal.style.display = 'block';
}

/**
 * Schließt das Werbemittel-Modal
 * Wird beim Klick auf das X oder außerhalb des Modals aufgerufen
 */
function closeWerbemittelModal() {
    const modal = document.getElementById('werbemittelModal');
    if (modal) modal.style.display = 'none';
}

/**
 * Lädt eine vordefinierte Vorlage (Template)
 * @param {string} templateName - Name der zu ladenden Vorlage
 * 
 * Vorlagen sind in config.js definiert und enthalten
 * vorkonfigurierte Sets von Werbemitteln
 */
function loadTemplate(templateName) {
    if (!templateName) return;
    
    // Alle Checkboxen abwählen
    deselectAll();
    
    // Template-Werbemittel auswählen
    const items = templates[templateName].items;
    items.forEach(item => {
        const checkbox = document.getElementById(item);
        if (checkbox) {
            checkbox.checked = true;
        }
    });
    
    // Formular aktualisieren
    updateForm();
}

/**
 * Wählt alle verfügbaren Werbemittel aus
 * Hilfreich für Kampagnen die maximale Reichweite benötigen
 */
function selectAll() {
    const checkboxes = document.querySelectorAll('.werbemittel-item input[type="checkbox"]');
    checkboxes.forEach(cb => cb.checked = true);
    updateForm();
}

/**
 * Wählt alle Werbemittel ab
 * Zum Zurücksetzen der Auswahl
 */
function deselectAll() {
    const checkboxes = document.querySelectorAll('.werbemittel-item input[type="checkbox"]');
    checkboxes.forEach(cb => cb.checked = false);
    updateForm();
}

/**
 * Aktualisiert das dynamische Formular basierend auf der Auswahl
 * 
 * Diese Funktion:
 * - Zeigt/versteckt das Formular
 * - Generiert spezifische Felder für ausgewählte Werbemittel
 * - Aktualisiert die Vorschau
 * - Zeigt die Anzahl ausgewählter Werbemittel
 */
function updateForm() {
    const selectedItems = getSelectedItems();
    const count = selectedItems.length;
    
    // Anzahl-Anzeige aktualisieren
    const countElement = document.getElementById('selectedCount');
    if (countElement) countElement.textContent = count;
    
    // Formular ein-/ausblenden
    const formDiv = document.getElementById('dynamicForm');
    if (formDiv) {
        if (count > 0) {
            formDiv.style.display = 'block';
            updateSpecificSettings(selectedItems);
            updatePreview(selectedItems);
        } else {
            formDiv.style.display = 'none';
        }
    }
}

/**
 * Ermittelt alle ausgewählten Werbemittel
 * @returns {string[]} Array mit den IDs der ausgewählten Werbemittel
 */
function getSelectedItems() {
    const checkboxes = document.querySelectorAll('.werbemittel-item input[type="checkbox"]:checked');
    return Array.from(checkboxes).map(cb => cb.value);
}

/**
 * Generiert spezifische Einstellungsfelder für ausgewählte Werbemittel
 * @param {string[]} selectedItems - Array der ausgewählten Werbemittel-IDs
 * 
 * Erstellt dynamisch Formularfelder basierend auf der Konfiguration
 * jedes Werbemittels (definiert in config.js)
 */
function updateSpecificSettings(selectedItems) {
    const container = document.getElementById('specificFormContent');
    const specificSection = document.getElementById('specificSettings');
    
    if (!container || !specificSection) return;
    
    // Container leeren
    container.innerHTML = '';
    
    // Sammle alle einzigartigen Felder von allen ausgewählten Werbemitteln
    const allFields = new Set();
    const commonFields = ['zielUrl', 'wertpapier', 'titel', 'text', 'zeitraum'];
    
    selectedItems.forEach(item => {
        const config = werbemittelConfig[item];
        if (config && config.fields) {
            config.fields.forEach(field => {
                if (!commonFields.includes(field)) {
                    allFields.add(field);
                }
            });
        }
    });
    
    // Wenn spezifische Felder vorhanden sind, zeige sie an
    if (allFields.size > 0) {
        specificSection.style.display = 'block';
        
        // Felder nach Typ gruppieren
        const fieldGroups = {
            'bild': 'Bildeinstellungen',
            'hintergrundfarbe': 'Farbeinstellungen',
            'textfarbe': 'Farbeinstellungen',
            'position': 'Positionierung',
            'kategorie': 'Kategorisierung',
            // App-Push Gruppierungen
            'empfaengerkreis': 'Push-Versand Grundeinstellungen',
            'testgeraete': 'Push-Versand Grundeinstellungen',
            'feed': 'Push-Versand Grundeinstellungen',
            'mobileZielUrl': 'Push-Versand Grundeinstellungen',
            'kunde': 'Kundeninformationen',
            'kundeName': 'Kundeninformationen',
            'werbungAnzeige': 'Kundeninformationen',
            // Hauptversand
            'hauptversand_versandzeit': 'Hauptversand',
            'hauptversand_titel': 'Hauptversand',
            'hauptversand_nachricht': 'Hauptversand',
            'hauptversand_bild': 'Hauptversand',
            // Retargeting 1
            'retargeting1_versandzeit': 'Retargeting 1',
            'retargeting1_titel': 'Retargeting 1',
            'retargeting1_nachricht': 'Retargeting 1',
            'retargeting1_bild': 'Retargeting 1',
            // Retargeting 2
            'retargeting2_versandzeit': 'Retargeting 2',
            'retargeting2_titel': 'Retargeting 2',
            'retargeting2_nachricht': 'Retargeting 2',
            'retargeting2_bild': 'Retargeting 2',
            // Retargeting 3
            'retargeting3_versandzeit': 'Retargeting 3',
            'retargeting3_titel': 'Retargeting 3',
            'retargeting3_nachricht': 'Retargeting 3',
            'retargeting3_bild': 'Retargeting 3',
            'versandzeit': 'Zeitplanung',
            'titel': 'Nachrichteninhalt',
            'nachricht': 'Nachrichteninhalt'
        };
        
        // Gruppierte Felder generieren
        const groups = {};
        allFields.forEach(field => {
            const group = Object.keys(fieldGroups).find(key => field.includes(key)) || 'Weitere Einstellungen';
            if (!groups[group]) groups[group] = [];
            groups[group].push(field);
        });
        
        // HTML für jede Gruppe erstellen
        Object.entries(groups).forEach(([groupName, fields]) => {
            const groupDiv = document.createElement('div');
            groupDiv.className = 'form-group-section';
            groupDiv.innerHTML = `<h4>${fieldGroups[fields[0]] || groupName}</h4>`;
            
            const gridDiv = document.createElement('div');
            gridDiv.className = 'form-grid';
            
            fields.forEach(field => {
                const formGroup = document.createElement('div');
                formGroup.className = 'form-group';
                formGroup.innerHTML = generateFieldHTML(field);
                gridDiv.appendChild(formGroup);
            });
            
            groupDiv.appendChild(gridDiv);
            container.appendChild(groupDiv);
        });
    } else {
        specificSection.style.display = 'none';
    }
}

/**
 * Generiert HTML für ein spezifisches Formularfeld
 * @param {string} field - Name des Feldes
 * @returns {string} HTML-String für das Formularfeld
 * 
 * Erstellt passende Input-Typen basierend auf dem Feldnamen
 */
function generateFieldHTML(field) {
    const labels = {
        'bild': 'Bild (optional)',
        'hintergrundfarbe': 'Hintergrundfarbe',
        'textfarbe': 'Textfarbe',
        'position': 'Position',
        'kategorie': 'Kategorie',
        'reichweite': 'Reichweite',
        'zielgruppe': 'Zielgruppe',
        // App-Push spezifische Labels
        'empfaengerkreis': 'Empfängerkreis',
        'testgeraete': 'Testgeräte',
        'feed': 'Feed',
        'mobileZielUrl': 'Mobile Ziel-URL',
        'kunde': 'Kunde',
        'kundeName': 'Name',
        'werbungAnzeige': 'Werbung/Anzeige',
        'versandzeit': 'Versandzeit',
        'titel': 'Titel',
        'nachricht': 'Nachricht',
        // Hauptversand Labels
        'hauptversand_versandzeit': 'Versandzeit (Hauptversand)',
        'hauptversand_titel': 'Titel (Hauptversand)',
        'hauptversand_nachricht': 'Nachricht (Hauptversand)',
        'hauptversand_bild': 'Bild (Hauptversand)',
        // Retargeting 1 Labels
        'retargeting1_versandzeit': 'Versandzeit (Retargeting 1)',
        'retargeting1_titel': 'Titel (Retargeting 1)',
        'retargeting1_nachricht': 'Nachricht (Retargeting 1)',
        'retargeting1_bild': 'Bild (Retargeting 1)',
        // Retargeting 2 Labels
        'retargeting2_versandzeit': 'Versandzeit (Retargeting 2)',
        'retargeting2_titel': 'Titel (Retargeting 2)',
        'retargeting2_nachricht': 'Nachricht (Retargeting 2)',
        'retargeting2_bild': 'Bild (Retargeting 2)',
        // Retargeting 3 Labels
        'retargeting3_versandzeit': 'Versandzeit (Retargeting 3)',
        'retargeting3_titel': 'Titel (Retargeting 3)',
        'retargeting3_nachricht': 'Nachricht (Retargeting 3)',
        'retargeting3_bild': 'Bild (Retargeting 3)'
    };
    
    const label = labels[field] || field.charAt(0).toUpperCase() + field.slice(1);
    
    // Spezielle Feldtypen
    if (field.includes('farbe')) {
        // Farbauswahl
        return `
            <label for="${field}">${label}</label>
            <input type="color" id="${field}" name="${field}" 
                   value="${field === 'hintergrundfarbe' ? '#FF6B00' : '#FFFFFF'}">
        `;
    } else if (field === 'position') {
        // Positions-Dropdown
        return `
            <label for="${field}">${label}</label>
            <select id="${field}" name="${field}">
                <option value="1">Position 1</option>
                <option value="2">Position 2</option>
                <option value="3">Position 3</option>
                <option value="4">Position 4</option>
                <option value="5">Position 5</option>
            </select>
        `;
    } else if (field === 'empfaengerkreis') {
        // Empfängerkreis Dropdown
        return `
            <label for="${field}">${label}</label>
            <select id="${field}" name="${field}">
                <option value="Einzelne Testgeräte">Einzelne Testgeräte</option>
                <option value="Testgeräte">Testgeräte</option>
                <option value="Alle Nutzer">Alle Nutzer</option>
            </select>
        `;
    } else if (field === 'feed') {
        // Feed Dropdown
        return `
            <label for="${field}">${label}</label>
            <select id="${field}" name="${field}">
                <option value="Werbung (Hot Stocks)">Werbung (Hot Stocks)</option>
                <option value="News Feed">News Feed</option>
                <option value="Premium Feed">Premium Feed</option>
            </select>
        `;
    } else if (field === 'testgeraete') {
        // Testgeräte Input
        return `
            <label for="${field}">${label}</label>
            <input type="text" id="${field}" name="${field}" 
                   placeholder="z.B. t70b: Samsung">
        `;
    } else if (field === 'werbungAnzeige') {
        // Werbung/Anzeige Checkbox
        return `
            <label>
                <input type="checkbox" id="${field}" name="${field}">
                ${label}
            </label>
        `;
    } else if (field === 'versandzeit' || field.includes('_versandzeit')) {
        // Versandzeit - Datetime Local Input
        const defaultValue = field === 'hauptversand_versandzeit' ? 
            new Date().toISOString().slice(0, 16) : '';
        return `
            <label for="${field}">${label}</label>
            <input type="datetime-local" id="${field}" name="${field}" 
                   value="${defaultValue}">
        `;
    } else if (field === 'titel' || field.includes('_titel')) {
        // Titel Input mit Beispiel
        return `
            <label for="${field}">${label}</label>
            <input type="text" id="${field}" name="${field}" 
                   placeholder="z.B. Eilmeldung">
        `;
    } else if (field === 'nachricht' || field.includes('_nachricht')) {
        // Nachricht Textarea
        return `
            <label for="${field}">${label}</label>
            <textarea id="${field}" name="${field}" rows="3" 
                      placeholder="z.B. DAX steigt auf über 10.000 Punkte"></textarea>
        `;
    } else if (field === 'bild' || field.includes('_bild')) {
        // Bild-URL Input mit Beispiel
        return `
            <label for="${field}">${label}</label>
            <input type="url" id="${field}" name="${field}" 
                   placeholder="z.B. http://media.boersennews.de/images/news/ölpreis.180.jpg">
        `;
    } else if (field === 'mobileZielUrl') {
        // Mobile Ziel-URL
        return `
            <label for="${field}">${label}</label>
            <input type="url" id="${field}" name="${field}" 
                   placeholder="https://www.boersennews.de/mobile/...">
        `;
    } else {
        // Standard Text-Input
        return `
            <label for="${field}">${label}</label>
            <input type="text" id="${field}" name="${field}" placeholder="${label}">
        `;
    }
}

/**
 * Aktualisiert die Vorschau der konfigurierten Werbemittel
 * @param {string[]} selectedItems - Array der ausgewählten Werbemittel-IDs
 * 
 * Zeigt eine Übersicht aller ausgewählten Werbemittel mit ihren Namen
 */
function updatePreview(selectedItems) {
    const previewDiv = document.getElementById('previewContent');
    if (!previewDiv) return;
    
    if (selectedItems.length === 0) {
        previewDiv.innerHTML = '<p style="color: #6c757d;">Wählen Sie Werbemittel aus, um die Vorschau zu sehen.</p>';
        return;
    }
    
    // Erstelle Vorschau-Liste
    let html = '<div class="preview-list">';
    selectedItems.forEach(item => {
        const config = werbemittelConfig[item];
        if (config) {
            html += `
                <div class="preview-item">
                    <span class="preview-icon">✓</span>
                    <span class="preview-name">${config.name}</span>
                </div>
            `;
        }
    });
    html += '</div>';
    
    // Zusammenfassung hinzufügen
    html += `
        <div class="preview-summary">
            <p><strong>${selectedItems.length}</strong> Werbemittel konfiguriert</p>
            <p class="text-muted">Alle ausgewählten Werbemittel werden mit den gemeinsamen Einstellungen konfiguriert.</p>
        </div>
    `;
    
    previewDiv.innerHTML = html;
}

/**
 * Speichert die konfigurierten Werbemittel
 * 
 * Diese Funktion wird beim Klick auf "Werbemittel aktivieren" aufgerufen
 * In einer echten Anwendung würde hier die Speicherung in einer Datenbank erfolgen
 */
function saveWerbemittel() {
    const selectedItems = getSelectedItems();
    
    if (selectedItems.length === 0) {
        alert('Bitte wählen Sie mindestens ein Werbemittel aus.');
        return;
    }
    
    // Formular-Validierung
    const zielUrl = document.getElementById('zielUrl').value;
    const isinConfirm = document.getElementById('isinConfirm');
    
    if (!zielUrl) {
        alert('Bitte geben Sie eine Ziel-URL ein.');
        return;
    }
    
    if (!validateISIN(isinConfirm)) {
        alert('Bitte geben Sie eine gültige ISIN ein.');
        return;
    }
    
    // Erfolgreiche Speicherung simulieren
    alert(`${selectedItems.length} Werbemittel wurden erfolgreich konfiguriert!`);
    closeWerbemittelModal();
}

/**
 * Exportiert Funktionen für die Verwendung in inline onclick-Handlern
 */
window.loadTemplate = loadTemplate;
window.selectAll = selectAll;
window.deselectAll = deselectAll;
window.updateForm = updateForm;
window.saveWerbemittel = saveWerbemittel;

/**
 * Reporting-Modul für das Werbemittel Tool
 * 
 * Verwaltet die Kalenderansicht und Reporting-Funktionen:
 * - Kalender-basierte Darstellung der Werbemittel-Planung
 * - Lazy Loading für große Datenmengen (30 Tage gleichzeitig)
 * - Automatische Anwendung von Wochenvorlagen
 * - CSV-Export der Planungsdaten
 * - Filterung nach Monaten
 */


// Speichert das zuletzt geladene Datum für kontinuierliches Laden
let currentLoadedDate = null;

/**
 * Lädt die Kalenderdaten für das ausgewählte Jahr
 * @param {boolean} append - Wenn true, werden neue Daten angehängt statt ersetzt
 * 
 * Diese Funktion:
 * - Lädt 30 Tage gleichzeitig für bessere Performance
 * - Beginnt beim heutigen Datum oder setzt kontinuierlich fort
 * - Wendet automatisch Wochenvorlagen an
 */
function loadYear(append = false) {
    const yearSelect = document.getElementById('yearSelect');
    const tbody = document.getElementById('reportingTableBody');
    
    if (!yearSelect || !tbody) return;
    
    const year = yearSelect.value;
    
    // Bei Neuladung: Tabelle leeren und zurücksetzen
    if (!append) {
        tbody.innerHTML = '';
        currentLoadedDate = null;
    }
    
    // Startdatum bestimmen
    const today = new Date();
    let startDate;
    
    if (currentLoadedDate) {
        // Fortsetzen vom letzten geladenen Datum
        startDate = new Date(currentLoadedDate);
        startDate.setDate(startDate.getDate() + 1);
    } else {
        // Neu starten beim heutigen Datum
        startDate = new Date(year, today.getMonth(), today.getDate());
        // Bei vergangenen Jahren: Am 1. Januar beginnen
        if (year < today.getFullYear()) {
            startDate = new Date(year, 0, 1);
        }
    }
    
    // Nur 30 Tage gleichzeitig laden (Performance-Optimierung)
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + 30);
    
    // Jahresende nicht überschreiten
    const yearEnd = new Date(year, 11, 31);
    if (endDate > yearEnd) {
        endDate.setTime(yearEnd.getTime());
    }
    
    // Kalenderzeilen generieren
    let currentDate = new Date(startDate);
    const weekdays = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
    
    while (currentDate <= endDate) {
        const dateStr = currentDate.toLocaleDateString('de-DE');
        const weekday = weekdays[currentDate.getDay()];
        
        // Tag-Header-Zeile hinzufügen
        const dayRow = tbody.insertRow();
        dayRow.className = 'calendar-day-row';
        const isToday = currentDate.toDateString() === today.toDateString();
        dayRow.innerHTML = `
            <td colspan="23" style="font-weight: bold; background-color: ${isToday ? '#ffeaa7' : '#e9ecef'};">
                ${dateStr} ${weekday} ${isToday ? ' - HEUTE' : ''}
            </td>
        `;
        
        // Datenzeilen für diesen Tag (2-3 Zeilen pro Tag für verschiedene Kampagnen)
        for (let i = 0; i < 2; i++) {
            const dataRow = tbody.insertRow();
            dataRow.innerHTML = generateReportingRow(currentDate, i);
        }
        
        currentDate.setDate(currentDate.getDate() + 1);
    }
    
    // Letztes geladenes Datum merken
    currentLoadedDate = endDate;
    
    // "Weitere laden" Button anzeigen/verstecken
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.style.display = endDate < yearEnd ? 'block' : 'none';
    }
    
    // Wochenvorlagen automatisch anwenden nach dem Laden
    if (!append) {
        // Kleine Verzögerung, damit DOM vollständig geladen ist
        setTimeout(() => {
            applyWeeklyTemplatesSilently();
        }, 100);
    }
}

/**
 * Generiert eine Reporting-Zeile für einen bestimmten Tag
 * @param {Date} date - Das Datum für diese Zeile
 * @param {number} rowIndex - Index der Zeile (für mehrere Kampagnen pro Tag)
 * @returns {string} HTML-String für die Tabellenzeile
 * 
 * Erstellt Checkboxen für alle verfügbaren Werbemittel-Typen
 */
function generateReportingRow(date, rowIndex) {
    let html = '<td></td>'; // Leere erste Spalte
    
    // Checkboxen für jeden Werbemittel-Typ generieren
    const werbemittelTypes = [
        'topnews1', 'topnews2', 'topnews3', 
        'artikel', 'artikel2', 'artikel3',
        'premiumboxstart', 'premiumbox', 'premiumbox2',
        'socialshares', 'wallpaper', 'halfpagead'
    ];
    
    werbemittelTypes.forEach(type => {
        const checked = Math.random() > 0.7 ? 'checked' : '';
        const dateStr = date.toISOString().split('T')[0];
        html += `
            <td>
                <input type="checkbox" 
                       class="werbemittel-checkbox" 
                       data-date="${dateStr}" 
                       data-type="${type}"
                       data-row="${rowIndex}"
                       ${checked}
                       onchange="updateRowStatus(this)">
            </td>
        `;
    });
    
    // Status-, Titel- und Budget-Spalten hinzufügen
    html += `
        <td class="editable" contenteditable="true">Geplant</td>
        <td class="editable" contenteditable="true">Kampagne ${rowIndex + 1}</td>
        <td class="editable" contenteditable="true">€1,500</td>
    `;
    
    return html;
}

/**
 * Filtert die Reporting-Tabelle nach ausgewähltem Monat
 * 
 * Versteckt/zeigt Kalenderzeilen basierend auf dem gewählten Monat
 * Berücksichtigt dabei auch die zugehörigen Datenzeilen
 */
function filterByMonth() {
    const monthSelect = document.getElementById('monthSelect');
    const tbody = document.getElementById('reportingTableBody');
    
    if (!monthSelect || !tbody) return;
    
    const selectedMonth = monthSelect.value;
    const rows = tbody.querySelectorAll('tr');
    
    rows.forEach(row => {
        if (row.classList.contains('calendar-day-row')) {
            // Datum aus der Kalenderzeile extrahieren
            const dateText = row.cells[0].textContent;
            const dateParts = dateText.split('.');
            if (dateParts.length >= 2) {
                const month = parseInt(dateParts[1]);
                // Zeile anzeigen wenn kein Filter oder Monat passt
                if (selectedMonth === '' || month === parseInt(selectedMonth)) {
                    row.style.display = '';
                    // Die nächsten 2 Datenzeilen auch anzeigen
                    let nextRow = row.nextElementSibling;
                    for (let i = 0; i < 2 && nextRow; i++) {
                        nextRow.style.display = '';
                        nextRow = nextRow.nextElementSibling;
                    }
                } else {
                    row.style.display = 'none';
                    // Die nächsten 2 Datenzeilen auch verstecken
                    let nextRow = row.nextElementSibling;
                    for (let i = 0; i < 2 && nextRow; i++) {
                        nextRow.style.display = 'none';
                        nextRow = nextRow.nextElementSibling;
                    }
                }
            }
        }
    });
}

/**
 * Wendet Wochenvorlagen auf den Kalender an (mit Bestätigung)
 * 
 * Diese Funktion wird manuell aufgerufen und zeigt eine Bestätigung
 */
function applyWeeklyTemplates() {
    applyWeeklyTemplatesSilently();
    alert('Wochenvorlagen wurden angewendet!');
}

/**
 * Wendet Wochenvorlagen automatisch an (ohne Bestätigung)
 * 
 * Wird beim initialen Laden der Seite aufgerufen
 * Wendet für jeden Wochentag die entsprechende Vorlage an
 */
function applyWeeklyTemplatesSilently() {
    const tbody = document.getElementById('reportingTableBody');
    if (!tbody) return;
    
    const rows = tbody.querySelectorAll('tr');
    let currentWeekday = null;
    
    rows.forEach(row => {
        if (row.classList.contains('calendar-day-row')) {
            // Wochentag aus der Zeile extrahieren
            const text = row.cells[0].textContent;
            const weekdayMatch = text.match(/So|Mo|Di|Mi|Do|Fr|Sa/);
            if (weekdayMatch) {
                // Deutsche Wochentage zu englischen Keys mappen
                const weekdayMap = {
                    'Mo': 'monday',
                    'Di': 'tuesday',
                    'Mi': 'wednesday',
                    'Do': 'thursday',
                    'Fr': 'friday',
                    'Sa': 'saturday',
                    'So': 'sunday'
                };
                currentWeekday = weekdayMap[weekdayMatch[0]];
            }
        } else if (currentWeekday) {
            // Vorlage auf Datenzeile anwenden
            const template = weeklyTemplates[currentWeekday];
            if (template) {
                applyTemplateToRow(row, template);
            }
        }
    });
}

/**
 * Wendet eine Vorlage auf eine spezifische Zeile an
 * @param {HTMLTableRowElement} row - Die Tabellenzeile
 * @param {string} templateName - Name der anzuwendenden Vorlage
 * 
 * Aktiviert/deaktiviert Checkboxen basierend auf der Vorlage
 */
function applyTemplateToRow(row, templateName) {
    // Erst alle Checkboxen in der Zeile abwählen
    const checkboxes = row.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(cb => cb.checked = false);
    
    // Dann die in der Vorlage definierten aktivieren
    const template = templates[templateName];
    if (template && template.items) {
        template.items.forEach(item => {
            const checkbox = row.querySelector(`input[data-type="${item}"]`);
            if (checkbox) {
                checkbox.checked = true;
            }
        });
    }
}

/**
 * Lädt weitere Tage (wird vom "Weitere Tage laden" Button aufgerufen)
 * 
 * Setzt das kontinuierliche Laden fort
 */
function loadMoreDays() {
    loadYear(true);
}

/**
 * Exportiert die Reporting-Daten als CSV
 * 
 * Erstellt eine CSV-Datei mit allen sichtbaren Daten
 * und lädt sie automatisch herunter
 */
function exportReport() {
    const tbody = document.getElementById('reportingTableBody');
    if (!tbody) return;
    
    // CSV-Header erstellen
    let csv = 'Datum,Wochentag,';
    const werbemittelTypes = Object.keys(werbemittelConfig);
    csv += werbemittelTypes.join(',') + ',Status,Titel,Budget\n';
    
    // Daten sammeln
    const rows = tbody.querySelectorAll('tr');
    let currentDate = '';
    let currentWeekday = '';
    
    rows.forEach(row => {
        if (row.classList.contains('calendar-day-row')) {
            // Datum und Wochentag extrahieren
            const text = row.cells[0].textContent;
            const parts = text.split(' ');
            currentDate = parts[0];
            currentWeekday = parts[1];
        } else if (row.style.display !== 'none') {
            // Datenzeile verarbeiten
            csv += `${currentDate},${currentWeekday},`;
            
            // Checkbox-Status sammeln
            const checkboxes = row.querySelectorAll('input[type="checkbox"]');
            checkboxes.forEach(cb => {
                csv += cb.checked ? 'X,' : ',';
            });
            
            // Editierbare Felder sammeln
            const editables = row.querySelectorAll('.editable');
            editables.forEach((cell, index) => {
                const value = cell.textContent.replace(/,/g, ';');
                csv += value;
                if (index < editables.length - 1) csv += ',';
            });
            
            csv += '\n';
        }
    });
    
    // CSV-Download erstellen
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `werbemittel-report-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

/**
 * Aktualisiert den Status einer Zeile basierend auf Checkbox-Änderungen
 * @param {HTMLInputElement} checkbox - Die geänderte Checkbox
 * 
 * Kann erweitert werden um automatisch Status-Felder zu aktualisieren
 */
function updateRowStatus(checkbox) {
    // Placeholder für zukünftige Funktionalität
    // z.B. automatisches Update des Status-Feldes basierend auf Auswahl
}

/**
 * Importiert Templates aus config.js für lokale Verwendung
 */

/**
 * Exportiert Funktionen für globale Verwendung
 */
window.loadMoreDays = loadMoreDays;
window.updateRowStatus = updateRowStatus;

/**
 * Haupt-Controller der Werbemittel Tool Anwendung
 * 
 * Diese Datei steuert die gesamte Anwendung und verwaltet:
 * - Seitenwechsel zwischen News-Liste und Reporting
 * - Initialisierung der Anwendung beim Laden
 * - Globale Event-Listener
 */


/**
 * Initialisiert die Anwendung sobald das DOM vollständig geladen ist
 * Wird automatisch beim Laden der Seite ausgeführt
 */
document.addEventListener('DOMContentLoaded', function() {
    // Event-Listener für globale Funktionen einrichten
    setupEventListeners();
    
    // Standardmäßig die News-Seite anzeigen
    showPage('news');
});

/**
 * Wechselt zwischen den Hauptseiten der Anwendung
 * @param {string} page - Name der anzuzeigenden Seite ('news' oder 'reporting')
 * 
 * Diese Funktion wird von den Navigations-Tabs im Header aufgerufen
 */
function switchPage(page) {
    // Entfernt die 'active' Klasse von allen Tabs
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Fügt die 'active' Klasse zum angeklickten Tab hinzu
    const activeTab = document.querySelector(`[onclick*="${page}"]`);
    if (activeTab) {
        activeTab.classList.add('active');
    }
    
    // Zeigt die ausgewählte Seite an
    showPage(page);
}

/**
 * Zeigt eine spezifische Seite an und versteckt alle anderen
 * @param {string} page - Name der anzuzeigenden Seite
 * 
 * Private Funktion die die eigentliche Seitenumschaltung durchführt
 */
function showPage(page) {
    // Versteckt alle Seiten
    document.querySelectorAll('.page').forEach(p => {
        p.classList.remove('active');
    });
    
    if (page === 'news') {
        // News-Liste anzeigen
        document.getElementById('newsPage').classList.add('active');
    } else if (page === 'reporting') {
        // Reporting-Seite anzeigen
        document.getElementById('reportingPage').classList.add('active');
        
        // Lädt automatisch die Kalenderdaten beim ersten Aufruf
        // Verhindert mehrfaches Laden bei wiederholtem Seitenwechsel
        const tbody = document.getElementById('reportingTableBody');
        if (!tbody.hasChildNodes()) {
            loadYear();
        }
    }
}

/**
 * Richtet globale Event-Listener für die Anwendung ein
 * Wird einmalig beim Start der Anwendung aufgerufen
 */
function setupEventListeners() {
    // Event-Listener für Navigations-Tabs
    // Ermöglicht das Klicken auf die Tabs als Alternative zu onclick
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            const page = this.textContent.includes('News-Liste') ? 'news' : 'reporting';
            switchPage(page);
        });
    });
    
    // Schließt das Modal beim Klick außerhalb des Modal-Inhalts
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('werbemittelModal');
        if (event.target === modal) {
            closeWerbemittelModal();
        }
    });
    
    // Suchfunktion für die News-Tabelle
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', filterTable);
    }
}

/**
 * Filtert die News-Tabelle basierend auf dem Suchbegriff
 * Wird bei jeder Eingabe im Suchfeld aufgerufen
 * 
 * Durchsucht den gesamten Textinhalt jeder Tabellenzeile
 */
function filterTable() {
    const searchValue = this.value.toLowerCase();
    const tableRows = document.querySelectorAll('#newsTable tbody tr');
    
    tableRows.forEach(row => {
        const text = row.textContent.toLowerCase();
        // Zeigt oder versteckt Zeilen basierend auf dem Suchbegriff
        row.style.display = text.includes(searchValue) ? '' : 'none';
    });
}

/**
 * Exportiert Funktionen ins globale window-Objekt
 * 
 * Notwendig für inline onclick-Handler im HTML
 * Diese können nur auf globale Funktionen zugreifen
 */
window.switchPage = switchPage;
window.openWerbemittelModal = openWerbemittelModal;
window.closeWerbemittelModal = closeWerbemittelModal;
window.loadYear = loadYear;
window.filterByMonth = filterByMonth;
window.applyWeeklyTemplates = applyWeeklyTemplates;
window.exportReport = exportReport;


// Globale Exports für HTML onclick Handler
window.validateISIN = validateISIN;
window.openWerbemittelModal = openWerbemittelModal;
window.closeWerbemittelModal = closeWerbemittelModal;
window.loadTemplate = loadTemplate;
window.selectAll = selectAll;
window.deselectAll = deselectAll;
window.updateForm = updateForm;
window.saveWerbemittel = saveWerbemittel;
window.loadYear = loadYear;
window.loadMoreDays = loadMoreDays;
window.filterByMonth = filterByMonth;
window.applyWeeklyTemplates = applyWeeklyTemplates;
window.exportReport = exportReport;
window.updateRowStatus = updateRowStatus;
window.switchPage = switchPage;
