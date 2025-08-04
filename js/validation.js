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
export function validateISIN(input) {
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
export function validateWKN(value) {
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
export function validateEmail(email) {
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
export function validateRequired(value) {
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
export function validateISINWithChecksum(isin) {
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