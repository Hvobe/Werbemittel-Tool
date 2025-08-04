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

import { weeklyTemplates, werbemittelConfig } from './config.js';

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
export function loadYear(append = false) {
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
export function filterByMonth() {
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
export function applyWeeklyTemplates() {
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
export function loadMoreDays() {
    loadYear(true);
}

/**
 * Exportiert die Reporting-Daten als CSV
 * 
 * Erstellt eine CSV-Datei mit allen sichtbaren Daten
 * und lädt sie automatisch herunter
 */
export function exportReport() {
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
export function updateRowStatus(checkbox) {
    // Placeholder für zukünftige Funktionalität
    // z.B. automatisches Update des Status-Feldes basierend auf Auswahl
}

/**
 * Importiert Templates aus config.js für lokale Verwendung
 */
import { templates } from './config.js';

/**
 * Exportiert Funktionen für globale Verwendung
 */
window.loadMoreDays = loadMoreDays;
window.updateRowStatus = updateRowStatus;