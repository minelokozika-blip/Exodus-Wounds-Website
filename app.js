// Configure somente com URLs oficiais e arquivos autorizados.
const CONFIG={demoUrl:'https://ful3gend.itch.io/exodus-wounds',gameJoltUrl:'https://gamejolt.com/games/exoduswoundsgame/1122779',youtubePlaylistUrl:'https://youtube.com/playlist?list=PLVUmX6wiJMcw',tracks:[]};
// Exemplo: tracks:[{title:'Taraquion',src:'assets/audio/taraquion.ogg'}]
const $=id=>document.getElementById(id);let lang='pt';let currentRegion='taraquion';
try{if(localStorage.getItem('ew-language')==='en')lang='en'}catch(e){}
const atlasDetails={
  "taraquion": {
    "name": [
      "Taraquion",
      "Taraquion"
    ],
    "people": "Ursaloni",
    "meta": [
      "Vilarejo · União dos Vilarejos",
      "Village · Union of Villages"
    ],
    "sections": [
      [
        "História e cultura",
        "History and culture",
        "Taraquion é um vilarejo Ursaloni cercado por montanhas, cachoeiras, lagos e vegetação exuberante. Sua arquitetura de inspiração oriental, com telhados azuis, harmoniza-se com a paisagem. A comunidade preserva suas tradições, entre elas as artes marciais cultivadas no Dojo local.",
        "Taraquion is an Ursaloni village surrounded by mountains, waterfalls, lakes and lush vegetation. Its Eastern-inspired architecture and blue roofs blend with the landscape. The community preserves its traditions, including the martial arts practiced at the local dojo."
      ],
      [
        "Economia e diplomacia",
        "Economy and diplomacy",
        "Integra a União dos Vilarejos, pacto comercial, diplomático e militar entre comunidades independentes, mantendo sua autonomia política.",
        "It belongs to the Union of Villages, a commercial, diplomatic and military pact among independent communities, while retaining political autonomy."
      ],
      [
        "Importância narrativa",
        "Narrative significance",
        "Lar adotivo de Perin, acolhido por Marlyhn e Sahaslay após ser encontrado sem memória às margens do lago. Aqui desenvolve suas habilidades marciais e inicia sua jornada.",
        "Perin’s adoptive home, where Marlyhn and Sahaslay welcomed him after he was found without his memories by the lake. Here he develops his martial skills and begins his journey."
      ],
      [
        "Pontos de interesse",
        "Points of interest",
        "Residência da família de Perin; Dojo; praça central e monumentos; comércio; lago e cachoeiras; portão oeste.",
        "Perin’s family home; dojo; central square and monuments; shops; lake and waterfalls; western gate."
      ]
    ]
  },
  "grande_floresta": {
    "name": [
      "Grande Floresta",
      "Great Forest"
    ],
    "people": "Leopuni / Simiori",
    "meta": [
      "Região natural · Entre Taraquion e Hylem",
      "Natural region · Between Taraquion and Hylem"
    ],
    "sections": [
      [
        "Geografia e biodiversidade",
        "Geography and biodiversity",
        "Extensa região de vegetação exuberante, árvores de grandes proporções, rios e formações rochosas. Seus recursos favorecem caça e coleta; a vegetação densa favorece a furtividade.",
        "A vast region of lush vegetation, towering trees, rivers and rock formations. Its resources support hunting and gathering, while dense vegetation favors stealth."
      ],
      [
        "Povos e cultura",
        "Peoples and culture",
        "Abriga vilarejos independentes Leopuni e grupos nômades Simiori, que desenvolvem recursos de sobrevivência com inteligência e engenhosidade. Está ligada às origens dos Roteri e Lopuli.",
        "It hosts independent Leopuni villages and nomadic Simiori groups, who use intelligence and ingenuity to develop survival resources. It is linked to the origins of the Roteri and Lopuli."
      ],
      [
        "Importância estratégica e narrativa",
        "Strategic and narrative significance",
        "Importante rota entre Taraquion e Hylem, ameaçada por operações militares Reptali durante a Grande Guerra. Cenário principal do Ato II, onde Perin conhece novos povos e desenvolve técnicas de sobrevivência.",
        "An important route between Taraquion and Hylem, threatened by Reptali military operations during the Great War. The main setting of Act II, where Perin meets new peoples and develops survival skills."
      ],
      [
        "Pontos de interesse",
        "Points of interest",
        "Acampamentos Simiori; Vila Leopuni; ponte destruída; acampamento Reptali; travessia fluvial; Floresta Devastada.",
        "Simiori camps; Leopuni Village; broken bridge; Reptali camp; river crossing; Devastated Forest."
      ]
    ]
  },
  "vila_leonius": {
    "name": [
      "Vila Leopuni",
      "Leopuni Village"
    ],
    "people": "Leopuni",
    "meta": [
      "Vilarejo independente · Grande Floresta · União dos Vilarejos",
      "Independent village · Great Forest · Union of Villages"
    ],
    "sections": [
      [
        "Geografia e arquitetura",
        "Geography and architecture",
        "Estabelecida em uma grande caverna, com entrada integrada a uma árvore, a vila utiliza formações naturais em sua estrutura. Construções e estabelecimentos adaptam-se ao ambiente subterrâneo.",
        "Established in a large cave with an entrance integrated into a tree, the village incorporates natural formations into its structure. Buildings and businesses adapt to the underground setting."
      ],
      [
        "Economia e sociedade",
        "Economy and society",
        "Possui comércio e artesanato próprios, com ferreiros, comerciantes, alfaiates e alimentação. Kordhan, Tazem, Varehn e Zarom exercem diferentes atividades econômicas.",
        "It has its own trade and crafts, including smiths, merchants, tailors and food services. Kordhan, Tazem, Varehn and Zarom carry out different economic activities."
      ],
      [
        "Política e diplomacia",
        "Politics and diplomacy",
        "Liderada por Leonius El Kaddar, um dos Leopuni Primordiais, integra a União dos Vilarejos. Seu conhecimento histórico e territorial confere importância estratégica à comunidade.",
        "Led by Leonius El Kaddar, one of the Primordial Leopuni, it belongs to the Union of Villages. His historical and territorial knowledge gives the community strategic importance."
      ],
      [
        "Importância narrativa",
        "Narrative significance",
        "Ponto de apoio na jornada pela Grande Floresta, onde Perin conhece Zakumi e Leonius e encontra recursos e orientações.",
        "A place of support on the journey through the Great Forest, where Perin meets Zakumi and Leonius and finds resources and guidance."
      ],
      [
        "Pontos de interesse",
        "Points of interest",
        "Sede de Leonius; ferraria de Kordhan; comércio de Tazem; alfaiataria de Varehn; taverna de Zarom; entrada pela árvore.",
        "Leonius’s headquarters; Kordhan’s forge; Tazem’s shop; Varehn’s tailor shop; Zarom’s tavern; tree entrance."
      ]
    ]
  },
  "quentale": {
    "name": [
      "Quentale",
      "Quentale"
    ],
    "people": "Avinari",
    "meta": [
      "Capital montanhosa · Monarquia · Rei Lycius",
      "Mountain capital · Monarchy · King Lycius"
    ],
    "sections": [
      [
        "Geografia e arquitetura",
        "Geography and architecture",
        "Majestosa capital Avinari entre as altas montanhas. Construções elevadas, ornamentos dourados e tonalidades azuis e brancas harmonizam-se com montanhas, lagos e cachoeiras.",
        "The majestic Avinari capital among the high mountains. Elevated buildings, golden ornaments and blue and white tones harmonize with mountains, lakes and waterfalls."
      ],
      [
        "História e cultura",
        "History and culture",
        "A sociedade valoriza nobreza, serenidade, refinamento e disciplina militar. Preserva tradições pela arquitetura, espiritualidade, conhecimento e instituições. A medicina destaca-se pelos curandeiros liderados por Classys.",
        "Society values nobility, serenity, refinement and military discipline. It preserves traditions through architecture, spirituality, knowledge and institutions. Medicine is represented by the healers led by Classys."
      ],
      [
        "Economia e diplomacia",
        "Economy and diplomacy",
        "Depende de relações comerciais para parte do abastecimento alimentar, sendo Hylem um importante fornecedor. Lycius, bisneto do primeiro rei, governa com auxílio da corte, incluindo Classys e Kayricius.",
        "It relies on trade for part of its food supply, with Hylem an important supplier. Lycius, great-grandson of the first king, governs with the assistance of the court, including Classys and Kayricius."
      ],
      [
        "Organização militar",
        "Military organization",
        "Forças disciplinadas protegem o território; armaduras prateadas, ornamentos dourados e vestimentas azuis e brancas marcam sua identidade. Edyis e Allays são patrulheiros da Coroa.",
        "Disciplined forces protect the territory; silver armor, golden ornaments and blue and white garments mark their identity. Edyis and Allays are royal patrol guards."
      ],
      [
        "Importância narrativa",
        "Narrative significance",
        "Cenário do Ato III, etapa de transformação de Perin, marcada por conhecimentos, amizades e habilidades.",
        "Setting of Act III, a transformative stage for Perin marked by knowledge, friendships and skills."
      ],
      [
        "Pontos de interesse",
        "Points of interest",
        "Palácio e enfermaria reais; templo de Ellyhari; praça; ferraria; alfaiataria; taverna; loja de provisões; base militar; campo de treinamento; lago e cachoeira.",
        "Royal palace and infirmary; temple of Ellyhari; square; forge; tailor shop; tavern; provisions shop; military base; training ground; lake and waterfall."
      ]
    ]
  },
  "hylem": {
    "name": [
      "Hylem",
      "Hylem"
    ],
    "people": "Roteri / Lopuli",
    "meta": [
      "Reino · Monarquia de dupla autoridade · General Calnyn, regente interino",
      "Kingdom · Dual-authority monarchy · General Calnyn, interim regent"
    ],
    "sections": [
      [
        "Geografia e arquitetura",
        "Geography and architecture",
        "Maior e principal reino de Earthnor, na extremidade da Grande Floresta. Cidade fortificada de pedra clara, grandes muralhas e ornamentos verdes e dourados. A abundância de recursos, especialmente água, sustenta sua importância econômica.",
        "Earthnor’s largest and principal kingdom, at the edge of the Great Forest. A fortified city of pale stone, great walls and green and gold ornamentation. Abundant resources, especially water, sustain its economic importance."
      ],
      [
        "História e cultura",
        "History and culture",
        "Fundado na união entre Roteri e Lopuli. Os Roteri tradicionalmente dedicam-se à agricultura e economia; os Lopuli à esfera militar, estratégica e governamental. Trata-se de tradição, não de restrição individual.",
        "Founded on the union of Roteri and Lopuli. Roteri traditionally focus on agriculture and economy, while Lopuli focus on military, strategic and governmental affairs. This is a tradition, not an individual restriction."
      ],
      [
        "Organização política",
        "Political organization",
        "Duas casas reais descendem dos primeiros Roteri e Lopuli. O pacto sucessório determina que rei e rainha pertençam a raças distintas, com igual autoridade e possibilidade de alternância.",
        "Two royal houses descend from the first Roteri and Lopuli. The succession pact requires the king and queen to belong to different peoples, with equal authority and the possibility of alternation."
      ],
      [
        "Divisões territoriais",
        "Territorial divisions",
        "Helerya: muralha exterior e porto. Hyrel: divisão residencial e comercial. Hylem Surd: divisão militar e administrativa. Cidadela Real: núcleo da monarquia, Palácio Real e Conselho de Guerra.",
        "Helerya: outer wall and port. Hyrel: residential and commercial district. Hylem Surd: military and administrative district. Royal Citadel: heart of the monarchy, Royal Palace and War Council."
      ],
      [
        "Economia e diplomacia",
        "Economy and diplomacy",
        "Importante produtor agrícola e fornecedor de alimentos, inclusive para Quentale. Suas reservas de água despertaram interesses expansionistas Reptali, culminando na Grande Guerra.",
        "An important agricultural producer and food supplier, including to Quentale. Its water reserves attracted Reptali expansionist interests, culminating in the Great War."
      ],
      [
        "Importância narrativa e pontos de interesse",
        "Narrative significance and points of interest",
        "Central à jornada de Perin. Destacam-se as muralhas e o porto de Helerya, Hyrel, Hylem Surd, a Cidadela, o Palácio, o Conselho de Guerra e as reservas naturais de água.",
        "Central to Perin’s journey. Notable sites include Helerya’s walls and port, Hyrel, Hylem Surd, the Citadel, Palace, War Council and natural water reserves."
      ]
    ]
  },
  "exodus": {
    "name": [
      "Exodus",
      "Exodus"
    ],
    "people": "Roteri / Lopuli · Reptali",
    "meta": [
      "Território sob ocupação militar · General Virok Tar Ethang",
      "Territory under military occupation · General Virok Tar Ethang"
    ],
    "sections": [
      [
        "História e origem",
        "History and origins",
        "Corresponde a Helerya e Hyrel, antigas divisões de Hylem, com atividades comerciais, residenciais e portuárias. A ocupação Reptali comprometeu sua estrutura urbana e deslocou parte da população.",
        "Corresponds to Helerya and Hyrel, former districts of Hylem with commercial, residential and port activities. Reptali occupation damaged its urban fabric and displaced part of its population."
      ],
      [
        "Geografia e arquitetura",
        "Geography and architecture",
        "Conserva vestígios das construções de pedra clara, muralhas e ornamentações verdes e douradas de Hylem, em contraste com ruínas e instalações militares e de extração.",
        "It preserves traces of Hylem’s pale stone buildings, walls and green and gold ornamentation, contrasting with ruins and military and extraction facilities."
      ],
      [
        "Economia e importância estratégica",
        "Economy and strategic significance",
        "Sob Virok, instalações extraem água para o Império Reptali e Rhemyssem. O controle da região oferece vantagem territorial diante das divisões restantes de Hylem; para Roteri e Lopuli, representa parte de sua identidade histórica.",
        "Under Virok, facilities extract water for the Reptali Empire and Rhemyssem. Control offers a territorial advantage over Hylem’s remaining districts; for Roteri and Lopuli, the area represents part of their historical identity."
      ],
      [
        "Importância narrativa",
        "Narrative significance",
        "Simboliza as feridas da Grande Guerra, a perda, a resistência e a esperança de reconstrução.",
        "It symbolizes the wounds of the Great War, loss, resistance and hope for rebuilding."
      ],
      [
        "Pontos de interesse",
        "Points of interest",
        "Muralhas e porto de Helerya; ruínas de Hyrel; instalações de extração de água; bases Reptali.",
        "Helerya’s walls and port; ruins of Hyrel; water extraction facilities; Reptali bases."
      ]
    ]
  },
  "rhemyssem": {
    "name": [
      "Rhemyssem",
      "Rhemyssem"
    ],
    "people": "Reptali",
    "meta": [
      "Capital imperial · Grande Deserto · Imperador Crolor Dehl Kutur",
      "Imperial capital · Great Desert · Emperor Crolor Dehl Kutur"
    ],
    "sections": [
      [
        "Geografia e arquitetura",
        "Geography and architecture",
        "Imponente cidade Reptali de arquitetura inspirada na antiga Babilônia, erguida em uma região extremamente árida. Representa a adaptação de seu povo ao deserto.",
        "An imposing Reptali city inspired by ancient Babylon, built in an extremely arid region. It represents its people’s adaptation to the desert."
      ],
      [
        "História e cultura",
        "History and culture",
        "Governada desde a fundação por Crolor, primeiro Reptali e Primordial. Resistência física e longevidade marcam seu povo; o império desenvolveu uma política expansionista.",
        "Ruled since its founding by Crolor, the first Reptali and a Primordial. Physical resilience and longevity characterize its people; the empire developed an expansionist policy."
      ],
      [
        "Política e forças militares",
        "Politics and military forces",
        "Crolor, da sub-raça dos dragões, exerce a autoridade imperial. Virok Tar Ethang lidera as ofensivas contra Hylem, e Taruk Tamize Eleg integra as forças militares.",
        "Crolor, of the dragon subrace, holds imperial authority. Virok Tar Ethang leads offensives against Hylem, and Taruk Tamize Eleg serves in the military forces."
      ],
      [
        "Economia e recursos",
        "Economy and resources",
        "A escassez de água dificulta o abastecimento. A busca por novas fontes levou aos interesses sobre Hylem e às divergências que culminaram na Grande Guerra.",
        "Water scarcity makes supply difficult. The search for new sources led to interests in Hylem and disagreements that culminated in the Great War."
      ],
      [
        "Importância narrativa",
        "Narrative significance",
        "Não integra a região explorável da campanha atualmente planejada; sua história e a trajetória de Crolor serão aprofundadas nos livros e em possível sequência.",
        "Not an explorable region in the currently planned campaign; its history and Crolor’s story will be explored in the books and a possible sequel."
      ]
    ]
  },
  "grande_deserto": {
    "name": [
      "Grande Deserto",
      "Great Desert"
    ],
    "people": "Reptali",
    "meta": [
      "Região natural · Bioma desértico · Rhemyssem",
      "Natural region · Desert biome · Rhemyssem"
    ],
    "sections": [
      [
        "Geografia e clima",
        "Geography and climate",
        "Extensa região árida marcada pela escassez de água e condições severas, que influenciaram o desenvolvimento físico e cultural de seus povos.",
        "A vast arid region marked by water scarcity and severe conditions, which influenced the physical and cultural development of its peoples."
      ],
      [
        "Origem dos povos",
        "Origins of the peoples",
        "Berço dos Reptali, cujos ancestrais desenvolveram resistência física e longevidade ao longo das gerações. Também ligado à distribuição histórica de algumas sub-raças Leopuni.",
        "Cradle of the Reptali, whose ancestors developed physical resilience and longevity over generations. Also linked to the historical distribution of some Leopuni subraces."
      ],
      [
        "História e importância estratégica",
        "History and strategic significance",
        "Rhemyssem, fundada e governada por Crolor, é seu principal centro urbano. A escassez extrema de água contribuiu para a expansão imperial e para a Grande Guerra contra Hylem.",
        "Rhemyssem, founded and ruled by Crolor, is its main urban center. Extreme water scarcity contributed to imperial expansion and the Great War against Hylem."
      ],
      [
        "Importância narrativa",
        "Narrative significance",
        "Berço do Império Reptali e contexto geográfico do conflito central. Seu aprofundamento está reservado à expansão do universo.",
        "Cradle of the Reptali Empire and geographical context of the central conflict. Further exploration is reserved for the expansion of the universe."
      ]
    ]
  },
  "savana": {
    "name": [
      "Savana",
      "Savanna"
    ],
    "people": "Eleferi / Leopuni / Equinori",
    "meta": [
      "Região natural · Bamba Zadur e Ledo Mazuk",
      "Natural region · Bamba Zadur and Ledo Mazuk"
    ],
    "sections": [
      [
        "Geografia e paisagem",
        "Geography and landscape",
        "Extensa região de planícies abertas, vegetação rasteira e árvores dispersas, contrastando com a Grande Floresta e o Grande Deserto.",
        "A vast region of open plains, low vegetation and scattered trees, contrasting with the Great Forest and Great Desert."
      ],
      [
        "Povos e diversidade cultural",
        "Peoples and cultural diversity",
        "Abriga Eleferi, Equinori e Leopuni, especialmente leões e leopardos. A diversidade favorece o aprofundamento das culturas de Earthnor.",
        "Home to Eleferi, Equinori and Leopuni, especially lions and leopards. Its diversity offers opportunities to explore the cultures of Earthnor."
      ],
      [
        "Centros urbanos",
        "Urban centers",
        "Bamba Zadur é habitada por Eleferi e Equinori; Ledo Mazuk está associada aos Leopuni. Cada cidade possui identidade própria.",
        "Bamba Zadur is inhabited by Eleferi and Equinori; Ledo Mazuk is associated with the Leopuni. Each city has its own identity."
      ],
      [
        "Importância histórica e narrativa",
        "Historical and narrative significance",
        "Entre a Savana e Rhemyssem estão as ruínas da antiga localidade onde nasceu Leonius El Kaddar. A Savana representa uma nova etapa de exploração e contato com povos na expansão do jogo.",
        "Between the Savanna and Rhemyssem lie the ruins of the ancient settlement where Leonius El Kaddar was born. The Savanna represents a new stage of exploration and encounters in the game’s expansion."
      ]
    ]
  },
  "bamba_zadur": {
    "name": [
      "Bamba Zadur",
      "Bamba Zadur"
    ],
    "people": "Eleferi / Equinori",
    "meta": [
      "Cidade · Savana",
      "City · Savanna"
    ],
    "sections": [
      [
        "Geografia",
        "Geography",
        "Situada nas vastas planícies da Savana de Earthnor, reúne Eleferi e Equinori em uma sociedade compartilhada.",
        "Situated on the vast plains of Earthnor’s Savanna, it brings Eleferi and Equinori together in a shared society."
      ],
      [
        "Sociedade e cultura",
        "Society and culture",
        "Eleferi possuem características inspiradas nos elefantes; Equinori, nos equinos. A convivência entre os povos constitui elemento central da identidade da cidade.",
        "Eleferi have elephant-inspired features; Equinori have equine-inspired features. Coexistence between the two peoples is central to the city’s identity."
      ],
      [
        "Arquitetura",
        "Architecture",
        "Inspirada nas antigas civilizações africanas, reflete a convivência entre os povos e a adaptação à Savana. Os detalhes serão definidos na produção artística.",
        "Inspired by ancient African civilizations, it reflects coexistence and adaptation to the Savanna. Details will be defined during art production."
      ],
      [
        "Importância narrativa",
        "Narrative significance",
        "Integra a expansão territorial prevista para o Ato V — A Ressurgência de Hylem, apresentando duas civilizações ainda pouco exploradas.",
        "Part of the planned territorial expansion in Act V — The Resurgence of Hylem, introducing two civilizations yet to be explored in depth."
      ]
    ]
  },
  "ledo_mazuk": {
    "name": [
      "Ledo Mazuk",
      "Ledo Mazuk"
    ],
    "people": "Leopuni",
    "meta": [
      "Cidade · Savana · Leões e leopardos",
      "City · Savanna · Lions and leopards"
    ],
    "sections": [
      [
        "Geografia",
        "Geography",
        "Centro urbano Leopuni nas planícies da Savana, em contraste com vilarejos florestais e montanhosos.",
        "A Leopuni urban center on the plains of the Savanna, contrasting with forest and mountain villages."
      ],
      [
        "Sociedade e cultura",
        "Society and culture",
        "Habitada especialmente por leões e leopardos, representa a diversidade dos Leopuni, distribuídos por diferentes regiões de Earthnor.",
        "Inhabited especially by lions and leopards, it represents the diversity of the Leopuni across different regions of Earthnor."
      ],
      [
        "Arquitetura",
        "Architecture",
        "Sua inspiração arquitetônica remete às antigas civilizações da Mesopotâmia.",
        "Its architectural inspiration draws on ancient Mesopotamian civilizations."
      ],
      [
        "Importância narrativa",
        "Narrative significance",
        "Integra a expansão territorial prevista para o Ato V, permitindo aprofundar a história e a identidade dos Leopuni.",
        "Part of the planned territorial expansion in Act V, offering a deeper look into Leopuni history and identity."
      ]
    ]
  },
  "ocelia": {
    "name": [
      "Ocelia",
      "Ocelia"
    ],
    "people": "Acquily",
    "meta": [
      "Cidade submarina · Primeiro-ministro Tyrion",
      "Underwater city · Prime Minister Tyrion"
    ],
    "sections": [
      [
        "Geografia e arquitetura",
        "Geography and architecture",
        "Cidade submarina nas profundezas do oceano de Earthnor. Sua atmosfera mística, em azul e turquesa, integra a arquitetura à paisagem aquática.",
        "An underwater city in Earthnor’s ocean depths. Its mystical blue and turquoise atmosphere integrates architecture with the aquatic landscape."
      ],
      [
        "História e cultura",
        "History and culture",
        "Importante centro Acquily, povo originário dos oceanos. Tyrion é um dos sete Acquily Primordiais e um dos três ainda vivos.",
        "An important Acquily center, home to a people originating in the oceans. Tyrion is one of seven Primordial Acquily and one of the three still alive."
      ],
      [
        "Organização política",
        "Political organization",
        "Diferentemente de Hylem e Quentale, sua autoridade máxima é um primeiro-ministro. Tyrion administra a cidade e conduz decisões políticas e diplomáticas.",
        "Unlike Hylem and Quentale, its highest authority is a prime minister. Tyrion administers the city and directs political and diplomatic decisions."
      ],
      [
        "Sociedade",
        "Society",
        "Destacam-se Tyrion, sua filha Merily e seu filho Martly, integrante das forças militares Acquily.",
        "Notable figures include Tyrion, his daughter Merily and his son Martly, a member of the Acquily military."
      ],
      [
        "Importância narrativa",
        "Narrative significance",
        "Integra a expansão do Ato V — A Ressurgência de Hylem, permitindo explorar o ambiente oceânico e conhecer a civilização Acquily.",
        "Part of the expansion in Act V — The Resurgence of Hylem, allowing exploration of the ocean environment and Acquily civilization."
      ]
    ]
  },
  "oceano_acquily": {
    "name": [
      "Oceano dos Acquily",
      "Acquily Ocean"
    ],
    "people": "Acquily",
    "meta": [
      "Região natural · Ocelia",
      "Natural region · Ocelia"
    ],
    "sections": [
      [
        "Geografia e povos",
        "Geography and peoples",
        "Ambiente aquático de origem dos Acquily, onde se encontra a cidade submarina de Ocelia.",
        "Aquatic homeland of the Acquily, where the underwater city of Ocelia is located."
      ],
      [
        "Importância narrativa",
        "Narrative significance",
        "Integra a expansão territorial do Ato V e a exploração da civilização Acquily.",
        "Part of the territorial expansion in Act V and the exploration of Acquily civilization."
      ]
    ]
  },
  "ruinas_leopuni": {
    "name": [
      "Antigas Ruínas Leopuni",
      "Ancient Leopuni Ruins"
    ],
    "people": "Leopuni",
    "meta": [
      "Sítio histórico · Entre a Savana e Rhemyssem",
      "Historical site · Between the Savanna and Rhemyssem"
    ],
    "sections": [
      [
        "Geografia",
        "Geography",
        "Entre as planícies da Savana e o Grande Deserto, preservam vestígios de uma comunidade Leopuni ligada às origens desse povo.",
        "Between the Savanna plains and the Great Desert, the ruins preserve traces of a Leopuni community linked to the origins of its people."
      ],
      [
        "História e cultura",
        "History and culture",
        "Localidade associada à geração dos Primordiais, onde nasceu Leonius El Kaddar, atual líder da Vila Leopuni da Grande Floresta. Os vestígios representam a memória ancestral dos Leopuni e das primeiras civilizações de Earthnor.",
        "A settlement associated with the Primordial generation, where Leonius El Kaddar, current leader of the Leopuni Village in the Great Forest, was born. Its remains represent ancestral Leopuni memory and the early civilizations of Earthnor."
      ],
      [
        "Importância narrativa",
        "Narrative significance",
        "Integram a expansão territorial e permitem aprofundar a história, as origens e a presença dos Leopuni em Earthnor.",
        "Part of the territorial expansion, offering a deeper look into Leopuni history, origins and presence in Earthnor."
      ]
    ]
  }
};
const regions=Object.fromEntries(Object.entries(atlasDetails).map(([k,d])=>[k,[d.name[0],d.people,d.sections[0][2],d.sections[0][3]]]));
function translate(){document.documentElement.lang=lang==='pt'?'pt-BR':'en';document.querySelectorAll('[data-pt][data-en]').forEach(el=>el.textContent=el.dataset[lang]);$('language').textContent=lang==='pt'?'EN':'PT';$('language').setAttribute('aria-label',lang==='pt'?'Switch to English':'Mudar para português');try{localStorage.setItem('ew-language',lang)}catch(e){} selectRegion(currentRegion,false)}
$('language').addEventListener('click',()=>{lang=lang==='pt'?'en':'pt';translate()});translate();
const closeMenu=()=>{$('nav').classList.remove('open');$('menu').setAttribute('aria-expanded','false')};$('menu').addEventListener('click',()=>{const opened=$('nav').classList.toggle('open');$('menu').setAttribute('aria-expanded',String(opened))});$('nav').querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});const headerState=()=>$('header').classList.toggle('scrolled',scrollY>30);window.addEventListener('scroll',headerState,{passive:true});headerState();
function external(id,url){if(!url)return;const el=$(id);el.href=url;el.target='_blank';el.rel='noopener noreferrer';el.hidden=false}external('demo',CONFIG.demoUrl);external('gamejolt',CONFIG.gameJoltUrl);external('youtube',CONFIG.youtubePlaylistUrl);if(CONFIG.tracks.length&&CONFIG.youtubePlaylistUrl)$('ost-status').hidden=true;
CONFIG.tracks.forEach(track=>{const row=document.createElement('div');row.className='track';const name=document.createElement('strong');name.textContent=track.title;const audio=document.createElement('audio');audio.controls=true;audio.preload='none';audio.src=track.src;audio.addEventListener('play',()=>document.querySelectorAll('audio').forEach(other=>{if(other!==audio)other.pause()}));row.append(name,audio);$('tracks').append(row)});
function selectRegion(key,scrollIntoView=true){const d=atlasDetails[key];if(!d)return;currentRegion=key;const i=lang==='pt'?0:1;document.querySelectorAll('[data-region]').forEach(b=>{const active=b.dataset.region===key;b.setAttribute('aria-pressed',String(active));b.classList.toggle('active',active)});$('atlas-name').textContent=d.name[i];$('atlas-people').textContent=d.people;$('atlas-meta').textContent=d.meta[i];$('atlas-desc').textContent=d.sections[0][i+2];$('atlas-first-heading').textContent=d.sections[0][i];const body=$('atlas-details');body.replaceChildren();for(const s of d.sections.slice(1)){const h=document.createElement('h4');h.textContent=s[i];const p=document.createElement('p');p.textContent=s[i+2];body.append(h,p)}if(scrollIntoView&&window.innerWidth<760)$('atlas-info').scrollIntoView({behavior:'smooth',block:'nearest'})}
document.querySelectorAll('[data-region]').forEach(b=>b.addEventListener('click',()=>selectRegion(b.dataset.region)));
selectRegion(currentRegion,false);
// V0.7 — combined character filters
let castPeople='all',castCategory='all';
function filterCast(){const q=$('cast-search').value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();let count=0;document.querySelectorAll('.cast-card').forEach(card=>{const name=card.dataset.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();const show=(castPeople==='all'||card.dataset.people===castPeople)&&(castCategory==='all'||card.dataset.category===castCategory)&&name.includes(q);card.hidden=!show;if(show)count++});$('cast-count').textContent=lang==='pt'?`${count} personagens encontrados`:`${count} characters found`;}
for(const [attr,set] of [['castFilter',v=>castPeople=v],['categoryFilter',v=>castCategory=v]]){const selector=attr==='castFilter'?'[data-cast-filter]':'[data-category-filter]';document.querySelectorAll(selector).forEach(b=>b.addEventListener('click',()=>{set(b.dataset[attr]);document.querySelectorAll(selector).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));filterCast()}))}
$('cast-search').addEventListener('input',filterCast);$('language').addEventListener('click',filterCast);filterCast();

