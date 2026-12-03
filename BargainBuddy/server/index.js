import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
const app=express(); app.use(cors()); app.use(express.json({limit:'1mb'}));
const port=process.env.PORT||4000;
const langs=['Tamil','English','Malayalam','Hindi','Telugu'];
const strategies=['Friendly','Smart','Budget','Persistent','Bulk','Final offer','Walk-away'];
const templates={
 Tamil:[t=>`அண்ணா, ${t} ரூபாய்னா எனக்கும் உங்களுக்கும் நல்ல deal. கொஞ்சம் பார்த்து சொல்லுங்க.`,t=>`சரி அண்ணா, விலையைப் புரிஞ்சுக்கிட்டேன். ${t} ரூபாய்க்கு முடிச்சிடலாமா?`,t=>`நான் வாங்கத் தயாரா இருக்கேன். ${t} ரூபாய் எனக்கு சரியாக இருக்கும்; கொஞ்சம் உதவி பண்ணுங்க.`,t=>`உங்க விலையை கேட்டேன் அண்ணா. இன்னும் கொஞ்சம் குறைச்சா இப்பவே முடிவு பண்ணிடலாம்.`,t=>`இரண்டு எடுத்தா இன்னும் நல்ல விலை தர முடியுமா? ${t} ரூபாய்க்கு பார்க்கலாமா?`,t=>`என்னோட கடைசி முயற்சி ${t} ரூபாய். இதுக்கு ஒத்துக்கிட்டா வாங்கிக்கிறேன்.`,t=>`இந்த விலை எனக்கு கொஞ்சம் அதிகம் அண்ணா. ${t} ரூபாய்க்கு முடியலன்னா வேற இடத்திலும் பார்க்க வேண்டியிருக்கும்.`],
 English:[t=>`I appreciate it. Could we settle at ₹${t} and make this an easy deal?`,t=>`I understand your price. Looking at my budget, ₹${t} is the number that works for me.`,t=>`I'm ready to buy today if you can make it ₹${t}. Would that work?`,t=>`Thanks for considering it. Is there a little more room to move toward ₹${t}?`,t=>`If I take two, could you offer ₹${t} each?`,t=>`My best offer is ₹${t}. If that works, I'll make the decision now.`,t=>`That's above what I can spend. I may need to check another shop unless ₹${t} is possible.`],
 Malayalam:[t=>`₹${t} രൂപയ്ക്ക് തന്നാൽ നമുക്ക് നല്ലൊരു ഡീൽ ആക്കാം.`,t=>`നിങ്ങളുടെ വില മനസ്സിലായി. എനിക്ക് ₹${t} ആണ് പറ്റുക.`,t=>`ഇപ്പോൾ തന്നെ വാങ്ങാം, ₹${t} ആക്കാമോ?`,t=>`കുറച്ച് കൂടി കുറയ്ക്കാൻ പറ്റുമോ? ₹${t} നോക്കാമോ?`,t=>`രണ്ട് എടുത്താൽ ₹${t} വീതം തരാമോ?`,t=>`എന്റെ അവസാന ഓഫർ ₹${t} ആണ്.`,t=>`ഈ വില എനിക്ക് കൂടുതലാണ്. ₹${t} ആണെങ്കിൽ വാങ്ങാം.`],
 Hindi:[t=>`भाई साहब, ₹${t} में कर दीजिए, दोनों के लिए अच्छी डील होगी।`,t=>`आपकी बात समझ गया। मेरे बजट के हिसाब से ₹${t} सही रहेगा।`,t=>`मैं अभी खरीदने को तैयार हूँ, ₹${t} कर देंगे?`,t=>`थोड़ा और कम हो सकता है? ₹${t} तक देखिए।`,t=>`अगर दो लूँ तो ₹${t} प्रति पीस मिल सकता है?`,t=>`मेरा आख़िरी ऑफर ₹${t} है।`,t=>`यह मेरे बजट से बाहर है। ₹${t} हो सके तो बताइए।`],
 Telugu:[t=>`అన్నా, ₹${t}కి ఇస్తే ఇద్దరికీ మంచి డీల్ అవుతుంది.`,t=>`మీ ధర అర్థమైంది. నా బడ్జెట్ ప్రకారం ₹${t} సరిపోతుంది.`,t=>`ఇప్పుడే తీసుకుంటాను, ₹${t}కి ఇస్తారా?`,t=>`ఇంకొంచెం తగ్గించగలరా? ₹${t}కి చూడండి.`,t=>`రెండు తీసుకుంటే ఒక్కటి ₹${t}కి ఇస్తారా?`,t=>`నా చివరి ఆఫర్ ₹${t}.`,t=>`ఈ ధర నా బడ్జెట్‌కి ఎక్కువ. ₹${t} అయితే తీసుకుంటాను.`]
};
const extractPrice=(s)=>{if(!s)return null; const clean=String(s).replace(/,/g,''); const m=clean.match(/(?:₹|rs\.?\s*|rupees?\s*)?([0-9]{2,7})(?:\s*(?:ரூபாய்|ரூபா|ரூ|rupees?|rs\.?))?/i); return m?Number(m[1]):null;};
app.get('/api/health',(_,res)=>res.json({ok:true,service:'BargainBuddy API'}));
app.post('/api/negotiate',async(req,res)=>{
 const {product,askingPrice,targetPrice,discount=30,style='Medium',language='English',sellerSaid='',history=[]}=req.body||{};
 const ask=Number(askingPrice); if(!product||!Number.isFinite(ask)||ask<=0)return res.status(400).json({error:'Product and a valid asking price are required.'});
 const sellerPrice=extractPrice(sellerSaid); const previous=Number(req.body.currentSellerPrice)||null;
 const desired=Number(targetPrice)>0?Number(targetPrice):Math.round(ask*(1-Math.min(80,Math.max(0,Number(discount)))/100));
 const strategyIndex=history.length%strategies.length; const strategy=strategies[strategyIndex];
 const latestSeller=sellerPrice??previous;
 const nextTarget=latestSeller!==null?Math.min(desired,Math.max(1,Math.round(latestSeller- Math.max(10, (latestSeller-desired)*.35)))):desired;
 const belowTarget= sellerPrice!==null && sellerPrice<=desired;
 if(process.env.OPENAI_API_KEY){
  try{const r=await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':`Bearer ${process.env.OPENAI_API_KEY}`},body:JSON.stringify({model:process.env.OPENAI_MODEL||'gpt-4o-mini',temperature:1,messages:[{role:'system',content:`You are BargainBuddy, a natural Indian local-market bargaining assistant. Reply in ${language}. Use conversational local phrasing. Strategy for this turn: ${strategy}. Do not repeat any recent AI sentence or phrasing. Understand the seller's latest offer accurately. If seller offer is at or below buyer target, congratulate the buyer and recommend considering acceptance; do not bargain for a higher price. Never confuse buyer target with seller offer. Never claim a deal is accepted. Do not invent market facts. Keep it to 1-2 spoken sentences. Return only the reply.`},{role:'user',content:JSON.stringify({product,askingPrice:ask,buyerTarget:desired,sellerLatestOffer:sellerPrice,previousSellerOffer:previous,sellerSaid,history:history.slice(-8)})}]})});const d=await r.json();const reply=d.choices?.[0]?.message?.content?.trim();if(reply)return res.json({reply,targetPrice:desired,sellerPrice:sellerPrice??previous,strategy,dealSuggestion:belowTarget?'Seller offer is at or below your target. Consider accepting.':'Review the counter-offer.',source:'ai'});
  }catch(e){console.error('AI request failed:',e.message)}
 }
 const list=templates[langs.includes(language)?language:'English'];
 let reply;
 if(belowTarget){const good={Tamil:`அருமை! Seller ${sellerPrice} ரூபாய் சொல்கிறார். இது உங்கள் ${desired} ரூபாய் target-ஐ விடக் குறைவு. இந்த விலையை ஏற்க விரும்புகிறீர்களா?`,English:`Good news: the seller offered ₹${sellerPrice}, which is below your ₹${desired} target. Would you like to accept it?`,Malayalam:`നല്ല കാര്യം! വിൽപ്പനക്കാരൻ ₹${sellerPrice} പറഞ്ഞു. ഇത് നിങ്ങളുടെ ലക്ഷ്യമായ ₹${desired} നേക്കാൾ കുറവാണ്. സ്വീകരിക്കണോ?`,Hindi:`अच्छी बात है! विक्रेता ने ₹${sellerPrice} कहा है, जो आपके ₹${desired} लक्ष्य से कम है। क्या आप इसे स्वीकार करना चाहेंगे?`,Telugu:`మంచి విషయం! అమ్మకందారు ₹${sellerPrice} చెప్పారు. ఇది మీ ₹${desired} లక్ష్యంకంటే తక్కువ. అంగీకరిస్తారా?`};reply=good[language]||good.English;
 }else{reply=list[strategyIndex](nextTarget);}
 res.json({reply,targetPrice:desired,sellerPrice:sellerPrice??previous,strategy,dealSuggestion:belowTarget?'Seller offer is at or below your target. Consider accepting.':'Counter-offer suggested.',source:'fallback'});
});
app.listen(port,()=>console.log(`BargainBuddy API listening on http://localhost:${port}`));
