// Rabattcode Funktion für alle Packages mit Tracking
function applyDiscount(packageNumber) {
    const discountCode = document.getElementById(`discountCode${packageNumber}`).value.toUpperCase();
    const finalPriceElement = document.querySelector(`#packages .package-card:nth-child(${packageNumber}) .final-price`);
    
    // Deine spezifischen Rabattcodes
    const validCodes = {
        'KAMELA15': 15,
        'WELCOME10': 10,
        'STUDENT10': 10,
        'BREMEN10': 10,
        'ALBANIA10': 10
    };
    
    const originalPrices = {
        1: 300,
        2: 500, 
        3: 700
    };
    
    if (validCodes[discountCode]) {
        const discount = validCodes[discountCode];
        const originalPrice = originalPrices[packageNumber];
        const discountedPrice = originalPrice - (originalPrice * discount / 100);
        
        finalPriceElement.textContent = `€${discountedPrice}`;
        
        // Rabattcode speichern für späteren Kauf
        localStorage.setItem(`discountCode_package${packageNumber}`, discountCode);
        localStorage.setItem(`discountedPrice_package${packageNumber}`, discountedPrice);
        
        // Erfolgsmeldung in aktueller Sprache
        const successMessages = {
            'de': `Rabattcode erfolgreich! ${discount}% Rabatt angewendet. Neuer Preis: €${discountedPrice}`,
            'en': `Discount code successful! ${discount}% discount applied. New price: €${discountedPrice}`,
            'sq': `Kodi i zbritjes u aplikua me sukses! ${discount}% zbritje. Çmimi i ri: €${discountedPrice}`
        };
        
        alert(successMessages[currentLanguage]);
    } else {
        // Fehlermeldung in aktueller Sprache
        const errorMessages = {
            'de': 'Ungültiger Rabattcode! Verfügbare Codes: KAMELA15, WELCOME10, STUDENT10, BREMEN10, ALBANIA10',
            'en': 'Invalid discount code! Available codes: KAMELA15, WELCOME10, STUDENT10, BREMEN10, ALBANIA10',
            'sq': 'Kod i pavlefshëm i zbritjes! Kodet e disponueshme: KAMELA15, WELCOME10, STUDENT10, BREMEN10, ALBANIA10'
        };
        
        alert(errorMessages[currentLanguage]);
    }
}

