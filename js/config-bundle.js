// Werbemittel Configuration - Complete list
const werbemittelConfig = {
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
        name: 'App-Push Versand',
        fields: [
            // Grundeinstellungen
            'empfaengerkreis',
            'testgeraete',
            'feed',
            'mobileZielUrl',
            'wertpapier',
            'kunde',
            'werbungAnzeige',
            
            // Hauptversand
            'hauptversand_versandzeit',
            'hauptversand_titel',
            'hauptversand_nachricht',
            'hauptversand_bild',
            
            // Retargeting 1
            'retargeting1_versandzeit',
            'retargeting1_titel',
            'retargeting1_nachricht',
            'retargeting1_bild',
            
            // Retargeting 2
            'retargeting2_versandzeit',
            'retargeting2_titel',
            'retargeting2_nachricht',
            'retargeting2_bild',
            
            // Retargeting 3
            'retargeting3_versandzeit',
            'retargeting3_titel',
            'retargeting3_nachricht',
            'retargeting3_bild'
        ],
        defaults: {
            empfaengerkreis: 'Einzelne Testgeräte',
            testgeraete: 't70b: Samsung',
            feed: 'Werbung (Hot Stocks)',
            wertpapier: 'Wählen Sie ein Wertpapier',
            hauptversand_versandzeit: new Date().toISOString().slice(0, 16).replace('T', ' '),
            hauptversand_titel: 'z.Bsp. Eilmeldung',
            hauptversand_nachricht: 'z.Bsp. DAX steigt auf über 10.000 Punkte',
            hauptversand_bild: 'z.Bsp. http://media.boersennews.de/images/news/ölpreis.180.jpg',
            retargeting1_versandzeit: '',
            retargeting1_titel: 'z.Bsp. Eilmeldung',
            retargeting1_nachricht: 'z.Bsp. DAX steigt auf über 10.000 Punkte',
            retargeting1_bild: 'z.Bsp. http://media.boersennews.de/images/news/ölpreis.180.jpg',
            retargeting2_versandzeit: '',
            retargeting2_titel: 'z.Bsp. Eilmeldung',
            retargeting2_nachricht: 'z.Bsp. DAX steigt auf über 10.000 Punkte',
            retargeting2_bild: 'z.Bsp. http://media.boersennews.de/images/news/ölpreis.180.jpg',
            retargeting3_versandzeit: '',
            retargeting3_titel: 'z.Bsp. Eilmeldung',
            retargeting3_nachricht: 'z.Bsp. DAX steigt auf über 10.000 Punkte',
            retargeting3_bild: 'z.Bsp. http://media.boersennews.de/images/news/ölpreis.180.jpg'
        }
    },
    
    // Web Push Benachrichtigungen
    'web-push': {
        name: 'Web-Push',
        fields: ['empfaenger', 'versandzeit', 'titel', 'text', 'url', 'bild', 'username'],
        defaults: {
            versandzeit: new Date().toISOString().slice(0, 16).replace('T', ' ')
        }
    },
    
    // App Werbemittel
    '25-android-ios-tg3': {
        name: '25% Android+IOS App TG 3',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    '25-android-ios-tg4': {
        name: '25% Android+IOS App TG 4',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    '25-android-ios-ret': {
        name: '25% Android+IOS App inkl. Ret.',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'watchlist-teaser': {
        name: 'Watchlist-Teaser Android-IOS',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'floatingbanner': {
        name: 'FloatingBanner',
        fields: ['zielUrl', 'bild', 'zeitraum', 'platzierung'],
        defaults: {
            platzierung: 'Oben'
        }
    },
    'huawei-app': {
        name: 'Huawei-App',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'topnews-app-1': {
        name: 'TopNews App Position 1',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {
            position: 1
        }
    },
    'topnews-app-2': {
        name: 'TopNews App Position 2',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {
            position: 2
        }
    },
    'searchad-app': {
        name: 'SearchAd App',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'suchbegriffe'],
        defaults: {}
    },
    'bubble': {
        name: 'Bubble',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum', 'position'],
        defaults: {}
    },
    'floating': {
        name: 'Floating Banner',
        fields: ['zielUrl', 'bild', 'zeitraum', 'animationstyp'],
        defaults: {
            animationstyp: 'Slide-In'
        }
    },
    'performance-teaser': {
        name: 'Performance Teaser',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'navigations-bubble': {
        name: 'Navigations Bubble',
        fields: ['zielUrl', 'titel', 'text', 'position'],
        defaults: {}
    },
    'diskussionsteaser': {
        name: 'Diskussionsteaser',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'community': {
        name: 'Community',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'watchlist': {
        name: 'Watchlist',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'portfolio': {
        name: 'Portfolio',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'boerse': {
        name: 'Börse',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'diskussion': {
        name: 'Diskussion',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'aktientrends': {
        name: 'Aktientrends',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'widget': {
        name: 'Widget',
        fields: ['zielUrl', 'titel', 'widgetTyp', 'zeitraum'],
        defaults: {}
    },
    'news': {
        name: 'News',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'news-favoriten': {
        name: 'News Favoriten',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'news-fuer-dich': {
        name: 'News für dich',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'nutzerkommentare': {
        name: 'Nutzerkommentare',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'suchergebnisse': {
        name: 'Suchergebnisse',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'suchbegriffe'],
        defaults: {}
    },
    'info-popup': {
        name: 'Info-Pop Up',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'anzeigedauer'],
        defaults: {
            anzeigedauer: '5 Sekunden'
        }
    },
    'timeline1': {
        name: 'Timeline 1',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum', 'position'],
        defaults: {
            position: 1
        }
    },
    'timeline2': {
        name: 'Timeline 2',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum', 'position'],
        defaults: {
            position: 2
        }
    },
    'timeline3': {
        name: 'Timeline 3',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum', 'position'],
        defaults: {
            position: 3
        }
    },
    'timeline4': {
        name: 'Timeline 4',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum', 'position'],
        defaults: {
            position: 4
        }
    },
    'timeline5': {
        name: 'Timeline 5',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum', 'position'],
        defaults: {
            position: 5
        }
    },
    
    // Portal Werbemittel
    'topnews-web': {
        name: 'Top News (Web)',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'content-news': {
        name: 'Content News Mitte',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'content-news-unten': {
        name: 'Content News Unten',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'banner-ad': {
        name: 'Banner Ad',
        fields: ['zielUrl', 'bild', 'zeitraum', 'bannerGröße'],
        defaults: {
            bannerGröße: '728x90'
        }
    },
    'ticker-portal': {
        name: 'Ticker',
        fields: ['zielUrl', 'titel', 'text', 'geschwindigkeit'],
        defaults: {
            geschwindigkeit: 'Normal'
        }
    },
    'redaktioneller-hinweis': {
        name: 'Redaktioneller Werbehinweis',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'bn-newsletter': {
        name: 'BN-Newsletter',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'versandzeit'],
        defaults: {}
    },
    'notizen': {
        name: 'Notizen',
        fields: ['zielUrl', 'titel', 'text', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'kontextmenu': {
        name: 'Kontextmenü',
        fields: ['zielUrl', 'titel', 'text', 'menüpunkt'],
        defaults: {}
    },
    'hashtag': {
        name: 'Hashtag',
        fields: ['zielUrl', 'hashtag', 'text', 'zeitraum'],
        defaults: {}
    }
};

// Template Configurations
const templates = {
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
    },
    'app-paket': {
        name: 'App Paket',
        items: ['topnews-app-1', 'topnews-app-2', 'bubble', 'floating', 'timeline1', 'timeline2']
    },
    'push-paket': {
        name: 'Push Paket',
        items: ['app-push', 'web-push']
    },
    'portal-basis': {
        name: 'Portal Basis',
        items: ['topnews-web', 'content-news', 'banner-ad']
    }
};

// Weekly Templates Configuration
const weeklyTemplates = {
    monday: 'standard',
    tuesday: 'basis',
    wednesday: 'premium',
    thursday: 'standard',
    friday: 'kampagne',
    saturday: 'basis',
    sunday: 'basis'
};

// Globale Exports für die Verwendung in anderen Modulen
window.werbemittelConfig = werbemittelConfig;
window.templates = templates;
window.weeklyTemplates = weeklyTemplates;