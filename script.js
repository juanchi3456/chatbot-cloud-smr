const chatContainer = document.getElementById('chat-container');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

// 1. EVENTOS: Escuchar teclado y clic
sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') sendMessage();
});

function sendMessage() {
    const text = userInput.value.trim();
    if (text === "") return;

    // Pintar mensaje del usuario
    appendMessage(text, 'user-message');
    userInput.value = '';

    // Llamar a la API
    getBotResponse(text);
}

function appendMessage(text, className) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', className);
    messageDiv.innerText = text;
    chatContainer.appendChild(messageDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

// 2. CONEXIÓN EXACTA CON LOS DATOS DE TU IMAGEN
async function getBotResponse(userText) {
    
    // Codificamos el texto para que pueda ir en la URL (ej: los espacios se convierten en %20)
    const encodedText = encodeURIComponent(userText);
    
    // Usamos la URL que sale en tu captura para la petición GET
    const url = `https://free-chatgpt-api.p.rapidapi.com/chat-completion-one?prompt=${encodedText}`;

    const options = {
        method: 'GET', // En tu captura dice GET, así que no usamos body
        headers: {
            'x-rapidapi-key': '186169cdfdmsh642feeb49089334p1d230fjsn32afd2bffca8', // Tu clave de la imagen
            'x-rapidapi-host': 'free-chatgpt-api.p.rapidapi.com'
        }
    };

    try {
        const response = await fetch(url, options);
        const result = await response.json();
        
        // IMPORTANTE:
        // Como no veo la respuesta JSON en la foto, he puesto las opciones más comunes.
        // Si sale "undefined", abre la consola del navegador (F12) para ver la estructura real.
        console.log("Respuesta de la API:", result); 

        // Intentamos sacar el texto de varias formas posibles
        const botReply = result.response || result.message || result.content || "No entendí la respuesta de la API";
        
        appendMessage(botReply, 'bot-message');

    } catch (error) {
        console.error(error);
        appendMessage("Error: Algo falló en la conexión.", 'bot-message');
    }
}