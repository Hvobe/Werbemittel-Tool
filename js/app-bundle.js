// Global variables
let currentArticle = null;
let currentLoadedDate = null;

// Daily Werbemittel configuration
const dailyWerbemittel = [
    { kunde: '', werbemittel: '25% Android+IOS App TG 3', preis: '', kanal: 'App' },
    { kunde: '', werbemittel: '25% Android+IOS App TG 4', preis: '', kanal: 'App' },
    { kunde: '', werbemittel: 'Watchlist-Teaser Android-IOS', preis: '', kanal: 'App' },
    { kunde: '', werbemittel: 'FloatingBanner', preis: '', kanal: 'App' },
    { kunde: '', werbemittel: '25% Android+IOS App inkl. Ret.', preis: '', kanal: 'App' },
    { kunde: '', werbemittel: '25% Android+IOS App inkl. Ret.', preis: '', kanal: 'App' },
    { kunde: '', werbemittel: 'Huawei-App', preis: '', kanal: 'App' },
    { kunde: '', werbemittel: 'Browser-Push', preis: '', kanal: 'App' },
    { kunde: '', werbemittel: 'BN-Newsletter', preis: '', kanal: 'App' },
    { kunde: '', werbemittel: 'Aktientrends', preis: '', kanal: 'App' },
    { kunde: '', werbemittel: 'Performance Teaser', preis: '', kanal: 'App' },
    { kunde: '', werbemittel: 'Navigations Bubble', preis: '', kanal: 'App' },
    { kunde: '', werbemittel: 'TopNews App Position 1', preis: '', kanal: 'App' },
    { kunde: '', werbemittel: 'TopNews App Position 2', preis: '', kanal: 'App' },
    { kunde: '', werbemittel: 'Ticker Portal', preis: '', kanal: 'App' },
    { kunde: '', werbemittel: 'Diskussionsteaser', preis: '', kanal: 'App' },
    { kunde: '', werbemittel: 'SearchAd App (Anzeige in der Suchfunktion)', preis: '', kanal: 'App' }
];

// ISIN Validation
function validateISIN(input) {
    const value = input.value.trim();
    const errorElement = document.getElementById('isinError');
    
    if (value === '') {
        input.style.borderColor = '#d32f2f';
        errorElement.style.display = 'none';
        return false;
    }
    
    // ISIN format: 2 letters + 10 alphanumeric characters
    const isinRegex = /^[A-Z]{2}[A-Z0-9]{10}$/;
    
    if (isinRegex.test(value)) {
        input.style.borderColor = '#4caf50';
        errorElement.style.display = 'none';
        return true;
    } else {
        input.style.borderColor = '#d32f2f';
        errorElement.style.display = 'block';
        return false;
    }
}

// Page Navigation
function switchPage(page) {
    // Update tabs
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Add active class to clicked tab
    const activeTab = document.querySelector(`[onclick*="${page}"]`);
    if (activeTab) {
        activeTab.classList.add('active');
    }
    
    // Show/hide pages
    document.querySelectorAll('.page').forEach(p => {
        p.classList.remove('active');
    });
    
    if (page === 'news') {
        document.getElementById('newsPage').classList.add('active');
    } else if (page === 'reporting') {
        document.getElementById('reportingPage').classList.add('active');
        // Always load year data when switching to reporting
        try {
            loadYear();
        } catch (error) {
            console.error('Error loading reporting data:', error);
        }
    }
}

// Modal Functions
function openWerbemittelModal(title, isin, wkn, company) {
    currentArticle = { title, isin, wkn, company };
    
    // Pre-fill form with article data
    setTimeout(() => {
        const titleInput = document.getElementById('titel');
        const wertpapierInput = document.getElementById('wertpapier');
        const isinConfirmInput = document.getElementById('isinConfirm');
        
        if (titleInput) titleInput.value = title;
        if (wertpapierInput) wertpapierInput.value = isin;
        if (isinConfirmInput) {
            isinConfirmInput.value = isin;
            validateISIN(isinConfirmInput);
        }
    }, 100);
    
    const modal = document.getElementById('werbemittelModal');
    if (modal) modal.style.display = 'block';
}

function closeWerbemittelModal() {
    const modal = document.getElementById('werbemittelModal');
    if (modal) modal.style.display = 'none';
}

// Template Loading
function loadTemplate(templateName) {
    if (!templateName) return;
    
    // Deselect all
    deselectAll();
    
    // Select template items
    const template = templates[templateName];
    if (template && template.items) {
        template.items.forEach(item => {
            const checkbox = document.getElementById(item);
            if (checkbox) {
                checkbox.checked = true;
            }
        });
    }
    
    updateForm();
}

