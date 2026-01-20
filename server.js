const express = require('express');
const fs = require('fs');
const cors = require('cors');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));


const app = express();
app.use(cors());
app.use(express.json());


function isQuestion(text) {
return text.includes('مين') || text.includes('ايه') || text.includes('ما هو') || text.includes('؟');
}


async function searchWiki(query) {
const url = `https://ar.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(query)}`;
try {
const res = await fetch(url);
const data = await res.json();
return data.extract || 'ملقتش نتيجة واضحة، حاول تصيغ السؤال بطريقة تانية.';
} catch {
return 'حصل خطأ أثناء البحث.';
}
}


app.post('/chat', async (req, res) => {
const userMsg = req.body.message;
let reply = '';


if (isQuestion(userMsg)) {
reply = await searchWiki(userMsg);
} else {
reply = `تمام فهمتك 👌 خليني أشرحلك ببساطة:
${userMsg}`;
}


const data = JSON.parse(fs.readFileSync('chats.json', 'utf8'));
data.push({ user: userMsg, bot: reply, time: Date.now() });
fs.writeFileSync('chats.json', JSON.stringify(data, null, 2));


res.json({ reply });
});


app.listen(3000, () => console.log('YoussefAI Free AI Running 🚀'));