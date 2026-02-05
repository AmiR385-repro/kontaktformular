document.getElementById('contactForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    const responseMessage = document.getElementById('responseMessage');
    
    // Formulardaten sammeln
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        company: document.getElementById('company').value,
        message: document.getElementById('message').value,
        timestamp: new Date().toISOString()
    };
    
    const webhookUrl = document.getElementById('webhook').value;
    
    // Button deaktivieren und Loading-Status anzeigen
    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline';
    responseMessage.style.display = 'none';
    
    try {
        // Daten an Webhook senden
        const response = await fetch(webhookUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });
        
        // Response-Text für Debugging
        let responseText = '';
        try {
            responseText = await response.text();
        } catch (e) {
            responseText = 'Keine Antwort verfügbar';
        }
        
        if (response.ok) {
            // Erfolg
            showMessage('success', '✓ Ihre Kontaktanfrage wurde erfolgreich gesendet!');
            document.getElementById('contactForm').reset();
        } else {
            // Server-Fehler
            showMessage('error', `✗ Fehler beim Senden (Status: ${response.status}). Bitte überprüfen Sie die Webhook-Adresse.`);
        }
        
    } catch (error) {
        // Netzwerk-Fehler
        showMessage('error', `✗ Fehler beim Senden: ${error.message}. Bitte überprüfen Sie die Webhook-Adresse und Ihre Internetverbindung.`);
        console.error('Fehler:', error);
    } finally {
        // Button wieder aktivieren
        submitBtn.disabled = false;
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
    }
});

function showMessage(type, text) {
    const responseMessage = document.getElementById('responseMessage');
    responseMessage.className = `message ${type}`;
    responseMessage.textContent = text;
    responseMessage.style.display = 'block';
    
    // Nach 5 Sekunden ausblenden
    setTimeout(() => {
        responseMessage.style.display = 'none';
    }, 5000);
}

