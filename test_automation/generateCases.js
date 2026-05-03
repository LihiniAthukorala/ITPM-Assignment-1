const fs = require('fs');

const cases = [
  // 1) Question forms
  { tc_id: 'Neg_0001', input: 'oyage wada iwarada?', expected: 'ඔයානේ වැඩ ඉවරද?', type: 'Question forms', rationale: 'The overall message is a question', status: 'Fail' },
  { tc_id: 'Neg_0002', input: 'ai mehema wela thiyenne?', expected: 'ඇයි න හෙ  නවලා තිනයේනේ?', type: 'Question forms', rationale: 'The overall message is a question', status: 'Fail' },
  // 2) Command forms
  { tc_id: 'Neg_0003', input: 'wahaama methanin yanna!', expected: 'වහා  න තනිේ යේන!', type: 'Command forms', rationale: 'It is a direct command', status: 'Fail' },
  { tc_id: 'Neg_0004', input: 'poddak inna man enakan.', expected: 'නපාඩ්ඩක් ඉේන  ං එනකේ.', type: 'Command forms', rationale: 'It is a direct command', status: 'Fail' },
  // 3) Greetings
  { tc_id: 'Neg_0005', input: 'subha dhavasak wewa oyata!', expected: 'සුභ දවසක් නව්වා ඔයාට!', type: 'Greetings', rationale: 'It is a greeting', status: 'Fail' },
  { tc_id: 'Neg_0006', input: 'theruwan saranai semata.', expected: 'නතරුවේ සරණයි සැ ට.', type: 'Greetings', rationale: 'It is a greeting', status: 'Fail' },
  // 4) Requests
  { tc_id: 'Neg_0007', input: 'karunakara mata help ekak dhenna.', expected: 'කරුණාකර  ට help එකක් නදේන.', type: 'Requests', rationale: 'It is a request', status: 'Fail' },
  { tc_id: 'Neg_0008', input: 'plz mata loku udawwak oni.', expected: 'plz  ට නලාකු උදව්වක් ඕනි.', type: 'Requests', rationale: 'It is a request', status: 'Fail' },
  // 5) Responses
  { tc_id: 'Neg_0009', input: 'ow, eka nam aththa kathawa.', expected: 'ඔව්, ඒක නේ ඇත්ත කතාව.', type: 'Responses', rationale: 'It is a response', status: 'Fail' },
  { tc_id: 'Neg_0010', input: 'ne, man ada en na.', expected: 'නෑ,  ං අද එේ නෑ.', type: 'Responses', rationale: 'It is a response', status: 'Fail' },
  // 6) Repeated Words
  { tc_id: 'Neg_0011', input: 'man hemin hemin yannamko.', expected: ' ං නහමිේ නහමිේ යේනේනකා.', type: 'Repeated Words', rationale: 'Word hemin is repeated', status: 'Fail' },
  { tc_id: 'Neg_0012', input: 'katha karala karala athi wela.', expected: 'කතා කරලා කරලා ඇති නවලා.', type: 'Repeated Words', rationale: 'Word karala is repeated', status: 'Fail' },
  // 7) Inputs with Punctuation Marks
  { tc_id: 'Neg_0013', input: 'ammo... eka pudumai ne!', expected: 'අේන ා... ඒක පුදු යි නේ!', type: 'Inputs with Punctuation Marks', rationale: 'Uses ellipsis and exclamation', status: 'Fail' },
  { tc_id: 'Neg_0014', input: 'hari; man balannam (passe).', expected: 'හරි;  ං බලේනේ (පසේනසේ).', type: 'Inputs with Punctuation Marks', rationale: 'Uses semicolon and brackets', status: 'Fail' },
  // 8) Romanization / Spelling Variants
  { tc_id: 'Neg_0015', input: 'mnt ynn one dan.', expected: ' ට යේන ඕනේ දැේ.', type: 'Romanization / Spelling Variants', rationale: 'mnt instead of mata, ynn instead of yanna', status: 'Fail' },
  { tc_id: 'Neg_0016', input: 'aptt psse thmai hmbune.', expected: 'අපිට පසේනසේ ත යි හම්බුනේ.', type: 'Romanization / Spelling Variants', rationale: 'aptt instead of apita, psse instead of passe', status: 'Fail' },
  // 9) Isolated English Word Insertions in Singlish
  { tc_id: 'Neg_0017', input: 'ape gedara loku party ekak thiyenawa.', expected: 'අනප් න නදර නලාකු party එකක් තිනයනවා.', type: 'Isolated English Word Insertions in Singlish', rationale: 'Isolated word party is used', status: 'Fail' },
  { tc_id: 'Neg_0018', input: 'eya godak smart dial ekak.', expected: 'එයා න ාඩක් smart ඩයල් එකක්.', type: 'Isolated English Word Insertions in Singlish', rationale: 'Isolated word smart is used', status: 'Fail' },
  // 10) Multi-Word English Phrases in Singlish
  { tc_id: 'Neg_0019', input: 'man eka out of the box hithuwe.', expected: ' ං ඒක out of the box හිතුව්.', type: 'Multi-Word English Phrases in Singlish', rationale: 'Phrase out of the box is used', status: 'Fail' },
  { tc_id: 'Neg_0020', input: 'oyata don\'t worry be happy inna puluwan.', expected: 'ඔයාට don\'t worry be happy ඉේන පුළුවේ.', type: 'Multi-Word English Phrases in Singlish', rationale: 'Phrase don\'t worry be happy is used', status: 'Fail' },
  // 11) English Digital Terms in Singlish
  { tc_id: 'Neg_0021', input: 'mage router eka wada na.', expected: ' නේ router එක වැඩ නෑ.', type: 'English Digital Terms in Singlish', rationale: 'Term router is used', status: 'Fail' },
  { tc_id: 'Neg_0022', input: 'oyage email eka mokakda?', expected: 'ඔයානේ email එක න ාකක්ද?', type: 'English Digital Terms in Singlish', rationale: 'Term email is used', status: 'Fail' },
  // 12) Platform/App Names in Singlish
  { tc_id: 'Neg_0023', input: 'man TikTok balala nida gaththa.', expected: ' ං TikTok බලලා නිදා ත්තා.', type: 'Platform/App Names in Singlish', rationale: 'App name TikTok is used', status: 'Fail' },
  { tc_id: 'Neg_0024', input: 'mata Instagram eken msg ekak awa.', expected: ' ට Instagram එනකේ msg එකක් ආවා.', type: 'Platform/App Names in Singlish', rationale: 'App name Instagram is used', status: 'Fail' },
  // 13) English Abbreviations/Acronyms in Singlish
  { tc_id: 'Neg_0025', input: 'api VIP widihata yamu.', expected: 'අපි VIP විදිහට යමු.', type: 'English Abbreviations/Acronyms in Singlish', rationale: 'Abbreviation VIP is used', status: 'Fail' },
  { tc_id: 'Neg_0026', input: 'oya CEO wunada?', expected: 'ඔයා CEO වුනාද?', type: 'English Abbreviations/Acronyms in Singlish', rationale: 'Acronym CEO is used', status: 'Fail' },
  // 14) English Clipped Forms in Singlish
  { tc_id: 'Neg_0027', input: 'maths eka godak amarui.', expected: 'maths එක න ාඩක් අ ාරුයි.', type: 'English Clipped Forms in Singlish', rationale: 'Clipped form maths is used', status: 'Fail' },
  { tc_id: 'Neg_0028', input: 'man pic eka damma.', expected: ' ං pic එක දැම් ා.', type: 'English Clipped Forms in Singlish', rationale: 'Clipped form pic is used', status: 'Fail' },
  // 15) Place Names Embedded in Singlish
  { tc_id: 'Neg_0029', input: 'api Nuwara Eliya palayuda?', expected: 'අපි නුවරඑළිය පලයуда?', type: 'Place Names Embedded in Singlish', rationale: 'Place Nuwara Eliya is used', status: 'Fail' },
  { tc_id: 'Neg_0030', input: 'eya Dubai gihin kiyala kiwwa.', expected: 'එයා Dubai ිහිේ කියලා කිව්වා.', type: 'Place Names Embedded in Singlish', rationale: 'Place Dubai is used', status: 'Fail' },
  // 16) Person Names Embedded in Singlish
  { tc_id: 'Neg_0031', input: 'me potha Kamalta denna.', expected: 'නම් නපාත ක ල්ට නදේන.', type: 'Person Names Embedded in Singlish', rationale: 'Person name Kamal is used', status: 'Fail' },
  { tc_id: 'Neg_0032', input: 'Nimal aiya ada awe nadda?', expected: 'නි ල් අයියා අද ආනව් නැද්ද?', type: 'Person Names Embedded in Singlish', rationale: 'Person name Nimal is used', status: 'Fail' },
  // 17) Inputs with Numbers and Numeric Suffixes
  { tc_id: 'Neg_0033', input: 'mama 2weni parata ahanne.', expected: '  2නවනි පාරට අහේනේ.', type: 'Inputs with Numbers and Numeric Suffixes', rationale: 'Numeric suffix 2weni is used', status: 'Fail' },
  { tc_id: 'Neg_0034', input: 'poth 10k genna kiyanna.', expected: 'නපාත් 10ක් න නේන කියේන.', type: 'Inputs with Numbers and Numeric Suffixes', rationale: 'Numeric suffix 10k is used', status: 'Fail' },
  // 18) Inputs with Currency
  { tc_id: 'Neg_0035', input: 'mage gawa Rs. 5000k thiyenawa.', expected: ' නේ ාව Rs. 5000ක් තිනයනවා.', type: 'Inputs with Currency', rationale: 'Currency Rs. 5000k is used', status: 'Fail' },
  { tc_id: 'Neg_0036', input: 'USD 50k denna puluwanda?', expected: 'USD 50ක් නදේන පුලුවේද?', type: 'Inputs with Currency', rationale: 'Currency USD 50 is used', status: 'Fail' },
  // 19) Inputs with Time Formats
  { tc_id: 'Neg_0037', input: 'class eka 8.00am walata thiyenne.', expected: 'class එක 8.00am වලට තිනයේනේ.', type: 'Inputs with Time Formats', rationale: 'Time 8.00am is used', status: 'Fail' },
  { tc_id: 'Neg_0038', input: 'api 6 PM weneddi emu.', expected: 'අපි 6 PM නවනනද්දී එමු.', type: 'Inputs with Time Formats', rationale: 'Time 6 PM is used', status: 'Fail' },
  // 20) Inputs with Dates
  { tc_id: 'Neg_0039', input: 'mage upandinaya 1990-05-12.', expected: ' නේ උපේදිනය 1990-05-12.', type: 'Inputs with Dates', rationale: 'Date 1990-05-12 is used', status: 'Fail' },
  { tc_id: 'Neg_0040', input: 'March 20 wenida api gamana yamu.', expected: 'March 20 නවනිදා අපි  මන යමු.', type: 'Inputs with Dates', rationale: 'Date March 20 is used', status: 'Fail' },
  // 21) Inputs with Unit of Measurements
  { tc_id: 'Neg_0041', input: 'bara 50kg withara wei.', expected: 'බර 50kg විතර නවයි.', type: 'Inputs with Unit of Measurements', rationale: 'Unit 50kg is used', status: 'Fail' },
  { tc_id: 'Neg_0042', input: 'usa 150cm kiyala dammu.', expected: 'උස 150cm කියලා දැම්මු.', type: 'Inputs with Unit of Measurements', rationale: 'Unit 150cm is used', status: 'Fail' },
  // 22) Inputs with Slang and Casual Phrasing
  { tc_id: 'Neg_0043', input: 'patta gathi aiye meka.', expected: 'පට්ට ති අයිනේ නමක.', type: 'Inputs with Slang and Casual Phrasing', rationale: 'Slang patta gathi is used', status: 'Fail' },
  { tc_id: 'Neg_0044', input: 'ammata siri ehemada wune.', expected: 'අම් ට සිරි එනහ ද වුනේ.', type: 'Inputs with Slang and Casual Phrasing', rationale: 'Slang ammata siri is used', status: 'Fail' },
  // 23) Online Indentifiers in Singlish
  { tc_id: 'Neg_0045', input: 'mage channel eka youtube.com/mychannel.', expected: ' නේ channel එක youtube.com/mychannel.', type: 'Online Indentifiers in Singlish', rationale: 'URL youtube.com/mychannel is used', status: 'Fail' },
  { tc_id: 'Neg_0046', input: 'oya info@test.com ta mail karanna.', expected: 'ඔයා info@test.com ට mail කරේන.', type: 'Online Indentifiers in Singlish', rationale: 'Email info@test.com is used', status: 'Fail' },
  // 24) Inputs Containing Emojis
  { tc_id: 'Neg_0047', input: 'man harima sathutin inne 😊', expected: ' ං හරි  සතුටිේ ඉේනේ 😊', type: 'Inputs Containing Emojis', rationale: 'Emoji 😊 is used', status: 'Fail' },
  { tc_id: 'Neg_0048', input: 'ai mehema karanne 😠', expected: 'ඇයි න හෙ  කරේනේ 😠', type: 'Inputs Containing Emojis', rationale: 'Emoji 😠 is used', status: 'Fail' },
  
  // Extra 2 tests
  { tc_id: 'Neg_0049', input: 'ela kiri machan api idiriyata yamu.', expected: 'එළකිරි  චේ අපි ඉදිරියට යමු.', type: 'Inputs with Slang and Casual Phrasing', rationale: 'Slang ela kiri is used', status: 'Fail' },
  { tc_id: 'Neg_0050', input: 'adath wada iwara wela raa wela gedara awe 😞', expected: 'අදත් වැඩ ඉවර නවලා රෑ නවලා න නදර ආනව් 😞', type: 'Inputs Containing Emojis', rationale: 'Emoji 😞 is used', status: 'Fail' }
].map(c => {
  const len = c.input.length;
  c.lengthType = len <= 30 ? 'S' : (len <= 299 ? 'M' : 'L');
  return c;
});

fs.writeFileSync('e:/ITPM/IT23383098/test_automation/testCases.json', JSON.stringify(cases, null, 2));
console.log('Generated 50 test cases.');
