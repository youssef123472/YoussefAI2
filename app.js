const chatBox = document.getElementById('chatBox');
const topAd = document.getElementById('topAd');


// إعلان دوري كل 5 دقايق
setInterval(() => {
topAd.style.display = 'block';
addMessage('📢 الإعلانات هي الوسيلة الوحيدة لدعم YoussefAI ❤️', 'bot');
}, 300000);


function addMessage(text, sender) {
const div = document.createElement('div');
div.className = `message ${sender}`;
div.textContent = text;
chatBox.appendChild(div);
chatBox.scrollTop = chatBox.scrollHeight;
}


function sendMessage() {
const input = document.getElementById('userInput');
const text = input.value.trim();
if (!text) return;


addMessage(text, 'user');
input.value = '';


fetch('http://localhost:3000/chat', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ message: text })
})
.then(res => res.json())
.then(data => addMessage(data.reply, 'bot'));
}