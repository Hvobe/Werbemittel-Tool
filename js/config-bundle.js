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
    // App-Bereiche
    'community': {
        name: 'Community',
        fields: ['zielUrl', 'titel', 'text', 'wertpapier', 'zeitraum', 'hintergrundfarbe', 'textfarbe']
    },
    'watchlist': {
        name: 'Watchlist',
        fields: ['zielUrl', 'titel', 'wertpapier', 'zeitraum', 'hintergrundfarbe', 'textfarbe']
    },
    'portfolio': {
        name: 'Portfolio',
        fields: ['zielUrl', 'titel', 'wertpapier', 'zeitraum', 'hintergrundfarbe', 'textfarbe']
    },
    'news-fuer-dich': {
        name: 'News für dich',
        fields: ['zielUrl', 'titel', 'wertpapier', 'zeitraum', 'hintergrundfarbe', 'textfarbe']
    },
    'diskussion': {
        name: 'Diskussion',
        fields: ['zielUrl', 'titel', 'wertpapier', 'zeitraum', 'hintergrundfarbe', 'textfarbe']
    },
    'nutzerkommentare': {
        name: 'Nutzerkommentare',
        fields: ['zielUrl', 'titel', 'wertpapier', 'zeitraum', 'hintergrundfarbe', 'textfarbe']
    },
    'news': {
        name: 'News',
        fields: ['zielUrl', 'titel', 'wertpapier', 'zeitraum', 'hintergrundfarbe', 'textfarbe']
    },
    'news-favoriten': {
        name: 'News Favoriten',
        fields: ['zielUrl', 'titel', 'wertpapier', 'zeitraum', 'hintergrundfarbe', 'textfarbe']
    },
    'boerse': {
        name: 'Börse',
        fields: ['zielUrl', 'titel', 'wertpapier', 'zeitraum', 'hintergrundfarbe', 'textfarbe']
    },
    'widget': {
        name: 'Widget',
        fields: ['zielUrl', 'titel', 'wertpapier', 'zeitraum', 'hintergrundfarbe', 'textfarbe']
    },
    'notizen': {
        name: 'Notizen',
        fields: ['zielUrl', 'titel', 'wertpapier', 'zeitraum', 'hintergrundfarbe', 'textfarbe']
    },
    'suchergebnisse': {
        name: 'Suchergebnisse',
        fields: ['zielUrl', 'titel', 'wertpapier', 'zeitraum', 'hintergrundfarbe', 'textfarbe']
    },
    'info-popup': {
        name: 'Info-Pop Up',
        fields: ['zielUrl', 'titel', 'wertpapier', 'zeitraum', 'hintergrundfarbe', 'textfarbe']
    },
    'timeline1': {
        name: 'Timeline 1',
        fields: ['zielUrl', 'titel', 'bild', 'wertpapier', 'zeitraum', 'hintergrundfarbe', 'textfarbe']
    },
    'timeline2': {
        name: 'Timeline 2',
        fields: ['zielUrl', 'titel', 'bild', 'wertpapier', 'zeitraum', 'hintergrundfarbe', 'textfarbe']
    },
    'timeline3': {
        name: 'Timeline 3',
        fields: ['zielUrl', 'titel', 'bild', 'wertpapier', 'zeitraum', 'hintergrundfarbe', 'textfarbe']
    },
    'timeline4': {
        name: 'Timeline 4',
        fields: ['zielUrl', 'titel', 'bild', 'wertpapier', 'zeitraum', 'hintergrundfarbe', 'textfarbe']
    },
    'timeline5': {
        name: 'Timeline 5',
        fields: ['zielUrl', 'titel', 'bild', 'wertpapier', 'zeitraum', 'hintergrundfarbe', 'textfarbe']
    },
    'kontextmenu': {
        name: 'Kontextmenü',
        fields: ['zielUrl', 'titel', 'wertpapier', 'zeitraum', 'hintergrundfarbe', 'textfarbe']
    },
    'hashtag': {
        name: 'Hashtag',
        fields: ['zielUrl', 'titel', 'wertpapier', 'zeitraum', 'hintergrundfarbe', 'textfarbe']
    },
    'bubble': {
        name: 'Bubble',
        fields: ['zielUrl', 'titel', 'bild', 'wertpapier', 'zeitraum', 'hintergrundfarbe', 'textfarbe'],
        defaults: {
            zeitraum: '24h',
            anzeigeDauer: '5s'
        }
    },
    'aktientrends': {
        name: 'Aktientrends',
        fields: ['zielUrl', 'titel', 'wertpapier', 'zeitraum', 'hintergrundfarbe', 'textfarbe']
    },
    'floating': {
        name: 'Floating',
        fields: ['zielUrl', 'titel', 'wertpapier', 'zeitraum', 'hintergrundfarbe', 'textfarbe'],
        defaults: {
            anzeigeHaeufigkeit: '1x täglich',
            anzeigeDauer: '5 Sekunden'
        }
    },
    // Push-Benachrichtigungen
    'app-push': {
        name: 'App-Push Hauptversand',
        fields: ['empfaengerkreis', 'testgeraete', 'feed', 'mobileZielUrl', 'wertpapier', 'kunde', 'werbung', 'versandzeit', 'titel', 'nachricht', 'bild'],
        defaults: {
            empfaengerkreis: 'Einzelne Testgeräte',
            feed: 'Werbung (Hot Stocks)',
            versandzeit: new Date().toISOString().slice(0, 16)
        }
    },
    'app-push-retargeting1': {
        name: 'App-Push Retargeting 1',
        fields: ['versandzeit', 'titel', 'nachricht', 'bild'],
        defaults: {
            versandzeit: new Date().toISOString().slice(0, 16)
        }
    },
    'app-push-retargeting2': {
        name: 'App-Push Retargeting 2',
        fields: ['versandzeit', 'titel', 'nachricht', 'bild'],
        defaults: {
            versandzeit: new Date().toISOString().slice(0, 16)
        }
    },
    'web-push': {
        name: 'Web-Push',
        fields: ['empfaenger', 'versandzeit', 'titel', 'text', 'url', 'bild', 'username'],
        defaults: {
            empfaenger: ['01'],
            versandzeit: new Date().toISOString().slice(0, 16)
        }
    },
    // Web-Werbemittel
    'topnews-web': {
        name: 'Top News (Web)',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum', 'position'],
        defaults: {
            position: 1,
            zeitraum: '08:00 - 22:00'
        }
    },
    'content-news': {
        name: 'Content News',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'banner-ad': {
        name: 'Banner Ad',
        fields: ['zielUrl', 'titel', 'bild', 'wertpapier', 'zeitraum', 'platzierung'],
        defaults: {}
    },
    'ticker-web': {
        name: 'Ticker (Web)',
        fields: ['zielUrl', 'titel', 'text', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'redaktioneller-hinweis': {
        name: 'Redaktioneller Werbehinweis',
        fields: ['zielUrl', 'titel', 'text', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    // Standard App Werbemittel
    '25-android-ios-tg3': {
        name: '25% Android+IOS App TG 3',
        fields: ['zielUrl', 'titel', 'text', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    '25-android-ios-tg4': {
        name: '25% Android+IOS App TG 4',
        fields: ['zielUrl', 'titel', 'text', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'watchlist-teaser': {
        name: 'Watchlist-Teaser Android-IOS',
        fields: ['zielUrl', 'titel', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'floatingbanner': {
        name: 'FloatingBanner',
        fields: ['zielUrl', 'titel', 'bild', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    '25-android-ios-ret': {
        name: '25% Android+IOS App inkl. Ret.',
        fields: ['zielUrl', 'titel', 'text', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'huawei-app': {
        name: 'Huawei-App',
        fields: ['zielUrl', 'titel', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'browser-push': {
        name: 'Browser-Push',
        fields: ['zielUrl', 'titel', 'text', 'zeitraum'],
        defaults: {}
    },
    'bn-newsletter': {
        name: 'BN-Newsletter',
        fields: ['zielUrl', 'titel', 'text', 'zeitraum'],
        defaults: {}
    },
    'performance-teaser': {
        name: 'Performance Teaser',
        fields: ['zielUrl', 'titel', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'navigations-bubble': {
        name: 'Navigations Bubble',
        fields: ['zielUrl', 'titel', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'topnews-app-1': {
        name: 'TopNews App Position 1',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum', 'position'],
        defaults: { position: 1 }
    },
    'topnews-app-2': {
        name: 'TopNews App Position 2',
        fields: ['zielUrl', 'titel', 'text', 'bild', 'wertpapier', 'zeitraum', 'position'],
        defaults: { position: 2 }
    },
    'ticker-portal': {
        name: 'Ticker Portal',
        fields: ['zielUrl', 'titel', 'text', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'diskussionsteaser': {
        name: 'Diskussionsteaser',
        fields: ['zielUrl', 'titel', 'wertpapier', 'zeitraum'],
        defaults: {}
    },
    'searchad-app': {
        name: 'SearchAd App (Anzeige in der Suchfunktion)',
        fields: ['zielUrl', 'titel', 'text', 'wertpapier', 'zeitraum'],
        defaults: {}
    }
};

// Template configurations
const templates = {
    'aktien-standard': {
        name: 'Aktien Standard',
        items: ['topnews1', 'aktientrends', 'watchlist']
    },
    'breaking-news': {
        name: 'Breaking News',
        items: ['bubble', 'floating', 'topnews1']
    },
    'premium': {
        name: 'Premium Paket',
        items: ['topnews1', 'topnews2', 'bubble', 'floating']
    },
    'basis': {
        name: 'Basis Paket',
        items: ['topnews1', 'artikel']
    },
    'standard': {
        name: 'Standard Paket',
        items: ['topnews1', 'topnews2', 'artikel', 'artikel2']
    },
    'kampagne': {
        name: 'Kampagne',
        items: ['topnews1', 'topnews2', 'topnews3', 'artikel', 'artikel2', 'artikel3', 'premiumboxstart', 'premiumbox', 'premiumbox2', 'socialshares', 'wallpaper', 'halfpagead']
    }
};

// Weekly template configuration
const weeklyTemplates = {
    monday: 'standard',
    tuesday: 'basis',
    wednesday: 'premium',
    thursday: 'standard',
    friday: 'kampagne',
    saturday: 'basis',
    sunday: 'basis'
};