// Package kaufen Funktion mit Rabattcode-Benachrichtigung
function buyPackage(packageNumber) {
    const finalPriceElement = document.querySelector(`#packages .package-card:nth-child(${packageNumber}) .final-price`);
    const finalPrice = finalPriceElement.textContent;
    
    const packageNames = {
        1: { 
            'de': "Sprachvisum Package", 
            'en': "Language Visa Package", 
            'sq': "Paketa e Vizës së Gjuhës" 
        },
        2: { 
            'de': "Studienvorbereitung Package", 
            'en': "Study Preparation Package", 
            'sq': "Paketa e Përgatitjes për Studime" 
        },
        3: { 
            'de': "Full Support Package", 
            'en': "Full Support Package", 
            'sq': "Paketa e Mbështetjes së Plotë" 
        }
    };
    
    const packageDescriptions = {
        1: {
            'de': "Perfekt für den Start mit Sprachschule in Bremen",
            'en': "Perfect for starting with language school in Bremen", 
            'sq': "E përsosur për fillimin me shkollë gjuhësore në Bremen"
        },
        2: {
            'de': "Ideal für direkten Studienstart mit C1 Zertifikat",
            'en': "Ideal for direct study start with C1 certificate",
            'sq': "Ideale për fillim të drejtpërdrejtë studimi me certifikatë C1"
        },
        3: {
            'de': "Komplettbetreuung vom Visum bis zur Anmeldung in Bremen",
            'en': "Complete support from visa to registration in Bremen",
            'sq': "Mbështetje e plotë nga viza deri te regjistrimi në Bremen"
        }
    };
    
    const paymentMessages = {
        'de': `\n\n💰 Zahlung: Nur auf Rechnung\n📧 Wir senden dir die Rechnung innerhalb von 24 Stunden per Email\n✅ Service startet nach Zahlungseingang`,
        'en': `\n\n💰 Payment: By invoice only\n📧 We will send you the invoice within 24 hours by email\n✅ Service starts after payment receipt`,
        'sq': `\n\n💰 Pagesa: Vetëm me faturë\n📧 Do t'ju dërgojmë faturën brenda 24 orësh me email\n✅ Shërbimi fillon pas pranimit të pagesës`
    };
    
    const confirmationMessages = {
        'de': `Wir kontaktieren dich innerhalb von 24 Stunden zur weiteren Abwicklung!`,
        'en': `We will contact you within 24 hours for further processing!`,
        'sq': `Do të ju kontaktojmë brenda 24 orësh për përpunim të mëtejshëm!`
    };
    
    // Rabattcode Information sammeln
    const usedDiscountCode = localStorage.getItem(`discountCode_package${packageNumber}`);
    const originalPrice = [300, 500, 700][packageNumber - 1];
    const discountedPrice = localStorage.getItem(`discountedPrice_package${packageNumber}`) || originalPrice;
    
    // Benachrichtigung an dich senden (simuliert)
    sendNotificationToAdmin(packageNumber, usedDiscountCode, originalPrice, discountedPrice);
    
    // Bestätigungsnachricht für Kunden
    let customerMessage = `Danke für dein Interesse am ${packageNames[packageNumber][currentLanguage]}! \n${packageDescriptions[packageNumber][currentLanguage]} \nPreis: ${finalPrice}`;
    
    if (usedDiscountCode) {
        const discountMessages = {
            'de': `\n✅ Angewendeter Rabattcode: ${usedDiscountCode}`,
            'en': `\n✅ Applied discount code: ${usedDiscountCode}`,
            'sq': `\n✅ Kodi i zbritjes i aplikuar: ${usedDiscountCode}`
        };
        customerMessage += discountMessages[currentLanguage];
    }
    
    customerMessage += paymentMessages[currentLanguage];
    customerMessage += `\n\n${confirmationMessages[currentLanguage]}`;
    
    alert(customerMessage);
    
    // Daten zurücksetzen
    localStorage.removeItem(`discountCode_package${packageNumber}`);
    localStorage.removeItem(`discountedPrice_package${packageNumber}`);
}

// Funktion zur Benachrichtigung des Admins (simuliert)
function sendNotificationToAdmin(packageNumber, discountCode, originalPrice, finalPrice) {
    const packageNames = ['Sprachvisum Package', 'Studienvorbereitung Package', 'Full Support Package'];
    const packageName = packageNames[packageNumber - 1];
    
    // Hier würde normalerweise eine Email oder API-Call hingehen
    // Für jetzt simulieren wir es mit console.log und alert für Demo
    
    console.log('🚨 NEUE BUCHUNG - ADMIN BENACHRICHTIGUNG 🚨');
    console.log(`📦 Package: ${packageName}`);
    console.log(`💰 Originalpreis: €${originalPrice}`);
    console.log(`💵 Endpreis: €${finalPrice}`);
    console.log(`🎫 Rabattcode: ${discountCode || 'Kein Rabattcode'}`);
    console.log(`👤 Provision für: ${getCommissionPerson(discountCode)}`);
    console.log('📧 Email-Benachrichtigung würde jetzt gesendet werden...');
    
    // Für die Demo: Zeige eine Admin-Benachrichtigung
    if (isAdminDemoMode()) {
        showAdminNotification(packageName, originalPrice, finalPrice, discountCode);
    }
    
    // In der echten Version: Hier würde die Email-Funktion aufgerufen werden
    // sendEmailToAdmin(packageName, originalPrice, finalPrice, discountCode);
}

// Funktion um Provision-Person basierend auf Rabattcode zu identifizieren
function getCommissionPerson(discountCode) {
    const commissionMap = {
        'KAMELA15': 'Kamela',
        'WELCOME10': 'Welcome Team', 
        'STUDENT10': 'Student Referral',
        'BREMEN10': 'Bremen Partner',
        'ALBANIA10': 'Albania Team'
    };
    
    return discountCode ? commissionMap[discountCode] || 'Unbekannt' : 'Keine Provision';
}

// Demo-Modus für Admin-Benachrichtigung
function isAdminDemoMode() {
    return true; // Für Demo-Zwecke immer true
}