// Selection Functions
function selectAll() {
    const checkboxes = document.querySelectorAll('.werbemittel-item input[type="checkbox"]');
    checkboxes.forEach(cb => cb.checked = true);
    updateForm();
}

function deselectAll() {
    const checkboxes = document.querySelectorAll('.werbemittel-item input[type="checkbox"]');
    checkboxes.forEach(cb => cb.checked = false);
    updateForm();
}

// Form Update Function
function updateForm() {
    const selectedItems = getSelectedItems();
    const count = selectedItems.length;
    
    // Update count
    const countElement = document.getElementById('selectedCount');
    if (countElement) countElement.textContent = count;
    
    // Show/hide form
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

// Get Selected Items
function getSelectedItems() {
    const checkboxes = document.querySelectorAll('.werbemittel-item input[type="checkbox"]:checked');
    return Array.from(checkboxes).map(cb => cb.value);
}

// Update Specific Settings
function updateSpecificSettings(selectedItems) {
    const container = document.getElementById('specificFormContent');
    const specificSection = document.getElementById('specificSettings');
    
    if (!container || !specificSection) return;
    
    container.innerHTML = '';
    
    // Check if we need specific settings
    const needsPosition = selectedItems.some(item => item.includes('topnews'));
    const needsImage = selectedItems.some(item => 
        ['topnews', 'bubble', 'timeline'].some(type => item.includes(type))
    );
    const needsSpecial = selectedItems.includes('bubble') || selectedItems.includes('floating');
    
    if (needsPosition || needsImage || needsSpecial) {
        specificSection.style.display = 'block';
        
        let html = '<div class="form-grid">';
        
        if (needsPosition) {
            html += `
                <div class="form-group">
                    <label for="position">Position</label>
                    <select id="position">
                        <option value="1">Position 1</option>
                        <option value="2">Position 2</option>
                        <option value="3">Position 3</option>
                        <option value="4">Position 4</option>
                        <option value="5">Position 5</option>
                    </select>
                </div>
            `;
        }
        
        if (needsImage) {
            html += `
                <div class="form-group">
                    <label for="bildUrl">Bild-URL</label>
                    <input type="url" id="bildUrl" placeholder="https://media.boersennews.de/...">
                </div>
            `;
        }
        
        if (selectedItems.includes('bubble')) {
            html += `
                <div class="form-group">
                    <label for="bubbleName">Bubble Name anzeigen</label>
                    <select id="bubbleName">
                        <option value="ja">Ja</option>
                        <option value="nein">Nein</option>
                    </select>
                </div>
            `;
        }
        
        html += '</div>';
        container.innerHTML = html;
    } else {
        specificSection.style.display = 'none';
    }
}

// Update Preview
function updatePreview(selectedItems) {
    const previewContent = document.getElementById('previewContent');
    if (!previewContent) return;
    
    let html = '';
    
    selectedItems.forEach(item => {
        const config = werbemittelConfig[item];
        if (config) {
            html += `
                <div class="preview-item">
                    <h4>${config.name}</h4>
                    <div class="preview-details">
                        ${config.defaults && config.defaults.zeitraum ? 
                            `<p>Zeitraum: ${config.defaults.zeitraum}</p>` : ''}
                        ${config.defaults && config.defaults.position ? 
                            `<p>Position: ${config.defaults.position}</p>` : ''}
                    </div>
                </div>
            `;
        }
    });
    
    previewContent.innerHTML = html;
}

// Save Werbemittel
function saveWerbemittel() {
    const selectedItems = getSelectedItems();
    
    if (selectedItems.length === 0) {
        alert('Bitte wählen Sie mindestens ein Werbemittel aus.');
        return;
    }
    
    // Collect form data
    const formData = {
        artikel: currentArticle,
        selectedWerbemittel: selectedItems,
        grunddaten: {
            titel: document.getElementById('titel')?.value,
            text: document.getElementById('text')?.value,
            wertpapier: document.getElementById('wertpapier')?.value,
            zielUrl: document.getElementById('zielUrl')?.value,
            zeitraum: document.getElementById('zeitraum')?.value
        },
        spezifisch: {}
    };
    
    // Collect specific settings if they exist
    const position = document.getElementById('position');
    if (position) formData.spezifisch.position = position.value;
    
    const bildUrl = document.getElementById('bildUrl');
    if (bildUrl) formData.spezifisch.bildUrl = bildUrl.value;
    
    console.log('Saving Werbemittel:', formData);
    
    // Here you would normally send this to a backend
    alert('Werbemittel erfolgreich gespeichert!');
    closeWerbemittelModal();
}

// Reporting Functions
function loadYear(append = false) {
    const yearSelect = document.getElementById('yearSelect');
    const tbody = document.getElementById('reportingTableBody');
    
    if (!yearSelect || !tbody) {
        console.error('Year select or table body not found');
        return;
    }
    
    const year = parseInt(yearSelect.value);
    
    if (!append) {
        tbody.innerHTML = '';
        currentLoadedDate = null;
    }
    
    // Start from today or continue from last loaded date
    const today = new Date();
    let startDate;
    
    if (currentLoadedDate) {
        startDate = new Date(currentLoadedDate);
        startDate.setDate(startDate.getDate() + 1);
    } else {
        startDate = new Date(year, today.getMonth(), today.getDate());
        // If we're looking at a past year, start from January
        if (year < today.getFullYear()) {
            startDate = new Date(year, 0, 1);
        }
    }
    
    // Load only 30 days at a time
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + 30);
    
    // Don't exceed year end
    const yearEnd = new Date(year, 11, 31);
    if (endDate > yearEnd) {
        endDate.setTime(yearEnd.getTime());
    }
    
    let currentDate = new Date(startDate);
    const weekdays = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
    
    while (currentDate <= endDate) {
        const dateStr = currentDate.toLocaleDateString('de-DE');
        const weekday = weekdays[currentDate.getDay()];
        
        // Add day header row
        const dayRow = tbody.insertRow();
        dayRow.className = 'calendar-day-row';
        const isToday = currentDate.toDateString() === today.toDateString();
        dayRow.innerHTML = `
            <td colspan="23" style="font-weight: bold; background-color: ${isToday ? '#ffeaa7' : '#e9ecef'};">
                ${dateStr} ${weekday} ${isToday ? ' - HEUTE' : ''}
            </td>
        `;
        
        // Add data attribute for filtering
        dayRow.setAttribute('data-month', currentDate.getMonth() + 1);
        dayRow.setAttribute('data-date', currentDate.toISOString());
        
        // Add werbemittel rows for this day
        let rowNum = 1;
        dailyWerbemittel.forEach((item, index) => {
            const row = tbody.insertRow();
            row.innerHTML = generateReportingRow(currentDate, item, rowNum++);
            row.setAttribute('data-month', currentDate.getMonth() + 1);
        });
        
        currentDate.setDate(currentDate.getDate() + 1);
    }
    
    currentLoadedDate = endDate;
    
    // Show "Load More" button if not at year end
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.style.display = endDate < yearEnd ? 'block' : 'none';
    }
}

