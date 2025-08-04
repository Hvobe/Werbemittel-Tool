/**
 * Haupt-Controller der Werbemittel Tool Anwendung
 * 
 * Diese Datei steuert die gesamte Anwendung und verwaltet:
 * - Seitenwechsel zwischen News-Liste und Reporting
 * - Initialisierung der Anwendung beim Laden
 * - Globale Event-Listener
 */

import { validateISIN } from './validation.js';
import { openWerbemittelModal, closeWerbemittelModal } from './modal.js';
import { loadYear, filterByMonth, applyWeeklyTemplates, exportReport } from './reporting.js';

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
export function switchPage(page) {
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