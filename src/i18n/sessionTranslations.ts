import { Language } from './translations'

export interface SessionTranslations {
  title: string
  description: string
  category: string
  structure: {
    greeting?: string
    mainContent: string
    interactive?: string
    additional?: string
    closing?: string
  }
}

export const sessionTranslations: Record<string, Record<Language, SessionTranslations>> = {
  'ancient-battle-tactics': {
    de: {
      title: 'Geschichte antiker Schlachtordnungen und Taktiken',
      description:
        '30 Folien zu Schlüsselmethoden der antiken Kriegsführung: von Ägypten und Griechenland bis Rom, Persien, Indien und China.',
      category: 'Geschichte',
      structure: {
        greeting: 'Willkommen zur Sitzung über antike Schlachtordnungen!',
        mainContent:
          'Wir analysieren 30 taktische Beispiele und sehen, wie Formation, Tempo, Disziplin und Gelände den Kampf entschieden',
        interactive: 'Diskussionen während der Folien und Fragen nach den Blöcken',
        additional: 'Bildauswahl über IMAGE_LIST.html',
        closing: 'Fazit: Antike Taktik war ein Zusammenspiel aus Ordnung, Timing und Psychologie'
      }
    },
    ru: {
      title: 'История боевых построений и тактик древнего мира',
      description:
        '30 слайдов о ключевых тактиках древности: Египет, Греция, Македония, Рим, Персия, Индия, Китай и степные народы.',
      category: 'История',
      structure: {
        greeting: 'Добро пожаловать на занятие о боевых построениях древнего мира!',
        mainContent:
          'Разберем 30 тактических примеров: как строи, дисциплина, рельеф и координация решали исход боя',
        interactive: 'Обсуждение по ходу слайдов и вопросы после блоков',
        additional: 'Иллюстрации подбираются по файлу IMAGE_LIST.html',
        closing: 'Итог: военная тактика древности строилась на сочетании строя, темпа и психологии'
      }
    }
  },
  'medieval-battle-tactics': {
    de: {
      title: 'Mittelalterliche Schlachtordnung und Taktik',
      description:
        '30 Folien zu Formation, Ritterkampf, Fernkampf, Schweizer Pike, Mongolen, Belagerung und Spätmittelalter in Europa und der Steppe.',
      category: 'Geschichte',
      structure: {
        greeting: 'Willkommen zur Sitzung über mittelalterliche Schlachtordnung!',
        mainContent:
          'Wir gehen 30 Beispiele durch: Schildwand, Reiterkeil, Fernkampf, Hussiten und Pulver gegen Burgen',
        interactive: 'Zehn Mini-Quizzes und ein Abschlussquiz mit 30 Fragen (Deutsch B2)',
        additional: 'Bildauswahl über IMAGE_LIST.html und IMAGE_LIST.md; Folientexte und Quiz in Deutsch B2',
        closing:
          'Fazit: Mittelalterlicher Kampf verband Linie, Gelände und Psychologie; Pulververänderung brach die Festungslogik'
      }
    },
    ru: {
      title: 'Средневековые боевые построения и тактики',
      description:
        '30 слайдов о строе, кавалерии, лучниках, швейцарцах, монголах, осаде и позднесредневековой тактике в Европе и степи.',
      category: 'История',
      structure: {
        greeting: 'Добро пожаловать на занятие о средневековых боевых построениях и тактике!',
        mainContent:
          'Разберём тридцать примеров: щитовые стены, рыцарский клин, лучники, пики, монгольская координация и осадная техника',
        interactive: '10 мини-викторин по ходу занятия и итоговая викторина на 30 вопросов',
        additional: 'Иллюстрации по файлам IMAGE_LIST.html и IMAGE_LIST.md',
        closing: 'Итог: средневековый бой сочетал строй, рельеф, дисциплину и психологию; порох переломил роль замка'
      }
    }
  },
  'court-jesters': {
    de: {
      title: 'Hofnarren: scharfe Zungen, echte Fälle',
      description:
        '30 Folien mit Anekdoten von Triboulet bis Sommers, Russland und Westen, Shakespeare und Satire - pointiert, mit Fussnote zur Überlieferung, ohne Seminarstaub.',
      category: 'Geschichte',
      structure: {
        greeting: 'Willkommen: wir reden über Leute, die Lachen am Thron verkauften - mit Pointen, Fussnoten und ohne Seminarstaub.',
        mainContent:
          'Konkrete Szenen: Kassenbelege, Pamphlet-Prozesse, der Wunsch «durch Altersschwäche zu sterben», Klaps-Sagen und wo Witz aufhört',
        interactive: 'Zehn Mini-Quizzes mit je drei Fragen und ein Abschlussquiz mit 30 Fragen (Deutsch B2)',
        additional: 'Bildauswahl über IMAGE_LIST.html und IMAGE_LIST.md in public/media/court-jesters/',
        closing:
          'Fazit: nicht Spiegel-Mystik, sondern die Frage, wer heute zuletzt lachen darf und wo Schärfe zur Bürde wird'
      }
    },
    ru: {
      title: 'Шуты при дворе: острые языки и тонкие границы',
      description:
        'Тридцать слайдов: живые случаи от Трибулле до Соммерса, анекдоты и устные версии, Россия и Запад, Шекспир и сатира — с юмором и оговоркой «это пересказ, не протокол».',
      category: 'История',
      structure: {
        greeting: 'Занятие про тех, кто смехом кормился у трона — с анекдотами, сносками к источникам и без академической скуки.',
        mainContent:
          'Пойдём по сценам: казна, памфлеты, «смерть от старости», городские легенды про дерзость к королеве и место, где шутка перестаёт быть услугой',
        interactive: '10 мини-викторин по три вопроса и итоговая викторина на 30 вопросов',
        additional: 'Иллюстрации по IMAGE_LIST.html и IMAGE_LIST.md в папке public/media/court-jesters/',
        closing:
          'На выходе — вопрос не про «зеркало власти», а про то, кому сегодня разрешено смеяться последним и где остроумие становится опасностью'
      }
    }
  },
  'hitler-unknown-facts': {
    de: {
      title: 'Hitler: Fakten, die man selten hört',
      description: 'Überraschende Fakten aus Hitlers Biographie – abgelehnter Kunststudent, jahrelang staatenlos, Diktator ohne Wahlmehrheit, Mythen über Vegetarismus und „Mann des Jahres“ – und was sie über den Weg an die Macht zeigen. Kritisch und sachlich. Präsentation in einfachem Deutsch (B1) mit Videos, 9 Mini-Quizzen mit je 3 Fragen und einem Abschlusstest mit Ergebnis in Prozent.',
      category: 'Geschichte',
      structure: {
        greeting: 'Willkommen zur Sitzung: Hitler – Fakten, die man selten hört!',
        mainContent: 'Dreißig Folien: der misslungene Anfang, Krieg und erste Schritte in die Politik, der Weg zur Macht, Privatleben und Mythen, Ende und Erinnerung',
        interactive: 'Neun Mini-Quizze mit je drei Fragen und ein Abschlusstest mit 27 Fragen',
        additional: 'Sieben kurze Videos (Deutsch und Englisch)',
        closing: 'Abschlusstest mit Ergebnis in Prozent'
      }
    },
    ru: {
      title: 'Гитлер: малоизвестные факты и мифы',
      description: 'Неожиданные факты биографии Гитлера — отвергнутый художник, «апатрид», диктатор без большинства на выборах, мифы о вегетарианстве и «человеке года» — и что они говорят о том, как демократия уступила власть. Критический, фактологический разбор. Презентация на немецком (B1), видео, 9 мини-викторин по 3 вопроса и итоговый тест с результатом в процентах.',
      category: 'История',
      structure: {
        greeting: 'Добро пожаловать на занятие: Гитлер — факты, о которых редко говорят!',
        mainContent: 'Тридцать слайдов: неудачное начало, война и первые шаги в политике, путь к власти, быт и мифы, конец и память',
        interactive: 'Девять мини-викторин по три вопроса и итоговый тест на 27 вопросов',
        additional: 'Семь коротких видео (немецкий и английский)',
        closing: 'Итоговый тест с результатом в процентах'
      }
    }
  },
  'sweden-social-engineering': {
    de: {
      title: 'Schweden: Kriegsmacht und Musterstaat',
      description: 'Wie aus der gefürchteten Kriegsmacht des 17. Jahrhunderts ein Land mit Konsens, Transparenz und „Lagom“ wurde: Soldatenhöfe, Pastoren-Prüfungen, der Pakt von Saltsjöbaden, Staatsindividualismus, dunkle Kapitel und das Ende der Neutralität. Präsentation in einfachem Deutsch (B1) mit Videos, 9 Mini-Quizzen mit je 3 Fragen und einem Abschlusstest mit Ergebnis in Prozent.',
      category: 'Geschichte',
      structure: {
        greeting: 'Willkommen zur Sitzung über Schweden!',
        mainContent: 'Dreißig Folien: Kriegsmacht, Pastor und Lesen, Wirtschaft und Pakt von 1938, Mentalität, der Preis des Konsenses und der NATO-Beitritt',
        interactive: 'Neun Mini-Quizze mit je drei Fragen und ein Abschlusstest mit 27 Fragen',
        additional: 'Sieben kurze Videos (Deutsch und Englisch)',
        closing: 'Abschlusstest mit Ergebnis in Prozent'
      }
    },
    ru: {
      title: 'Швеция: от военной державы к образцовому государству',
      description: 'Как Швеция из грозной военной державы XVII века стала страной консенсуса, прозрачности и «лагома»: солдатские хутора, пасторские проверки грамотности, пакт Зальтшёбадена, государственный индивидуализм, тёмные страницы и конец нейтралитета. Презентация на немецком (B1), видео, 9 мини-викторин по 3 вопроса и итоговый тест с результатом в процентах.',
      category: 'История',
      structure: {
        greeting: 'Добро пожаловать на занятие о Швеции!',
        mainContent: 'Тридцать слайдов: военная держава, пастор и грамотность, экономика и пакт 1938 года, менталитет, цена консенсуса и вступление в НАТО',
        interactive: 'Девять мини-викторин по три вопроса и итоговый тест на 27 вопросов',
        additional: 'Семь коротких видео (немецкий и английский)',
        closing: 'Итоговый тест с результатом в процентах'
      }
    }
  },
  'cincinnatus-power-returned': {
    de: {
      title: 'Macht, die man zurückgibt: Cincinnatus, Washington, Garibaldi, Mandela',
      description: 'Wie der Diktator Cincinnatus den Pflug stehen ließ, Rom in 16 Tagen rettete und wieder aufs Feld ging – und was Washington, Garibaldi und Mandela mit ihm verbindet. Präsentation in einfachem Deutsch (B1) mit Videos, 9 Mini-Quizzen mit je 3 Fragen und einem Abschlusstest mit Ergebnis in Prozent.',
      category: 'Geschichte',
      structure: {
        greeting: 'Willkommen zur Sitzung über Menschen, die Macht zurückgaben!',
        mainContent: 'Dreißig Folien: Cincinnatus, George Washington, Garibaldi, Nelson Mandela und ein gemeinsames Fazit',
        interactive: 'Neun Mini-Quizze mit je drei Fragen und ein Abschlusstest mit 27 Fragen',
        additional: 'Sieben kurze Videos (Deutsch und Englisch)',
        closing: 'Abschlusstest mit Ergebnis in Prozent'
      }
    },
    ru: {
      title: 'Власть, которую возвращают: Цинциннат, Вашингтон, Гарибальди, Мандела',
      description: 'Как диктатор Цинциннат оставил плуг, спас Рим за 16 дней и вернулся на поле — и чем на него похожи Вашингтон, Гарибальди и Мандела. Презентация на немецком (B1), видео, 9 мини-викторин по 3 вопроса и итоговый тест с результатом в процентах.',
      category: 'История',
      structure: {
        greeting: 'Добро пожаловать на занятие о людях, которые отдали власть!',
        mainContent: 'Тридцать слайдов: Цинциннат, Джордж Вашингтон, Гарибальди, Нельсон Мандела и общий вывод',
        interactive: 'Девять мини-викторин по три вопроса и итоговый тест на 27 вопросов',
        additional: 'Семь коротких видео (немецкий и английский)',
        closing: 'Итоговый тест с результатом в процентах'
      }
    }
  },
  'richelieu-architect-state': {
    de: {
      title: 'Kardinal Richelieu: Architekt des modernen Staates',
      description: 'Großer Politiker, guter Verwalter, Mann des Fortschritts und Patriot: Wir prüfen die vier Titel des Kardinals Richelieu. Präsentation in einfachem Deutsch (B1) mit Videos, 9 Mini-Quizzen mit je 3 Fragen und einem Abschlusstest mit Ergebnis in Prozent.',
      category: 'Geschichte',
      structure: {
        greeting: 'Willkommen zur Sitzung über Kardinal Richelieu!',
        mainContent: 'Dreißig Folien: Tod und Kopf des Kardinals, Politik, Verwaltung, Religion und Steuern',
        interactive: 'Neun Mini-Quizze mit je drei Fragen und ein Abschlusstest mit 27 Fragen',
        additional: 'Sieben kurze Videos (Deutsch und Englisch)',
        closing: 'Abschlusstest mit Ergebnis in Prozent'
      }
    },
    ru: {
      title: 'Кардинал Ришелье: архитектор современного государства',
      description: 'Великий политик, дельный администратор, прогрессивный деятель и патриот: проверяем четыре титула кардинала Ришелье. Презентация на немецком (B1), видео, 9 мини-викторин по 3 вопроса и итоговый тест с результатом в процентах.',
      category: 'История',
      structure: {
        greeting: 'Добро пожаловать на занятие о кардинале Ришелье!',
        mainContent: 'Тридцать слайдов: смерть и голова кардинала, политика, администрация, религия и налоги',
        interactive: 'Девять мини-викторин по три вопроса и итоговый тест на 27 вопросов',
        additional: 'Семь коротких видео (немецкий и английский)',
        closing: 'Итоговый тест с результатом в процентах'
      }
    }
  },
  'linear-infantry-tactics': {
    de: {
      title: 'Lineartaktik: Warum Soldaten in der Linie standen',
      description:
        'Dreißig Folien zur Linieninfanterie des 17. Jahrhunderts: Salvenfeuer, Drill, Rauch, Fahnen, Pikeniere und Bajonette — warum dichte Formationen rational waren.',
      category: 'Geschichte',
      structure: {
        greeting:
          'Heute wirkt es wahnsinnig — Schulter an Schulter unter Salven zu stehen. Für die Musketenzeit war die Linie ein Weg, eine Masse in eine Waffe zu verwandeln.',
        mainContent:
          'Von Gründen für Linienformation und Salvenfeuer bis Gegenmarsch, Rauch, Drill, Kavallerie, Pike und Bajonett — und der Logik der Linienschlacht.',
        interactive: 'Zehn Mini-Quizzes mit je drei Fragen und ein Abschlussquiz mit dreißig Fragen (Deutsch B1–B2).',
        additional:
          'Illustrationen nach IMAGE_LIST.html und IMAGE_LIST.md in public/media/linear-infantry-tactics/.',
        closing:
          'Lineartaktik war keine Dummheit, sondern eine rationale Antwort auf ungenaue Musketen, Rauch, Angst und die Notwendigkeit, Tausende zu führen.'
      }
    },
    ru: {
      title: 'Линейная тактика: зачем солдаты стояли в линию',
      description:
        'Тридцать слайдов о линейной тактике XVII века: залповый огонь, муштра, дым, знамёна, пики и штыки — почему плотный строй был рациональным решением.',
      category: 'История',
      structure: {
        greeting:
          'Сегодня кажется безумием — стоять плечом к плечу под залпами. Но для мушкетной эпохи линия была способом превратить толпу в оружие.',
        mainContent:
          'От причин линейного строя и залпового огня до контрмарша, дыма, муштры, кавалерии, пик и штыка — и главной логики линейной войны.',
        interactive: 'Десять мини-викторин по три вопроса и итоговая викторина на тридцать вопросов.',
        additional: 'Иллюстрации по IMAGE_LIST.html и IMAGE_LIST.md в public/media/linear-infantry-tactics/.',
        closing:
          'Линейная тактика — не глупость, а рациональный ответ на неточные мушкеты, дым, страх и необходимость управлять тысячами людей.'
      }
    }
  },
  'medieval-noble-titles': {
    de: {
      title: 'Wie Adelstitel entstanden und wer diese Menschen ursprünglich waren',
      description:
        'Dreißig Folien: freier Diener, Ministeriale, Ritter, Baron bis Herzog, Peerage und Titelinflation — mit zehn Mini-Quizzes und Abschlussquiz (Deutsch B1–B2).',
      category: 'Geschichte',
      structure: {
        greeting:
          'Adel war im Mittelalter keine Romantik, sondern Dienst mit Waffe — und manchmal sogar unfreie Knechtschaft mit Burg.',
        mainContent:
          'Vom freien Vasallen über Ritter und Amtstitel bis zur britischen Peerage und Dumas-Verwirrung — kurz und ohne Links im Text.',
        interactive: 'Zehn Mini-Quizzes mit je drei Fragen und ein Abschlussquiz mit dreißig Fragen (Deutsch B1–B2).',
        additional:
          'Illustrationen nach IMAGE_LIST.html und IMAGE_LIST.md in public/media/medieval-noble-titles/.',
        closing:
          'Frage am Ende: Wann wurde aus harter Arbeit ein schöner Titel ohne Funktion?'
      }
    },
    ru: {
      title: 'Как появились дворянские титулы и кем эти люди были изначально',
      description:
        'Тридцать слайдов: свободный слуга, министериалы, рыцарь, барон, граф, маркиз, герцог, пэры и инфляция титулов — с десятью мини-викторинами и итоговым тестом.',
      category: 'История',
      structure: {
        greeting:
          'Дворянство в Средневековье — не романтика, а служба с оружием в руках, а иногда и несвободная зависимость с замком.',
        mainContent:
          'От свободного вассала до британской peerage и путаницы у Дюма — коротко, без ссылок в тексте.',
        interactive: 'Десять мини-викторин по три вопроса и итоговая викторина на тридцать вопросов.',
        additional: 'Иллюстрации по IMAGE_LIST.html и IMAGE_LIST.md в public/media/medieval-noble-titles/.',
        closing:
          'На выходе — вопрос: когда из тяжёлой работы вырос красивый титул без функции?'
      }
    }
  },
  'harari-future-theses': {
    de: {
      title: 'Sensationelle Thesen von Yuval Noah Harari über unsere nahe Zukunft',
      description:
        'Dreißig Folien: «nutzlose Klasse», Dataismus, hackbare Menschen, Zucker statt Schießpulver, biologische Spaltung und kollektive Fiktionen — mit zehn Mini-Quizzes und Abschlussquiz (Deutsch B2).',
      category: 'Wissenschaft',
      structure: {
        greeting:
          'Harari ist Historiker, kein Futurist — aber seine Warnungen über Technologie und Menschheit provozieren weltweit.',
        mainContent:
          'Acht große Thesen von «nutzloser Klasse» bis zu kollektiven Fiktionen in Sapiens — pointiert, ohne Links im Text.',
        interactive: 'Zehn Mini-Quizzes mit je drei Fragen und ein Abschlussquiz mit dreißig Fragen (Deutsch B2).',
        additional:
          'Illustrationen nach IMAGE_LIST.html und IMAGE_LIST.md in public/media/harari-future-theses/.',
        closing:
          'Frage am Ende: Wer steuert die Zukunft — Mensch, Markt, Staat oder Algorithmus?'
      }
    },
    ru: {
      title: 'Несколько по-настоящему сенсационных тезисов Юваля Ноя Харари о нашем недалёком будущем',
      description:
        'Тридцать слайдов: «бесполезный класс», датаизм, «хакабельные» люди, сахар и порох, биологическое неравенство и коллективные вымыслы — с десятью мини-викторинами и итоговым тестом.',
      category: 'Наука',
      structure: {
        greeting:
          'Харари — историк, не футуролог, но его предупреждения о технологиях и человечестве вызывают споры по всему миру.',
        mainContent:
          'Восемь крупных тезисов: от «бесполезного класса» до коллективных вымыслов в Sapiens — коротко и без ссылок в тексте.',
        interactive: 'Десять мини-викторин по три вопроса и итоговая викторина на тридцать вопросов.',
        additional: 'Иллюстрации по IMAGE_LIST.html и IMAGE_LIST.md в public/media/harari-future-theses/.',
        closing:
          'На выходе — вопрос: кто будет управлять будущим — человек, рынок, государство или алгоритм?'
      }
    }
  },
  'american-court-disorder': {
    de: {
      title: 'Chaos in amerikanischen Gerichten',
      description:
        'Neunzehn Folien: Einführung zum Buch und wörtliche Dialoge aus dem Gerichtssaal — ohne Quiz, mit Bildern nach IMAGE_LIST.',
      category: 'Humor',
      structure: {
        greeting:
          'Das Buch sammelt echte Sätze aus amerikanischen Gerichtssälen — so, wie Stenografen sie aufschrieben. Wir lesen ohne Änderungen.',
        mainContent: 'Eine Folie — eine Szene: Frage, Antwort und das Missverständnis, das selbst zum Witz wird.',
        interactive: 'Kein Quiz — nur lesen und diskutieren.',
        additional:
          'Bilder nach IMAGE_LIST.html und IMAGE_LIST.md in public/media/american-court-disorder/.',
        closing: 'Wo endet die wörtliche Antwort und wo beginnt die Komödie?'
      }
    },
    ru: {
      title: 'Беспорядок в американских судах',
      description:
        'Девятнадцать слайдов: ввод о книге и дословные реплики из зала суда — без викторины, с иллюстрациями по IMAGE_LIST.',
      category: 'Юмор',
      structure: {
        greeting:
          'Книга собирает реальные фразы из американских залов суда — так, как их записали судебные секретари. Читаем без правок.',
        mainContent: 'Один слайд — одна сцена: вопрос, ответ и недосказанность, которая сама становится шуткой.',
        interactive: 'Викторины нет — только чтение вслух и обсуждение.',
        additional: 'Иллюстрации по IMAGE_LIST.html и IMAGE_LIST.md в public/media/american-court-disorder/.',
        closing: 'Где заканчивается буквальный ответ и начинается комедия несостыковки?'
      }
    }
  },
  'cold-war-espionage': {
    de: {
      title: 'Kalte Kriegsspionage: Irrtümer und Pannen',
      description:
        'Dreißig Folien über konkrete Episoden: Wanze im Wappen, Ziegel und Selectric in der Botschaft, Berliner Tunnel, Acoustic Kitty, Tauben, Tamarisk, Glienicker Brücke, bulgarischer Regenschirm und die «Blase» — pointiert, ohne Links im Text.',
      category: 'Geschichte',
      structure: {
        greeting:
          'Der Kalte Krieg war nicht nur Raketen, sondern auch Wanzen, Tunnel, verkleidete Gadgets und Operationen wie Schwarze Komödie.',
        mainContent:
          'Vierzehn lebendige Sujets: von The Thing und IBM Selectric bis zur Katze als Lauscher, Müllaufklärung und dem Moskauer Signal.',
        interactive: 'Zehn Mini-Quizzes mit je drei Fragen und ein Abschlussquiz mit dreißig Fragen (Deutsch B2).',
        additional:
          'Illustrationen nach IMAGE_LIST.html und IMAGE_LIST.md in public/media/cold-war-espionage/.',
        closing:
          'Frage am Ende: Warum ist echte Spionage des Kalten Krieges oft seltsamer als jeder Agentenfilm?'
      }
    },
    ru: {
      title: 'Холодная война: как шпионы ошибались',
      description:
        'Тридцать слайдов о предметных эпизодах шпионажа: жучок в гербе, кирпичи и машинки в посольстве, берлинский тоннель, Acoustic Kitty, голуби, Tamarisk, мост Глинике, зонтик и «пузырь» — с юмором, без ссылок в тексте.',
      category: 'История',
      structure: {
        greeting:
          'Холодная война — это не только ракеты, но и жучки, тоннели, переодетые гаджеты и операции, которые звучат как чёрная комедия.',
        mainContent:
          'Четырнадцать ярких сюжетов: от The Thing и IBM Selectric до кота-шпиона, мусорной разведки и московского сигнала.',
        interactive: 'Десять мини-викторин по три вопроса и итоговая викторина на тридцать вопросов.',
        additional: 'Иллюстрации по IMAGE_LIST.html и IMAGE_LIST.md в public/media/cold-war-espionage/.',
        closing:
          'На выходе — вопрос: почему реальная разведка Холодной войны часто страннее любого шпионского фильма?'
      }
    }
  },
  'ancient-comic-history': {
    de: {
      title: 'Die komischsten Fälle der alten Geschichte',
      description:
        'Dreißig Folien: Caligulas Pferd, Xerxes und das Meer, heilige Hennen, Diogenes, Bohnen und Mathematik, römische Latrinen, spartanisches «Wenn» — pointiert, mit dem Hinweis, dass manches als Anekdote, nicht als Senatsprotokoll zu lesen ist.',
      category: 'Geschichte',
      structure: {
        greeting:
          'Wir glauben oft, die Antike sei nur Toga und Weisheit. Hier geht es um lebendige, komische und mitunter absurde Episoden: vom symbolischen «Prügel» fürs Meer bis zur Henne als philosophischem Argument.',
        mainContent:
          'Wir folgen Persern und Römern, Kynikern, Ägypten, Alltag der Kaiser und ungewöhnlichen Todesfällen bei Verhandlungen — eine rote Linie: Geschichte kann Komödie sein.',
        interactive: 'Zehn Mini-Quizzes mit je drei Fragen und ein Abschlussquiz mit dreißig Fragen (Deutsch B2).',
        additional:
          'Illustrationen nach IMAGE_LIST.html und IMAGE_LIST.md in public/media/ancient-comic-history/.',
        closing:
          'Fazit: Die Alten waren groß — und mitunter lachhaft menschlich. Wo verläuft die Grenze zwischen Fakt, Überlieferung und guter Pointe?'
      }
    },
    ru: {
      title: 'Самые комичные случаи в древней истории',
      description:
        'Тридцать слайдов: Калигула и море, куры и Пульхр, Диоген, Пифагор и бобы, римские туалеты, лаконичное «если» — с юмором и оговоркой, что часть сюжетов передана как анекдот, а не как протокол сената.',
      category: 'История',
      structure: {
        greeting:
          'Мы привыкли думать, что древние — это мудрецы в тогах. Здесь — живые, смешные и местами абсурдные эпизоды: от штрафа моря до курицы как философского аргумента.',
        mainContent:
          'Идём по сюжетам: персы и римляне, киники, Египет, имперский быт и «маленькие» смерти на переговорах — всё связано одной мыслью: история умеет быть комедией.',
        interactive: 'Десять мини-викторин по три вопроса и итоговая викторина на тридцать вопросов.',
        additional: 'Иллюстрации подбираются по файлам IMAGE_LIST.html и IMAGE_LIST.md в папке public/media/ancient-comic-history/.',
        closing:
          'Древние были великими — и иногда до смешного человеческими. Вопрос в конце: где граница между фактом, пересказом и удачной шуткой?'
      }
    }
  },
  'ritterturniere': {
    de: {
      title: 'Ritterturniere: Blut, Geld und Politik',
      description: 'Eintauchen in die Welt mittelalterlicher Turniere durch überraschende Fakten über Geld, Todesfälle und politische Intrigen',
      category: 'Geschichte',
      structure: {
        greeting: 'Willkommen zur Sitzung über Ritterturniere!',
        mainContent: 'Studium der Geschichte der Turniere, ihrer Regeln, Ziele und Folgen',
        interactive: 'Fragen und Abschlussquiz',
        additional: 'Betrachtung von Bildern über Ritterturniere',
        closing: 'Zusammenfassung und Schlussfolgerungen'
      }
    },
    ru: {
      title: 'Рыцарские турниры: кровь, деньги и политика',
      description: 'Погружение в мир средневековых турниров через неожиданные факты о деньгах, смертях и политических интригах',
      category: 'История',
      structure: {
        greeting: 'Добро пожаловать на занятие о рыцарских турнирах!',
        mainContent: 'Изучение истории турниров, их правил, целей и последствий',
        interactive: 'Вопросы и итоговая викторина',
        additional: 'Просмотр изображений о рыцарских турнирах',
        closing: 'Подведение итогов и выводы'
      }
    }
  },
  'seven-wonders': {
    de: {
      title: 'Die Sieben Weltwunder: Ökonomie der Megaprojekte',
      description: 'Eintauchen in die wirtschaftlichen, politischen und sozialen Aspekte des Baus und der Zerstörung der antiken Weltwunder',
      category: 'Geschichte',
      structure: {
        greeting: 'Willkommen zur Sitzung über die Sieben Weltwunder!',
        mainContent: 'Studium der Ökonomie antiker Megaprojekte, der Baukosten und Gründe für ihr Verschwinden',
        interactive: 'Fragen und Abschlussquiz',
        additional: 'Betrachtung von Bildern der antiken Weltwunder',
        closing: 'Zusammenfassung und Schlussfolgerungen'
      }
    },
    ru: {
      title: 'Семь чудес света: экономика мегапроектов',
      description: 'Погружение в экономические, политические и социальные аспекты строительства и разрушения древних чудес света',
      category: 'История',
      structure: {
        greeting: 'Добро пожаловать на занятие о семи чудесах света!',
        mainContent: 'Изучение экономики мегапроектов древности, стоимости строительства и причин исчезновения',
        interactive: 'Вопросы и итоговая викторина',
        additional: 'Просмотр изображений древних чудес',
        closing: 'Подведение итогов и выводы'
      }
    }
  },
  'alexander-empire': {
    de: {
      title: 'Alexander der Große: Der Preis des Imperiums',
      description: 'Die wirtschaftlichen und logistischen Aspekte von Alexanders Eroberungen: von der Finanzierung der Armee bis zum Zusammenbruch des Imperiums',
      category: 'Geschichte',
      structure: {
        greeting: 'Willkommen zur Sitzung über Alexander den Großen!',
        mainContent: 'Studium der Ökonomie der Eroberungen, der Logistik einer 50.000-Mann-Armee und des finanziellen Zusammenbruchs nach dem Tod',
        interactive: 'Fragen und Abschlussquiz',
        additional: 'Betrachtung von Bildern über Alexanders Feldzüge',
        closing: 'Zusammenfassung und Schlussfolgerungen'
      }
    },
    ru: {
      title: 'Александр Македонский: цена империи',
      description: 'Экономические и логистические аспекты завоеваний Александра Великого: от финансирования армии до коллапса империи',
      category: 'История',
      structure: {
        greeting: 'Добро пожаловать на занятие об Александре Македонском!',
        mainContent: 'Изучение экономики завоеваний, логистики армии в 50,000 человек и финансового коллапса после смерти',
        interactive: 'Вопросы и итоговая викторина',
        additional: 'Просмотр изображений о походах Александра',
        closing: 'Подведение итогов и выводы'
      }
    }
  },
  'ancient-olympics': {
    de: {
      title: 'Olympische Spiele: Korruption und Doping in der Antike',
      description: 'Die dunkle Seite des antiken Sports: Bestechung von Schiedsrichtern, Professionalisierung, Doping und politische Manipulationen bei den antiken Olympischen Spielen',
      category: 'Geschichte',
      structure: {
        greeting: 'Willkommen zur Sitzung über die antiken Olympischen Spiele!',
        mainContent: 'Studium von Korruption, Doping und Professionalisierung des Sports im antiken Griechenland',
        interactive: 'Fragen und Abschlussquiz',
        additional: 'Betrachtung von Bildern über die antiken Olympiaden',
        closing: 'Zusammenfassung und Schlussfolgerungen'
      }
    },
    ru: {
      title: 'Олимпийские игры: коррупция и допинг в античности',
      description: 'Темная сторона античного спорта: подкуп судей, профессионализация, допинг и политические манипуляции на древних Олимпийских играх',
      category: 'История',
      structure: {
        greeting: 'Добро пожаловать на занятие об античных Олимпийских играх!',
        mainContent: 'Изучение коррупции, допинга и профессионализации спорта в Древней Греции',
        interactive: 'Вопросы и итоговая викторина',
        additional: 'Просмотр изображений об античных Олимпиадах',
        closing: 'Подведение итогов и выводы'
      }
    }
  },
  'mongol-empire': {
    de: {
      title: 'Das Mongolische Reich: Mythen über die Anzahl und Ökonomie der Eroberungen',
      description: 'Entlarvung der Mythen über Millionen Mongolen und Studium der realen Ökonomie, Logistik und Gründe für den Erfolg des größten kontinentalen Imperiums der Geschichte',
      category: 'Geschichte',
      structure: {
        greeting: 'Willkommen zur Sitzung über das Mongolische Reich!',
        mainContent: 'Studium der Mythen über die Anzahl, der realen Ökonomie der Eroberungen und der Gründe für den Zusammenbruch des Imperiums',
        interactive: 'Fragen und Abschlussquiz',
        additional: 'Betrachtung von Bildern über mongolische Eroberungen',
        closing: 'Zusammenfassung und Schlussfolgerungen'
      }
    },
    ru: {
      title: 'Монгольская империя: мифы о численности и экономика завоеваний',
      description: 'Развенчание мифов о миллионах монголов и изучение реальной экономики, логистики и причин успеха самой большой континентальной империи в истории',
      category: 'История',
      structure: {
        greeting: 'Добро пожаловать на занятие о Монгольской империи!',
        mainContent: 'Изучение мифов о численности, реальной экономики завоеваний и причин распада империи',
        interactive: 'Вопросы и итоговая викторина',
        additional: 'Просмотр изображений о монгольских завоеваниях',
        closing: 'Подведение итогов и выводы'
      }
    }
  },
  'spartan-terror': {
    de: {
      title: 'Spartaner: Staatsterror und Mythen über Krieger',
      description: 'Die Realität der spartanischen Gesellschaft: Krypteia als systematischer Terror, Ökonomie des Sklavenstaates, Erziehung von Kriegern und Entlarvung der Mythen über "edle" Spartaner',
      category: 'Geschichte',
      structure: {
        greeting: 'Willkommen zur Sitzung über Spartaner!',
        mainContent: 'Studium des realen Sparta: Krypteia, Agoge, soziale Struktur und Ökonomie des Sklavenstaates',
        interactive: 'Fragen und Abschlussquiz',
        additional: 'Betrachtung von Bildern und Videos über die spartanische Gesellschaft',
        closing: 'Zusammenfassung und Entlarvung der Mythen'
      }
    },
    ru: {
      title: 'Спартанцы: государственный террор и мифы о воинах',
      description: 'Реальность спартанского общества: криптии как систематический террор, экономика рабовладельческого государства, воспитание воинов и развенчание мифов о "благородных" спартанцах',
      category: 'История',
      structure: {
        greeting: 'Добро пожаловать на занятие о спартанцах!',
        mainContent: 'Изучение реальной Спарты: криптии, агоге, социальная структура и экономика рабовладельческого государства',
        interactive: 'Вопросы и итоговая викторина',
        additional: 'Просмотр изображений и видео о спартанском обществе',
        closing: 'Подведение итогов и развенчание мифов'
      }
    }
  },
  '3d-printing-organs': {
    de: {
      title: '3D-Druck: Von Spielzeug bis zu menschlichen Organen',
      description: 'Schichtweise Drucktechnologie: von einfachen Spielzeugen bis zur Bioprinting von Organen. Anwendung in Medizin, Industrie und Alltag. Ökonomie und Zugänglichkeit der Technologie',
      category: 'Technologie',
      structure: {
        greeting: 'Willkommen zur Sitzung über 3D-Druck!',
        mainContent: 'Studium der schichtweisen Drucktechnologie: von Geschichte bis Bioprinting von Organen, Anwendung in Medizin und Industrie',
        interactive: 'Fragen und Abschlussquiz',
        additional: 'Betrachtung von Bildern und Beispielen des 3D-Drucks',
        closing: 'Zusammenfassung und Diskussion über die Zukunft der Technologie'
      }
    },
    ru: {
      title: '3D-печать: от игрушек до человеческих органов',
      description: 'Технология послойной печати: от простых игрушек до биопечати органов. Применение в медицине, промышленности и повседневной жизни. Экономика и доступность технологии',
      category: 'Технологии',
      structure: {
        greeting: 'Добро пожаловать на занятие о 3D-печати!',
        mainContent: 'Изучение технологии послойной печати: от истории до биопечати органов, применение в медицине и промышленности',
        interactive: 'Вопросы и итоговая викторина',
        additional: 'Просмотр изображений и примеров 3D-печати',
        closing: 'Подведение итогов и обсуждение будущего технологии'
      }
    }
  },
  'philosophy-athens': {
    de: {
      title: 'Philosophie als Geschäft: Die Schulen Athens',
      description: 'Die philosophischen Schulen Athens: wirtschaftliche Seite der Bildung, Konkurrenz, Honorare und interessante Momente aus dem Leben antiker Weiser',
      category: 'Geschichte',
      structure: {
        greeting: 'Willkommen zur Sitzung über die philosophischen Schulen Athens!',
        mainContent: 'Wir betrachten die wirtschaftliche Seite der antiken Philosophie, die Konkurrenz der Schulen und lebendige Geschichten',
        interactive: 'Fragen und Abschlussquiz',
        additional: 'Bilder von Schulen, Philosophen und antiken Szenen',
        closing: 'Zusammenfassung'
      }
    },
    ru: {
      title: 'Философия как бизнес: школы Афин',
      description: 'Философские школы Афин: экономическая сторона образования, конкуренция, гонорары и интересные моменты из жизни античных мудрецов',
      category: 'История',
      structure: {
        greeting: 'Добро пожаловать на занятие о философских школах Афин!',
        mainContent: 'Изучаем экономическую сторону античной философии, конкуренцию школ и живые истории',
        interactive: 'Вопросы и итоговая викторина',
        additional: 'Изображения школ, философов и античных сцен',
        closing: 'Подведение итогов'
      }
    }
  },
  'vikings-trade': {
    de: {
      title: 'Wikinger: Sklavenhandel und Silber',
      description: 'Sklaven — Hauptware der Wikinger, wirtschaftliche Gründe der Raubzüge, Silberwege von Bagdad nach Skandinavien',
      category: 'Geschichte',
      structure: {
        greeting: 'Willkommen zur Sitzung über Wikinger!',
        mainContent: 'Wir betrachten Sklavenhandel, Silber und die Wirtschaft der Wikinger — das, worüber Filme schweigen',
        interactive: 'Fragen und Abschlussquiz',
        additional: 'Bilder von Wikingern, Handelswegkarten, Artefakte',
        closing: 'Zusammenfassung'
      }
    },
    ru: {
      title: 'Викинги: работорговля и серебро',
      description: 'Рабы — главный товар викингов, экономические причины набегов, серебряные пути от Багдада до Скандинавии',
      category: 'История',
      structure: {
        greeting: 'Добро пожаловать на занятие о викингах!',
        mainContent: 'Изучаем работорговлю, серебро и экономику викингов — то, о чём молчат фильмы',
        interactive: 'Вопросы и итоговая викторина',
        additional: 'Изображения викингов, карты торговых путей, артефакты',
        closing: 'Подведение итогов'
      }
    }
  },
  'crusades-finance': {
    de: {
      title: 'Kreuzzüge: Finanzielle Ruinierung',
      description: 'Wie wurden Kreuzzüge finanziert, Landverkäufe, Venedig plünderte Konstantinopel für Geld, Schulden und Bankrotte der Kreuzfahrer',
      category: 'Geschichte',
      structure: {
        greeting: 'Willkommen zur Sitzung über Kreuzzüge!',
        mainContent: 'Wir untersuchen die Wirtschaft der Kreuzzüge — das, worüber Lehrbücher schweigen',
        interactive: 'Fragen und Abschlussquiz',
        additional: 'Bilder von Kreuzfahrern, Karten, Dokumente, Münzen',
        closing: 'Zusammenfassung'
      }
    },
    ru: {
      title: 'Крестовые походы: финансовое разорение',
      description: 'Как финансировались походы, продажа земель, Венеция разграбила Константинополь за деньги, долги и банкротства крестоносцев',
      category: 'История',
      structure: {
        greeting: 'Добро пожаловать на занятие о крестовых походах!',
        mainContent: 'Изучаем экономику крестовых походов — то, о чём молчат учебники',
        interactive: 'Вопросы и итоговая викторина',
        additional: 'Изображения крестоносцев, карты, документы, монеты',
        closing: 'Подведение итогов'
      }
    }
  },
  'hansa-monopoly': {
    de: {
      title: 'Hanse: Kartell und Monopol',
      description: 'Wie der Handelsbund Preise kontrollierte, Kriege um Monopole, Stadtblockaden, wirtschaftliche Herrschaft der Ostsee',
      category: 'Geschichte',
      structure: {
        greeting: 'Willkommen zur Sitzung über die Hanse!',
        mainContent: 'Wir studieren das erste Kartell Europas — ein Handelsimperium ohne Armee',
        interactive: 'Fragen und Abschlussquiz',
        additional: 'Bilder von Hansestädten, Karten, Dokumente, Siegel',
        closing: 'Zusammenfassung'
      }
    },
    ru: {
      title: 'Ганза: картель и монополия',
      description: 'Как торговый союз контролировал цены, войны за монополию, блокады городов, экономическое господство Балтики',
      category: 'История',
      structure: {
        greeting: 'Добро пожаловать на занятие о Ганзе!',
        mainContent: 'Изучаем первый картель Европы — торговую империю без армии',
        interactive: 'Вопросы и итоговая викторина',
        additional: 'Изображения городов Ганзы, карты, документы, печати',
        closing: 'Подведение итогов'
      }
    }
  },
  'black-death-economy': {
    de: {
      title: 'Schwarzer Tod: Wirtschaftlicher Umbruch',
      description: 'Arbeitermangel, Löhne stiegen um das Dreifache, Bauernaufstände wegen Lohnstopps, Ende des Feudalismus',
      category: 'Geschichte',
      structure: {
        greeting: 'Willkommen zur Sitzung über den Schwarzen Tod!',
        mainContent: 'Wir untersuchen die wirtschaftlichen Folgen der Pest — was Europa für immer veränderte',
        interactive: 'Fragen und Abschlussquiz',
        additional: 'Bilder der Pest, Dokumente, Lohngrafiken, Karten',
        closing: 'Zusammenfassung'
      }
    },
    ru: {
      title: 'Чёрная смерть: экономический переворот',
      description: 'Дефицит рабочих, рост зарплат в 3 раза, крестьянские восстания из-за попыток заморозить зарплаты, конец феодализма',
      category: 'История',
      structure: {
        greeting: 'Добро пожаловать на занятие о Чёрной смерти!',
        mainContent: 'Изучаем экономические последствия чумы — то, что изменило Европу навсегда',
        interactive: 'Вопросы и итоговая викторина',
        additional: 'Изображения чумы, документы, графики зарплат, карты',
        closing: 'Подведение итогов'
      }
    }
  },
  'universities-riots': {
    de: {
      title: 'Universitäten: Aufstände und Privilegien',
      description: 'Studentengewalt, Massenschlägereien, wirtschaftliche Privilegien der Universitäten, Konflikte mit Bürgern, akademische Autonomie',
      category: 'Geschichte',
      structure: {
        greeting: 'Willkommen zur Sitzung über Universitäten!',
        mainContent: 'Wir untersuchen die dunkle Seite mittelalterlicher Universitäten — Gewalt, Privilegien und Macht',
        interactive: 'Fragen und Abschlussquiz',
        additional: 'Bilder von Universitäten, Dokumente, Karten, Siegel',
        closing: 'Zusammenfassung'
      }
    },
    ru: {
      title: 'Университеты: бунты и привилегии',
      description: 'Студенческое насилие, массовые драки, экономические привилегии университетов, конфликты с горожанами, академическая автономия',
      category: 'История',
      structure: {
        greeting: 'Добро пожаловать на занятие об университетах!',
        mainContent: 'Изучаем темную сторону средневековых университетов — насилие, привилегии и власть',
        interactive: 'Вопросы и итоговая викторина',
        additional: 'Изображения университетов, документы, карты, печати',
        closing: 'Подведение итогов'
      }
    }
  },
  'castle-warfare': {
    de: {
      title: 'Burgen: Kriegsarchitektur und Ruin',
      description: 'Baukosten = Königreichsbudget, Belagerungskrieg — Preis monatelangen Wartens, wie Burgen die Besitzer ruinierten',
      category: 'Geschichte',
      structure: {
        greeting: 'Willkommen zur Sitzung über Burgen!',
        mainContent: 'Wir betrachten Baukosten, Belagerungskrieg und die Wirtschaft mittelalterlicher Burgen',
        interactive: 'Fragen und Abschlussquiz',
        additional: 'Bilder von Burgen, Pläne, Rekonstruktionen',
        closing: 'Zusammenfassung'
      }
    },
    ru: {
      title: 'Замки: военная архитектура и разорение',
      description: 'Стоимость строительства = бюджет королевства, осадная война — цена месяцев ожидания, как замки разоряли владельцев',
      category: 'История',
      structure: {
        greeting: 'Добро пожаловать на занятие о замках!',
        mainContent: 'Изучаем стоимость строительства, осадную войну и экономику средневековых замков',
        interactive: 'Вопросы и итоговая викторина',
        additional: 'Изображения замков, планы, реконструкции',
        closing: 'Подведение итогов'
      }
    }
  },
  'stonehenge-astronomy': {
    de: {
      title: 'Stonehenge: Astronomie und Macht',
      description: 'Astronomische Präzision ohne Werkzeuge, soziale Organisation des Megaprojekts — wer hatte die Macht, solche Bauten zu koordinieren',
      category: 'Geschichte',
      structure: {
        greeting: 'Willkommen zur Sitzung über Stonehenge!',
        mainContent: 'Wir betrachten Astronomie, Bau und Macht im neolithischen Britannien',
        interactive: 'Fragen und Abschlussquiz',
        additional: 'Bilder von Stonehenge, Schemata und Rekonstruktionen',
        closing: 'Zusammenfassung'
      }
    },
    ru: {
      title: 'Стоунхендж: астрономия и власть',
      description: 'Астрономическая точность без инструментов, социальная организация мегапроекта, кто имел власть координировать такие стройки',
      category: 'История',
      structure: {
        greeting: 'Добро пожаловать на занятие о Стоунхендже!',
        mainContent: 'Изучаем астрономию, строительство и власть в неолитической Британии',
        interactive: 'Вопросы и итоговая викторина',
        additional: 'Изображения Стоунхенджа, схемы и реконструкции',
        closing: 'Подведение итогов'
      }
    }
  },
  'cleopatra-economist': {
    de: {
      title: 'Kleopatra: Politikerin und Ökonomin',
      description: 'Finanzierung der Armeen Cäsars und Antonius\', Wirtschaftspolitik Ägyptens, Handelskontrolle — die echte Politik hinter der Romantik',
      category: 'Geschichte',
      structure: {
        greeting: 'Willkommen zur Sitzung über Kleopatra!',
        mainContent: 'Wir betrachten die wirtschaftliche Seite ihrer Herrschaft: Finanzen, Handel und politische Bündnisse',
        interactive: 'Fragen und Abschlussquiz',
        additional: 'Bilder von Ägypten, Kleopatra und antiken Szenen',
        closing: 'Zusammenfassung'
      }
    },
    ru: {
      title: 'Клеопатра: политик и экономист',
      description: 'Финансирование армий Цезаря и Антония, экономическая политика Египта, контроль торговли — реальная политика за романтикой',
      category: 'История',
      structure: {
        greeting: 'Добро пожаловать на занятие о Клеопатре!',
        mainContent: 'Изучаем экономическую сторону правления: финансы, торговлю и политические союзы',
        interactive: 'Вопросы и итоговая викторина',
        additional: 'Изображения Египта, Клеопатры и античных сцен',
        closing: 'Подведение итогов'
      }
    }
  },
  'rome-insulae': {
    de: {
      title: 'Alltag in Rom: Insulae und Armut',
      description: 'Die Realität der römischen Stadt: Mietskasernen, Elend, soziale Ungleichheit — was Filme nicht zeigen',
      category: 'Geschichte',
      structure: {
        greeting: 'Willkommen zur Sitzung über den Alltag im alten Rom!',
        mainContent: 'Wir betrachten das Leben in den Insulae, die Armut der Plebejer und das soziale Gefälle',
        interactive: 'Fragen und Abschlussquiz',
        additional: 'Bilder von Insulae, Alltagsszenen und Überresten',
        closing: 'Zusammenfassung und Bezug zur heutigen Stadtarmut'
      }
    },
    ru: {
      title: 'Повседневная жизнь в Риме: инсулы и нищета',
      description: 'Реальность римского города: доходные трущобы, нищета, социальное неравенство — то, о чём молчат фильмы',
      category: 'История',
      structure: {
        greeting: 'Добро пожаловать на занятие о повседневной жизни в Древнем Риме!',
        mainContent: 'Изучаем жизнь в инсулах, нищету плебса и социальный разрыв',
        interactive: 'Вопросы и итоговая викторина',
        additional: 'Изображения инсул, бытовых сцен и сохранившихся остатков',
        closing: 'Подведение итогов и связь с современной городской бедностью'
      }
    }
  },
  'google-earth': {
    de: {
      title: 'Google Earth: Unsere Erde aus dem All',
      description: 'Praktische Sitzung: Wir lernen, die Erde mit Google Earth zu erkunden und interessante Orte auf der Karte zu finden',
      category: 'Geografie',
      structure: {
        greeting: 'Willkommen zur Sitzung mit Google Earth!',
        mainContent: 'Kurze Einführung in das Werkzeug Google Earth und seine Einsatzmöglichkeiten im Unterricht',
        interactive: 'Praxisaufgabe: Finde spannende Orte auf dem Planeten',
        additional: 'Wir arbeiten direkt im Browser mit Google Earth',
        closing: 'Wir besprechen die gefundenen Orte und Eindrücke'
      }
    },
    ru: {
      title: 'Google Earth: наша планета из космоса',
      description: 'Практическое занятие: учимся исследовать Землю с помощью Google Earth и находим интересные точки на карте',
      category: 'География',
      structure: {
        greeting: 'Добро пожаловать на занятие Google Earth!',
        mainContent: 'Краткое знакомство с инструментом Google Earth и его возможностями для обучения',
        interactive: 'Практическое задание: найти интересные места на планете',
        additional: 'Работаем прямо в браузере с помощью Google Earth',
        closing: 'Обсуждаем найденные места и впечатления'
      }
    }
  },
  'ai-history': {
    de: {
      title: 'Geschichte der Künstlichen Intelligenz',
      description: 'Von logischen Maschinen bis zu neuronalen Netzen – Schlüsselmomente, kluge Anekdoten und liebenswerte Fakten',
      category: 'Wissenschaft',
      structure: {
        greeting: 'Willkommen zur Sitzung über die Geschichte der KI!',
        mainContent: 'Wir verfolgen den Weg von Turing und der Dartmouth‑Konferenz über ELIZA und Deep Blue bis zu AlphaGo und ChatGPT',
        interactive: 'Fragen, Zwischen‑Quizze und Abschlussquiz',
        additional: 'Historische Fotos, Diagramme und humorvolle Geschichten',
        closing: 'Zusammenfassung und Diskussion: Was lernen wir aus 70 Jahren KI‑Geschichte?'
      }
    },
    ru: {
      title: 'История искусственного интеллекта',
      description: 'От «логических машин» до нейросетей — ключевые вехи, умные анекдоты и любопытные факты',
      category: 'Наука',
      structure: {
        greeting: 'Добро пожаловать на занятие об истории ИИ!',
        mainContent: 'Проследим путь от Тьюринга и Дартмута до ELIZA, Deep Blue, AlphaGo и ChatGPT',
        interactive: 'Вопросы, промежуточные викторины и итоговый тест',
        additional: 'Исторические фото, схемы и забавные истории',
        closing: 'Подведение итогов: какие уроки даёт нам история ИИ'
      }
    }
  },
  'alexander-anecdotes': {
    de: {
      title: 'Alexander der Große: dreißig schlaue Geschichten',
      description:
        'Episoden aus dem Leben Alexanders III. nach Plutarch, Arrian, Diodor, Curtius Rufus u.a. — Witz, Stolz und List; mit Zwischenquizzen und Abschlusstest.',
      category: 'Geschichte',
      structure: {
        greeting: 'Willkommen zur Alexander-Sitzung!',
        mainContent:
          'Dreißig kurze Geschichten — vom Fest Philipps bis zum Spiegel vor den Gesandten — und die Frage, was Überlieferung, was literarische Pointe ist',
        interactive: 'Zehn Mini-Quizze (je drei Fragen) und ein Abschlusstest mit 30 Fragen',
        additional: 'Pro Erzählfolie ein Bild; Dateinamen siehe IMAGE_LIST.html',
        closing:
          'Fazit: antike Autoren formten Alexanders Bild — Fakt, Gerücht und Kunstgriff zu unterscheiden bleibt nützlich'
      }
    },
    ru: {
      title: 'Александр Македонский: тридцать остроумных историй',
      description:
        'Эпизоды из жизни Александра III по Плутарху, Арриану, Диодору, Курцию Руфу и др.: остроумие, дерзость и характер — с промежуточными викторинами и итоговым тестом.',
      category: 'История',
      structure: {
        greeting: 'Добро пожаловать на занятие об Александре Македонском!',
        mainContent:
          'Тридцать коротких историй — от пира Филиппа до зеркала перед послами — и обсуждение, что в них достоверно, а что литературная полировка',
        interactive: 'Десять мини-викторин по три вопроса и финальный тест на 30 вопросов',
        additional: 'На каждом сюжетном слайде — иллюстрация; подбор по IMAGE_LIST.html',
        closing:
          'Итог: античные авторы создали образ Александра — различать факт, слух и художественный штрих полезно всегда'
      }
    }
  },
  'caesar-anecdotes': {
    de: {
      title: 'Cäsar: dreißig schlaue Geschichten',
      description:
        'Episoden aus dem Leben Gaius Iulius Cäsars nach Sueton, Plutarch, Cicero u.a. — Witz, Mut und Charakter; mit Zwischenquizzen und Abschlusstest.',
      category: 'Geschichte',
      structure: {
        greeting: 'Willkommen zur Cäsar-Sitzung!',
        mainContent:
          'Dreißig kurze Geschichten — von der Piratengefangenschaft bis zu den Iden des März — und die Frage, was Überlieferung, was literarische Pointe ist',
        interactive: 'Zehn Mini-Quizze (je drei Fragen) und ein Abschlusstest mit 30 Fragen',
        additional: 'Pro Erzählfolie ein Bild; Dateinamen siehe IMAGE_LIST.html',
        closing:
          'Fazit: antike Autoren formten Cäsars Bild — Fakt, Gerücht und Kunstgriff zu unterscheiden bleibt nützlich'
      }
    },
    ru: {
      title: 'Цезарь: тридцать остроумных историй',
      description:
        'Эпизоды из жизни Гая Юлия Цезаря по Светонию, Плутарху, Цицерону и др.: остроумие, дерзость и характер — с промежуточными викторинами и итоговым тестом.',
      category: 'История',
      structure: {
        greeting: 'Добро пожаловать на занятие о Цезаре!',
        mainContent:
          'Тридцать коротких историй — от пиратского плена до мартовских ид — и обсуждение, что в них достоверно, а что литературная полировка',
        interactive: 'Десять мини-викторин по три вопроса и финальный тест на 30 вопросов',
        additional: 'На каждом сюжетном слайде — иллюстрация; подбор по IMAGE_LIST.html',
        closing:
          'Итог: античные авторы создали образ Цезаря — различать факт, слух и художественный штрих полезно всегда'
      }
    }
  },
  'napoleon-anecdotes': {
    de: {
      title: 'Napoleon: dreißig schlaue Geschichten',
      description:
        'Episoden zu Charakter, Armee, Witz, Joséphine, Politik, Niederlagen und Alltag — von der Krönung bis St. Helena; mit Zwischenquizzen und Abschlusstest.',
      category: 'Geschichte',
      structure: {
        greeting: 'Willkommen zur Napoleon-Sitzung!',
        mainContent:
          'Dreißig kurze Geschichten — von Größe und Laplace bis Waterloo und letzte Worte — und die Frage, was Überlieferung, was Anekdote ist',
        interactive: 'Zehn Mini-Quizze (je drei Fragen) und ein Abschlusstest mit 30 Fragen',
        additional: 'Pro Erzählfolie ein Bild; Dateinamen siehe IMAGE_LIST.html',
        closing:
          'Fazit: Napoleons Bild entstand aus Chroniken, Memoiren und Anekdoten — Ebenen der Glaubwürdigkeit zu unterscheiden bleibt nützlich'
      }
    },
    ru: {
      title: 'Наполеон: тридцать остроумных историй',
      description:
        'Эпизоды о характере, армии, остроумии, Жозефине, политике, поражениях и быте: от коронации до Святой Елены — с промежуточными викторинами и итоговым тестом.',
      category: 'История',
      structure: {
        greeting: 'Добро пожаловать на занятие о Наполеоне!',
        mainContent:
          'Тридцать коротких историй — от роста и Лапласа до Ватерлоо и последних слов — и обсуждение, где факт, где литература и где устная традиция',
        interactive: 'Десять мини-викторин по три вопроса и финальный тест на 30 вопросов',
        additional: 'На каждом сюжетном слайде — иллюстрация; подбор по IMAGE_LIST.html',
        closing:
          'Итог: образ Наполеона сложился из хроник, мемуаров и анекдотов — различать уровни достоверности полезно всегда'
      }
    }
  },
  'writing-control': {
    de: {
      title: 'Schrift: Kontrolle und Macht',
      description:
        'Wie Schrift Elite und Staat diente – vom sumerischen Tontafelbuch bis zu Kaiserprüfungen und Leseverboten; echte Geschichten und Dokumente, keine erfundenen «Witze».',
      category: 'Geschichte',
      structure: {
        greeting: 'Willkommen zur Sitzung über Schrift und Macht!',
        mainContent:
          'Wir verfolgen, wer Zeichen beherrschte, wer «mündlich» blieb und wie Aufzeichnungen Zugang zu Ressourcen und Bedeutungen öffneten oder verschlossen',
        interactive: 'Zwischenquizze und Abschlusstest mit 30 Fragen',
        additional: 'Auf jedem Folienbild eine Illustration; Bilderliste unter IMAGE_LIST.html',
        closing:
          'Fazit: Alphabetisierung ist kein neutrales Handwerk, sondern ein Feld der Auseinandersetzung um Kontrolle'
      }
    },
    ru: {
      title: 'Письменность: контроль и власть',
      description:
        'Как письмо служило элите и государству: от шумерских табличек до имперских экзаменов и запретов; реальные истории и документы, а не выдуманные «анекдоты».',
      category: 'История',
      structure: {
        greeting: 'Добро пожаловать на занятие о письменности и власти!',
        mainContent:
          'Проследим, кто владел знаками, кто оставался «у устной» правды и как записи открывали или закрывали доступ к ресурсам и смыслам',
        interactive: 'Промежуточные викторины и итоговый тест из 30 вопросов',
        additional: 'На каждом слайде — иллюстрация; подбор по списку IMAGE_LIST.html',
        closing: 'Итог: грамотность — не нейтральный навык, а поле борьбы за контроль'
      }
    }
  },
  'ai-modern': {
    de: {
      title: 'Moderne KI: Fähigkeiten und Grenzen',
      description: 'Was heutige KI wirklich kann, wo sie scheitert und wie sie Arbeit, Bildung und Kreativität verändert',
      category: 'Wissenschaft',
      structure: {
        greeting: 'Willkommen zur Sitzung über moderne KI!',
        mainContent: 'Wir besprechen ChatGPT, Bildgeneratoren, reale Anwendungsfälle, Risiken und sinnvolle Einsatzregeln',
        interactive: 'Diskussionen, Mini‑Umfragen und Quiz‑Blöcke',
        additional: 'Beispiele für Prompts, typische Fehler und komische KI‑Pannen',
        closing: 'Zusammenfassung: Wie nutzen wir KI als Werkzeug – nicht als Orakel?'
      }
    },
    ru: {
      title: 'Современный ИИ: возможности и ограничения',
      description: 'Что реально умеет ИИ сегодня, где он ошибается и как меняет работу, образование и творчество',
      category: 'Наука',
      structure: {
        greeting: 'Добро пожаловать на занятие о современном ИИ!',
        mainContent: 'Обсудим ChatGPT, генерацию изображений, реальные кейсы, риски и правила разумного использования',
        interactive: 'Обсуждения, мини‑голосования и блоки викторин',
        additional: 'Примеры запросов, типичные ошибки и забавные провалы ИИ',
        closing: 'Подведение итогов: как использовать ИИ как инструмент, а не «оракул»'
      }
    }
  }
}

export function getTranslatedSession(sessionId: string, language: Language) {
  const translations = sessionTranslations[sessionId]
  if (!translations) return null
  return translations[language]
}



