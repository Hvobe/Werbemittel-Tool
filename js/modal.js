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

import { werbemittelConfig, templates } from './config.js';
import { validateISIN } from './validation.js';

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
export function openWerbemittelModal(title, isin, wkn, company) {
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
export function closeWerbemittelModal() {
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
export function loadTemplate(templateName) {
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
export function selectAll() {
    const checkboxes = document.querySelectorAll('.werbemittel-item input[type="checkbox"]');
    checkboxes.forEach(cb => cb.checked = true);
    updateForm();
}

/**
 * Wählt alle Werbemittel ab
 * Zum Zurücksetzen der Auswahl
 */
export function deselectAll() {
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
export function updateForm() {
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
export function saveWerbemittel() {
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