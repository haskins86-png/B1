// Temari. q: "m|frase|correcta|dolenta|dolenta|explicació" o "g|frase|resposta/alternativa|explicació"
const UNITS=[
{n:'Present simple i continuous',t:'Persones i rutines',
th:`<p><b>Present simple</b>: hàbits i fets. <i>She works in a bank.</i> Amb he/she/it, el verb porta <b>-s</b>; per negar i preguntar, <b>do/does</b>.</p><p><b>Present continuous</b> (am/is/are + -ing): el que passa ara o aquests dies. <i>I'm studying for an exam this month.</i></p><p>Els <b>verbs d'estat</b> (know, like, want, need, believe, understand) no solen anar en -ing: <i>I need help.</i></p>`,
er:`<s>He work here.</s> → He <b>works</b> here. · <s>I am agree.</s> → I <b>agree</b>.`,
v:`reliable|de confiança;shy|tímid;confident|segur de si mateix;generous|generós;lazy|mandrós;cheerful|alegre;patient|pacient;rude|maleducat;get on well with|avenir-se amb;look like|assemblar-se a;take after|sortir a (un familiar);hardworking|treballador`,
q:`m|My sister ___ in a hospital. She's a nurse.|works|is working|work|És un fet permanent: present simple amb -s.
m|Be quiet! The baby ___.|is sleeping|sleeps|sleep|Passa ara mateix: present continuous.
m|I ___ what you mean.|understand|am understanding|understands|Understand és un verb d'estat: no va en -ing.
m|How often ___ to the gym?|do you go|are you going|you go|How often pregunta per un hàbit: do + subjecte + verb.
m|We usually ___ dinner at nine, but tonight we're eating early.|have|are having|has|Usually indica rutina.
m|He ___ like loud music.|doesn't|isn't|don't|Negació amb he: doesn't + infinitiu.
g|This week I ___ (stay) at my cousin's flat.|am staying/'m staying|Situació temporal: am staying.
g|Water ___ (boil) at 100 degrees.|boils|Fet general: present simple.
g|___ your parents live near here?|do|Pregunta en present simple amb plural: Do.
g|Look! It ___ (snow).|is snowing/'s snowing|Passa ara: is snowing.`,
w:`Describe a person you admire. What are they like? What do they do? Why do you admire them?`},
{n:'Past simple, continuous i used to',t:'Viatges',
th:`<p><b>Past simple</b>: accions acabades. <i>We arrived at six.</i> Negació i pregunta amb <b>did</b> + infinitiu: <i>Did you see it?</i></p><p><b>Past continuous</b> (was/were + -ing): el que estava passant quan una altra cosa va interrompre. <i>I was driving when you called.</i></p><p><b>used to</b> + infinitiu: hàbits del passat que ja no existeixen. <i>I used to smoke.</i> En negatiu: <i>didn't <b>use</b> to</i>.</p>`,
er:`<s>Did you went?</s> → Did you <b>go</b>? · <s>I was used to play.</s> → I <b>used to play</b>.`,
v:`journey|trajecte;abroad|a l'estranger;delay|retard;crossing|travessia;guidebook|guia de viatge;accommodation|allotjament;set off|sortir de viatge;luggage|equipatge;miss a train|perdre un tren;sightseeing|visites turístiques;border|frontera;customs|duana`,
q:`m|I ___ TV when the lights went out.|was watching|watched|am watching|Acció en curs interrompuda: past continuous.
m|Where ___ on holiday last summer?|did you go|did you went|you went|Did + infinitiu.
m|She ___ have long hair, but now it's short.|used to|was used to|use to|Situació passada que ha canviat: used to.
m|While we ___, it started to rain.|were walking|walked to|are walking|While + acció llarga en passat: past continuous.
m|They ___ the last bus, so they walked home.|missed|lost|were losing|Perdre un transport és miss, no lose.
m|I ___ to like vegetables when I was a child.|didn't use|didn't used|wasn't use|Després de didn't: use, sense -d.
g|He ___ (break) his leg while he was skiing.|broke|Break és irregular: broke.
g|What ___ you doing at ten last night?|were|Past continuous amb you: were.
g|We ___ (not / see) anyone at the party.|didn't see/did not see|Didn't + infinitiu.
g|I ___ (buy) this coat in London two years ago.|bought|Ago demana past simple: bought.`,
w:`Write about a journey that went wrong. What happened? What did you do?`},
{n:'Present perfect',t:'Experiències',
th:`<p><b>have/has + participi</b>: experiències sense dir quan, o coses que encara duren. <i>I've been to Rome.</i></p><p><b>for</b> + durada (for three years), <b>since</b> + inici (since 2020). <b>already</b> (ja), <b>yet</b> (ja/encara, al final), <b>just</b> (acabar de), <b>ever / never</b>.</p><p>Si dius <b>quan</b> va passar (yesterday, in 2019, ago), cal <b>past simple</b>: <i>I went to Rome in 2019.</i></p>`,
er:`<s>I live here since 2015.</s> → I <b>have lived</b> here since 2015. · <s>I have seen him yesterday.</s> → I <b>saw</b> him yesterday.`,
v:`achieve|aconseguir;experience|experiència;degree|carrera universitària;apply for|sol·licitar;career|trajectòria professional;skill|habilitat;colleague|company de feina;experienced|amb experiència;earn|guanyar (diners);give up|deixar de fer / rendir-se;succeed|tenir èxit;training|formació`,
q:`m|I ___ in this company for ten years, and I still love it.|have worked|work|am working|Va començar en el passat i continua: present perfect.
m|We've known each other ___ 2018.|since|for|from|Since + punt d'inici.
m|Have you finished your homework ___?|yet|already yet|since|En preguntes, yet va al final.
m|She ___ to Paris last May.|went|has been|has gone|Last May és un moment concret: past simple.
m|I've ___ eaten sushi. Is it nice?|never|ever|yet|Never dona sentit negatiu a una frase afirmativa.
m|Is Tom here? — No, he's ___ to the bank. He'll be back soon.|gone|been|went|Gone: hi ha anat i encara no ha tornat.
g|They have been married ___ twenty years.|for|For + durada.
g|I've ___ seen Marta. She left a minute ago.|just|Just: acabar de.
g|Have you ___ driven a lorry?|ever|Ever: alguna vegada.
g|He has ___ (write) three books.|written|Participi de write: written.`,
w:`What is the most interesting thing you have ever done? When did you do it?`},
{n:'Past perfect',t:'Explicar històries',
th:`<p><b>had + participi</b>: allò que havia passat <b>abans</b> d'un altre moment del passat. <i>When I arrived, the film had started.</i></p><p>És molt útil a la <b>història</b> del Writing Part 2: combina past simple (fets), past continuous (escena) i past perfect (el que ja havia passat).</p><p>Per ordenar: <b>first, then, after that, suddenly, in the end</b>.</p>`,
er:`<s>When I arrived, he already left.</s> → he <b>had already left</b>. · «al final» d'una història: <b>in the end</b>, no <s>at the end</s>.`,
v:`suddenly|de sobte;surprised|sorprès;frightened|espantat;relieved|alleujat;scream|cridar;hide|amagar;realise|adonar-se;disappear|desaparèixer;in the end|al final;notice|notar, fixar-se;strange|estrany;whisper|xiuxiuejar`,
q:`m|When we got to the station, the train ___.|had left|has left|leaves|Va marxar abans que arribéssim: past perfect.
m|I couldn't pay because I ___ my wallet at home.|had left|have left|leave|L'oblit és anterior: had left.
m|She was nervous because she ___ never flown before.|had|has|was|Had + never + participi.
m|After he had locked the door, he ___ to bed.|went|had gone to|goes|L'acció posterior va en past simple.
m|We got lost, but ___ we found the hotel.|in the end|at the end|the end|In the end: finalment.
m|I recognised him because we ___ met before.|had|have|did|Anterior al reconeixement: had met.
g|The kitchen was dirty because nobody had ___ (clean) it.|cleaned|Had + participi.
g|By midnight, everyone ___ gone home.|had|Abans de la mitjanit: had gone.
g|He was hungry because he ___ (not / eat) all day.|hadn't eaten/had not eaten|Hadn't + participi: eaten.
g|She told me she had ___ (lose) her keys.|lost|Participi de lose: lost.`,
w:`Write a story that begins: "When I opened the door, I saw that someone had been in my house."`},
{n:'Futur: will, going to, continuous',t:'Plans',
th:`<p><b>will</b>: decisions del moment, promeses, prediccions. <i>I'll help you.</i></p><p><b>be going to</b>: intencions i prediccions amb proves. <i>Look at those clouds, it's going to rain.</i></p><p><b>Present continuous</b>: cites ja tancades. <i>I'm meeting Ana at five.</i></p><p>Després de <b>when, as soon as, until, before</b>, present i no pas will: <i>I'll call you when I <b>arrive</b>.</i></p>`,
er:`<s>I call you later.</s> → I<b>'ll</b> call you later. · <s>when I will arrive</s> → when I <b>arrive</b>.`,
v:`arrange|organitzar, quedar;appointment|cita (metge...);invite|convidar;look forward to|tenir ganes de;cancel|cancel·lar;put off|ajornar;available|disponible;deadline|data límit;celebrate|celebrar;turn up|presentar-se;guest|convidat;book in advance|reservar amb antelació`,
q:`m|The phone's ringing. — I ___ it!|'ll answer|'m going to answer|answer|Decisió del moment: will.
m|Look at that boy on the wall! He ___!|'s going to fall|falls|will to fall|Predicció amb una prova visible: going to.
m|I ___ the dentist tomorrow at ten. It's in my diary.|'m seeing|see usually|will to see|Cita tancada: present continuous.
m|I'll text you as soon as I ___ home.|get|will get|am going to get|Després de as soon as: present.
m|I'm looking forward to ___ you.|seeing|see|saw|Look forward to + -ing.
m|Don't worry, I ___ tell anyone.|won't|don't|am not|Promesa negativa: won't.
g|What are you ___ to do when you finish your course?|going|Be going to.
g|Wait here until I ___ (come) back.|come|Després de until: present.
g|I think Barcelona ___ win the match.|will/'ll|Opinió sobre el futur: I think + will.
g|We ___ (have) a party on Saturday. Everything is ready.|are having/'re having/are going to have/'re going to have|Pla organitzat: are having (going to també és correcte).`,
w:`Write to a friend and tell them your plans for next weekend. Invite them to join you.`},
{n:'Comparar: more, the most, as…as',t:'Ciutat i casa',
th:`<p>Adjectiu curt: <b>-er / the -est</b> (cheap, cheaper, the cheapest). Llarg: <b>more / the most</b>. Irregulars: good–better–best, bad–worse–worst, far–further–furthest.</p><p><b>as + adjectiu + as</b> (tan…com), <b>not as…as</b> (no tan…com), <b>less…than</b>.</p><p><b>too</b> va davant l'adjectiu (too small); <b>enough</b>, darrere (big enough) però davant del nom (enough space).</p>`,
er:`<s>more cheap</s> → <b>cheaper</b> · <s>better that</s> → better <b>than</b> · <s>enough big</s> → <b>big enough</b>`,
v:`neighbourhood|barri;crowded|ple de gent;suburbs|afores;traffic jam|embús;public transport|transport públic;convenient|pràctic, còmode;noisy|sorollós;peaceful|tranquil;furniture|mobles;rent|lloguer;landlord|propietari que lloga;facilities|instal·lacions`,
q:`m|My flat is ___ than yours.|smaller|more small|smallest|Adjectiu curt: small + -er.
m|This is the ___ restaurant in town.|best|better|most good|Superlatiu irregular de good.
m|The bus isn't ___ fast as the train.|as|so much|more|Not as … as.
m|The flat isn't ___ for five people.|big enough|enough big|too big enough|Enough va darrere de l'adjectiu.
m|It's ___ noisy to sleep here.|too|enough|too much|Too + adjectiu; too much va amb noms.
m|Today the traffic is ___ than yesterday.|worse|badder|worst|Comparatiu irregular de bad.
g|Living in a city is ___ expensive than living in a village.|more|Adjectiu llarg: more expensive.
g|It's the ___ (noisy) street in the area.|noisiest|Acabat en -y: noisiest.
g|There aren't ___ chairs for everyone.|enough|Enough davant del nom.
g|She's as tall ___ her mother.|as|As … as.`,
w:`Is it better to live in a city or in a small town? Write about 100 words giving your opinion.`},
{n:'Obligació, permís i consell',t:'Feina i estudis',
th:`<p><b>must / have to</b>: obligació. <b>mustn't</b>: prohibit. <b>don't have to</b>: no cal. Són molt diferents!</p><p><b>should / shouldn't</b> i <b>ought to</b>: consell. <b>can / be allowed to</b>: permís.</p><p>En passat, l'obligació és <b>had to</b>: <i>I had to work on Sunday.</i> Després d'un modal, infinitiu sense to.</p>`,
er:`<s>You must to go.</s> → You <b>must go</b>. · «No cal que vinguis» → You <b>don't have to</b> come (no <s>mustn't</s>).`,
v:`employee|empleat;boss|cap;salary|sou;full-time|a jornada completa;part-time|a temps parcial;retire|jubilar-se;fail an exam|suspendre un examen;pass an exam|aprovar un examen;take an exam|fer un examen;subject|assignatura;qualification|titulació;interview|entrevista`,
q:`m|You ___ smoke in a petrol station. It's forbidden.|mustn't|don't have to|shouldn't to|Prohibició: mustn't.
m|Tomorrow is Sunday, so I ___ get up early.|don't have to|mustn't|haven't to|No cal: don't have to.
m|You look tired. You ___ go to bed.|should|should to|ought|Consell: should + infinitiu sense to.
m|Yesterday I ___ stay late at work.|had to|must|have to|Passat de must/have to: had to.
m|Are we ___ to use a dictionary in the exam?|allowed|let|can|Be allowed to: tenir permís.
m|I studied hard and I ___ the exam!|passed|approved|made|Aprovar un examen és pass.
g|Nurses ___ to wear a uniform at work.|have|Have to: obligació externa.
g|You ___ eat so much sugar. It isn't good for you. (consell)|shouldn't/should not|Consell negatiu: shouldn't.
g|Do I ___ to pay now or later?|have|Pregunta amb do: do I have to.
g|My boss is very kind. He ___ me leave early yesterday. (permetre)|let|Let + persona + infinitiu sense to; en passat és igual.`,
w:`A friend wants to change jobs. Give them some advice.`},
{n:'Possibilitat i deducció',t:'Temps i medi ambient',
th:`<p><b>may / might / could</b>: potser. <i>It might rain later.</i></p><p><b>must be</b>: segur que sí. <i>You've worked all day. You must be tired.</i></p><p><b>can't be</b>: segur que no. <i>That can't be Joan: he's in Berlin.</i></p><p>Al Reading i al Listening, aquestes paraules marquen si algú està segur o no: fixa-t'hi.</p>`,
er:`<s>It mustn't be true.</s> (deducció) → It <b>can't be</b> true. · <s>He maybe comes.</s> → He <b>might come</b>.`,
v:`pollution|contaminació;recycle|reciclar;climate change|canvi climàtic;storm|tempesta;flood|inundació;rubbish|escombraries;protect|protegir;waste|malgastar, residus;solar power|energia solar;species|espècie;forecast|previsió del temps;degree (°C)|grau (temperatura)`,
q:`m|She's just run a marathon. She ___ be exhausted.|must|can't|mustn't|Deducció segura afirmativa: must.
m|That ___ be Paul. He's on holiday in Peru.|can't|mustn't|might|Deducció segura negativa: can't.
m|Take an umbrella. It ___ rain.|might|must to|can't|Possibilitat: might.
m|I'm not sure, but I ___ go to the beach tomorrow.|may|must|can't|No és segur: may.
m|The lights are off. They ___ be at home.|can't|must|should|Amb els llums apagats, dedueixes que no hi són.
m|We should all try to ___ less water.|waste|lose|throw|Malgastar: waste.
g|There's a lot of snow. It ___ be very cold outside. (n'estàs segur)|must|Segur que fa fred: must.
g|He isn't answering. He might ___ (drive).|be driving|Might be + -ing: potser està conduint.
g|This ___ be the right address: it's a supermarket, not a house!|can't/cannot|Impossible: can't.
g|They might ___ (not / come) to the party.|not come|Might not + infinitiu.`,
w:`What can ordinary people do to protect the environment? Write an article.`},
{n:'Condicionals 0 i 1',t:'Salut',
th:`<p><b>Zero</b>: sempre és així. <i>If you heat ice, it melts.</i> (present + present)</p><p><b>Primer</b>: possible en el futur. <i>If I have time, I'll go.</i> (if + present, will + infinitiu)</p><p><b>unless</b> = if not: <i>You won't get better unless you rest.</i> També pots fer servir un imperatiu: <i>If it hurts, call me.</i></p>`,
er:`<s>If I will have time</s> → If I <b>have</b> time · <s>If it will rain</s> → If it <b>rains</b>`,
v:`sore throat|mal de coll;cough|tos;prescription|recepta;injury|lesió;ill|malalt;recover|recuperar-se;bandage|bena;temperature|febre, temperatura;keep fit|mantenir-se en forma;painful|dolorós;diet|dieta;get better|millorar-se`,
q:`m|If it ___ tomorrow, we'll stay at home.|rains|will rain|rained|If + present en el primer condicional.
m|If you don't hurry, you ___ the bus.|'ll miss|miss will|missed|Resultat futur: will.
m|You won't pass ___ you study.|unless|if|when not|Unless: si no.
m|If you mix blue and yellow, you ___ green.|get|would get|got|Fet general: condicional zero.
m|What will you do if they ___ call?|don't|won't|didn't|If + present negatiu.
m|If you have a headache, ___ an aspirin.|take|you taking|took|If + present, imperatiu.
g|If I ___ (see) her, I'll give her your message.|see|If + present.
g|I ___ be angry if you don't tell me the truth.|will/'ll|Resultat: will.
g|We'll be late ___ we leave now.|unless|Farem tard si no sortim ara: unless.
g|If she ___ (not / feel) better tomorrow, she'll see a doctor.|doesn't feel/does not feel|Present negatiu amb she: doesn't feel.`,
w:`A friend wants to be healthier. Write an email with three ideas.`},
{n:'Segon condicional',t:'Diners i somnis',
th:`<p>Situacions <b>irreals o improbables</b>: <b>if + past simple, would + infinitiu</b>. <i>If I won the lottery, I'd travel.</i></p><p>Amb be, sovint <b>were</b> per a tothom: <i>If I were you, I'd say sorry.</i> És la millor frase per donar consell.</p><p>Per demanar educadament: <b>Would you mind</b> + -ing? · <b>I'd rather</b> + infinitiu.</p>`,
er:`<s>If I would have money</s> → If I <b>had</b> money · <s>I would to buy</s> → I would <b>buy</b>`,
v:`save up|estalviar;borrow|agafar prestat;lend|deixar (prestar);afford|poder-se permetre;owe|deure;spend on|gastar en;win|guanyar (premi);cost a fortune|costar una fortuna;bargain|ganga;receipt|tiquet de compra;refund|devolució dels diners;cash|efectiu`,
q:`m|If I ___ a car, I'd drive to work.|had|have|would have|Irreal: if + past simple.
m|What would you do if you ___ a ghost?|saw|see|would see|If + past simple: saw.
m|If I were you, I ___ to her.|would talk|will talk|talked|Consell: If I were you, I would…
m|Can you ___ me ten euros? I'll pay you back.|lend|borrow|owe|Lend: deixar. Borrow: agafar prestat.
m|We can't ___ a new car. It's too expensive.|afford|cost|spend|Can't afford: no ens ho podem permetre.
m|Would you mind ___ the window?|opening|to open|open|Would you mind + -ing.
g|If she ___ (know) the answer, she would tell us.|knew|Past simple de know: knew.
g|I ___ buy that house if I were rich.|would/'d|Resultat irreal: would.
g|Can I ___ your pen for a minute, please?|borrow|Agafar prestat: borrow.
g|If I ___ (not / have) to work, I'd go with you.|didn't have/did not have|Negatiu: didn't have.`,
w:`What would you do if you won a lot of money?`},
{n:'La passiva',t:'Tecnologia',
th:`<p><b>be + participi</b>, quan importa més l'acció que qui la fa. Present: <i>These phones <b>are made</b> in Korea.</i> Passat: <i>The bridge <b>was built</b> in 1932.</i></p><p>Qui ho fa va amb <b>by</b>: <i>It was invented by a student.</i></p><p>En català fem «es»: «Es parla anglès» → <i>English <b>is spoken</b>.</i></p>`,
er:`<s>It was build in 1990.</s> → It was <b>built</b> · <s>I was born… I born in Valls</s> → I <b>was born</b> in Valls`,
v:`device|dispositiu;download|descarregar;screen|pantalla;switch on|encendre;switch off|apagar;password|contrasenya;invent|inventar;repair|reparar;charge|carregar;software|programari;out of order|fora de servei;keyboard|teclat`,
q:`m|This bridge ___ in 1890.|was built|built|is built|Passiva en passat: was + participi.
m|Olive oil ___ in many countries.|is produced|produces|is producing|Passiva en present.
m|The telephone was invented ___ a scientist.|by|from|for|Qui fa l'acció: by.
m|The letters ___ yesterday.|were sent|was sent|sent|Plural en passat: were sent.
m|I ___ born in Tarragona.|was|am|have|Néixer: be born, en passat.
m|You can't use the lift. It's out of ___.|order|work|use it|Out of order: fora de servei.
g|My car was ___ (steal) last night.|stolen|Participi de steal: stolen.
g|English is ___ (speak) all over the world.|spoken|Participi de speak: spoken.
g|When ___ the photos taken?|were|Plural en passat: were.
g|Breakfast ___ served from 7 to 10 every day.|is|Rutina en singular: is served.`,
w:`Write an article about a piece of technology you couldn't live without.`},
{n:'Frases de relatiu',t:'Cinema i mitjans',
th:`<p><b>who</b> (persones), <b>which</b> (coses), <b>that</b> (totes dues), <b>where</b> (llocs), <b>whose</b> (possessió), <b>when</b> (temps).</p><p>Es pot treure who/which/that quan és l'<b>objecte</b>: <i>The film (that) I saw…</i></p><p>Si la informació és extra, entre comes i <b>sense that</b>: <i>My brother, who lives in Lleida, is a chef.</i></p>`,
er:`<s>The man which lives here</s> → The man <b>who</b> · <s>The film that I saw it</s> → The film that <b>I saw</b>`,
v:`review|crítica, ressenya;audience|públic;plot|argument;scene|escena;character|personatge;performance|actuació;documentary|documental;headline|titular;episode|episodi;channel|canal;celebrity|famós;boring|avorrit`,
q:`m|The woman ___ lives next door is a pilot.|who|which|whose|Persones: who.
m|That's the hotel ___ we stayed last year.|where|which|who|Lloc on ens vam allotjar: where.
m|I met a boy ___ father is a famous actor.|whose|who|that his|Possessió: whose.
m|The book ___ you lent me was great.|which|who|where|Coses: which (o that).
m|My sister, ___ is a teacher, loves cinema.|who|that|which|Entre comes no pot anar that.
m|I was so ___ that I fell asleep during the film.|bored|boring|bore|-ed: com et sents; -ing: com és la cosa.
g|This is the shop ___ I bought my jacket.|where|Lloc: where.
g|Do you know anyone ___ speaks Chinese?|who/that|Persones: who o that.
g|She's the writer ___ books are on TV.|whose|Possessió: whose.
g|I remember the day ___ we met.|when/that|Temps: when.`,
w:`Write a review of a film or series you have enjoyed.`},
{n:'Gerundi o infinitiu',t:'Aficions',
th:`<p><b>+ -ing</b>: enjoy, finish, mind, avoid, suggest, can't stand, keep… i després de <b>qualsevol preposició</b>: <i>good at cooking</i>.</p><p><b>+ to</b>: want, decide, hope, plan, learn, promise, agree, would like… i per dir la <b>finalitat</b>: <i>I went to buy bread.</i></p><p><b>stop -ing</b> (deixar de) i <b>stop to</b> (parar per). <b>remember to</b>: recordar-se de fer-ho.</p>`,
er:`<s>I enjoy to read.</s> → I enjoy <b>reading</b> · <s>for to buy</s> → <b>to buy</b> · <s>I want that you come</s> → I want <b>you to come</b>`,
v:`hiking|excursionisme;take up|començar (una afició);join a club|apuntar-se a un club;keen on|aficionat a;can't stand|no suportar;spare time|temps lliure;draw|dibuixar;instrument|instrument;exhibition|exposició;team|equip;beat|guanyar (a algú);coach|entrenador`,
q:`m|I really enjoy ___ in the mountains.|walking|to walk|walk|Enjoy + -ing.
m|We decided ___ a taxi.|to take|taking|take|Decide + to.
m|He's very good at ___ guitar.|playing the|play the|to play the|Preposició + -ing.
m|I went to the shop ___ some milk.|to buy|for buy|for to buy|Finalitat: to + infinitiu.
m|My parents want ___ a doctor.|me to be|that I am|me be|Want + persona + to.
m|She suggested ___ to the cinema.|going|to go|go|Suggest + -ing.
g|Remember ___ (lock) the door when you leave.|to lock|Recordar-se de fer: remember to.
g|I can't stand ___ (wait) in queues.|waiting|Can't stand + -ing.
g|He's learning ___ (swim).|to swim|Learn + to.
g|Thank you for ___ (help) me.|helping|Preposició for + -ing.`,
w:`Tell a friend about a hobby you'd like to take up, and ask about theirs.`},
{n:'Estil indirecte',t:'Comunicació',
th:`<p>En explicar què va dir algú, el verb fa un pas enrere: <i>"I'm tired" → She said she <b>was</b> tired.</i> · will → would · can → could · have seen → had seen.</p><p><b>say</b> (something) i <b>tell</b> + persona: <i>He told <b>me</b>…</i></p><p>Preguntes indirectes, ordre de frase normal: <i>Could you tell me where <b>the bank is</b>?</i> Amb sí/no, <b>if</b>: <i>She asked if I was ready.</i></p>`,
er:`<s>He said me</s> → He <b>told me</b> · <s>Do you know where is he?</s> → where <b>he is</b>?`,
v:`argue|discutir;apologise|disculpar-se;complain|queixar-se;agree|estar d'acord;explain|explicar;advise|aconsellar;warn|advertir;promise|prometre;gossip|xafarderies;joke|broma;hang up|penjar el telèfon;speech|discurs`,
q:`m|She said she ___ tired.|was|is being|be|Present → passat.
m|He ___ me that he was leaving.|told|said|explained|Tell + persona.
m|Could you tell me where ___?|the station is|is the station|the station|Pregunta indirecta: ordre normal.
m|They asked us if we ___ hungry.|were|did|are being|Asked if + passat.
m|Tom said he ___ call me the next day.|would|will to|can|Will → would.
m|She asked me ___ I lived.|where|that where|if where|Pregunta amb partícula: where + subjecte + verb.
g|"I can swim." → He said he ___ swim.|could|Can → could.
g|"Close the door." → She told me ___ close the door.|to|Ordres: tell + persona + to.
g|"I've finished." → She said she ___ finished.|had|Have → had.
g|He asked me ___ I liked football. (sí/no)|if/whether|Pregunta de sí/no: if o whether.`,
w:`Write about a conversation that surprised you. What did the other person say?`},
{n:'Articles i quantitats',t:'Menjar i compres',
th:`<p><b>a/an</b>: un qualsevol, i professions (<i>She's a doctor</i>). <b>the</b>: concret. <b>Sense article</b> en general: <i>I like coffee.</i></p><p>Comptables: <b>many, a few, few</b>. Incomptables: <b>much, a little, little</b>. Tots: <b>a lot of, some, any</b>.</p><p><b>a few / a little</b> = uns quants, una mica (positiu); <b>few / little</b> = pocs, poc (negatiu). <b>Incomptables</b>: advice, information, furniture, news, money.</p>`,
er:`<s>an advice, informations</s> → <b>some advice, information</b> · <s>The life is hard</s> → <b>Life</b> is hard · <s>I'm engineer</s> → I'm <b>an</b> engineer`,
v:`ingredient|ingredient;fry|fregir;boil|bullir;bake|coure al forn;slice|llesca, tall;tasty|gustós;raw|cru;sour|àcid, agre;recipe|recepta de cuina;queue|cua;customer|client;on sale|a la venda`,
q:`m|Can you give me some ___?|advice|advices|an advice|Advice és incomptable.
m|My brother is ___ electrician.|an|the|— (sense article)|Professions amb a/an.
m|How ___ sugar do you want?|much|many|few|Sugar és incomptable.
m|There are only ___ eggs left.|a few|a little|much|Eggs és comptable.
m|I love ___ music.|— (sense article)|the|a|En general, sense article.
m|The news ___ very good today.|is|are|were|News és singular.
g|There isn't ___ milk in the fridge.|any/much|Negativa amb incomptable: any (o much).
g|She's ___ honest person.|an|La h d'honest és muda: an.
g|How ___ people came to the party?|many|People és comptable i plural.
g|I need ___ little more time.|a|A little: una mica.`,
w:`Describe a typical meal from your region to an English friend. How is it made?`},
{n:'Preposicions, phrasals i connectors',t:'Sentiments i opinions',
th:`<p><b>at</b> (hores, punts), <b>on</b> (dies, superfícies), <b>in</b> (mesos, anys, llocs). Fixes: <b>interested in, good at, afraid of, worried about, depend on, listen to</b>.</p><p>Connectors per puntuar al Writing: <b>although</b> + frase, <b>however</b> (nova frase, amb coma), <b>because of</b> + nom, <b>so</b>, <b>so that</b>, <b>as well as</b>.</p><p>El Reading Part 6 en va ple: relatius, auxiliars, preposicions i connectors.</p>`,
er:`<s>depend of</s> → depend <b>on</b> · <s>listen music</s> → listen <b>to</b> music · <s>arrive to</s> → arrive <b>at / in</b>`,
v:`look after|cuidar;find out|esbrinar;run out of|quedar-se sense;break down|espatllar-se;bring up|criar;turn down|rebutjar, abaixar;disappointed|decebut;embarrassed|avergonyit;anxious|ansiós, neguitós;proud|orgullós;annoyed|molest, enfadat;excited|emocionat`,
q:`m|It depends ___ the weather.|on|of|in|Depend on.
m|___ it was raining, we went out.|Although|However|Because of|Although + subjecte + verb.
m|We've ___ milk. Can you buy some?|run out of|run off|broken down|Run out of: quedar-se sense.
m|She's very interested ___ history.|in|on|for|Interested in.
m|The match was cancelled ___ the storm.|because of|because|although|Because of + nom.
m|My car ___ on the motorway.|broke down|broke up|turned down|Break down: espatllar-se.
g|We arrived ___ the airport at six.|at|Arrive at un lloc concret.
g|My birthday is ___ the 4th of May.|on|Dates: on.
g|I'm looking ___ my glasses. Have you seen them?|for|Look for: buscar.
g|The hotel was expensive. ___, the service was terrible, so we complained. (a més)|moreover/also/in addition/besides/furthermore/what's more|Per afegir: Also, In addition, Moreover, Besides.`,
w:`Write about a day when you felt really proud.`}
];
UNITS.forEach(u=>{u.V=u.v.split(';').map(x=>x.split('|'));u.Q=u.q.split('\n').map(l=>{const p=l.trim().split('|');return p[0]=='m'?{k:'m',q:p[1],o:p.slice(2,5),a:p[2],e:p[5]}:{k:'g',q:p[1],a:p[2].split('/'),e:p[3]}})});