// V0.9 — region art linked to the atlas
const realmArt={taraquion:'taraquion',quentale:'quentale',hylem:'hylem',grande_floresta:'grande_floresta'};
function syncRealmArt(){const img=$('atlas-illustration'), art=realmArt[currentRegion];img.hidden=!art;if(art){img.src=`assets/${art}-art.webp`;img.alt=atlasDetails[currentRegion].name[lang==='pt'?0:1]}}
document.querySelectorAll('[data-region]').forEach(b=>b.addEventListener('click',syncRealmArt));
document.querySelectorAll('[data-art-region]').forEach(b=>b.addEventListener('click',()=>{selectRegion(b.dataset.artRegion,false);syncRealmArt();$('world-explorer').scrollIntoView({block:'start'}); }));syncRealmArt();

// Gameplay screenshots: original captures, no simulated gameplay.
(()=>{const shots=[...document.querySelectorAll('.game-shot')],dlg=document.getElementById('game-lightbox');if(!dlg||!shots.length)return;let index=0;const show=i=>{index=(i+shots.length)%shots.length;const shot=shots[index],img=shot.querySelector('img'),title=shot.querySelector('.game-caption').dataset[lang];document.getElementById('game-large').src=img.src;document.getElementById('game-large').alt=title;document.getElementById('game-light-title').textContent=title;document.getElementById('game-count').textContent=`${index+1} / ${shots.length}`;};shots.forEach((shot,i)=>shot.addEventListener('click',()=>{show(i);dlg.showModal()}));document.getElementById('game-close').addEventListener('click',()=>dlg.close());document.getElementById('game-prev').addEventListener('click',()=>show(index-1));document.getElementById('game-next').addEventListener('click',()=>show(index+1));dlg.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();show(index-1)}if(e.key==='ArrowRight'){e.preventDefault();show(index+1)}});dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});})();
