/**
 * Konfigurations-Modul für das Werbemittel Tool
 * 
 * Enthält die zentrale Konfiguration für:
 * - Alle verfügbaren Werbemittel-Typen mit ihren Feldern
 * - Vordefinierte Templates (Pakete)
 * - Wochenvorlagen für automatische Anwendung
 */

/**
 * Hauptkonfiguration aller Werbemittel-Typen
 * 
 * Jeder Eintrag definiert:
 * - name: Anzeigename des Werbemittels
 * - fields: Array der benötigten Formularfelder
 * - defaults: Standardwerte für bestimmte Felder
 */
export const werbemittelConfig = {
    'topnews1': {
        name: 'Top-News',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum', 'hintergrundfarbe', 'textfarbe', 'position'],
        defaults: {
            position: 1,
            zeitraum: '08:00 - 22:00',
            hintergrundfarbe: '#FF6B00',
            textfarbe: '#FFFFFF'
        }
    },
    'topnews2': {
        name: 'Top-News 2',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum', 'hintergrundfarbe', 'textfarbe', 'position'],
        defaults: {
            position: 2,
            zeitraum: '08:00 - 22:00',
            hintergrundfarbe: '#007BFF',
            textfarbe: '#FFFFFF'
        }
    },
    'topnews3': {
        name: 'Top-News 3',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum', 'hintergrundfarbe', 'textfarbe', 'position'],
        defaults: {
            position: 3,
            zeitraum: '08:00 - 22:00',
            hintergrundfarbe: '#28A745',
            textfarbe: '#FFFFFF'
        }
    },
    'artikel': {
        name: 'Artikel',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'artikel2': {
        name: 'Artikel 2',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'artikel3': {
        name: 'Artikel 3',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'premiumboxstart': {
        name: 'Premium Box Start',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum', 'hintergrundfarbe', 'textfarbe'],
        defaults: {
            hintergrundfarbe: '#FFD700',
            textfarbe: '#000000'
        }
    },
    'premiumbox': {
        name: 'Premium Box',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'premiumbox2': {
        name: 'Premium Box 2',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'socialshares': {
        name: 'Social Shares',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum', 'plattformen'],
        defaults: {
            plattformen: ['Facebook', 'Twitter', 'LinkedIn']
        }
    },
    'wallpaper': {
        name: 'Wallpaper',
        fields: ['zielUrl', 'bild', 'zeitraum', 'displayGröße'],
        defaults: {
            displayGröße: 'Full Screen'
        }
    },
    'halfpagead': {
        name: 'Half Page Ad',
        fields: ['zielUrl', 'bild', 'zeitraum', 'platzierung'],
        defaults: {
            platzierung: 'Rechts'
        }
    },
    
    // Push-Benachrichtigungen
    'app-push': {
        name: 'App-Push Hauptversand',
        fields: [
            'empfaengerkreis',    // Empfängerkreis (Einzelne Testgeräte, Testgeräte, etc.)
            'testgeraete',        // z.B. t70b: Samsung
            'feed',               // z.B. Werbung (Hot Stocks)
            'mobileZielUrl',      // Mobile Ziel-URL
            'wertpapier',         // Wertpapier (optional)
            'kunde',              // Kunde
            'kundeName',          // Name
            'werbung',            // Werbung/Anzeige
            'versandzeit',        // Versandzeit für Hauptversand
            'titel',              // z.B. Eilmeldung
            'nachricht',          // z.B. DAX steigt auf über 10.000 Punkte
            'bild'                // Bild (optional) - absoluter Pfad
        ],
        defaults: {
            empfaengerkreis: 'Einzelne Testgeräte',
            feed: 'Werbung (Hot Stocks)',
            versandzeit: new Date().toISOString().slice(0, 16).replace('T', ' ')
        }
    },
    'app-push-retargeting1': {
        name: 'App-Push Retargeting 1',
        fields: ['versandzeit', 'titel', 'nachricht', 'bild'],
        defaults: {
            versandzeit: new Date(Date.now() + 3600000).toISOString().slice(0, 16).replace('T', ' ') // +1 Stunde
        }
    },
    'app-push-retargeting2': {
        name: 'App-Push Retargeting 2',
        fields: ['versandzeit', 'titel', 'nachricht', 'bild'],
        defaults: {
            versandzeit: new Date(Date.now() + 7200000).toISOString().slice(0, 16).replace('T', ' ') // +2 Stunden
        }
    },
    'app-push-retargeting3': {
        name: 'App-Push Retargeting 3',
        fields: ['versandzeit', 'titel', 'nachricht', 'bild'],
        defaults: {
            versandzeit: new Date(Date.now() + 10800000).toISOString().slice(0, 16).replace('T', ' ') // +3 Stunden
        }
    }
};

/**
 * Vordefinierte Template-Konfigurationen (Pakete)
 * 
 * Templates gruppieren häufig zusammen gebuchte Werbemittel
 * für schnelle Konfiguration
 */
export const templates = {
    'basis': {
        name: 'Basis Paket',
        items: ['topnews1', 'artikel']
    },
    'standard': {
        name: 'Standard Paket',
        items: ['topnews1', 'topnews2', 'artikel', 'artikel2']
    },
    'premium': {
        name: 'Premium Paket',
        items: ['topnews1', 'topnews2', 'topnews3', 'artikel', 'artikel2', 'artikel3', 'premiumboxstart']
    },
    'kampagne': {
        name: 'Kampagne',
        items: ['topnews1', 'topnews2', 'topnews3', 'artikel', 'artikel2', 'artikel3', 'premiumboxstart', 'premiumbox', 'premiumbox2', 'socialshares', 'wallpaper', 'halfpagead']
    }
};

/**
 * Wochenvorlagen-Konfiguration
 * 
 * Definiert welche Template-Vorlage an welchem Wochentag
 * automatisch angewendet wird
 * 
 * Diese werden beim Laden der Reporting-Seite automatisch
 * auf den Kalender angewendet
 */
export const weeklyTemplates = {
    monday: 'standard',    // Montag: Standard-Paket
    tuesday: 'basis',      // Dienstag: Basis-Paket
    wednesday: 'premium',  // Mittwoch: Premium-Paket
    thursday: 'standard',  // Donnerstag: Standard-Paket
    friday: 'kampagne',    // Freitag: Große Kampagne
    saturday: 'basis',     // Samstag: Basis-Paket
    sunday: 'basis'        // Sonntag: Basis-Paket
};