// Generate Reporting Row
function generateReportingRow(date, item, rowNum) {
    const dateStr = date.toLocaleDateString('de-DE');
    const isActive = false; // Start with all inactive
    
    // Color based on channel
    let kanalColor = '';
    if (item.kanal === 'Push') kanalColor = 'background-color: #e3f2fd;';
    else if (item.kanal === 'Web') kanalColor = 'background-color: #e8f5e9;';
    
    return `
        <td>${rowNum}</td>
        <td>${dateStr}</td>
        <td>${rowNum}</td>
        <td class="editable" contenteditable="true">17:00</td>
        <td class="editable" contenteditable="true">${item.kunde}</td>
        <td class="editable" contenteditable="true">${item.preis}</td>
        <td class="editable" contenteditable="true">${item.kunde ? '1' : ''}</td>
        <td class="editable" contenteditable="true">${item.kunde === 'Bullvestor' ? 'A' : ''}</td>
        <td class="editable" contenteditable="true">${isActive ? 'Ja' : ''}</td>
        <td style="${kanalColor}">${item.kanal}</td>
        <td class="editable" contenteditable="true">${item.kanal}</td>
        <td class="editable" contenteditable="true">${rowNum <= 4 ? '1' : ''}</td>
        <td class="editable" contenteditable="true">-</td>
        <td><a href="#" onclick="openWerbemittelFromReporting('${item.werbemittel}', '${dateStr}'); return false;" style="color: #007bff; text-decoration: none;">${item.werbemittel}</a></td>
        <td class="editable" contenteditable="true">-</td>
        <td class="editable" contenteditable="true">-</td>
        <td class="editable" contenteditable="true">-</td>
        <td style="text-align: center;">
            <span style="color: ${isActive ? '#28a745' : '#dc3545'};">${isActive ? 'Aktiv' : 'Inaktiv'}</span>
        </td>
        <td class="editable" contenteditable="true">System</td>
        <td class="editable" contenteditable="true">-</td>
        <td class="editable" contenteditable="true">-</td>
        <td class="editable" contenteditable="true">-</td>
        <td style="text-align: center;">
            <input type="checkbox" class="werbemittel-checkbox" 
                   ${isActive ? 'checked' : ''} 
                   data-date="${dateStr}" 
                   data-werbemittel="${item.werbemittel}"
                   onchange="updateRowStatus(this)">
        </td>
    `;
}

