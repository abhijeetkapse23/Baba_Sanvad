/* ============================================================
   भजन आणि मंत्र — chant library for the Bhajan & Mantra melodic practice
   ------------------------------------------------------------
   To add a chant, copy one block and change it. Fields:
     id     unique, short, latin letters (also the name of a family recording)
     lv     1 = short (2–5 syllables), 2 = medium chants, 3 = everyday phrases sung to a bhajan tune
     mr     the words in Devanagari
     tr     the words in English letters
     sub    one line: meaning / where it comes from
     tune   (level 3) which chant's tune it borrows, shown to the family
     speak  the words as they should be spoken in stage 4 (a voice clip is made from this at build time)
     drop   optional: how many last syllables stage 2 leaves silent (default 1, or 2 for long chants)
     syl    one entry per sung syllable: [Devanagari, English, note, beats]
            note: 0 = सा, 1 = रे, 2 = ग, 3 = म, 4 = प, 5 = ध, 6 = नि, 7 = upper सा;
                  -1 = lower नि, -2 = lower ध, -3 = lower प
            beats: how long it is held (1 = one tap of the hand)
   The tunes are the traditional ones, written out simply so they are easy to sing.
   ============================================================ */
window.BHAJANS = [
  /* ---------- Level 1: short and sustained ---------- */
  { id: 'om', lv: 1, mr: 'ॐ', tr: 'Om', sub: 'एक लांब श्वास, मग गुणगुणणे', speak: 'ओम',
    syl: [['ओ', 'O', 0, 3], ['म्', 'm', 0, 3]] },
  { id: 'jayshriram', lv: 1, mr: 'जय श्रीराम', tr: 'Jay Shri Ram', sub: 'तीन अक्षरांचा जयघोष', speak: 'जय श्रीराम',
    syl: [['ज', 'Ja', 2, 1], ['य', 'ya', 2, 1], ['श्री', 'Shri', 4, 1], ['राम', 'Ram', 4, 3]] },
  { id: 'vitthal', lv: 1, mr: 'विठ्ठल विठ्ठल', tr: 'Vitthal Vitthal', sub: 'पंढरीच्या विठोबाचे नाव', speak: 'विठ्ठल विठ्ठल',
    syl: [['वि', 'Vit', 4, 1], ['ठ्ठल', 'thal', 4, 2], ['वि', 'Vit', 2, 1], ['ठ्ठल', 'thal', 0, 2]] },
  { id: 'ramram', lv: 1, mr: 'राम राम', tr: 'Ram Ram', sub: 'सोपे रामनाम', speak: 'राम राम',
    syl: [['रा', 'Raa', 4, 1], ['म', 'm', 4, 1], ['रा', 'Raa', 2, 1], ['म', 'm', 0, 2]] },
  { id: 'omnamah', lv: 1, mr: 'ॐ नमः शिवाय', tr: 'Om Namah Shivay', sub: 'शिवाचा पंचाक्षरी मंत्र', speak: 'ओम नमः शिवाय',
    syl: [['ॐ', 'Om', 4, 2], ['न', 'Na', 0, 1], ['मः', 'mah', 0, 1], ['शि', 'Shi', 2, 1], ['वा', 'vaa', 4, 1], ['य', 'ya', 2, 2]] },
  { id: 'shriramjay', lv: 1, mr: 'श्रीराम जय राम', tr: 'Shri Ram Jay Ram', sub: 'रामनामाचा जप', speak: 'श्रीराम जय राम',
    syl: [['श्री', 'Shri', 2, 1], ['राम', 'Ram', 4, 1], ['ज', 'Ja', 2, 0.5], ['य', 'ya', 2, 0.5], ['राम', 'Ram', 4, 2]] },

  /* ---------- Level 2: medium rhythmic chants ---------- */
  { id: 'pandurang', lv: 2, mr: 'पांडुरंग पांडुरंग', tr: 'Pandurang Pandurang', sub: 'वारकरी गजर', speak: 'पांडुरंग पांडुरंग',
    syl: [['पां', 'Paan', 0, 1], ['डु', 'du', 2, 1], ['रंग', 'rang', 4, 2], ['पां', 'Paan', 4, 1], ['डु', 'du', 2, 1], ['रंग', 'rang', 0, 2]] },
  { id: 'ramkrishnahari', lv: 2, mr: 'राम कृष्ण हरी', tr: 'Ram Krishna Hari', sub: 'वारीतला सर्वात आवडता गजर', speak: 'राम कृष्ण हरी',
    syl: [['रा', 'Raa', 4, 1], ['म', 'm', 4, 1], ['कृ', 'Kri', 5, 1], ['ष्ण', 'shna', 4, 1], ['ह', 'Ha', 2, 1], ['री', 'ri', 2, 2]] },
  { id: 'jayjayram', lv: 2, mr: 'जय जय राम कृष्ण हरी', tr: 'Jay Jay Ram Krishna Hari', sub: 'वारकरी भजनाची चाल', speak: 'जय जय राम कृष्ण हरी', drop: 2,
    syl: [['ज', 'Ja', 0, 0.5], ['य', 'ya', 0, 0.5], ['ज', 'Ja', 1, 0.5], ['य', 'ya', 2, 0.5], ['रा', 'Raa', 4, 1], ['म', 'm', 4, 1],
          ['कृ', 'Kri', 2, 1], ['ष्ण', 'shna', 1, 1], ['ह', 'Ha', 0, 1], ['री', 'ri', 0, 2]] },
  { id: 'dnyanoba', lv: 2, mr: 'ज्ञानोबा माऊली तुकाराम', tr: 'Dnyanoba Mauli Tukaram', sub: 'पालखीतला जयघोष', speak: 'ज्ञानोबा माऊली तुकाराम', drop: 2,
    syl: [['ज्ञा', 'Dnyaa', 0, 1], ['नो', 'no', 2, 1], ['बा', 'baa', 4, 2], ['मा', 'Maa', 4, 1], ['ऊ', 'u', 5, 1], ['ली', 'li', 4, 2],
          ['तु', 'Tu', 2, 1], ['का', 'kaa', 1, 1], ['राम', 'raam', 0, 3]] },
  { id: 'ganpati', lv: 2, mr: 'गणपती बाप्पा मोरया', tr: 'Ganpati Bappa Morya', sub: 'गणेशोत्सवाचा जयघोष', speak: 'गणपती बाप्पा मोरया', drop: 2,
    syl: [['ग', 'Ga', 4, 0.5], ['ण', 'na', 4, 0.5], ['प', 'pa', 4, 0.5], ['ती', 'ti', 5, 1], ['बा', 'Baa', 4, 1], ['प्पा', 'ppaa', 2, 1],
          ['मो', 'Mo', 2, 1], ['र', 'ra', 1, 0.5], ['या', 'yaa', 0, 2]] },
  { id: 'mangalmurti', lv: 2, mr: 'मंगलमूर्ती मोरया', tr: 'Mangalmurti Morya', sub: 'गणपतीच्या जयघोषाचा दुसरा भाग', speak: 'मंगलमूर्ती मोरया',
    syl: [['मं', 'Man', 2, 1], ['ग', 'ga', 2, 0.5], ['ल', 'la', 4, 0.5], ['मू', 'moor', 5, 1], ['र्ती', 'ti', 4, 1],
          ['मो', 'Mo', 2, 1], ['र', 'ra', 1, 0.5], ['या', 'yaa', 0, 2]] },
  { id: 'radhe', lv: 2, mr: 'राधे राधे श्याम', tr: 'Radhe Radhe Shyam', sub: 'राधा-कृष्णाचे नाव', speak: 'राधे राधे श्याम',
    syl: [['रा', 'Raa', 4, 1], ['धे', 'dhe', 4, 1], ['रा', 'Raa', 2, 1], ['धे', 'dhe', 2, 1], ['श्याम', 'Shyaam', 0, 3]] },
  { id: 'harhar', lv: 2, mr: 'हर हर महादेव', tr: 'Har Har Mahadev', sub: 'शिवाचा जयघोष', speak: 'हर हर महादेव',
    syl: [['ह', 'Ha', 0, 0.5], ['र', 'r', 0, 0.5], ['ह', 'Ha', 0, 0.5], ['र', 'r', 0, 0.5], ['म', 'Ma', 2, 1], ['हा', 'haa', 4, 1], ['दे', 'de', 5, 1], ['व', 'v', 5, 2]] },
  { id: 'govind', lv: 2, mr: 'गोविंद गोविंद', tr: 'Govind Govind', sub: 'कृष्णाचे नाव', speak: 'गोविंद गोविंद',
    syl: [['गो', 'Go', 4, 1], ['विं', 'vin', 4, 1], ['द', 'd', 2, 1], ['गो', 'Go', 2, 1], ['विं', 'vin', 1, 1], ['द', 'd', 0, 2]] },
  { id: 'swami', lv: 2, mr: 'श्री स्वामी समर्थ', tr: 'Shri Swami Samarth', sub: 'स्वामी समर्थांचा तारक मंत्र', speak: 'श्री स्वामी समर्थ',
    syl: [['श्री', 'Shri', 4, 1], ['स्वा', 'Swaa', 4, 1], ['मी', 'mi', 5, 1], ['स', 'Sa', 4, 1], ['म', 'ma', 2, 1], ['र्थ', 'rth', 0, 2]] },
  { id: 'harekrishna', lv: 2, mr: 'हरे कृष्ण हरे कृष्ण', tr: 'Hare Krishna Hare Krishna', sub: 'हरे कृष्ण महामंत्राची सुरुवात', speak: 'हरे कृष्ण हरे कृष्ण', drop: 2,
    syl: [['ह', 'Ha', 2, 0.5], ['रे', 're', 2, 0.5], ['कृ', 'Kri', 4, 1], ['ष्ण', 'shna', 4, 1], ['ह', 'Ha', 2, 0.5], ['रे', 're', 2, 0.5], ['कृ', 'Kri', 1, 1], ['ष्ण', 'shna', 0, 2]] },
  { id: 'jaiganesh', lv: 2, mr: 'जय गणेश जय गणेश देवा', tr: 'Jay Ganesh Jay Ganesh Deva', sub: 'गणपतीच्या आरतीची ओळ', speak: 'जय गणेश जय गणेश देवा', drop: 2,
    syl: [['ज', 'Ja', 0, 0.5], ['य', 'ya', 1, 0.5], ['ग', 'Ga', 2, 0.5], ['णे', 'ne', 2, 0.5], ['श', 'sh', 2, 1], ['ज', 'Ja', 2, 0.5], ['य', 'ya', 3, 0.5],
          ['ग', 'Ga', 4, 0.5], ['णे', 'ne', 4, 0.5], ['श', 'sh', 4, 1], ['दे', 'De', 2, 1], ['वा', 'vaa', 0, 2]] },
  { id: 'shriramjayjay', lv: 2, mr: 'श्रीराम जय राम जय जय राम', tr: 'Shri Ram Jay Ram Jay Jay Ram', sub: 'तेरा अक्षरी राम मंत्र', speak: 'श्रीराम जय राम जय जय राम', drop: 2,
    syl: [['श्री', 'Shri', 2, 1], ['राम', 'Ram', 4, 1], ['ज', 'Ja', 2, 0.5], ['य', 'ya', 2, 0.5], ['राम', 'Ram', 4, 1],
          ['ज', 'Ja', 4, 0.5], ['य', 'ya', 5, 0.5], ['ज', 'Ja', 4, 0.5], ['य', 'ya', 2, 0.5], ['राम', 'Ram', 0, 2]] },

  /* ---------- Level 3: everyday phrases sung to a bhajan tune (bridge to speech) ---------- */
  { id: 'malapani', lv: 3, mr: 'मला पाणी हवे', tr: 'Mala Pani Have', sub: 'मला पाणी हवे आहे', tune: 'ॐ नमः शिवाय', speak: 'मला पाणी हवे',
    syl: [['म', 'Ma', 4, 1], ['ला', 'laa', 0, 1], ['पा', 'Paa', 0, 1], ['णी', 'ni', 2, 1], ['ह', 'Ha', 4, 1], ['वे', 've', 2, 2]] },
  { id: 'mithik', lv: 3, mr: 'मी ठीक आहे', tr: 'Mi Thik Aahe', sub: 'मी बरा आहे', tune: 'विठ्ठल विठ्ठल', speak: 'मी ठीक आहे',
    syl: [['मी', 'Mi', 4, 1], ['ठीक', 'thik', 4, 2], ['आ', 'Aa', 2, 1], ['हे', 'he', 0, 2]] },
  { id: 'malachaha', lv: 3, mr: 'मला चहा हवा', tr: 'Mala Chaha Hava', sub: 'चहा मागणे', tune: 'श्रीराम जय राम', speak: 'मला चहा हवा',
    syl: [['म', 'Ma', 2, 0.5], ['ला', 'laa', 2, 0.5], ['च', 'Cha', 4, 0.5], ['हा', 'haa', 4, 0.5], ['ह', 'Ha', 2, 1], ['वा', 'vaa', 4, 2]] },
  { id: 'ikadeya', lv: 3, mr: 'इकडे या', tr: 'Ikade Yaa', sub: 'कोणाला तरी जवळ बोलावणे', tune: 'राम राम', speak: 'इकडे या',
    syl: [['इ', 'I', 4, 1], ['क', 'ka', 4, 1], ['डे', 'de', 2, 1], ['या', 'yaa', 0, 2]] },
  { id: 'mujhepani', lv: 3, mr: 'मुझे पानी चाहिए', tr: 'Mujhe Pani Chahiye', sub: 'हिंदीत पाणी मागणे', tune: 'पांडुरंग पांडुरंग', speak: 'मुझे पानी चाहिए',
    syl: [['मु', 'Mu', 0, 1], ['झे', 'jhe', 2, 1], ['पा', 'Paa', 4, 1], ['नी', 'ni', 4, 1], ['चा', 'Chaa', 2, 1], ['हिए', 'hiye', 0, 2]] },
  { id: 'aajchan', lv: 3, mr: 'आज छान वाटत आहे', tr: 'Aaj Chan Watat Aahe', sub: 'आज बरे वाटते आहे', tune: 'मंगलमूर्ती मोरया', speak: 'आज छान वाटत आहे', drop: 2,
    syl: [['आज', 'Aaj', 2, 1], ['छान', 'chhaan', 4, 1], ['वा', 'Vaa', 5, 1], ['टत', 'tat', 4, 1], ['आ', 'Aa', 2, 1], ['हे', 'he', 0, 2]] },
  { id: 'jevan', lv: 3, mr: 'मला जेवण द्या', tr: 'Mala Jevan Dyaa', sub: 'जेवण मागणे', tune: 'राम कृष्ण हरी', speak: 'मला जेवण द्या',
    syl: [['म', 'Ma', 4, 1], ['ला', 'laa', 4, 1], ['जे', 'Je', 5, 1], ['वण', 'van', 4, 1], ['द्या', 'Dyaa', 2, 2]] }
];
