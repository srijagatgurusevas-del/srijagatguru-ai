ஸ்ரீ ஜெகத்குரு ஏஐ – V1.0.1 (AI Backend இணைப்பு)

இந்தப் பதிப்பில்:
- AI-யிடம் கேளுங்கள்: Gemini API வழியாக உண்மையான தமிழ் பதில்.
- குரல் உள்ளீடு/குரல் பதில்: உலாவி ஆதரவு இருந்தால்.
- செய்தி எழுதுதல், மொழிபெயர்ப்பு, மோசடி செய்தி ஆய்வு: AI Function வழியாக.
- தமிழ்ப் பாடல்: அசல் வரிகளை மாற்றாமல் பாடல் பிரிப்பு மற்றும் எளிய பொருள்.
- மருத்துவ அறிக்கை AI இன்னும் இணைக்கப்படவில்லை. தனிப்பட்ட அறிக்கைகளை இப்போது பதிவேற்ற வேண்டாம்.

பாதுகாப்பு:
- Gemini API Key browser code-ல் இல்லை.
- Key Netlify Environment Variable GEMINI_API_KEY-இல் இருக்க வேண்டும்.
- API Key-ஐ யாரிடமும் பகிர வேண்டாம்.

Deploy:
இந்த ZIP-ஐ Netlify Drop-ல் வெறுமனே இழுத்துவிடுவது போதாது; Netlify Functions-க்கு build/deploy செயல்முறை தேவை.
GitHub repository-யில் இந்த ZIP-ஐ extract செய்து உள்ளடக்கங்களை upload செய்து, Netlify-யில் அந்த repository-ஐ Import செய்து deploy செய்ய வேண்டும்.
Build command: காலியாக விடலாம்.
Publish directory: .
Functions directory: netlify/functions

Netlify-யில் GEMINI_API_KEY Environment Variable Production context-க்கு அமைக்கப்பட்டிருக்க வேண்டும்.
Environment Variable சேர்த்த பின் புதிய deploy செய்ய வேண்டும்.

சோதனை:
Deploy முடிந்ததும் இணையதளத்தில் AI-யிடம் கேளுங்கள் பகுதியில் “வணக்கம், நீங்கள் யார்?” என்று கேட்டு பதிலைச் சரிபார்க்கவும்.

வரம்புகள்:
இது ஆரம்பச் சோதனை பதிப்பு. Public launch-க்கு முன் abuse protection, rate limits, privacy notice, usage/cost controls, monitoring ஆகியவை சேர்க்கப்பட வேண்டும்.
Gemini model கிடைப்புத் தன்மை அல்லது API quota காரணமாக பதில் தோல்வியடையலாம்.
மருத்துவ அறிக்கை AI இந்தப் பதிப்பில் செயல்படாது.
