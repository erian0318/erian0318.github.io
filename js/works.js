/* Project data and rendering for works.html / project.html */
(function () {
  const PROJECTS = [
    {
      slug: "wish-you-were-here",
      cat: "photoshop",
      year: "2025",
      ar: "1 / 1",
      cover: "works/wish-01.webp",
      title: {
        pl: "Wish You Were Here",
        en: "Wish You Were Here",
        ru: "Wish You Were Here"
      },
      subtitle: {
        pl: "Redesign okładki Pink Floyd",
        en: "Pink Floyd cover redesign",
        ru: "Редизайн обложки Pink Floyd"
      },
      lead: {
        pl: "Nowa interpretacja okładki Pink Floyd: cztery kieliszki, światło i cisza. Projekt obejmuje okładkę, tył, label winyla i mockup.",
        en: "A new take on the Pink Floyd cover: four glasses, light and silence. The project covers the sleeve, back cover, vinyl label and a mockup.",
        ru: "Новая интерпретация обложки Pink Floyd: четыре бокала, свет и тишина. В проекте — конверт, задник, лейбл винила и мокап."
      },
      body: {
        pl: [
          "Klasyk Pink Floyd opowiada o nieobecności. Zamiast powtarzać oryginalny koncept, zbudowałem własną scenę: cztery kieliszki w świetle lampy, jeden pusty — jak czwarty członek zespołu, którego już nie ma.",
          "Zdjęcie zrobiłem sam, a potem dopracowałem kolor i światło w Photoshopie. Typografia to szeroki serif w kontraście do czerni; całość składa się w spójny zestaw okładki, tylnej strony i labelu."
        ],
        en: [
          "The Pink Floyd classic is about absence. Instead of repeating the original concept, I built my own scene: four glasses in lamplight, one empty — like the fourth band member who is no longer there.",
          "I took the photograph myself and then refined colour and light in Photoshop. The typography is a wide serif against black; the whole thing works as one set: sleeve, back cover and label."
        ],
        ru: [
          "Классика Pink Floyd — про отсутствие. Вместо повтора оригинального концепта я собрал свою сцену: четыре бокала в свете лампы, один пустой — как четвёртый участник группы, которого больше нет.",
          "Фотографию я снял сам, а потом доработал цвет и свет в Photoshop. Типографика — широкий serif в контрасте с чёрным; всё складывается в единый набор: конверт, задник и лейбл."
        ]
      },
      scope: {
        pl: ["Koncepcja i kierunek artystyczny", "Fotografia i retusz", "Typografia i skład", "Przygotowanie do druku"],
        en: ["Concept and art direction", "Photography and retouching", "Typography and layout", "Print preparation"],
        ru: ["Концепция и арт-дирекшн", "Фотография и ретушь", "Типографика и вёрстка", "Подготовка к печати"]
      },
      type: { pl: "Opakowanie / print / fotografia", en: "Packaging / print / photography", ru: "Упаковка / печать / фотография" },
      tools: "Photoshop, Illustrator, Nikon D5100",
      role: { pl: "Projekt własny", en: "Self-initiated", ru: "Собственный проект" },
      gallery: [
        { src: "works/wish-02.webp", cap: { pl: "Winyl 12″ — label i wkładka", en: "12″ vinyl — label and insert", ru: "Винил 12″ — лейбл и вкладыш" } },
        { src: "works/wish-03.webp", cap: { pl: "Mockup zestawu", en: "Packaging mockup", ru: "Мокап набора" } },
        { src: "works/wish-04.webp", cap: { pl: "Tył okładki — tracklista", en: "Back cover — track list", ru: "Задник — треклист" } }
      ]
    },
    {
      slug: "mystic-festival",
      cat: "figma",
      year: "2026",
      ar: "16 / 9",
      cover: "works/mystic-s01.webp",
      title: { pl: "Mystic Festival", en: "Mystic Festival", ru: "Mystic Festival" },
      subtitle: {
        pl: "Identyfikacja wizualna",
        en: "Visual identity",
        ru: "Визуальная айдентика"
      },
      lead: {
        pl: "Identyfikacja wizualna dla Mystic Festival w Gdańsku — corocznego festiwalu metalowego w Polsce: znak, typografia, paleta i system nośników.",
        en: "Visual identity concept for Mystic Festival in Gdańsk — an annual metal festival in Poland: mark, typography, palette and a media system.",
        ru: "Визуальная айдентика для Mystic Festival в Гданьске — ежегодного метал-фестиваля в Польше: знак, типографика, палитра и система носителей."
      },
      body: {
        pl: [
          "Punktem wyjścia była mapa skojarzeń: metal, morze, żuraw, koza i pianino. Z tych tropów powstał znak — koza na ramieniu żurawia — oraz gotycki krój Grenze Gotisch, który łączy historyczną formę z undergroundowym charakterem.",
          "System obejmuje wersje logo na czerni, granacie, bordzie i bieli, paletę z kontrastem sprawdzonym pod kątem czytelności oraz zasady używania typografii. Całość zamknąłem w prezentacji koncepcji."
        ],
        en: [
          "The starting point was a mind map: metal, the sea, the crane, a goat and a piano. Those leads became a mark — a goat on the crane's arm — and the Gothic typeface Grenze Gotisch, which joins a historical form with an underground character.",
          "The system includes logo versions on black, navy, burgundy and white, a palette with contrast checked for legibility, and rules for using the type. Everything is wrapped in a concept presentation."
        ],
        ru: [
          "Отправной точкой стала карта ассоциаций: металл, море, журавль, коза и пианино. Из этих следов появился знак — коза на плече журавля — и готический шрифт Grenze Gotisch, соединяющий историческую форму с андеграундным характером.",
          "В систему входят версии логотипа на чёрном, синем, бордовом и белом, палитра с проверенным контрастом и правила использования типографики. Всё собрано в презентацию концепции."
        ]
      },
      scope: {
        pl: ["Research i mapa skojarzeń", "Znak i wersje logo", "Typografia i paleta", "Prezentacja koncepcji"],
        en: ["Research and mind map", "Mark and logo versions", "Typography and palette", "Concept presentation"],
        ru: ["Ресёрч и карта ассоциаций", "Знак и версии логотипа", "Типографика и палитра", "Презентация концепции"]
      },
      type: { pl: "Branding / key visual", en: "Branding / key visual", ru: "Брендинг / key visual" },
      tools: "Illustrator, InDesign, Figma",
      role: { pl: "Projekt studencki", en: "University project", ru: "Учебный проект" },
      gallery: [
        { src: "works/mystic-s02.webp", cap: { pl: "Slajd 2", en: "Slide 2", ru: "Слайд 2" } },
        { src: "works/mystic-s03.webp", cap: { pl: "Slajd 3", en: "Slide 3", ru: "Слайд 3" } },
        { src: "works/mystic-s04.webp", cap: { pl: "Slajd 4", en: "Slide 4", ru: "Слайд 4" } },
        { src: "works/mystic-s05.webp", cap: { pl: "Slajd 5", en: "Slide 5", ru: "Слайд 5" } },
        { src: "works/mystic-s06.webp", cap: { pl: "Slajd 6", en: "Slide 6", ru: "Слайд 6" } },
        { src: "works/mystic-s07.webp", cap: { pl: "Slajd 7", en: "Slide 7", ru: "Слайд 7" } },
        { src: "works/mystic-s08.webp", cap: { pl: "Slajd 8", en: "Slide 8", ru: "Слайд 8" } },
        { src: "works/mystic-s09.webp", cap: { pl: "Slajd 9", en: "Slide 9", ru: "Слайд 9" } },
        { src: "works/mystic-s10.webp", cap: { pl: "Slajd 10", en: "Slide 10", ru: "Слайд 10" } },
        { src: "works/mystic-s11.webp", cap: { pl: "Slajd 11", en: "Slide 11", ru: "Слайд 11" } },
        { src: "works/mystic-s12.webp", cap: { pl: "Slajd 12", en: "Slide 12", ru: "Слайд 12" } },
        { src: "works/mystic-s13.webp", cap: { pl: "Slajd 13", en: "Slide 13", ru: "Слайд 13" } },
        { src: "works/mystic-s14.webp", cap: { pl: "Slajd 14", en: "Slide 14", ru: "Слайд 14" } },
        { src: "works/mystic-s15.webp", cap: { pl: "Slajd 15", en: "Slide 15", ru: "Слайд 15" } },
        { src: "works/mystic-s16.webp", cap: { pl: "Slajd 16", en: "Slide 16", ru: "Слайд 16" } },
        { src: "works/mystic-s17.webp", cap: { pl: "Slajd 17", en: "Slide 17", ru: "Слайд 17" } },
        { src: "works/mystic-s18.webp", cap: { pl: "Slajd 18", en: "Slide 18", ru: "Слайд 18" } },
        { src: "works/mystic-s19.webp", cap: { pl: "Slajd 19", en: "Slide 19", ru: "Слайд 19" } },
        { src: "works/mystic-s20.webp", cap: { pl: "Slajd 20", en: "Slide 20", ru: "Слайд 20" } }, }, }, }, }, }, }, }, }, }, }
      ]
    },
    {
      slug: "gill-sans",
      cat: "indesign",
      year: "2026",
      ar: "3 / 2",
      cover: "works/gill-p01.webp",
      title: { pl: "Gill Sans", en: "Gill Sans", ru: "Gill Sans" },
      subtitle: {
        pl: "Specimen book",
        en: "Specimen book",
        ru: "Specimen book"
      },
      lead: {
        pl: "16-stronicowy drukowany specimen poświęcony krojowi Gill Sans — od historii po współczesne zastosowania.",
        en: "A 16-page printed specimen for Gill Sans — from its history to contemporary use.",
        ru: "16-страничный печатный specimen шрифта Gill Sans — от истории до современных применений."
      },
      body: {
        pl: [
          "Projekt łączy research typograficzny z układem redakcyjnym: zdjęcia z Londynu, cytaty, alfabet i próbki krojów. Każda rozkładówka ma własny rytm, ale całość trzyma się jednej siatki.",
          "Dopracowałem format, papier i przygotowanie do druku — od pierwszej rozkładówki do pliku PDF ze spadami. Nakład: 1 egzemplarz, druk cyfrowy."
        ],
        en: [
          "The book combines typographic research with editorial layout: London photographs, quotes, alphabets and type samples. Each spread has its own rhythm, but the whole stays on one grid.",
          "I worked through format, paper and print preparation — from the first spread to a PDF with bleed. Print run: one copy, digital printing."
        ],
        ru: [
          "Книга соединяет типографический ресёрч с редакционной вёрсткой: фотографии Лондона, цитаты, алфавиты и образцы шрифта. У каждого разворота свой ритм, но всё держится на одной сетке.",
          "Я проработал формат, бумагу и подготовку к печати — от первого разворота до PDF с вылетами. Тираж: 1 экземпляр, цифровая печать."
        ]
      },
      scope: {
        pl: ["Research i tekst", "Siatka i skład", "Typografia i próbki", "Przygotowanie do druku"],
        en: ["Research and copy", "Grid and layout", "Typography and specimens", "Print preparation"],
        ru: ["Ресёрч и текст", "Сетка и вёрстка", "Типографика и образцы", "Подготовка к печати"]
      },
      type: { pl: "Print / typografia / publikacja", en: "Print / typography / publication", ru: "Печать / типографика / издание" },
      tools: "InDesign, Photoshop, Illustrator",
      role: { pl: "Projekt studencki", en: "University project", ru: "Учебный проект" },
      gallery: [
        { src: "works/gill-sp01.webp", cap: { pl: "Rozkładówka 2–3", en: "Spread 2–3", ru: "Разворот 2–3" } },
        { src: "works/gill-sp02.webp", cap: { pl: "Rozkładówka 4–5", en: "Spread 4–5", ru: "Разворот 4–5" } },
        { src: "works/gill-sp03.webp", cap: { pl: "Rozkładówka 6–7", en: "Spread 6–7", ru: "Разворот 6–7" } },
        { src: "works/gill-sp04.webp", cap: { pl: "Rozkładówka 8–9", en: "Spread 8–9", ru: "Разворот 8–9" } },
        { src: "works/gill-sp05.webp", cap: { pl: "Rozkładówka 10–11", en: "Spread 10–11", ru: "Разворот 10–11" } },
        { src: "works/gill-sp06.webp", cap: { pl: "Rozkładówka 12–13", en: "Spread 12–13", ru: "Разворот 12–13" } },
        { src: "works/gill-sp07.webp", cap: { pl: "Rozkładówka 14–15", en: "Spread 14–15", ru: "Разворот 14–15" } },
        { src: "works/gill-sp08.webp", cap: { pl: "Rozkładówka 16–17", en: "Spread 16–17", ru: "Разворот 16–17" } },
        { src: "works/gill-sp09.webp", cap: { pl: "Rozkładówka 18–19", en: "Spread 18–19", ru: "Разворот 18–19" } },
        { src: "works/gill-sp10.webp", cap: { pl: "Rozkładówka 20–21", en: "Spread 20–21", ru: "Разворот 20–21" } },
        { src: "works/gill-sp11.webp", cap: { pl: "Rozkładówka 22–23", en: "Spread 22–23", ru: "Разворот 22–23" } },
        { src: "works/gill-sp12.webp", cap: { pl: "Rozkładówka 24–25", en: "Spread 24–25", ru: "Разворот 24–25" } },
        { src: "works/gill-sp13.webp", cap: { pl: "Rozkładówka 26–27", en: "Spread 26–27", ru: "Разворот 26–27" } },
        { src: "works/gill-sp14.webp", cap: { pl: "Rozkładówka 28–29", en: "Spread 28–29", ru: "Разворот 28–29" } },
        { src: "works/gill-sp15.webp", cap: { pl: "Strona 30", en: "Page 30", ru: "Страница 30" } }
      ]
    },
    {
      slug: "3d-products",
      cat: "fusion",
      year: "2026",
      ar: "16 / 9",
      cover: "works/3d-organizer.webp",
      title: {
        pl: "3D — seria produktów",
        en: "3D — product series",
        ru: "3D — серия продуктов"
      },
      subtitle: {
        pl: "Modelowanie i rendering",
        en: "Modelling and rendering",
        ru: "Моделирование и рендеринг"
      },
      lead: {
        pl: "Modele i rendery produktów: organizery, talerze, podstawa pod klucze i podstawa pod wino.",
        en: "Product models and renders: organisers, plates, a key holder and a wine stand.",
        ru: "Модели и рендеры продуктов: органайзеры, тарелки, держатель для ключей и подставка для вина."
      },
      body: {
        pl: [
          "Projektuję w Autodesk Fusion 360 — od bryły i proporcji po czysty render. Pracuję nad ergonomią, grubością materiału i detalem, który później widać w katalogu.",
          "Seria obejmuje modularny organizer, zestaw talerzy, uchwyt na klucze i podstawkę pod wino. Rendery są gotowe do prezentacji i sprzedaży online."
        ],
        en: [
          "I design in Autodesk Fusion 360 — from the solid and proportions to a clean render. I work on ergonomics, material thickness and the detail that later shows in a catalogue.",
          "The series includes a modular organiser, a plate set, a key holder and a wine stand. The renders are ready for presentations and online sales."
        ],
        ru: [
          "Проектирую в Autodesk Fusion 360 — от объёма и пропорций до чистого рендера. Работаю над эргономикой, толщиной материала и деталью, которая потом видна в каталоге.",
          "В серию входят модульный органайзер, набор тарелок, держатель для ключей и подставка для вина. Рендеры готовы для презентаций и онлайн-продаж."
        ]
      },
      scope: {
        pl: ["Modelowanie 3D", "Materiały i światło", "Rendering", "Prezentacja produktu"],
        en: ["3D modelling", "Materials and lighting", "Rendering", "Product presentation"],
        ru: ["3D-моделирование", "Материалы и свет", "Рендеринг", "Презентация продукта"]
      },
      type: { pl: "Produkt / 3D", en: "Product / 3D", ru: "Продукт / 3D" },
      tools: "Autodesk Fusion 360",
      role: { pl: "Projekt studencki", en: "University project", ru: "Учебный проект" },
      gallery: [
        { src: "works/3d-plates.webp", cap: { pl: "Arctic plate set", en: "Arctic plate set", ru: "Набор тарелок Arctic" } },
        { src: "works/3d-port.webp", cap: { pl: "Port key holder", en: "Port key holder", ru: "Держатель для ключей" } },
        { src: "works/3d-stand.webp", cap: { pl: "Stojak", en: "Stand", ru: "Стойка" } }
      ]
    },
    {
      slug: "awareness-posters",
      cat: "illustrator",
      year: "2026",
      ar: "2 / 3",
      cover: "works/poster-ocean.webp",
      title: {
        pl: "Awareness posters",
        en: "Awareness posters",
        ru: "Плакаты о важном"
      },
      subtitle: {
        pl: "Seria plakatów",
        en: "Poster series",
        ru: "Серия плакатов"
      },
      lead: {
        pl: "Seria plakatów o ekologii i odpowiedzialności: mocny typ, kilka kolorów i jeden czytelny komunikat.",
        en: "A poster series on ecology and responsibility: strong type, a few colours and one clear message.",
        ru: "Серия плакатов об экологии и ответственности: сильная типографика, несколько цветов и один понятный посыл."
      },
      body: {
        pl: [
          "Plakaty powstały jako ćwiczenie z kompozycji i komunikacji: duży napis, ograniczona paleta i ilustracja, która niesie treść. Każdy projekt ma działać z daleka i w internecie.",
          "Seria obejmuje kampanię sprzątania oceanów i polską akcję ekologiczną. Pracowałem nad hierarchią, kontrastem i przygotowaniem do druku."
        ],
        en: [
          "The posters started as a composition and communication exercise: large type, a limited palette and an illustration that carries the message. Each one has to work from a distance and online.",
          "The series includes an ocean cleanup campaign and a Polish ecology action. I worked on hierarchy, contrast and print preparation."
        ],
        ru: [
          "Плакаты начались как упражнение на композицию и коммуникацию: крупный шрифт, ограниченная палитра и иллюстрация, которая несёт смысл. Каждый должен работать издалека и в интернете.",
          "В серию входят кампания по очистке океана и польская экологическая акция. Я работал над иерархией, контрастом и подготовкой к печати."
        ]
      },
      scope: {
        pl: ["Koncepcja i hasło", "Ilustracja", "Typografia", "Przygotowanie do druku"],
        en: ["Concept and copy", "Illustration", "Typography", "Print preparation"],
        ru: ["Концепция и слоган", "Иллюстрация", "Типографика", "Подготовка к печати"]
      },
      type: { pl: "Plakat / kampania", en: "Poster / campaign", ru: "Плакат / кампания" },
      tools: "Photoshop, Illustrator",
      role: { pl: "Projekt studencki", en: "University project", ru: "Учебный проект" },
      gallery: [
        { src: "works/poster-eco.webp", cap: { pl: "Ekologia na wiosnę 2026", en: "Spring ecology 2026", ru: "Экология весной 2026" } },
        { src: "works/poster-butterfly.webp", cap: { pl: "Powrót motyla — edycja redakcyjna", en: "Butterfly return — editorial poster", ru: "Возвращение бабочки — редакционный плакат" } }
      ]
    },
    {
      slug: "mystic-protopersonas",
      cat: "figma",
      year: "2026",
      ar: "16 / 9",
      cover: "works/mystic-p01.webp",
      title: { pl: "Mystic Festival — Protopersony", en: "Mystic Festival — Proto-personas", ru: "Mystic Festival — Протоперсоны" },
      subtitle: {
        pl: "Persony użytkowników / badania",
        en: "User personas / research",
        ru: "Пользовательские персоны / исследование"
      },
      lead: {
        pl: "Zestaw protoperson dla Mystic Festival: 10 profili uczestników festiwalu, pomagających lepiej projektować komunikację i materiały.",
        en: "A proto-persona set for Mystic Festival: 10 attendee profiles to guide communication and design decisions.",
        ru: "Набор протоперсон для Mystic Festival: 10 профилей посетителей фестиваля для лучшего проектирования коммуникации и материалов."
      },
      body: {
        pl: [
          "Protopersony powstały jako etap przygotowawczy do projektu identyfikacji Mystic Festival. Każda persona opisuje inny typ uczestnika: wiek, motywacje, cele i sposób korzystania z materiałów festiwalu.",
          "To narzędzie projektowe, które pomaga sprawdzić, czy identyfikacja i komunikacja trafiają do różnych grup odbiorców."
        ],
        en: [
          "These proto-personas were created as a preparatory stage for the Mystic Festival identity project. Each persona describes a different attendee type: age, motivations, goals and how they interact with festival materials.",
          "It’s a design tool that helps test whether the identity and communication work for different audience groups."
        ],
        ru: [
          "Протоперсоны были сделаны как подготовительный этап проекта айдентики Mystic Festival. Каждая персона описывает свой тип посетителя: возраст, мотивации, цели и то, как человек взаимодействует с материалами фестиваля.",
          "Это проектный инструмент, который помогает проверить, работает ли айдентика и коммуникация для разных групп аудитории."
        ]
      },
      scope: {
        pl: ["Research odbiorców", "Protopersony", "Prezentacja w Figmie"],
        en: ["Audience research", "Proto-personas", "Figma presentation"],
        ru: ["Исследование аудитории", "Протоперсоны", "Презентация в Figma"]
      },
      type: { pl: "UX / research / prezentacja", en: "UX / research / presentation", ru: "UX / исследование / презентация" },
      tools: "Figma",
      role: { pl: "Projekt studencki", en: "University project", ru: "Учебный проект" },
      gallery: [
        { src: "works/mystic-p01.webp", cap: { pl: "Protopersony — wprowadzenie", en: "Proto-personas — intro", ru: "Протоперсоны — введение" } },
        { src: "works/mystic-p02.webp", cap: { pl: "Protopersona: Karol", en: "Proto-persona: Karol", ru: "Протоперсона: Karol" } },
        { src: "works/mystic-p03.webp", cap: { pl: "Protopersona: Marta", en: "Proto-persona: Marta", ru: "Протоперсона: Marta" } },
        { src: "works/mystic-p04.webp", cap: { pl: "Protopersona: Tomasz", en: "Proto-persona: Tomasz", ru: "Протоперсона: Tomasz" } },
        { src: "works/mystic-p05.webp", cap: { pl: "Protopersona: Ewa", en: "Proto-persona: Ewa", ru: "Протоперсона: Ewa" } },
        { src: "works/mystic-p06.webp", cap: { pl: "Protopersona: Lars", en: "Proto-persona: Lars", ru: "Протоперсона: Lars" } },
        { src: "works/mystic-p07.webp", cap: { pl: "Protopersona: Olivia", en: "Proto-persona: Olivia", ru: "Протоперсона: Olivia" } },
        { src: "works/mystic-p08.webp", cap: { pl: "Protopersona: Piotr", en: "Proto-persona: Piotr", ru: "Протоперсона: Piotr" } },
        { src: "works/mystic-p09.webp", cap: { pl: "Protopersona: Kasia", en: "Proto-persona: Kasia", ru: "Протоперсона: Kasia" } },
        { src: "works/mystic-p10.webp", cap: { pl: "Protopersona: Michał", en: "Proto-persona: Michał", ru: "Протоперсона: Michał" } },
        { src: "works/mystic-p11.webp", cap: { pl: "Protopersona: Daria", en: "Proto-persona: Daria", ru: "Протоперсона: Daria" } }
      ]
    }
  ];

  const CATS = ["all", "photoshop", "illustrator", "indesign", "figma", "fusion"];

  function lang() { return window.SITE ? window.SITE.lang : "pl"; }
  function t(key) { return window.SITE ? window.SITE.t(key) : key; }
  function inLang(obj) { return obj ? (obj[lang()] || obj.pl) : ""; }
  function withLang(url) {
    const l = lang();
    if (l === "pl") return url;
    return url + (url.includes("?") ? "&" : "?") + "lang=" + l;
  }

  function catLabel(id) {
    return t("cat." + id);
  }

  function cardHTML(p) {
    const title = inLang(p.title);
    return `<a class="card reveal" href="${withLang("project.html?p=" + p.slug)}" style="--ar:${p.ar}">
      <div class="card__img"><img src="${p.cover}" alt="${title} — ${inLang(p.subtitle)}" loading="lazy" decoding="async"></div>
      <div class="card__meta"><span>${catLabel(p.cat)}</span><span>${p.year}</span></div>
      <div class="card__title">${title}</div>
    </a>`;
  }

  function renderWorks() {
    const grid = document.getElementById("grid");
    if (!grid) return;
    const filters = document.getElementById("filters");
    const params = new URLSearchParams(location.search);
    const current = CATS.includes(params.get("c")) ? params.get("c") : "all";

    if (filters) {
      filters.innerHTML = CATS.map(id =>
        `<button type="button" class="chip ${id === current ? "on" : ""}" data-cat="${id}">${id === "all" ? t("works.all") : catLabel(id)}</button>`
      ).join("");
      filters.querySelectorAll("[data-cat]").forEach(btn => {
        btn.addEventListener("click", () => {
          const u = new URL(location.href);
          if (btn.dataset.cat === "all") u.searchParams.delete("c");
          else u.searchParams.set("c", btn.dataset.cat);
          history.replaceState({}, "", u);
          renderWorks();
        });
      });
    }

    const list = current === "all" ? PROJECTS : PROJECTS.filter(p => p.cat === current);
    grid.innerHTML = list.length ? list.map(cardHTML).join("") : `<p class="empty">${t("works.empty")}</p>`;
    if (window.SITE) window.SITE.observeReveals();
  }

  function renderProject() {
    const host = document.getElementById("p-title");
    if (!host) return;
    const params = new URLSearchParams(location.search);
    const slug = params.get("p");
    const idx = PROJECTS.findIndex(p => p.slug === slug);
    const main = document.querySelector("main");

    if (idx < 0) {
      if (main) main.innerHTML = `<div class="wrap page-head"><h1>404</h1><p class="lead">${t("project.notFound")}</p><p style="margin-top:24px"><a class="btn btn--ember" href="works.html">${t("project.back")}</a></p></div>`;
      return;
    }

    const p = PROJECTS[idx];
    const title = inLang(p.title);
    const subtitle = inLang(p.subtitle);
    const lead = inLang(p.lead);
    const next = PROJECTS[(idx + 1) % PROJECTS.length];

    document.title = title + " — Oleksandr Chechverinov";
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", lead);

    document.getElementById("p-kicker").textContent = catLabel(p.cat) + " · " + p.year;
    host.textContent = title;
    document.getElementById("p-sub").textContent = subtitle;
    document.getElementById("p-lead").textContent = lead;

    document.getElementById("p-year").textContent = p.year;
    document.getElementById("p-type").textContent = inLang(p.type);
    document.getElementById("p-tools").textContent = p.tools;
    document.getElementById("p-role").textContent = inLang(p.role);

    const cover = document.getElementById("p-cover");
    cover.src = p.cover;
    cover.alt = title + " — " + subtitle;

    document.getElementById("p-body").innerHTML = inLang(p.body).map(x => `<p>${x}</p>`).join("");
    document.getElementById("p-scope").innerHTML = "<ul>" + inLang(p.scope).map(x => `<li>${x}</li>`).join("") + "</ul>";

    document.getElementById("p-gallery").innerHTML = p.gallery.map(g =>
      `<figure class="shot reveal"><img src="${g.src}" alt="${inLang(g.cap)}" loading="lazy" decoding="async"><figcaption>${inLang(g.cap)}</figcaption></figure>`
    ).join("");

    const nextLink = document.getElementById("p-next");
    nextLink.href = withLang("project.html?p=" + next.slug);
    document.getElementById("p-next-title").textContent = inLang(next.title);
    document.getElementById("p-next-kicker").textContent = catLabel(next.cat) + " · " + next.year;

    if (window.SITE) window.SITE.observeReveals();
  }

  function render() {
    renderWorks();
    renderProject();
  }

  document.addEventListener("langchange", render);
  render();
})();