// Filter by Month
function filterByMonth() {
    const monthSelect = document.getElementById('monthSelect');
    const tbody = document.getElementById('reportingTableBody');
    
    if (!monthSelect || !tbody) return;
    
    const selectedMonth = monthSelect.value;
    const rows = tbody.querySelectorAll('tr');
    
    rows.forEach(row => {
        const rowMonth = row.getAttribute('data-month');
        if (selectedMonth === '' || rowMonth === selectedMonth) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

// Apply Weekly Templates
function applyWeeklyTemplates() {
    // Diese Funktion ist für das aktuelle Layout deaktiviert
    console.log('Wochenvorlagen-Funktion ist für das aktuelle Layout nicht verfügbar.');
}

// Apply Template to Row
function applyTemplateToRow(row, templateName) {
    // First uncheck all checkboxes in the row
    const checkboxes = row.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(cb => cb.checked = false);
    
    // Then check the ones in the template
    const templateItems = {
        'basis': ['topnews1', 'artikel'],
        'standard': ['topnews1', 'topnews2', 'artikel', 'artikel2'],
        'premium': ['topnews1', 'topnews2', 'topnews3', 'artikel', 'artikel2', 'artikel3', 'premiumboxstart'],
        'kampagne': ['topnews1', 'topnews2', 'topnews3', 'artikel', 'artikel2', 'artikel3', 
                     'premiumboxstart', 'premiumbox', 'premiumbox2', 'socialshares', 'wallpaper', 'halfpagead']
    };
    
    const items = templateItems[templateName] || [];
    items.forEach(item => {
        const checkbox = row.querySelector(`input[data-type="${item}"]`);
        if (checkbox) {
            checkbox.checked = true;
        }
    });
}

// Update Row Status
function updateRowStatus(checkbox) {
    const row = checkbox.closest('tr');
    const statusCell = row.cells[17]; // Status column
    const statusSpan = statusCell.querySelector('span');
    
    if (checkbox.checked) {
        statusSpan.textContent = 'Aktiv';
        statusSpan.style.color = '#28a745';
    } else {
        statusSpan.textContent = 'Inaktiv';
        statusSpan.style.color = '#dc3545';
    }
}

// Export Report
function exportReport() {
    const tbody = document.getElementById('reportingTableBody');
    if (!tbody) return;
    
    let csv = 'T,Datum,T,Zeit,Kunde,Preis,FC,Wert,BaFin,Kanal,Verteiler,Blöcke,HC-Block,Werbemittel,ISIN,Unternehmen,Titel,Status,Eingetragen,Angebot,Rechnung,Zahlung,Aktiv\n';
    
    const rows = tbody.querySelectorAll('tr');
    
    rows.forEach(row => {
        if (!row.classList.contains('calendar-day-row')) {
            let rowData = [];
            
            // Get all cell values
            for (let i = 0; i < row.cells.length; i++) {
                const cell = row.cells[i];
                const checkbox = cell.querySelector('input[type="checkbox"]');
                const link = cell.querySelector('a');
                
                if (checkbox) {
                    rowData.push(checkbox.checked ? 'Ja' : 'Nein');
                } else if (link) {
                    rowData.push(link.textContent.trim());
                } else {
                    rowData.push(cell.textContent.trim().replace(/,/g, ';'));
                }
            }
            
            csv += rowData.join(',') + '\n';
        }
    });
    
    // Download CSV
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `werbemittel_report_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Load More Days
function loadMoreDays() {
    loadYear(true);
}

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    // Prevent browser navigation warning for contenteditable
    window.onbeforeunload = null;
    
    // Modal close on outside click
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('werbemittelModal');
        if (event.target === modal) {
            closeWerbemittelModal();
        }
    });
    
    // Search functionality for news table
    const searchInput = document.querySelector('#newsPage .search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchValue = this.value.toLowerCase();
            const tableRows = document.querySelectorAll('#newsTable tbody tr');
            
            tableRows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(searchValue) ? '' : 'none';
            });
        });
    }
});