// Admin Benachrichtigung anzeigen (nur für Demo)
function showAdminNotification(packageName, originalPrice, finalPrice, discountCode) {
    const adminMessage = `
🚨 NEUE PAKET-BUCHUNG 🚨

📦 Package: ${packageName}
💰 Originalpreis: €${originalPrice}
💵 Endpreis: €${finalPrice}
🎫 Rabattcode: ${discountCode || 'Kein Rabattcode'}
👤 Provision für: ${getCommissionPerson(discountCode)}

📧 In der Live-Version würdest du jetzt eine Email erhalten!
    `;
    
    // In einem echten System würde das nicht dem Kunden angezeigt werden
    // Aber für die Demo zeigen wir es im Console
    console.log(adminMessage);
    
    // Optional: Ein verstecktes Admin-Panel oder separate Logs
    logToAdminPanel(adminMessage);
}

// Log für Admin-Panel (simuliert)
function logToAdminPanel(message) {
    // Hier könnte man die Nachricht in eine Datenbank oder separate Datei schreiben
    const timestamp = new Date().toLocaleString('de-DE');
    const logEntry = `[${timestamp}] ${message.replace(/\n/g, ' | ')}`;
    
    // Für Demo: In localStorage speichern
    const existingLogs = JSON.parse(localStorage.getItem('adminBookingLogs') || '[]');
    existingLogs.unshift({
        timestamp: timestamp,
        package: message.match(/Package: (.*?)\n/)[1],
        originalPrice: message.match(/Originalpreis: €(.*?)\n/)[1],
        finalPrice: message.match(/Endpreis: €(.*?)\n/)[1],
        discountCode: message.match(/Rabattcode: (.*?)\n/)[1],
        commissionPerson: message.match(/Provision für: (.*?)\n/)[1]
    });
    
    // Nur die letzten 50 Einträge behalten
    if (existingLogs.length > 50) {
        existingLogs.splice(50);
    }
    
    localStorage.setItem('adminBookingLogs', JSON.stringify(existingLogs));
    console.log('📊 Buchung wurde im Admin-Log gespeichert:', logEntry);
}

// Scroll zu Packages
function scrollToPackages() {
    document.getElementById('packages').scrollIntoView({
        behavior: 'smooth'
    });
}

// Erweiterte Initialisierung mit Admin-Features
document.addEventListener('DOMContentLoaded', function() {
    console.log('Albanian Students Bremen - Mit Rabattcode-Tracking geladen!');
    
    // Standardsprache ist Deutsch
    changeLanguage('de');
    
    // Admin-Log initialisieren
    if (!localStorage.getItem('adminBookingLogs')) {
        localStorage.setItem('adminBookingLogs', JSON.stringify([]));
    }
    
    // Versteckten Admin-Link für Demo hinzufügen
    addAdminDemoLink();
});

// Versteckten Admin-Link für Demo hinzufügen
function addAdminDemoLink() {
    const adminLink = document.createElement('a');
    adminLink.href = 'javascript:void(0)';
    adminLink.innerHTML = '🔍 Admin View';
    adminLink.style.position = 'fixed';
    adminLink.style.bottom = '10px';
    adminLink.style.right = '10px';
    adminLink.style.background = '#333';
    adminLink.style.color = 'white';
    adminLink.style.padding = '5px 10px';
    adminLink.style.borderRadius = '5px';
    adminLink.style.fontSize = '12px';
    adminLink.style.zIndex = '1000';
    adminLink.style.cursor = 'pointer';
    adminLink.onclick = showAdminPanel;
    
    document.body.appendChild(adminLink);
}

// Admin Panel für Demo anzeigen
function showAdminPanel() {
    const logs = JSON.parse(localStorage.getItem('adminBookingLogs') || '[]');
    
    let logContent = '📊 ADMIN BOOKING LOGS:\n\n';
    
    if (logs.length === 0) {
        logContent += 'Noch keine Buchungen vorhanden.\nTeste eine Buchung um die Benachrichtigung zu sehen!';
    } else {
        logs.forEach(log => {
            logContent += `🕒 ${log.timestamp}\n`;
            logContent += `📦 ${log.package}\n`;
            logContent += `💰 €${log.originalPrice} → €${log.finalPrice}\n`;
            logContent += `🎫 Code: ${log.discountCode}\n`;
            logContent += `👤 Provision: ${log.commissionPerson}\n`;
            logContent += '─'.repeat(30) + '\n';
        });
    }
    
    alert(logContent);
}