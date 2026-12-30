(function initLectioCore() {
  'use strict';
  const __modules = Object.create(null);
  __modules['src/domain/canon'] = (function() {
             
                
                   
                        
             
               
                 

const CANONICAL_SECTIONS_ORDER                              = [
  'pentateuch',
  'historical',
  'wisdom',
  'prophets',
  'gospels',
  'epistles_apocalypse',
]         ;

const SECTION_LABELS                                             = {
  pentateuch: 'Pentateuco',
  historical: 'Históricos',
  wisdom: 'Sapienciais',
  prophets: 'Profetas',
  gospels: 'Evangelhos',
  epistles_apocalypse: 'Cartas/Apocalipse',
};

const SECTION_SUBTITLES                                             = {
  pentateuch: 'Os 5 livros da Lei (Torá)',
  historical: 'História de Israel (incl. Tobias, Judite, Ester 1–16 e 1–2 Macabeus)',
  wisdom: 'Salmos (numeração Vulgata) e Sapienciais (incl. Sabedoria e Eclesiástico)',
  prophets: 'Profetas Maiores e Menores (incl. Baruque, Daniel 1–14, Joel 1–3, Malaquias 1–4)',
  gospels: 'Os 4 Evangelhos Canônicos',
  epistles_apocalypse: 'Atos dos Apóstolos, Cartas e Apocalipse',
};

const MANDATORY_DEUTEROCANONICAL_IDS                    = [
  'Tb',
  'Jt',
  '1Mc',
  '2Mc',
  'Sb',
  'Eclo',
  'Br',
]         ;

/**
 * Cânon Católico Completo — Edição Pe. Manuel de Matos Soares (6ª ed., 1956 · Vulgata Sisto-Clementina):
 * 73 livros (46 Antigo Testamento + 27 Novo Testamento), totalizando 1.334 capítulos
 * (Ester 1–16, Joel 1–3, Malaquias 1–4, Daniel 1–14, Baruque 1–6 e Salmos na numeração da Vulgata).
 */
const CATHOLIC_CANON_BOOKS                           = [
  // Pentateuco (5 livros · 187 capítulos)
  { id: 'Gn', abbreviation: 'Gn', name: 'Gênesis', testament: 'OT', section: 'pentateuch', chapters: 50, isDeuterocanonical: false, canonicalOrder: 1 },
  { id: 'Ex', abbreviation: 'Ex', name: 'Êxodo', testament: 'OT', section: 'pentateuch', chapters: 40, isDeuterocanonical: false, canonicalOrder: 2 },
  { id: 'Lv', abbreviation: 'Lv', name: 'Levítico', testament: 'OT', section: 'pentateuch', chapters: 27, isDeuterocanonical: false, canonicalOrder: 3 },
  { id: 'Nm', abbreviation: 'Nm', name: 'Números', testament: 'OT', section: 'pentateuch', chapters: 36, isDeuterocanonical: false, canonicalOrder: 4 },
  { id: 'Dt', abbreviation: 'Dt', name: 'Deuteronômio', testament: 'OT', section: 'pentateuch', chapters: 34, isDeuterocanonical: false, canonicalOrder: 5 },

  // Livros Históricos (16 livros · 316 capítulos — Ester 1–16 na Vulgata Clementina)
  { id: 'Js', abbreviation: 'Js', name: 'Josué', testament: 'OT', section: 'historical', chapters: 24, isDeuterocanonical: false, canonicalOrder: 6 },
  { id: 'Jz', abbreviation: 'Jz', name: 'Juízes', testament: 'OT', section: 'historical', chapters: 21, isDeuterocanonical: false, canonicalOrder: 7 },
  { id: 'Rt', abbreviation: 'Rt', name: 'Rute', testament: 'OT', section: 'historical', chapters: 4, isDeuterocanonical: false, canonicalOrder: 8 },
  { id: '1Sm', abbreviation: '1Sm', name: '1 Samuel', vulgataTitle: '1 Samuel (I Reis · Vulgata)', testament: 'OT', section: 'historical', chapters: 31, isDeuterocanonical: false, canonicalOrder: 9 },
  { id: '2Sm', abbreviation: '2Sm', name: '2 Samuel', vulgataTitle: '2 Samuel (II Reis · Vulgata)', testament: 'OT', section: 'historical', chapters: 24, isDeuterocanonical: false, canonicalOrder: 10 },
  { id: '1Rs', abbreviation: '1Rs', name: '1 Reis', vulgataTitle: '1 Reis (III Reis · Vulgata)', testament: 'OT', section: 'historical', chapters: 22, isDeuterocanonical: false, canonicalOrder: 11 },
  { id: '2Rs', abbreviation: '2Rs', name: '2 Reis', vulgataTitle: '2 Reis (IV Reis · Vulgata)', testament: 'OT', section: 'historical', chapters: 25, isDeuterocanonical: false, canonicalOrder: 12 },
  { id: '1Cr', abbreviation: '1Cr', name: '1 Crônicas', vulgataTitle: '1 Crônicas (I Paralipômenos)', testament: 'OT', section: 'historical', chapters: 29, isDeuterocanonical: false, canonicalOrder: 13 },
  { id: '2Cr', abbreviation: '2Cr', name: '2 Crônicas', vulgataTitle: '2 Crônicas (II Paralipômenos)', testament: 'OT', section: 'historical', chapters: 36, isDeuterocanonical: false, canonicalOrder: 14 },
  { id: 'Esd', abbreviation: 'Esd', name: 'Esdras', vulgataTitle: 'Esdras (I Esdras)', testament: 'OT', section: 'historical', chapters: 10, isDeuterocanonical: false, canonicalOrder: 15 },
  { id: 'Ne', abbreviation: 'Ne', name: 'Neemias', vulgataTitle: 'Neemias (II Esdras)', testament: 'OT', section: 'historical', chapters: 13, isDeuterocanonical: false, canonicalOrder: 16 },
  { id: 'Tb', abbreviation: 'Tb', name: 'Tobias', testament: 'OT', section: 'historical', chapters: 14, isDeuterocanonical: true, canonicalOrder: 17 },
  { id: 'Jt', abbreviation: 'Jt', name: 'Judite', testament: 'OT', section: 'historical', chapters: 16, isDeuterocanonical: true, canonicalOrder: 18 },
  { id: 'Est', abbreviation: 'Est', name: 'Ester', vulgataTitle: 'Ester (caps. 1–16 · Vulgata)', testament: 'OT', section: 'historical', chapters: 16, isDeuterocanonical: false, hasDeuterocanonicalAdditions: true, canonicalOrder: 19 },
  { id: '1Mc', abbreviation: '1Mc', name: '1 Macabeus', testament: 'OT', section: 'historical', chapters: 16, isDeuterocanonical: true, canonicalOrder: 20 },
  { id: '2Mc', abbreviation: '2Mc', name: '2 Macabeus', testament: 'OT', section: 'historical', chapters: 15, isDeuterocanonical: true, canonicalOrder: 21 },

  // Livros Sapienciais (7 livros · 313 capítulos)
  { id: 'Job', abbreviation: 'Jó', name: 'Jó', testament: 'OT', section: 'wisdom', chapters: 42, isDeuterocanonical: false, canonicalOrder: 22 },
  { id: 'Sl', abbreviation: 'Sl', name: 'Salmos', vulgataTitle: 'Salmos (Numeração da Vulgata)', testament: 'OT', section: 'wisdom', chapters: 150, isDeuterocanonical: false, canonicalOrder: 23 },
  { id: 'Pr', abbreviation: 'Pr', name: 'Provérbios', testament: 'OT', section: 'wisdom', chapters: 31, isDeuterocanonical: false, canonicalOrder: 24 },
  { id: 'Ecl', abbreviation: 'Ecl', name: 'Eclesiastes', testament: 'OT', section: 'wisdom', chapters: 12, isDeuterocanonical: false, canonicalOrder: 25 },
  { id: 'Ct', abbreviation: 'Ct', name: 'Cântico dos Cânticos', testament: 'OT', section: 'wisdom', chapters: 8, isDeuterocanonical: false, canonicalOrder: 26 },
  { id: 'Sb', abbreviation: 'Sb', name: 'Sabedoria', testament: 'OT', section: 'wisdom', chapters: 19, isDeuterocanonical: true, canonicalOrder: 27 },
  { id: 'Eclo', abbreviation: 'Eclo', name: 'Eclesiástico (Sirácida)', testament: 'OT', section: 'wisdom', chapters: 51, isDeuterocanonical: true, canonicalOrder: 28 },

  // Livros Proféticos (18 livros · 258 capítulos — Joel 1–3, Malaquias 1–4 na Vulgata Clementina)
  { id: 'Is', abbreviation: 'Is', name: 'Isaías', testament: 'OT', section: 'prophets', chapters: 66, isDeuterocanonical: false, canonicalOrder: 29 },
  { id: 'Jr', abbreviation: 'Jr', name: 'Jeremias', testament: 'OT', section: 'prophets', chapters: 52, isDeuterocanonical: false, canonicalOrder: 30 },
  { id: 'Lm', abbreviation: 'Lm', name: 'Lamentações', testament: 'OT', section: 'prophets', chapters: 5, isDeuterocanonical: false, canonicalOrder: 31 },
  { id: 'Br', abbreviation: 'Br', name: 'Baruque', vulgataTitle: 'Baruque (incl. Epístola de Jeremias)', testament: 'OT', section: 'prophets', chapters: 6, isDeuterocanonical: true, canonicalOrder: 32 },
  { id: 'Ez', abbreviation: 'Ez', name: 'Ezequiel', testament: 'OT', section: 'prophets', chapters: 48, isDeuterocanonical: false, canonicalOrder: 33 },
  { id: 'Dn', abbreviation: 'Dn', name: 'Daniel', vulgataTitle: 'Daniel (caps. 1–14 · incl. Susana e Bel)', testament: 'OT', section: 'prophets', chapters: 14, isDeuterocanonical: false, hasDeuterocanonicalAdditions: true, canonicalOrder: 34 },
  { id: 'Os', abbreviation: 'Os', name: 'Oseias', testament: 'OT', section: 'prophets', chapters: 14, isDeuterocanonical: false, canonicalOrder: 35 },
  { id: 'Jl', abbreviation: 'Jl', name: 'Joel', testament: 'OT', section: 'prophets', chapters: 3, isDeuterocanonical: false, canonicalOrder: 36 },
  { id: 'Am', abbreviation: 'Am', name: 'Amós', testament: 'OT', section: 'prophets', chapters: 9, isDeuterocanonical: false, canonicalOrder: 37 },
  { id: 'Ab', abbreviation: 'Ab', name: 'Abdias', testament: 'OT', section: 'prophets', chapters: 1, isDeuterocanonical: false, canonicalOrder: 38 },
  { id: 'Jn', abbreviation: 'Jn', name: 'Jonas', testament: 'OT', section: 'prophets', chapters: 4, isDeuterocanonical: false, canonicalOrder: 39 },
  { id: 'Mq', abbreviation: 'Mq', name: 'Miqueias', testament: 'OT', section: 'prophets', chapters: 7, isDeuterocanonical: false, canonicalOrder: 40 },
  { id: 'Na', abbreviation: 'Na', name: 'Naum', testament: 'OT', section: 'prophets', chapters: 3, isDeuterocanonical: false, canonicalOrder: 41 },
  { id: 'Hab', abbreviation: 'Hab', name: 'Habacuque', testament: 'OT', section: 'prophets', chapters: 3, isDeuterocanonical: false, canonicalOrder: 42 },
  { id: 'Sf', abbreviation: 'Sf', name: 'Sofonias', testament: 'OT', section: 'prophets', chapters: 3, isDeuterocanonical: false, canonicalOrder: 43 },
  { id: 'Ag', abbreviation: 'Ag', name: 'Ageu', testament: 'OT', section: 'prophets', chapters: 2, isDeuterocanonical: false, canonicalOrder: 44 },
  { id: 'Zc', abbreviation: 'Zc', name: 'Zacarias', testament: 'OT', section: 'prophets', chapters: 14, isDeuterocanonical: false, canonicalOrder: 45 },
  { id: 'Ml', abbreviation: 'Ml', name: 'Malaquias', testament: 'OT', section: 'prophets', chapters: 4, isDeuterocanonical: false, canonicalOrder: 46 },

  // Evangelhos (4 livros · 89 capítulos)
  { id: 'Mt', abbreviation: 'Mt', name: 'Mateus', vulgataTitle: 'Evangelho segundo São Mateus', testament: 'NT', section: 'gospels', chapters: 28, isDeuterocanonical: false, canonicalOrder: 47 },
  { id: 'Mc', abbreviation: 'Mc', name: 'Marcos', vulgataTitle: 'Evangelho segundo São Marcos', testament: 'NT', section: 'gospels', chapters: 16, isDeuterocanonical: false, canonicalOrder: 48 },
  { id: 'Lc', abbreviation: 'Lc', name: 'Lucas', vulgataTitle: 'Evangelho segundo São Lucas', testament: 'NT', section: 'gospels', chapters: 24, isDeuterocanonical: false, canonicalOrder: 49 },
  { id: 'Jo', abbreviation: 'Jo', name: 'João', vulgataTitle: 'Evangelho segundo São João', testament: 'NT', section: 'gospels', chapters: 21, isDeuterocanonical: false, canonicalOrder: 50 },

  // Cartas e Apocalipse (incl. Atos dos Apóstolos · 23 livros · 171 capítulos)
  { id: 'At', abbreviation: 'At', name: 'Atos dos Apóstolos', vulgataTitle: 'Actos dos Apóstolos', testament: 'NT', section: 'epistles_apocalypse', chapters: 28, isDeuterocanonical: false, canonicalOrder: 51 },
  { id: 'Rm', abbreviation: 'Rm', name: 'Romanos', testament: 'NT', section: 'epistles_apocalypse', chapters: 16, isDeuterocanonical: false, canonicalOrder: 52 },
  { id: '1Cor', abbreviation: '1Cor', name: '1 Coríntios', testament: 'NT', section: 'epistles_apocalypse', chapters: 16, isDeuterocanonical: false, canonicalOrder: 53 },
  { id: '2Cor', abbreviation: '2Cor', name: '2 Coríntios', testament: 'NT', section: 'epistles_apocalypse', chapters: 13, isDeuterocanonical: false, canonicalOrder: 54 },
  { id: 'Gl', abbreviation: 'Gl', name: 'Gálatas', testament: 'NT', section: 'epistles_apocalypse', chapters: 6, isDeuterocanonical: false, canonicalOrder: 55 },
  { id: 'Ef', abbreviation: 'Ef', name: 'Efésios', testament: 'NT', section: 'epistles_apocalypse', chapters: 6, isDeuterocanonical: false, canonicalOrder: 56 },
  { id: 'Fp', abbreviation: 'Fp', name: 'Filipenses', testament: 'NT', section: 'epistles_apocalypse', chapters: 4, isDeuterocanonical: false, canonicalOrder: 57 },
  { id: 'Cl', abbreviation: 'Cl', name: 'Colossenses', testament: 'NT', section: 'epistles_apocalypse', chapters: 4, isDeuterocanonical: false, canonicalOrder: 58 },
  { id: '1Ts', abbreviation: '1Ts', name: '1 Tessalonicenses', testament: 'NT', section: 'epistles_apocalypse', chapters: 5, isDeuterocanonical: false, canonicalOrder: 59 },
  { id: '2Ts', abbreviation: '2Ts', name: '2 Tessalonicenses', testament: 'NT', section: 'epistles_apocalypse', chapters: 3, isDeuterocanonical: false, canonicalOrder: 60 },
  { id: '1Tm', abbreviation: '1Tm', name: '1 Timóteo', testament: 'NT', section: 'epistles_apocalypse', chapters: 6, isDeuterocanonical: false, canonicalOrder: 61 },
  { id: '2Tm', abbreviation: '2Tm', name: '2 Timóteo', testament: 'NT', section: 'epistles_apocalypse', chapters: 4, isDeuterocanonical: false, canonicalOrder: 62 },
  { id: 'Tt', abbreviation: 'Tt', name: 'Tito', testament: 'NT', section: 'epistles_apocalypse', chapters: 3, isDeuterocanonical: false, canonicalOrder: 63 },
  { id: 'Fm', abbreviation: 'Fm', name: 'Filemom', testament: 'NT', section: 'epistles_apocalypse', chapters: 1, isDeuterocanonical: false, canonicalOrder: 64 },
  { id: 'Hb', abbreviation: 'Hb', name: 'Hebreus', testament: 'NT', section: 'epistles_apocalypse', chapters: 13, isDeuterocanonical: false, canonicalOrder: 65 },
  { id: 'Tg', abbreviation: 'Tg', name: 'Tiago', testament: 'NT', section: 'epistles_apocalypse', chapters: 5, isDeuterocanonical: false, canonicalOrder: 66 },
  { id: '1Pd', abbreviation: '1Pd', name: '1 Pedro', testament: 'NT', section: 'epistles_apocalypse', chapters: 5, isDeuterocanonical: false, canonicalOrder: 67 },
  { id: '2Pd', abbreviation: '2Pd', name: '2 Pedro', testament: 'NT', section: 'epistles_apocalypse', chapters: 3, isDeuterocanonical: false, canonicalOrder: 68 },
  { id: '1Jo', abbreviation: '1Jo', name: '1 João', testament: 'NT', section: 'epistles_apocalypse', chapters: 5, isDeuterocanonical: false, canonicalOrder: 69 },
  { id: '2Jo', abbreviation: '2Jo', name: '2 João', testament: 'NT', section: 'epistles_apocalypse', chapters: 1, isDeuterocanonical: false, canonicalOrder: 70 },
  { id: '3Jo', abbreviation: '3Jo', name: '3 João', testament: 'NT', section: 'epistles_apocalypse', chapters: 1, isDeuterocanonical: false, canonicalOrder: 71 },
  { id: 'Jd', abbreviation: 'Jd', name: 'Judas', testament: 'NT', section: 'epistles_apocalypse', chapters: 1, isDeuterocanonical: false, canonicalOrder: 72 },
  { id: 'Ap', abbreviation: 'Ap', name: 'Apocalipse', vulgataTitle: 'Apocalipse de São João', testament: 'NT', section: 'epistles_apocalypse', chapters: 22, isDeuterocanonical: false, canonicalOrder: 73 },
];

const BOOK_INDEX = new Map                       ();
const ALIAS_INDEX = new Map                ();

function normalizeAliasKey(raw        )         {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

for (const book of CATHOLIC_CANON_BOOKS) {
  BOOK_INDEX.set(book.id, book);
  ALIAS_INDEX.set(normalizeAliasKey(book.id), book.id);
  ALIAS_INDEX.set(normalizeAliasKey(book.abbreviation), book.id);
  ALIAS_INDEX.set(normalizeAliasKey(book.name), book.id);
}

const MATOS_SOARES_ALIASES                                         = [
  ['i samuel', '1Sm'],
  ['ii samuel', '2Sm'],
  ['iii reis', '1Rs'],
  ['3 reis', '1Rs'],
  ['iv reis', '2Rs'],
  ['4 reis', '2Rs'],
  ['i paralipomenos', '1Cr'],
  ['1 paralipomenos', '1Cr'],
  ['ii paralipomenos', '2Cr'],
  ['2 paralipomenos', '2Cr'],
  ['i esdras', 'Esd'],
  ['ii esdras', 'Ne'],
  ['i macabeus', '1Mc'],
  ['ii macabeus', '2Mc'],
  ['1 machabeus', '1Mc'],
  ['2 machabeus', '2Mc'],
  ['job', 'Job'],
  ['salmo', 'Sl'],
  ['psalmos', 'Sl'],
  ['cantico', 'Ct'],
  ['cantares', 'Ct'],
  ['eclesiastico', 'Eclo'],
  ['siracida', 'Eclo'],
  ['ecclesiasticus', 'Eclo'],
  ['isaias', 'Is'],
  ['jeremias', 'Jr'],
  ['lamentacoes', 'Lm'],
  ['baruch', 'Br'],
  ['profecia de baruque', 'Br'],
  ['habacuc', 'Hab'],
  ['sofonias', 'Sf'],
  ['ageo', 'Ag'],
  ['s mateus', 'Mt'],
  ['sao mateus', 'Mt'],
  ['s marcos', 'Mc'],
  ['sao marcos', 'Mc'],
  ['s lucas', 'Lc'],
  ['sao lucas', 'Lc'],
  ['s joao', 'Jo'],
  ['sao joao', 'Jo'],
  ['actos', 'At'],
  ['actos dos apostolos', 'At'],
  ['atos', 'At'],
  ['i corintios', '1Cor'],
  ['ii corintios', '2Cor'],
  ['i tessalonicenses', '1Ts'],
  ['ii tessalonicenses', '2Ts'],
  ['i timoteo', '1Tm'],
  ['ii timoteo', '2Tm'],
  ['filemon', 'Fm'],
  ['philemon', 'Fm'],
  ['s tiago', 'Tg'],
  ['i pedro', '1Pd'],
  ['1 pe', '1Pd'],
  ['ii pedro', '2Pd'],
  ['2 pe', '2Pd'],
  ['i joao', '1Jo'],
  ['ii joao', '2Jo'],
  ['iii joao', '3Jo'],
  ['s judas', 'Jd'],
  ['apocalipse de sao joao', 'Ap'],
];

for (const [alias, id] of MATOS_SOARES_ALIASES) {
  ALIAS_INDEX.set(normalizeAliasKey(alias), id);
}

/**
 * Resolve nomes e siglas da edição Pe. Matos Soares (1956 · Vulgata) para o ID canônico.
 * Quando `useVulgataKingsNaming = true`, "I Reis" / "II Reis" mapeiam para 1Sm / 2Sm.
 */
function resolveMatosSoaresBookId(
  rawName        ,
  useVulgataKingsNaming          = false,
)                {
  const key = normalizeAliasKey(rawName);
  if (useVulgataKingsNaming) {
    if (key === '1 reis' || key === 'i reis') return '1Sm';
    if (key === '2 reis' || key === 'ii reis') return '2Sm';
  }
  return ALIAS_INDEX.get(key) ?? null;
}

/**
 * Formata o título de um Salmo conforme a numeração da Vulgata (Pe. Matos Soares 1956)
 * exibindo entre parênteses a equivalência da numeração Hebraica/Massorética.
 */
function formatPsalmDisplayTitle(vulgataChapter        )         {
  if (vulgataChapter >= 1 && vulgataChapter <= 8) return `Salmo ${vulgataChapter}`;
  if (vulgataChapter === 9) return 'Salmo 9 (Hebr. 9–10)';
  if (vulgataChapter >= 10 && vulgataChapter <= 112) {
    return `Salmo ${vulgataChapter} (Hebr. ${vulgataChapter + 1})`;
  }
  if (vulgataChapter === 113) return 'Salmo 113 (Hebr. 114–115)';
  if (vulgataChapter === 114 || vulgataChapter === 115) {
    return `Salmo ${vulgataChapter} (Hebr. 116)`;
  }
  if (vulgataChapter >= 116 && vulgataChapter <= 145) {
    return `Salmo ${vulgataChapter} (Hebr. ${vulgataChapter + 1})`;
  }
  if (vulgataChapter === 146 || vulgataChapter === 147) {
    return `Salmo ${vulgataChapter} (Hebr. 147)`;
  }
  return `Salmo ${vulgataChapter}`;
}

function getBookById(bookId        )                            {
  return BOOK_INDEX.get(bookId);
}

function getTotalCanonicalChapters(
  books                           = CATHOLIC_CANON_BOOKS,
)         {
  let total = 0;
  for (const book of books) {
    total += book.chapters;
  }
  return total;
}

function getAllCanonicalChapterRefs(
  books                           = CATHOLIC_CANON_BOOKS,
)                        {
  const refs               = [];
  for (const book of books) {
    for (let chapter = 1; chapter <= book.chapters; chapter += 1) {
      refs.push({ bookId: book.id, chapter });
    }
  }
  return refs;
}

function estimateChapterMinutes(bookId        , chapter        )         {
  if (bookId === 'Sl') {
    if (chapter === 118) return 12; // Sl 118 Vulgata (= 119 Hebr.)
    if (chapter === 77 || chapter === 88 || chapter === 104 || chapter === 105 || chapter === 106) {
      return 5;
    }
    return 2;
  }
  if (bookId === 'Nm' && chapter === 7) return 7;
  if (bookId === 'Lc' && chapter === 1) return 6;
  if (bookId === '1Rs' && chapter === 8) return 6;
  if (bookId === 'Fm' || bookId === '2Jo' || bookId === '3Jo' || bookId === 'Jd' || bookId === 'Ab') {
    return 2;
  }
  return 4;
}

function formatReadingBlockReference(block              )         {
  if (block.startChapter === block.endChapter) {
    return `${block.abbreviation} ${block.startChapter}`;
  }
  return `${block.abbreviation} ${block.startChapter}–${block.endChapter}`;
}

function formatChapterKey(bookId        , chapter        )         {
  return `${bookId}:${chapter}`;
}

function validateCatholicCanon(
  books                           = CATHOLIC_CANON_BOOKS,
)                        {
  const errors           = [];
  const seenIds = new Set        ();
  const seenSections = new Set                  ();
  let oldTestamentBooks = 0;
  let newTestamentBooks = 0;
  let deuterocanonicalBooks = 0;
  let totalChapters = 0;

  if (books.length !== 73) {
    errors.push(`Cânon católico exige exatamente 73 livros; encontrados ${books.length}.`);
  }

  for (let i = 0; i < books.length; i += 1) {
    const book = books[i];
    if (!book) continue;

    if (seenIds.has(book.id)) {
      errors.push(`ID de livro duplicado no cânon: ${book.id}.`);
    }
    seenIds.add(book.id);
    seenSections.add(book.section);

    if (book.canonicalOrder !== i + 1) {
      errors.push(
        `Ordem canônica inconsistente em ${book.id}: esperado ${i + 1}, recebido ${book.canonicalOrder}.`,
      );
    }

    if (!Number.isInteger(book.chapters) || book.chapters <= 0) {
      errors.push(`Quantidade inválida de capítulos em ${book.id}: ${book.chapters}.`);
    }

    totalChapters += book.chapters;
    if (book.testament === 'OT') oldTestamentBooks += 1;
    else newTestamentBooks += 1;

    if (book.isDeuterocanonical) deuterocanonicalBooks += 1;
  }

  if (oldTestamentBooks !== 46) {
    errors.push(`Antigo Testamento católico exige 46 livros; encontrados ${oldTestamentBooks}.`);
  }
  if (newTestamentBooks !== 27) {
    errors.push(`Novo Testamento católico exige 27 livros; encontrados ${newTestamentBooks}.`);
  }
  if (deuterocanonicalBooks !== 7) {
    errors.push(`Cânon exige 7 livros deuterocanônicos integrais; encontrados ${deuterocanonicalBooks}.`);
  }

  for (const deutId of MANDATORY_DEUTEROCANONICAL_IDS) {
    const found = books.find((b               ) => b.id === deutId);
    if (!found) {
      errors.push(`Livro deuterocanônico obrigatório ausente: ${deutId}.`);
    } else if (!found.isDeuterocanonical) {
      errors.push(`Livro ${deutId} deve possuir isDeuterocanonical = true.`);
    }
  }

  const esther = books.find((b               ) => b.id === 'Est');
  if (!esther || esther.chapters !== 16 || !esther.hasDeuterocanonicalAdditions) {
    errors.push(
      'Ester (Est) no padrão Matos Soares 1956 (Vulgata Clementina) deve possuir 16 capítulos e hasDeuterocanonicalAdditions = true.',
    );
  }

  const daniel = books.find((b               ) => b.id === 'Dn');
  if (!daniel || daniel.chapters !== 14 || !daniel.hasDeuterocanonicalAdditions) {
    errors.push('Daniel (Dn) deve possuir 14 capítulos e hasDeuterocanonicalAdditions = true.');
  }

  for (const section of CANONICAL_SECTIONS_ORDER) {
    if (!seenSections.has(section)) {
      errors.push(`Seção canônica sem livros cadastrados: ${section}.`);
    }
  }

  return {
    valid: errors.length === 0,
    totalBooks: books.length,
    oldTestamentBooks,
    newTestamentBooks,
    deuterocanonicalBooks,
    totalChapters,
    errors,
  };
}

    return { CANONICAL_SECTIONS_ORDER, SECTION_LABELS, SECTION_SUBTITLES, MANDATORY_DEUTEROCANONICAL_IDS, CATHOLIC_CANON_BOOKS, resolveMatosSoaresBookId, formatPsalmDisplayTitle, getBookById, getTotalCanonicalChapters, getAllCanonicalChapterRefs, estimateChapterMinutes, formatReadingBlockReference, formatChapterKey, validateCatholicCanon };
  })();
  __modules['src/domain/progress'] = (function() {
const {
  CANONICAL_SECTIONS_ORDER,
  CATHOLIC_CANON_BOOKS,
  SECTION_LABELS,
} = __modules['src/domain/canon'];
             
                   
                 
                      
                         
                  
                  
                
                 

const MS_PER_DAY = 86_400_000;

function formatUtcDateKey(date      )         {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getLocalTodayDateKey(now       = new Date())         {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseDateKeyToDayNumber(dateKey        )         {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey);
  if (!match) {
    throw new Error(`Data inválida (esperado YYYY-MM-DD): ${dateKey}`);
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  return Math.floor(Date.UTC(year, month - 1, day) / MS_PER_DAY);
}

/**
 * Calcula sequência (streak) com tolerância configurável (graceDays = 0 | 1 | 2).
 * Um intervalo de `missedDays` sem leitura entre duas datas concluídas mantém a sequência
 * sempre que `missedDays <= graceDays`.
 */
function calculateStreak(
  completions                                ,
  todayDateKey        ,
  graceDays                 ,
)                {
  const todayNum = parseDateKeyToDayNumber(todayDateKey);
  const uniqueDates = new Set        ();

  for (const record of completions) {
    const dayNum = parseDateKeyToDayNumber(record.completedDateKey);
    if (dayNum <= todayNum) {
      uniqueDates.add(record.completedDateKey);
    }
  }

  const sortedDateKeys = Array.from(uniqueDates).sort();
  if (sortedDateKeys.length === 0) {
    return {
      currentStreak: 0,
      longestStreak: 0,
      graceDaysConfigured: graceDays,
      graceDaysUsedInCurrentStreak: 0,
      lastCompletedDateKey: null,
      isActiveToday: false,
    };
  }

  const dayNumbers = sortedDateKeys.map((key        ) => parseDateKeyToDayNumber(key));

  let longestStreak = 1;
  let runningStreak = 1;
  let runningGraceUsed = 0;

  for (let i = 1; i < dayNumbers.length; i += 1) {
    const prev = dayNumbers[i - 1];
    const curr = dayNumbers[i];
    if (prev === undefined || curr === undefined) continue;

    const missedDays = curr - prev - 1;
    if (missedDays <= graceDays) {
      runningStreak += 1;
      runningGraceUsed += Math.max(0, missedDays);
    } else {
      runningStreak = 1;
      runningGraceUsed = 0;
    }

    if (runningStreak > longestStreak) {
      longestStreak = runningStreak;
    }
  }

  const lastDateKey = sortedDateKeys[sortedDateKeys.length - 1] ?? null;
  const lastDayNum = dayNumbers[dayNumbers.length - 1] ?? todayNum;
  const daysSinceLast = todayNum - lastDayNum;
  const isActiveToday = daysSinceLast === 0;
  const missedSinceLast = Math.max(0, daysSinceLast - 1);

  const isCurrentStreakAlive = missedSinceLast <= graceDays;
  const currentStreak = isCurrentStreakAlive ? runningStreak : 0;
  const graceDaysUsedInCurrentStreak = isCurrentStreakAlive
    ? runningGraceUsed + missedSinceLast
    : 0;

  return {
    currentStreak,
    longestStreak,
    graceDaysConfigured: graceDays,
    graceDaysUsedInCurrentStreak,
    lastCompletedDateKey: lastDateKey,
    isActiveToday,
  };
}

function roundPercent(completed        , total        )         {
  if (total <= 0) return 0;
  return Math.round((completed / total) * 1000) / 10;
}

function calculateProgressSummary(
  plan                           ,
  completions                                ,
  todayDateKey        ,
  graceDays                 ,
)                         {
  const completedDaySet = new Set        ();
  for (const c of completions) {
    if (c.day >= 1 && c.day <= 365) {
      completedDaySet.add(c.day);
    }
  }

  const totalBySection = new Map                          ();
  const completedBySection = new Map                          ();

  for (const section of CANONICAL_SECTIONS_ORDER) {
    totalBySection.set(section, 0);
    completedBySection.set(section, 0);
  }

  let totalChapters = 0;
  for (const book of CATHOLIC_CANON_BOOKS) {
    totalChapters += book.chapters;
    totalBySection.set(book.section, (totalBySection.get(book.section) ?? 0) + book.chapters);
  }

  let completedChapters = 0;
  for (const entry of plan) {
    if (!completedDaySet.has(entry.day)) continue;
    for (const block of entry.blocks) {
      const count = block.chapters.length;
      completedChapters += count;
      completedBySection.set(
        block.section,
        (completedBySection.get(block.section) ?? 0) + count,
      );
    }
  }

  const sections                    = CANONICAL_SECTIONS_ORDER.map(
    (section                  ) => {
      const secTotal = totalBySection.get(section) ?? 0;
      const secCompleted = Math.min(secTotal, completedBySection.get(section) ?? 0);
      return {
        section,
        label: SECTION_LABELS[section],
        completedChapters: secCompleted,
        totalChapters: secTotal,
        percentage: roundPercent(secCompleted, secTotal),
      };
    },
  );

  const streak = calculateStreak(completions, todayDateKey, graceDays);

  return {
    completedDays: completedDaySet.size,
    totalDays: 365,
    percentageDays: roundPercent(completedDaySet.size, 365),
    completedChapters: Math.min(totalChapters, completedChapters),
    totalChapters,
    percentageChapters: roundPercent(Math.min(totalChapters, completedChapters), totalChapters),
    sections,
    streak,
  };
}

/**
 * Resolve o avanço automático do dia exibido na aba "Hoje" após a meia-noite local:
 * - Se `activeDay` ainda estiver pendente, mantém `activeDay`.
 * - Se `activeDay` foi concluído hoje (`completedDateKey >= todayDateKey`), mantém `activeDay`
 *   até a virada de meia-noite para que o fiel possa revisar suas leituras e anotações do dia.
 * - Se `activeDay` foi concluído em uma data anterior (`completedDateKey < todayDateKey`),
 *   avança automaticamente para o próximo dia pendente (de `activeDay + 1` até `365`,
 *   dando a volta em `1..activeDay - 1`, ou retornando `365` se toda a jornada estiver concluída).
 */
function resolveAutoAdvancedActiveDay(
  activeDay        ,
  completions                                ,
  todayDateKey        ,
)         {
  const clampedActive = Math.min(365, Math.max(1, Math.trunc(activeDay || 1)));
  const completionByDay = new Map                             ();
  for (const record of completions) {
    if (record.day >= 1 && record.day <= 365) {
      completionByDay.set(record.day, record);
    }
  }

  const activeRecord = completionByDay.get(clampedActive);
  if (!activeRecord) {
    return clampedActive;
  }

  if (activeRecord.completedDateKey >= todayDateKey) {
    return clampedActive;
  }

  for (let d = clampedActive + 1; d <= 365; d += 1) {
    if (!completionByDay.has(d)) return d;
  }
  for (let d = 1; d < clampedActive; d += 1) {
    if (!completionByDay.has(d)) return d;
  }
  return 365;
}

    return { formatUtcDateKey, getLocalTodayDateKey, parseDateKeyToDayNumber, calculateStreak, calculateProgressSummary, resolveAutoAdvancedActiveDay };
  })();
  __modules['src/domain/editorialTheme'] = (function() {
                                                                                      

                                        
                                
                         
                               
                           
                              
                           
                                   
                       
                            
                          
                              
                               
                          
                             
                           
                          
 

const MIN_TOUCH_TARGET_DP = 44;

const FONT_SCALE_STEPS                    = [
  0.85, 0.95, 1.0, 1.12, 1.25, 1.38, 1.5,
]         ;

const BASE_READER_FONT_SIZE = 18;

const LINE_SPACING_MULTIPLIERS                                              = {
  compact: 1.48,
  editorial: 1.74,
  relaxed: 1.98,
};

const LINE_SPACING_LABELS                                              = {
  compact: 'Compacto',
  editorial: 'Editorial',
  relaxed: 'Amplo',
};

const EDITORIAL_THEMES                                                            = {
  parchment: {
    id: 'parchment',
    label: 'Claro Pergaminho',
    description: 'Papel marfim quente com tinta nogueira e rubrica litúrgica',
    isDark: false,
    background: '#FAF6EE',
    surface: '#F2EADD',
    surfaceElevated: '#FFFDF8',
    ink: '#1F1A15',
    mutedInk: '#574C41',
    accent: '#8B2635',
    accentText: '#FFFFFF',
    verseNumber: '#8B2635',
    border: '#DCD1BF',
    highlight: '#F0E1B9',
    success: '#205737',
    danger: '#942121',
  },
  sepia: {
    id: 'sepia',
    label: 'Sépia',
    description: 'Velino envelhecido para leitura prolongada com conforto ocular',
    isDark: false,
    background: '#F1E5D1',
    surface: '#E6D6BC',
    surfaceElevated: '#F7EEDF',
    ink: '#2A2016',
    mutedInk: '#594837',
    accent: '#7A281E',
    accentText: '#FFFBF5',
    verseNumber: '#7A281E',
    border: '#CFBC9F',
    highlight: '#E5CE9A',
    success: '#1E5231',
    danger: '#881F1B',
  },
  amoled: {
    id: 'amoled',
    label: 'AMOLED Escuro',
    description: 'Preto absoluto #000000 com marfim suave sem ofuscamento noturno',
    isDark: true,
    background: '#000000',
    surface: '#121110',
    surfaceElevated: '#1A1816',
    ink: '#EBE6DC',
    mutedInk: '#B6ADA1',
    accent: '#D4AF6A',
    accentText: '#14110B',
    verseNumber: '#D4AF6A',
    border: '#2B2723',
    highlight: '#2E2514',
    success: '#6CC48A',
    danger: '#EE7B7B',
  },
};

const DEFAULT_READER_PREFERENCES                    = {
  theme: 'parchment',
  fontScale: 1.0,
  lineSpacing: 'editorial',
  showVerseNumbers: true,
  cleanReadingMode: false,
  reduceMotion: false,
  streakGraceDays: 1,
  showLiturgicalPrayers: true,
  ttsRate: 1.0,
  voiceStyle: 'natural',
};

function getEditorialTheme(themeId                  )                        {
  return EDITORIAL_THEMES[themeId];
}

function computeReaderTypographyMetrics(
  fontScale        ,
  lineSpacing                   ,
)                                                                                            {
  const clampedScale = Math.min(1.5, Math.max(0.85, fontScale));
  const fontSize = Math.round(BASE_READER_FONT_SIZE * clampedScale * 10) / 10;
  const multiplier = LINE_SPACING_MULTIPLIERS[lineSpacing];
  const lineHeight = Math.round(fontSize * multiplier * 10) / 10;
  const paragraphGap = Math.round(fontSize * 0.85);
  return { fontSize, lineHeight, paragraphGap };
}

function parseHexChannel(hex        , offset        )         {
  const raw = parseInt(hex.slice(offset, offset + 2), 16) / 255;
  return raw <= 0.03928 ? raw / 12.92 : Math.pow((raw + 0.055) / 1.055, 2.4);
}

function computeRelativeLuminance(hexColor        )         {
  const clean = hexColor.trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
    throw new Error(`Cor hexadecimal inválida: ${hexColor}`);
  }
  const r = parseHexChannel(clean, 0);
  const g = parseHexChannel(clean, 2);
  const b = parseHexChannel(clean, 4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function computeContrastRatio(fgHex        , bgHex        )         {
  const l1 = computeRelativeLuminance(fgHex);
  const l2 = computeRelativeLuminance(bgHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Math.round(((lighter + 0.05) / (darker + 0.05)) * 100) / 100;
}

    return { MIN_TOUCH_TARGET_DP, FONT_SCALE_STEPS, BASE_READER_FONT_SIZE, LINE_SPACING_MULTIPLIERS, LINE_SPACING_LABELS, EDITORIAL_THEMES, DEFAULT_READER_PREFERENCES, getEditorialTheme, computeReaderTypographyMetrics, computeRelativeLuminance, computeContrastRatio };
  })();
  __modules['src/domain/naturalSpeech'] = (function() {
                                                                             

                                                               

                                  
                            
                        
                        
                                  
 

                              
                            
                        
                        
                                  
                             
                         
                                    
                                     
 

                                
                         
                                
                              
                        
                         
                                
 

const VOICE_STYLE_ORDER                               = [
  'contemplative',
  'natural',
  'study',
]         ;

const VOICE_STYLE_LABELS                                              = {
  contemplative: 'Lectio Divina',
  natural: 'Narrativa Natural',
  study: 'Estudo Fluido',
};

const VOICE_STYLE_DESCRIPTIONS                                              = {
  contemplative: 'Cadência meditativa com pausas respiratórias mais longas entre versículos',
  natural: 'Ritmo orgânico e expressivo, equilibrado para leitura diária em voz alta',
  study: 'Dicção clara e dinâmica com pausas curtas para acompanhamento de estudo',
};

const STYLE_CONFIG           
         
                      
                                                                                             
   
  = {
  contemplative: { rateFactor: 0.93, pauseFactor: 1.38, basePitch: 1.0 },
  natural: { rateFactor: 0.99, pauseFactor: 1.0, basePitch: 1.0 },
  study: { rateFactor: 1.07, pauseFactor: 0.65, basePitch: 1.0 },
};

const ORDINALS_1_TO_10                    = [
  '',
  'primeiro',
  'segundo',
  'terceiro',
  'quarto',
  'quinto',
  'sexto',
  'sétimo',
  'oitavo',
  'nono',
  'décimo',
];

const UNITS_PT                    = [
  '',
  'um',
  'dois',
  'três',
  'quatro',
  'cinco',
  'seis',
  'sete',
  'oito',
  'nove',
  'dez',
  'onze',
  'doze',
  'treze',
  'catorze',
  'quinze',
  'dezesseis',
  'dezessete',
  'dezoito',
  'dezenove',
];

const TENS_PT                    = [
  '',
  '',
  'vinte',
  'trinta',
  'quarenta',
  'cinquenta',
  'sessenta',
  'setenta',
  'oitenta',
  'noventa',
];

function numberToPortugueseWords(n        , ordinalUpToTen          = false)         {
  const num = Math.trunc(n);
  if (ordinalUpToTen && num >= 1 && num <= 10) {
    return ORDINALS_1_TO_10[num] ?? String(num);
  }
  if (num <= 0 || num > 199) return String(num);
  if (num === 100) return 'cem';
  if (num > 100) {
    return `cento e ${numberToPortugueseWords(num - 100, false)}`;
  }
  if (num < 20) return UNITS_PT[num] ?? String(num);
  const ten = Math.floor(num / 10);
  const unit = num % 10;
  const tenWord = TENS_PT[ten] ?? '';
  return unit === 0 ? tenWord : `${tenWord} e ${UNITS_PT[unit] ?? ''}`;
}

/**
 * Normaliza grafia de 1956, sinais editoriais e pontuação para evitar pausas mecânicas
 * e leituras robotizadas em sintetizadores de voz modernos (pt-BR / pt-PT).
 */
function humanizeBiblicalTextForSpeech(rawText        )         {
  let text = rawText.trim();
  if (!text) return '';

  // Remove citações bíblicas parentéticas (ex.: "(Is 7, 14)", "(1Rs 2, 10; Mt 3, 3)") apenas na fala TTS
  text = text.replace(
    /\(\s*(?:(?:[1-3]\s*)?[A-ZÁÉÍÓÚ][a-záéíóú]{1,4}\.?\s+\d+\s*[,:]\s*\d+[^()]{0,40})\)/g,
    '',
  );
  // Remove parênteses editoriais de aclaração sem perder o texto interno: "(o Senhor)" -> "o Senhor"
  text = text.replace(/\(([^()]{1,60})\)/g, '$1');
  // Remove aspas angulares/colchetes que alguns sintetizadores anunciam ou quebram a cadência
  text = text.replace(/[«»\[\]]/g, '');
  // Normaliza travessões em pausas suaves de vírgula
  text = text.replace(/\s*[—–]\s*/g, ', ');
  // Expande abreviações tradicionais da edição de 1956
  text = text.replace(/\bS\.\s+(Mateus|Marcos|Lucas|João|Paulo|Pedro|Tiago|Judas)\b/g, 'São $1');
  text = text.replace(/\bcap\.\s*(\d+)/gi, 'capítulo $1');
  text = text.replace(/\bV\.\s*g\./gi, 'por exemplo');
  // Corrige ligações tipográficas da edição de 1956 (ex.: "disse-Ihes" -> "disse-lhes")
  text = text.replace(/([A-Za-zÁÉÍÓÚÂÊÔÃÕÇáéíóúâêôãõç]+)-Ihe(s?)\b/g, '$1-lhe$2');
  // Normaliza pronomes enclíticos reverenciais capitalizados após hífen ("movia-Se" -> "movia-se")
  // para impedir leitura soletrada ou quebra de prosódia em modelos neurais
  text = text.replace(
    /([A-Za-zÁÉÍÓÚÂÊÔÃÕÇáéíóúâêôãõç]+)-(Se|Lhe|Lhes|Vos|Nos|Me|Te|Lo|La|Los|Las)\b/g,
    (_match        , verb        , pron        ) => `${verb}-${pron.toLowerCase()}`,
  );
  // Ajusta grafias de 1956 (acentos graves subtônicos, trema e consoantes mudas) sem alterar a crase (à/À)
  text = text
    .replace(/ò/g, 'o')
    .replace(/Ò/g, 'O')
    .replace(/è/g, 'e')
    .replace(/È/g, 'E')
    .replace(/ì/g, 'i')
    .replace(/Ì/g, 'I')
    .replace(/ù/g, 'u')
    .replace(/Ù/g, 'U');
  text = text.replace(/cinqüenta/gi, 'cinquenta');
  text = text.replace(/ü/g, 'u').replace(/Ü/g, 'U');
  text = text.replace(/\bAmen\b/g, 'Amém');
  text = text.replace(/\b([Aa])cç(ão|ões)\b/g, '$1ç$2');
  text = text.replace(/\b([Aa])ct(o|os)\b/g, '$1t$2');
  text = text.replace(/\b([Rr])ect(o|a|os|as|idão)\b/g, '$1et$2');
  text = text.replace(/\b([Bb])aptis(mo|ta|tas)\b/g, '$1atis$2');
  text = text.replace(/\b([Bb])aptiz([a-záéíóúâêôãõç]+)\b/g, '$1atiz$2');
  text = text.replace(/\bEgipto\b/g, 'Egito');
  text = text.replace(/\b([Óó])ptim(o|a|os|as)\b/g, '$1tim$2');
  text = text.replace(/\b([Aa])flicç(ão|ões)\b/g, '$1fliç$2');
  text = text.replace(/\b([Vv])ictóri(a|as)\b/g, '$1itóri$2');
  text = text.replace(/\b([Ee])xact(o|a|os|as|amente)\b/g, '$1xat$2');
  text = text.replace(/\b([Ss])ubtil(eza|ezas|mente)?\b/g, '$1util$2');
  text = text.replace(/\b([Ss])umptuos(o|a|os|as|amente)\b/g, '$1untuos$2');
  text = text.replace(/\b([Dd])irecç(ão|ões)\b/g, '$1ireç$2');
  text = text.replace(/\b([Pp])rotecç(ão|ões)\b/g, '$1roteç$2');
  text = text.replace(/\b([Ii])nstrucç(ão|ões)\b/g, '$1nstruç$2');
  text = text.replace(/\b([Ee])lecç(ão|ões)\b/g, '$1leç$2');
  text = text.replace(/\bE'\s+/g, 'É ');
  text = text.replace(/\bhá-de\b/gi, 'há de');
  text = text.replace(/\bhei-de\b/gi, 'hei de');
  text = text.replace(/\bhão-de\b/gi, 'hão de');
  // Suaviza ponto-e-vírgula em vírgula para prosódia fluida
  text = text.replace(/;\s*/g, ', ');
  text = text.replace(/\s+([,.:!?])/g, '$1');
  text = text.replace(/\s{2,}/g, ' ').trim();

  // Garante fechamento de pontuação para entonação descendente natural
  if (!/[.!?:]$/.test(text)) {
    text = `${text}.`;
  }
  return text;
}

function formatSpokenChapterAnnouncement(book               , chapter        )         {
  if (book.id === 'Sl') {
    return `Livro dos Salmos. Salmo ${numberToPortugueseWords(chapter, false)}.`;
  }
  if (book.section === 'gospels') {
    return `Evangelho segundo São ${book.name}. Capítulo ${numberToPortugueseWords(chapter, true)}.`;
  }
  if (book.chapters === 1) {
    return `${book.name}.`;
  }
  return `${book.name}. Capítulo ${numberToPortugueseWords(chapter, true)}.`;
}

function splitLongVerseIntoBreathClauses(text        , maxChars         = 250)                    {
  if (text.length <= maxChars) return [text];

  const clauses           = [];
  let remaining = text;

  while (remaining.length > maxChars) {
    const windowStr = remaining.slice(0, maxChars);
    let cutIdx = -1;

    // Prefere corte em fim de frase (. ! ?), depois em dois-pontos ou vírgula após 55% da janela
    const minCut = Math.floor(maxChars * 0.45);
    for (const sep of ['. ', '! ', '? ', ': ', ', ']) {
      const idx = windowStr.lastIndexOf(sep);
      if (idx >= minCut) {
        cutIdx = idx + sep.length;
        break;
      }
    }

    if (cutIdx === -1) {
      const spaceIdx = windowStr.lastIndexOf(' ');
      cutIdx = spaceIdx >= minCut ? spaceIdx + 1 : maxChars;
    }

    const piece = remaining.slice(0, cutIdx).trim();
    if (piece) clauses.push(piece);
    remaining = remaining.slice(cutIdx).trim();
  }

  if (remaining) clauses.push(remaining);
  return clauses;
}

function computePauseMs(spokenText        , isEndOfVerse         , isPoetic         , pauseFactor        )         {
  let base = 210;
  if (/[?!]$/.test(spokenText)) {
    base = 470;
  } else if (/\.$/.test(spokenText)) {
    base = isEndOfVerse ? 380 : 280;
  } else if (/:$/.test(spokenText)) {
    base = 260;
  } else {
    base = 170;
  }

  if (isPoetic && isEndOfVerse) {
    base += 140;
  }

  return Math.round(base * pauseFactor);
}

/**
 * Constrói uma fila prosódica humanizada (anúncio + cláusulas respiratórias por versículo),
 * adaptando velocidade, entonação e pausas conforme gênero literário e estilo escolhido.
 */
function buildHumanizedSpeechQueue(
  book               ,
  chapter        ,
  verses                        ,
  baseRate         = 1.0,
  style                    = 'natural',
  startFromVerse         = 1,
)                           {
  const cfg = STYLE_CONFIG[style];
  const clampedBase = Math.min(1.4, Math.max(0.7, baseRate));
  const isPoetic = book.section === 'wisdom';
  const genreRateFactor = isPoetic ? 0.97 : 1.0;

  const segments                  = [];

  if (startFromVerse <= 1) {
    segments.push({
      index: 0,
      verse: null,
      spokenText: formatSpokenChapterAnnouncement(book, chapter),
      rate: Math.min(1.45, Math.max(0.78, Math.round(clampedBase * cfg.rateFactor * 0.97 * 100) / 100)),
      pitch: 1.0,
      pauseAfterMs: Math.round(720 * cfg.pauseFactor),
    });
  }

  for (const v of verses) {
    if (v.verse < startFromVerse) continue;
    const humanized = humanizeBiblicalTextForSpeech(v.text);
    if (!humanized) continue;

    const clauses = splitLongVerseIntoBreathClauses(humanized, 240);
    for (let cIdx = 0; cIdx < clauses.length; cIdx += 1) {
      const clause = clauses[cIdx];
      if (!clause) continue;
      const isLastClause = cIdx === clauses.length - 1;
      const isDirectOrExclamative = /[?!:]/.test(clause) || v.text.includes('«');

      const segRate =
        Math.round(
          clampedBase *
            cfg.rateFactor *
            genreRateFactor *
            (isDirectOrExclamative ? 0.99 : 1.0) *
            100,
        ) / 100;

      // pitch = 1.0 estritamente: evita distorção metálica de pitch-shifter DSP em vozes neurais
      segments.push({
        index: segments.length,
        verse: v.verse,
        spokenText: clause,
        rate: Math.min(1.45, Math.max(0.78, segRate)),
        pitch: 1.0,
        pauseAfterMs: computePauseMs(clause, isLastClause, isPoetic, cfg.pauseFactor),
      });
    }
  }

  return segments;
}

const NEURAL_VOICE_HINTS                    = [
  'natural',
  'neural',
  'wavenet',
  'chirp',
  'journey',
  'multilingual',
  'francisca',
  'antonio',
  'thalita',
  'giovanna',
  'donato',
  'leila',
  'julio',
  'raquel',
  'duarte',
  'humberto',
  'nicolau',
  'valerio',
  'yara',
];

const ENHANCED_VOICE_HINTS                    = [
  'google português',
  'google portugues',
  'enhanced',
  'premium',
  'luciana',
  'felipe',
  'fernanda',
  'joana',
];

const LEGACY_ROBOTIC_VOICE_HINTS                    = [
  'desktop',
  'espeak',
  'mbrola',
  'festival',
  'sapi',
  'eloquence',
  'microsoft maria',
  'microsoft daniel',
  'microsoft helia',
];

const AI_VITS_URI_PREFIX = 'ia-vits:';
const AI_CLOUD_URI_PREFIX = 'ia-cloud:';

const BUILTIN_NEURAL_AI_VOICES                         = [
  {
    voiceURI: 'ia-vits:pt_BR-faber-medium',
    name: '✦ IA Neural: Faber HD (Português Brasil)',
    lang: 'pt-BR',
    tier: 'neural',
    tierLabel: 'IA Neural HD (Offline após 1º uso)',
    score: 93,
    rateCompensation: 1.0,
    pitchCompensation: 1.0,
  },
  {
    voiceURI: 'ia-vits:pt_BR-edresson-low',
    name: '✦ IA Neural: Edresson (Português Brasil)',
    lang: 'pt-BR',
    tier: 'neural',
    tierLabel: 'IA Neural (Offline após 1º uso)',
    score: 89,
    rateCompensation: 1.0,
    pitchCompensation: 1.0,
  },
]         ;

function isBuiltinAiVoiceUri(voiceURI                           )          {
  return (
    typeof voiceURI === 'string' &&
    (voiceURI.startsWith(AI_VITS_URI_PREFIX) || voiceURI.startsWith(AI_CLOUD_URI_PREFIX))
  );
}

/**
 * Combina as vozes do navegador com os modelos de IA Neural VITS (Deep Learning ONNX)
 * embutidos no portal (e opcionalmente endpoint de IA em nuvem configurado pelo administrador).
 */
function mergeWithBuiltinNeuralAiVoices(
  systemRanked                        ,
  options                                             ,
)                         {
  const merged                = [...systemRanked, ...BUILTIN_NEURAL_AI_VOICES];
  if (options && options.includeCloudAiVoice) {
    merged.push({
      voiceURI: 'ia-cloud:gemini-pt-br',
      name: '✦ IA Estúdio Nuvem (Português Brasil)',
      lang: 'pt-BR',
      tier: 'neural',
      tierLabel: 'IA Neural Estúdio',
      score: 102,
      rateCompensation: 1.0,
      pitchCompensation: 1.0,
    });
  }
  merged.sort((a             , b             ) => b.score - a.score || a.name.localeCompare(b.name));
  return merged;
}

/**
 * Classifica vozes em português disponíveis priorizando vozes Neurais Naturais (Edge/Online),
 * depois Enhanced/Google/rede e penalizando vozes SAPI5/eSpeak antigas.
 * Mantém pitchCompensation = 1.0 para evitar artefatos metálicos de DSP.
 */
function rankPortugueseVoices(
  voices                            ,
)                         {
  const ranked                = [];

  for (const voice of voices) {
    const langLower = voice.lang.toLowerCase();
    if (!langLower.startsWith('pt')) continue;

    const nameLower = voice.name.toLowerCase();
    const isBr = langLower.includes('br') || nameLower.includes('brazil') || nameLower.includes('brasil');
    const isLegacyRobotic = LEGACY_ROBOTIC_VOICE_HINTS.some((hint        ) =>
      nameLower.includes(hint),
    );

    let tier                   = 'local';
    let tierLabel = 'Voz Local Offline';
    let score = isBr ? 48 : 42;
    let rateCompensation = 0.97;
    const pitchCompensation = 1.0;

    if (NEURAL_VOICE_HINTS.some((hint        ) => nameLower.includes(hint))) {
      tier = 'neural';
      tierLabel = 'Voz Neural Natural';
      score = isBr ? 96 : 86;
      if (
        nameLower.includes('francisca') ||
        nameLower.includes('antonio') ||
        nameLower.includes('thalita')
      ) {
        score += 4;
      }
      rateCompensation = 1.0;
    } else if (
      ENHANCED_VOICE_HINTS.some((hint        ) => nameLower.includes(hint)) ||
      (voice.localService === false && !isLegacyRobotic)
    ) {
      tier = 'enhanced';
      tierLabel = 'Voz Alta Qualidade';
      score = isBr ? 76 : 68;
      rateCompensation = 0.99;
    } else if (isLegacyRobotic) {
      tier = 'local';
      tierLabel = 'Voz Local (Básica)';
      score = isBr ? 28 : 24;
      rateCompensation = 0.96;
    }

    ranked.push({
      voiceURI: voice.voiceURI,
      name: voice.name,
      lang: voice.lang,
      tier,
      tierLabel,
      score,
      rateCompensation,
      pitchCompensation,
    });
  }

  ranked.sort((a             , b             ) => b.score - a.score || a.name.localeCompare(b.name));
  return ranked;
}

    return { VOICE_STYLE_ORDER, VOICE_STYLE_LABELS, VOICE_STYLE_DESCRIPTIONS, numberToPortugueseWords, humanizeBiblicalTextForSpeech, formatSpokenChapterAnnouncement, buildHumanizedSpeechQueue, AI_VITS_URI_PREFIX, AI_CLOUD_URI_PREFIX, BUILTIN_NEURAL_AI_VOICES, isBuiltinAiVoiceUri, mergeWithBuiltinNeuralAiVoices, rankPortugueseVoices };
  })();
  __modules['src/domain/liturgy'] = (function() {
                                                        
                                                                             

                                   
                      
                                                      
                         
                            
                        
                               
 

const LITURGICAL_PRAYERS                              = [
  {
    id: 'prayer-before-lectio',
    moment: 'before_reading',
    title: 'Oração Antes da Leitura',
    subtitle: 'Invocação ao Espírito Santo (Lectio Divina)',
    text: 'Vinde, Espírito Santo, enchei os corações dos vossos fiéis e acendei neles o fogo do vosso amor. Abri nossa inteligência para compreendermos as Sagradas Escrituras e tornai nosso coração dócil à Palavra que nos conduz à vida eterna. Por Cristo, nosso Senhor. Amém.',
    attribution: 'Tradição Litúrgica Católica',
  },
  {
    id: 'prayer-after-lectio',
    moment: 'after_reading',
    title: 'Oração Após a Leitura',
    subtitle: 'Ação de Graças pela Palavra',
    text: 'Nós vos damos graças, Senhor nosso Deus, pela luz da vossa Palavra. Que ela permaneça em nossa memória, ilumine nossas escolhas ao longo deste dia e dê frutos de caridade, justiça e paz. Glória ao Pai, ao Filho e ao Espírito Santo, como era no princípio, agora e sempre. Amém.',
    attribution: 'Tradição Litúrgica Católica',
  },
];

                                                                           

                                     
                                       
                                               
                                      
                        
                                         
                                    
                                              
                                       
                                       
                                 
                                       
 

                                      
                               
                           
                                          
                        
                                    
                                   
                                      
 

                                    
               
                                 
                                                        
                   
                                                                            
                                                                             
                     
                  
                     
                                                        
                   
                                                                           
                                 
 

function getPrayerByMoment(moment                                    )                   {
  const found = LITURGICAL_PRAYERS.find((p                  ) => p.moment === moment);
  if (!found) {
    throw new Error(`Oração litúrgica não encontrada para o momento: ${moment}`);
  }
  return found;
}

function buildSpeechTranscript(
  bookName        ,
  chapter        ,
  verses                        ,
)         {
  const header = `${bookName}, capítulo ${chapter}.`;
  const body = verses.map((v             ) => v.text).join(' ');
  return `${header} ${body}`.trim();
}

    return { LITURGICAL_PRAYERS, getPrayerByMoment, buildSpeechTranscript };
  })();
  __modules['src/domain/gamification'] = (function() {
                                                                                         

                                             
                          
                           
                         
                                  
                        
 

                                        
                              
                                            
                                       
                                        
 

                                         
                              
                                 
                                  
                                 
                                  
                              
                                            
                                       
                                        
                          
                            
                              
                                       
                                             
                             
                                    
 

                                         
                                
                              
                                 
                                
                                     
                                      
                                  
                              
                                            
                                       
                                        
                          
                            
                                       
                                             
                                           
 

/**
 * Citações bíblicas 100% literais da edição Pe. Manuel de Matos Soares (1956 · Vulgata Sisto-Clementina),
 * auditadas caractere por caractere contra src/data/corpus/matos-soares-1956-compact.json.
 */
const GAMIFICATION_SCRIPTURE_QUOTES                                        = [
  {
    bookId: 'Sl',
    chapter: 118,
    verse: 105,
    referenceLabel: 'Salmo 118 (Hebr. 119), 105',
    text: 'Lâmpada para os meus passos é a tua palavra, e luz para os meus caminhos.',
  },
  {
    bookId: 'Js',
    chapter: 1,
    verse: 8,
    referenceLabel: 'Josué 1, 8',
    text: 'Não se aparte da tua boca o livro desta lei, mas medita nele dia e noite, cuidando de cumprir tudo o que nele está escrito; então prosperarás em teus caminhos e serás bem sucedido.',
  },
  {
    bookId: 'Rm',
    chapter: 15,
    verse: 4,
    referenceLabel: 'Romanos 15, 4',
    text: 'Ora tudo o que foi escrito para nosso ensino foi escrito, a fim de que, pela paciência e consolação (que tiramos) das Escrituras, tenhamos esperança.',
  },
  {
    bookId: 'Hb',
    chapter: 4,
    verse: 12,
    referenceLabel: 'Hebreus 4, 12',
    text: 'Porque a palavra de Deus é viva, eficaz e mais penetrante do que toda a espada de dois gumes; chega até à separação da alma e do espírito, das junturas e das medulas, e discerne os pensamentos e intenções do coração.',
  },
  {
    bookId: 'Cl',
    chapter: 3,
    verse: 16,
    referenceLabel: 'Colossenses 3, 16',
    text: 'A palavra de Cristo habite em vós com toda a sua riqueza. Ensinai-vos e admoestai-vos uns aos outros, com toda a sabedoria, cantai a Deus, em vossos corações, salmos, hinos e cânticos espirituais, sob a ação da graça.',
  },
  {
    bookId: 'Tg',
    chapter: 1,
    verse: 22,
    referenceLabel: 'Tiago 1, 22',
    text: 'Sede, pois, realizadores da palavra, e não ouvintes sòmente, enganando-vos a vós mesmos.',
  },
  {
    bookId: 'Is',
    chapter: 40,
    verse: 8,
    referenceLabel: 'Isaías 40, 8',
    text: 'seca o feno, murcha a flor, mas a palavra de nosso Senhor permanece para sempre.',
  },
  {
    bookId: '2Tm',
    chapter: 4,
    verse: 7,
    referenceLabel: '2 Timóteo 4, 7',
    text: 'Combati, até ao fim, o bom combate, acabei a minha carreira, guardei a fé.',
  },
]         ;

const STREAK_MILESTONES                    = [1, 3, 7, 14, 21, 30, 60, 90, 180, 365]         ;

function resolvePerseveranceBadge(
  streakDays        ,
  completedDays        ,
)                        {
  const safeStreak = Math.max(0, Math.floor(streakDays));
  const safeCompleted = Math.max(0, Math.floor(completedDays));
  const tierMetric = safeCompleted >= 365 ? 365 : safeStreak;

  let badgeTitle = 'Início da Caminhada';
  if (tierMetric >= 365) badgeTitle = 'Coroa dos 365 Dias';
  else if (tierMetric >= 180) badgeTitle = 'Guardião do Cânon Sagrado';
  else if (tierMetric >= 90) badgeTitle = 'Coluna da Lectio Divina';
  else if (tierMetric >= 30) badgeTitle = 'Discípulo Perseverante';
  else if (tierMetric >= 14) badgeTitle = 'Sentinela das Escrituras';
  else if (tierMetric >= 7) badgeTitle = 'Peregrino da Aurora';
  else if (tierMetric >= 3) badgeTitle = 'Semeador Fiel';
  else if (tierMetric >= 1) badgeTitle = 'Chama Acesa';

  let nextMilestoneDays                = null;
  for (const milestone of STREAK_MILESTONES) {
    if (milestone > safeStreak) {
      nextMilestoneDays = milestone;
      break;
    }
  }

  const daysToNextMilestone =
    nextMilestoneDays !== null ? Math.max(0, nextMilestoneDays - safeStreak) : 0;
  const milestoneProgressPct =
    nextMilestoneDays !== null
      ? Math.min(100, Math.max(0, Math.round((safeStreak / nextMilestoneDays) * 100)))
      : 100;

  return {
    badgeTitle,
    nextMilestoneDays,
    daysToNextMilestone,
    milestoneProgressPct,
  };
}

function pickQuote(seed        )                             {
  const len = GAMIFICATION_SCRIPTURE_QUOTES.length;
  const idx = ((Math.floor(seed) % len) + len) % len;
  return GAMIFICATION_SCRIPTURE_QUOTES[idx] ?? GAMIFICATION_SCRIPTURE_QUOTES[0];
}

function buildWelcomeStreakModalData(
  progress                        ,
  activeDay        ,
  isActiveDayDone         ,
)                         {
  const streakDays = Math.max(0, progress.streak.currentStreak);
  const longestStreak = Math.max(0, progress.streak.longestStreak);
  const isActiveToday = Boolean(progress.streak.isActiveToday);
  const completedDays = Math.max(0, progress.completedDays);
  const percentageDays = progress.percentageDays;
  const badge = resolvePerseveranceBadge(streakDays, completedDays);
  const quote = pickQuote(activeDay + streakDays);

  let headline = '0 Dias de Ofensiva · Acenda Hoje sua Chama!';
  let statusPill = 'Pronto para iniciar';
  let motivationalMessage =
    'A constância diária transforma a leitura em encontro vivo com Deus. Conclua hoje as leituras do Dia ' +
    activeDay +
    ' para acender seu 1º dia de ofensiva na Palavra!';

  if (streakDays === 0 && completedDays > 0) {
    headline = '0 Dias de Ofensiva · Retome Hoje sua Constância!';
    statusPill = 'Hora de reacender a chama';
    motivationalMessage =
      'Você já venceu ' +
      completedDays +
      ' de 365 dias da jornada! Conclua a leitura do Dia ' +
      activeDay +
      ' hoje para recomeçar sua ofensiva diária com vigor renovado.';
  } else if (streakDays >= 1 && !isActiveToday) {
    headline =
      streakDays === 1
        ? '1 Dia de Ofensiva na Palavra!'
        : streakDays + ' Dias de Ofensiva na Palavra!';
    statusPill = 'Ofensiva ativa · Meta de hoje pendente';
    motivationalMessage =
      'Você já soma ' +
      streakDays +
      (streakDays === 1 ? ' dia seguido' : ' dias seguidos') +
      ' meditando a Sagrada Escritura sem parar! Conclua a meta do Dia ' +
      activeDay +
      ' hoje para proteger sua chama e alcançar ' +
      (streakDays + 1) +
      ' dias de ofensiva.';
  } else if (streakDays >= 1 && isActiveToday) {
    headline =
      streakDays === 1
        ? '1 Dia de Ofensiva Garantido Hoje!'
        : streakDays + ' Dias de Ofensiva na Palavra!';
    statusPill = 'Ofensiva protegida hoje';
    motivationalMessage =
      'Louvado seja Deus! Você está há ' +
      streakDays +
      (streakDays === 1 ? ' dia consecutivo' : ' dias consecutivos') +
      ' fiel à Palavra e a meta de hoje já está garantida. Continue firme nesta caminhada de graça!';
  }

  return {
    streakDays,
    longestStreak,
    isActiveToday,
    completedDays,
    percentageDays,
    badgeTitle: badge.badgeTitle,
    nextMilestoneDays: badge.nextMilestoneDays,
    daysToNextMilestone: badge.daysToNextMilestone,
    milestoneProgressPct: badge.milestoneProgressPct,
    kicker: 'Ofensiva Diária na Palavra · Missão Católica Reavivamento',
    headline,
    statusPill,
    motivationalMessage,
    quote,
    targetDay: activeDay,
    isTargetDayDone: isActiveDayDone,
  };
}

function buildGoalCompletedModalData(
  progress                        ,
  completedDay        ,
  nextSuggestedDay               ,
)                         {
  const streakDays = Math.max(0, progress.streak.currentStreak);
  const longestStreak = Math.max(0, progress.streak.longestStreak);
  const completedDaysTotal = Math.max(0, progress.completedDays);
  const percentageDays = progress.percentageDays;
  const badge = resolvePerseveranceBadge(streakDays, completedDaysTotal);
  const isNewRecord = streakDays > 1 && streakDays >= longestStreak;
  const isExactMilestone =
    completedDaysTotal >= 365 || STREAK_MILESTONES.includes(streakDays);
  const quote = pickQuote(completedDay * 3 + 1);

  let kicker = 'Meta Diária Concluída · Missão Católica Reavivamento';
  let headline = 'Meta do Dia ' + completedDay + ' Concluída!';
  let motivationalMessage =
    'Parabéns pela fidelidade! Você concluiu integralmente as leituras do Dia ' +
    completedDay +
    ' e mantém ' +
    streakDays +
    (streakDays === 1 ? ' dia de ofensiva' : ' dias de ofensiva') +
    ' na Palavra de Deus.';

  if (completedDaysTotal >= 365) {
    kicker = 'Vitória Completa · Coroa dos 365 Dias';
    headline = 'Glória a Deus! 365 Dias Concluídos!';
    motivationalMessage =
      'Você percorreu todos os 73 livros e 1.334 capítulos do Cânon Católico em sua integralidade! Que a Sagrada Escritura continue iluminando toda a sua vida.';
  } else if (isExactMilestone && streakDays > 0) {
    kicker = 'Marco de Perseverança Alcançado!';
    headline = 'Dia ' + completedDay + ' Concluído · ' + streakDays + (streakDays === 1 ? ' Dia' : ' Dias') + ' de Ofensiva!';
    motivationalMessage =
      'Extraordinário! Ao vencer o Dia ' +
      completedDay +
      ', você alcançou o marco de ' +
      streakDays +
      (streakDays === 1 ? ' dia seguido' : ' dias seguidos') +
      ' na Palavra e conquistou a insígnia "' +
      badge.badgeTitle +
      '".';
  } else if (badge.nextMilestoneDays !== null) {
    motivationalMessage +=
      ' Faltam apenas ' +
      badge.daysToNextMilestone +
      (badge.daysToNextMilestone === 1 ? ' dia' : ' dias') +
      ' para o próximo marco de ' +
      badge.nextMilestoneDays +
      ' dias!';
  }

  return {
    completedDay,
    streakDays,
    longestStreak,
    isNewRecord,
    isExactMilestone,
    completedDaysTotal,
    percentageDays,
    badgeTitle: badge.badgeTitle,
    nextMilestoneDays: badge.nextMilestoneDays,
    daysToNextMilestone: badge.daysToNextMilestone,
    milestoneProgressPct: badge.milestoneProgressPct,
    kicker,
    headline,
    motivationalMessage,
    quote,
    nextSuggestedDay,
  };
}

                                                                  

                               
           
            
             
                 
                 
            
            
          
          
             
          
                  
           
             

                                         
                      
                                         
                                 
                         
                               
                                   
                            
                             
                                
                               
                               
                                 
 

                                           
                                         
                         
                                 
                              
                                                     
 

                                     
                         
                         
                         
 

                                     
                         
                         
                           
                                  
                                      
                                         
                                 
                                    
 

                               
                           
                                
                              
                                
                            
 

                                       
                                            
                                                
                                
                                  
                              
 

                                      
                                                     
                                                           
                                 
                               
                                                            
                                         
                                               
 

const SPIRITUAL_LEVELS                                = [
  { level: 1, minXp: 0, title: 'Ouvinte da Palavra' },
  { level: 2, minXp: 150, title: 'Semeador Fiel' },
  { level: 3, minXp: 450, title: 'Peregrino das Escrituras' },
  { level: 4, minXp: 1000, title: 'Discípulo de Emaús' },
  { level: 5, minXp: 2200, title: 'Sentinela do Cânon' },
  { level: 6, minXp: 4500, title: 'Mestre da Lectio Divina' },
  { level: 7, minXp: 8500, title: 'Apóstolo da Palavra' },
]         ;

const WEEKDAYS_SHORT_PT                    = [
  'Dom',
  'Seg',
  'Ter',
  'Qua',
  'Qui',
  'Sex',
  'Sáb',
]         ;

const CANON_SECTION_FALLBACK_TOTALS                                             = {
  pentateuch: 187,
  historical: 316,
  wisdom: 313,
  prophets: 258,
  gospels: 89,
  epistles_apocalypse: 171,
};

function computeSpiritualLevel(totalXp        )                     {
  const safeXp = Math.max(0, Math.floor(totalXp));
  let current                     = SPIRITUAL_LEVELS[0] ?? {
    level: 1,
    minXp: 0,
    title: 'Ouvinte da Palavra',
  };
  let next                            = null;

  for (let i = 0; i < SPIRITUAL_LEVELS.length; i += 1) {
    const spec = SPIRITUAL_LEVELS[i];
    if (!spec) continue;
    if (safeXp >= spec.minXp) {
      current = spec;
      next = SPIRITUAL_LEVELS[i + 1] ?? null;
    } else {
      break;
    }
  }

  if (!next) {
    return {
      level: current.level,
      title: current.title,
      totalXp: safeXp,
      currentFloorXp: current.minXp,
      nextLevelXp: null,
      nextLevelTitle: null,
      xpToNextLevel: 0,
      levelProgressPct: 100,
    };
  }

  const span = Math.max(1, next.minXp - current.minXp);
  const gainedInLevel = Math.max(0, safeXp - current.minXp);
  const levelProgressPct = Math.min(100, Math.max(0, Math.round((gainedInLevel / span) * 100)));

  return {
    level: current.level,
    title: current.title,
    totalXp: safeXp,
    currentFloorXp: current.minXp,
    nextLevelXp: next.minXp,
    nextLevelTitle: next.title,
    xpToNextLevel: Math.max(0, next.minXp - safeXp),
    levelProgressPct,
  };
}

function buildRecentSevenDaysFlameStrip(
  completedDateKeys                   ,
  todayDateKey        ,
)                          {
  const completedSet = new Set        (completedDateKeys);
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(todayDateKey);
  const now = new Date();
  const baseUtcMs = match
    ? Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
    : Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());

  const slots                 = [];
  for (let offset = -6; offset <= 0; offset += 1) {
    const d = new Date(baseUtcMs + offset * 86_400_000);
    const yyyy = d.getUTCFullYear();
    const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
    const dd = String(d.getUTCDate()).padStart(2, '0');
    const dateKey = `${yyyy}-${mm}-${dd}`;
    slots.push({
      dateKey,
      weekdayShort: WEEKDAYS_SHORT_PT[d.getUTCDay()] ?? 'Dia',
      dayOfMonth: d.getUTCDate(),
      isCompleted: completedSet.has(dateKey),
      isToday: offset === 0,
    });
  }
  return slots;
}

function makeBadgeStatus(params   
                      
                                         
                                 
                         
                               
                                   
                            
                                
                               
                              
 )                         {
  const target = Math.max(1, Math.floor(params.targetValue));
  const current = Math.max(0, Math.min(target, Math.floor(params.currentValue)));
  const unlocked = current >= target;
  const progressPct = unlocked ? 100 : Math.min(99, Math.round((current / target) * 100));
  const progressLabel = unlocked
    ? `+${params.xpReward} XP`
    : `${current}/${target}${params.unitSuffix}`;

  return {
    id: params.id,
    category: params.category,
    categoryLabel: params.categoryLabel,
    title: params.title,
    description: params.description,
    icon: params.icon,
    xpReward: params.xpReward,
    unlocked,
    currentValue: current,
    targetValue: target,
    progressPct,
    progressLabel,
  };
}

function getSectionProgressCounts(
  sections                            ,
  section                  ,
)                                                         {
  const found = sections.find((s                 ) => s.section === section);
  if (found) {
    return {
      completed: Math.max(0, found.completedChapters),
      total: Math.max(1, found.totalChapters),
    };
  }
  return {
    completed: 0,
    total: CANON_SECTION_FALLBACK_TOTALS[section],
  };
}

/**
 * Consolida todas as 14 Insígnias Católicas (agrupadas em 3 categorias),
 * Nível Espiritual/XP e Chama dos Últimos 7 Dias para a Central e Galeria de Conquistas.
 */
function buildGamificationHubData(input                      )                      {
  const completedDays = Math.max(0, Math.floor(input.progress.completedDays));
  const bestStreak = Math.max(
    0,
    Math.floor(Math.max(input.progress.streak.currentStreak, input.progress.streak.longestStreak)),
  );
  const bookmarksCount = Math.max(0, Math.floor(input.bookmarksCount));
  const notesCount = Math.max(0, Math.floor(input.notesCount));
  const sections = input.progress.sections;

  const pent = getSectionProgressCounts(sections, 'pentateuch');
  const hist = getSectionProgressCounts(sections, 'historical');
  const wisd = getSectionProgressCounts(sections, 'wisdom');
  const prop = getSectionProgressCounts(sections, 'prophets');
  const gosp = getSectionProgressCounts(sections, 'gospels');
  const epis = getSectionProgressCounts(sections, 'epistles_apocalypse');

  const streakCatLabel = 'Perseverança & Ofensiva';
  const canonCatLabel = 'Cânon Católico · 73 Livros';
  const devotionCatLabel = 'Estudo & Plenitude';

  const badges                                    = [
    makeBadgeStatus({
      id: 'primeira_chama',
      category: 'streak',
      categoryLabel: streakCatLabel,
      title: 'Primeira Chama',
      description: 'Concluiu o 1º dia da jornada na Sagrada Escritura.',
      icon: 'flame',
      xpReward: 35,
      currentValue: completedDays,
      targetValue: 1,
      unitSuffix: ' dia',
    }),
    makeBadgeStatus({
      id: 'triduo_constancia',
      category: 'streak',
      categoryLabel: streakCatLabel,
      title: 'Tríduo de Constância',
      description: 'Alcançou 3 dias seguidos de ofensiva na Palavra.',
      icon: 'candle',
      xpReward: 50,
      currentValue: bestStreak,
      targetValue: 3,
      unitSuffix: 'd',
    }),
    makeBadgeStatus({
      id: 'peregrino_aurora',
      category: 'streak',
      categoryLabel: streakCatLabel,
      title: 'Peregrino da Aurora',
      description: 'Manteve a chama acesa por 7 dias de ofensiva.',
      icon: 'sunrise',
      xpReward: 80,
      currentValue: bestStreak,
      targetValue: 7,
      unitSuffix: 'd',
    }),
    makeBadgeStatus({
      id: 'sentinela_escrituras',
      category: 'streak',
      categoryLabel: streakCatLabel,
      title: 'Sentinela das Escrituras',
      description: 'Sustentou 14 dias consecutivos meditando a Bíblia.',
      icon: 'shieldCross',
      xpReward: 120,
      currentValue: bestStreak,
      targetValue: 14,
      unitSuffix: 'd',
    }),
    makeBadgeStatus({
      id: 'mes_inabalavel',
      category: 'streak',
      categoryLabel: streakCatLabel,
      title: 'Mês Inabalável',
      description: 'Alcançou 30 dias seguidos de ofensiva bíblica.',
      icon: 'laurelCrown',
      xpReward: 200,
      currentValue: bestStreak,
      targetValue: 30,
      unitSuffix: 'd',
    }),
    makeBadgeStatus({
      id: 'canon_pentateuco',
      category: 'canon',
      categoryLabel: canonCatLabel,
      title: 'Guardião da Lei',
      description: 'Concluiu os 5 livros do Pentateuco (187 capítulos).',
      icon: 'scroll',
      xpReward: 150,
      currentValue: pent.completed,
      targetValue: pent.total,
      unitSuffix: ' cap.',
    }),
    makeBadgeStatus({
      id: 'canon_historicos',
      category: 'canon',
      categoryLabel: canonCatLabel,
      title: 'Cronista da Aliança',
      description: 'Concluiu os 16 livros Históricos e deuterocanônicos.',
      icon: 'pillar',
      xpReward: 180,
      currentValue: hist.completed,
      targetValue: hist.total,
      unitSuffix: ' cap.',
    }),
    makeBadgeStatus({
      id: 'canon_sapienciais',
      category: 'canon',
      categoryLabel: canonCatLabel,
      title: 'Cantor da Sabedoria',
      description: 'Concluiu os 7 livros Sapienciais e os 150 Salmos.',
      icon: 'harp',
      xpReward: 180,
      currentValue: wisd.completed,
      targetValue: wisd.total,
      unitSuffix: ' cap.',
    }),
    makeBadgeStatus({
      id: 'canon_profetas',
      category: 'canon',
      categoryLabel: canonCatLabel,
      title: 'Voz dos Profetas',
      description: 'Concluiu integralmente os 18 livros Proféticos.',
      icon: 'dove',
      xpReward: 170,
      currentValue: prop.completed,
      targetValue: prop.total,
      unitSuffix: ' cap.',
    }),
    makeBadgeStatus({
      id: 'canon_evangelhos',
      category: 'canon',
      categoryLabel: canonCatLabel,
      title: 'Testemunha do Verbo',
      description: 'Concluiu os 4 Santos Evangelhos (89 capítulos).',
      icon: 'chalice',
      xpReward: 160,
      currentValue: gosp.completed,
      targetValue: gosp.total,
      unitSuffix: ' cap.',
    }),
    makeBadgeStatus({
      id: 'canon_apostolos',
      category: 'canon',
      categoryLabel: canonCatLabel,
      title: 'Coluna Apostólica',
      description: 'Concluiu Atos, Cartas Apostólicas e o Apocalipse.',
      icon: 'keys',
      xpReward: 160,
      currentValue: epis.completed,
      targetValue: epis.total,
      unitSuffix: ' cap.',
    }),
    makeBadgeStatus({
      id: 'tesouro_palavra',
      category: 'devotion',
      categoryLabel: devotionCatLabel,
      title: 'Tesouro da Palavra',
      description: 'Guardou 5 ou mais versículos favoritos para meditação.',
      icon: 'bookmarkStar',
      xpReward: 60,
      currentValue: bookmarksCount,
      targetValue: 5,
      unitSuffix: ' fav.',
    }),
    makeBadgeStatus({
      id: 'escriba_lectio',
      category: 'devotion',
      categoryLabel: devotionCatLabel,
      title: 'Escriba da Lectio Divina',
      description: 'Registrou 5 ou mais reflexões e notas pessoais.',
      icon: 'quill',
      xpReward: 90,
      currentValue: notesCount,
      targetValue: 5,
      unitSuffix: ' notas',
    }),
    makeBadgeStatus({
      id: 'coroa_365',
      category: 'devotion',
      categoryLabel: devotionCatLabel,
      title: 'Coroa dos 365 Dias',
      description: 'Concluiu todos os 365 dias, 73 livros e 1.334 capítulos.',
      icon: 'trophy',
      xpReward: 500,
      currentValue: completedDays,
      targetValue: 365,
      unitSuffix: 'd',
    }),
  ];

  let unlockedCount = 0;
  let unlockedBadgeXpSum = 0;
  let nextBadgeToUnlock                                = null;

  for (const b of badges) {
    if (b.unlocked) {
      unlockedCount += 1;
      unlockedBadgeXpSum += b.xpReward;
    } else if (
      nextBadgeToUnlock === null ||
      b.progressPct > nextBadgeToUnlock.progressPct
    ) {
      nextBadgeToUnlock = b;
    }
  }

  const totalXp =
    completedDays * 25 +
    bestStreak * 10 +
    Math.min(100, notesCount) * 5 +
    Math.min(100, bookmarksCount) * 2 +
    unlockedBadgeXpSum;

  const categoryOrder                                                      = [
    ['streak', streakCatLabel],
    ['canon', canonCatLabel],
    ['devotion', devotionCatLabel],
  ];

  const categories                             = categoryOrder.map(
    ([cat, label]                                        ) => {
      const catBadges = badges.filter((b                        ) => b.category === cat);
      const catUnlocked = catBadges.filter((b                        ) => b.unlocked).length;
      return {
        category: cat,
        label,
        unlockedCount: catUnlocked,
        totalCount: catBadges.length,
        badges: catBadges,
      };
    },
  );

  return {
    badges,
    categories,
    unlockedCount,
    totalBadges: badges.length,
    nextBadgeToUnlock,
    levelInfo: computeSpiritualLevel(totalXp),
    flameStrip: buildRecentSevenDaysFlameStrip(input.completedDateKeys, input.todayDateKey),
  };
}

    return { GAMIFICATION_SCRIPTURE_QUOTES, STREAK_MILESTONES, resolvePerseveranceBadge, buildWelcomeStreakModalData, buildGoalCompletedModalData, SPIRITUAL_LEVELS, computeSpiritualLevel, buildRecentSevenDaysFlameStrip, buildGamificationHubData };
  })();
  __modules['src/data/sha256'] = (function() {
/**
 * Implementação pura em TypeScript de SHA-256 (FIPS 180-4) sem dependência de node:crypto,
 * garantindo hashes idênticos no Hermes (React Native), Web e Node.js.
 */

const K                    = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
];

function rotr(x        , n        )         {
  return (x >>> n) | (x << (32 - n));
}

function encodeUtf8(input        )             {
  const bytes           = [];
  for (let i = 0; i < input.length; i += 1) {
    let code = input.charCodeAt(i);
    if (code >= 0xd800 && code <= 0xdbff && i + 1 < input.length) {
      const low = input.charCodeAt(i + 1);
      if (low >= 0xdc00 && low <= 0xdfff) {
        code = ((code - 0xd800) << 10) + (low - 0xdc00) + 0x10000;
        i += 1;
      }
    }
    if (code < 0x80) {
      bytes.push(code);
    } else if (code < 0x800) {
      bytes.push(0xc0 | (code >> 6), 0x80 | (code & 0x3f));
    } else if (code < 0x10000) {
      bytes.push(
        0xe0 | (code >> 12),
        0x80 | ((code >> 6) & 0x3f),
        0x80 | (code & 0x3f),
      );
    } else {
      bytes.push(
        0xf0 | (code >> 18),
        0x80 | ((code >> 12) & 0x3f),
        0x80 | ((code >> 6) & 0x3f),
        0x80 | (code & 0x3f),
      );
    }
  }
  return new Uint8Array(bytes);
}

function sha256Hex(input        )         {
  const data = encodeUtf8(input);
  const bitLenHi = Math.floor((data.length * 8) / 0x100000000);
  const bitLenLo = (data.length * 8) >>> 0;

  const paddedLen = Math.ceil((data.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(data);
  padded[data.length] = 0x80;

  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, bitLenHi, false);
  view.setUint32(paddedLen - 4, bitLenLo, false);

  let h0 = 0x6a09e667;
  let h1 = 0xbb67ae85;
  let h2 = 0x3c6ef372;
  let h3 = 0xa54ff53a;
  let h4 = 0x510e527f;
  let h5 = 0x9b05688c;
  let h6 = 0x1f83d9ab;
  let h7 = 0x5be0cd19;

  const w = new Uint32Array(64);

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i += 1) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i += 1) {
      const w15 = w[i - 15] ?? 0;
      const w2 = w[i - 2] ?? 0;
      const w16 = w[i - 16] ?? 0;
      const w7 = w[i - 7] ?? 0;
      const s0 = rotr(w15, 7) ^ rotr(w15, 18) ^ (w15 >>> 3);
      const s1 = rotr(w2, 17) ^ rotr(w2, 19) ^ (w2 >>> 10);
      w[i] = (w16 + s0 + w7 + s1) >>> 0;
    }

    let a = h0;
    let b = h1;
    let c = h2;
    let d = h3;
    let e = h4;
    let f = h5;
    let g = h6;
    let h = h7;

    for (let i = 0; i < 64; i += 1) {
      const s1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const ki = K[i] ?? 0;
      const wi = w[i] ?? 0;
      const temp1 = (h + s1 + ch + ki + wi) >>> 0;
      const s0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (s0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
    h5 = (h5 + f) >>> 0;
    h6 = (h6 + g) >>> 0;
    h7 = (h7 + h) >>> 0;
  }

  return [h0, h1, h2, h3, h4, h5, h6, h7]
    .map((word        ) => word.toString(16).padStart(8, '0'))
    .join('');
}

    return { sha256Hex };
  })();
  __modules['src/data/plan365'] = (function() {
const {
  CATHOLIC_CANON_BOOKS,
  estimateChapterMinutes,
  formatChapterKey,
  formatReadingBlockReference,
  getBookById,
  getTotalCanonicalChapters,
} = __modules['src/domain/canon'];
             
                
             
                 
                      
               
               
                         

const TOTAL_PLAN_DAYS = 365;

                            
                               
                           
                               
 

function expandBookChapters(book               , track              )                     {
  const items                     = [];
  for (let ch = 1; ch <= book.chapters; ch += 1) {
    items.push({ book, chapter: ch, track });
  }
  return items;
}

function buildHistoryAndProphetsStream(books                          )                     {
  const stream                     = [];
  for (const book of books) {
    if (
      book.section === 'pentateuch' ||
      book.section === 'historical' ||
      book.section === 'prophets'
    ) {
      stream.push(...expandBookChapters(book, 'history_prophets'));
    }
  }
  return stream;
}

function buildWisdomAndPsalmsStream(books                          )                     {
  const psalmsBook = books.find((b               ) => b.id === 'Sl');
  const otherWisdomBooks = books.filter(
    (b               ) => b.section === 'wisdom' && b.id !== 'Sl',
  );

  const psalmItems = psalmsBook ? expandBookChapters(psalmsBook, 'wisdom_psalms') : [];
  const otherItems                     = [];
  for (const book of otherWisdomBooks) {
    otherItems.push(...expandBookChapters(book, 'wisdom_psalms'));
  }

  // Intercalação determinística: inicia com Salmo 1 no Dia 1 e fecha com Eclesiástico 51 no Dia 365.
  const merged                     = [];
  let pIdx = 0;
  let oIdx = 0;

  while (pIdx < psalmItems.length || oIdx < otherItems.length) {
    if (pIdx < psalmItems.length) {
      const pItem = psalmItems[pIdx];
      if (pItem) merged.push(pItem);
      pIdx += 1;
    }
    if (oIdx < otherItems.length) {
      const oItem = otherItems[oIdx];
      if (oItem) merged.push(oItem);
      oIdx += 1;
    }
  }

  return merged;
}

function buildNewTestamentStream(books                          )                     {
  const ntBooks = books.filter((b               ) => b.testament === 'NT');
  // Ordem editorial: João abre o Ano 1 no Dia 1 (ecoando Gênesis 1), seguido pelos Sinóticos, Atos, Cartas e Apocalipse no Dia 365.
  const john = ntBooks.find((b               ) => b.id === 'Jo');
  const rest = ntBooks.filter((b               ) => b.id !== 'Jo');
  const ordered = john ? [john, ...rest] : rest;

  const stream                     = [];
  for (const book of ordered) {
    stream.push(...expandBookChapters(book, 'new_testament'));
  }
  return stream;
}

function sliceProportional(
  totalItems        ,
  dayIndexZeroBased        ,
  totalDays        ,
)                                                   {
  const start = Math.floor((dayIndexZeroBased * totalItems) / totalDays);
  const end = Math.floor(((dayIndexZeroBased + 1) * totalItems) / totalDays);
  return { start, end };
}

/**
 * Partição telescópica ancorada: garante item 0 no Dia 1 e último item no Dia 365,
 * particionando os demais (totalItems - 2) itens pelos 363 dias intermediários
 * sem nenhuma duplicata nem lacuna.
 */
function sliceAnchored(
  totalItems        ,
  dayIndexZeroBased        ,
  totalDays        ,
)                                                   {
  if (totalItems === 0) return { start: 0, end: 0 };
  if (totalItems === 1) {
    return dayIndexZeroBased === 0 ? { start: 0, end: 1 } : { start: 1, end: 1 };
  }
  if (totalItems >= totalDays) {
    return sliceProportional(totalItems, dayIndexZeroBased, totalDays);
  }
  if (dayIndexZeroBased === 0) {
    return { start: 0, end: 1 };
  }
  if (dayIndexZeroBased === totalDays - 1) {
    return { start: totalItems - 1, end: totalItems };
  }

  const innerDays = totalDays - 2;
  const innerItems = totalItems - 2;
  const innerIdx = dayIndexZeroBased - 1;
  const start = 1 + Math.floor((innerIdx * innerItems) / innerDays);
  const end = 1 + Math.floor(((innerIdx + 1) * innerItems) / innerDays);
  return { start, end };
}

function groupIntoReadingBlocks(items                             )                 {
  const blocks                 = [];

  for (const item of items) {
    const prev = blocks[blocks.length - 1];
    const lastCh = prev ? prev.chapters[prev.chapters.length - 1] : undefined;

    if (
      prev &&
      prev.bookId === item.book.id &&
      prev.track === item.track &&
      lastCh !== undefined &&
      item.chapter === lastCh + 1
    ) {
      const updatedChapters = [...prev.chapters, item.chapter];
      const updatedMinutes =
        prev.estimatedMinutes + estimateChapterMinutes(item.book.id, item.chapter);
      blocks[blocks.length - 1] = {
        ...prev,
        endChapter: item.chapter,
        chapters: updatedChapters,
        estimatedMinutes: updatedMinutes,
      };
    } else {
      blocks.push({
        bookId: item.book.id,
        bookName: item.book.name,
        abbreviation: item.book.abbreviation,
        section: item.book.section,
        startChapter: item.chapter,
        endChapter: item.chapter,
        chapters: [item.chapter],
        estimatedMinutes: estimateChapterMinutes(item.book.id, item.chapter),
        track: item.track,
      });
    }
  }

  return blocks;
}

let cachedDefaultPlan                                   = null;
let cachedChapterToDayMap                             = null;

function buildChapterDayIndex(plan                           )                      {
  const index = new Map                ();
  for (const entry of plan) {
    for (const block of entry.blocks) {
      for (const ch of block.chapters) {
        index.set(formatChapterKey(block.bookId, ch), entry.day);
      }
    }
  }
  return index;
}

/**
 * Gera de forma 100% determinística o plano anual de 365 dias cobrindo
 * todos os 73 livros e 1.334 capítulos do Cânon Católico (Pe. Matos Soares 1956)
 * sem duplicatas nem lacunas. Memoizado em O(1) para o cânon padrão.
 */
function generatePlan365(
  books                           = CATHOLIC_CANON_BOOKS,
)                            {
  if (books === CATHOLIC_CANON_BOOKS && cachedDefaultPlan) {
    return cachedDefaultPlan;
  }

  const streamHistory = buildHistoryAndProphetsStream(books);
  const streamWisdom = buildWisdomAndPsalmsStream(books);
  const streamNt = buildNewTestamentStream(books);

  const plan                   = [];

  for (let i = 0; i < TOTAL_PLAN_DAYS; i += 1) {
    const day = i + 1;

    const hRange = sliceProportional(streamHistory.length, i, TOTAL_PLAN_DAYS);
    const wRange = sliceAnchored(streamWisdom.length, i, TOTAL_PLAN_DAYS);
    const ntRange = sliceAnchored(streamNt.length, i, TOTAL_PLAN_DAYS);

    const dayItems                     = [
      ...streamHistory.slice(hRange.start, hRange.end),
      ...streamWisdom.slice(wRange.start, wRange.end),
      ...streamNt.slice(ntRange.start, ntRange.end),
    ];

    const blocks = groupIntoReadingBlocks(dayItems);
    const totalChapters = dayItems.length;
    let estimatedMinutes = 0;
    for (const b of blocks) {
      estimatedMinutes += b.estimatedMinutes;
    }

    const refsLabel = blocks.map((b              ) => formatReadingBlockReference(b)).join(' · ');
    const title = `Dia ${day} · ${refsLabel}`;

    plan.push({
      day,
      title,
      blocks,
      totalChapters,
      estimatedMinutes,
    });
  }

  if (books === CATHOLIC_CANON_BOOKS) {
    cachedDefaultPlan = plan;
    cachedChapterToDayMap = buildChapterDayIndex(plan);
  }

  return plan;
}

function findDayForChapter(
  plan                           ,
  bookId        ,
  chapter        ,
)                {
  if (plan === cachedDefaultPlan && cachedChapterToDayMap) {
    return cachedChapterToDayMap.get(formatChapterKey(bookId, chapter)) ?? null;
  }
  for (const entry of plan) {
    for (const block of entry.blocks) {
      if (block.bookId === bookId && block.chapters.includes(chapter)) {
        return entry.day;
      }
    }
  }
  return null;
}

function validatePlan365Integrity(
  plan                           ,
  books                           = CATHOLIC_CANON_BOOKS,
)                      {
  const errors           = [];
  const duplicateChapters           = [];
  const outOfRangeChapters           = [];
  const seenChapters = new Set        ();
  const coveredBookIds = new Set        ();

  if (plan.length !== TOTAL_PLAN_DAYS) {
    errors.push(`O plano deve conter exatamente ${TOTAL_PLAN_DAYS} dias; encontrados ${plan.length}.`);
  }

  const bookMap = new Map                       ();
  for (const book of books) {
    bookMap.set(book.id, book);
  }

  let minChaptersPerDay = Number.POSITIVE_INFINITY;
  let maxChaptersPerDay = 0;

  for (let idx = 0; idx < plan.length; idx += 1) {
    const entry = plan[idx];
    if (!entry) continue;

    const expectedDay = idx + 1;
    if (entry.day !== expectedDay) {
      errors.push(`Sequência de dia quebrada: posição ${idx} possui day=${entry.day}, esperado ${expectedDay}.`);
    }

    if (entry.blocks.length === 0 || entry.totalChapters <= 0) {
      errors.push(`Dia ${entry.day} não possui capítulos atribuídos.`);
    }

    if (entry.estimatedMinutes <= 0) {
      errors.push(`Dia ${entry.day} possui tempo estimado inválido (${entry.estimatedMinutes}).`);
    }

    let countedDayChapters = 0;
    for (const block of entry.blocks) {
      const book = bookMap.get(block.bookId) ?? getBookById(block.bookId);
      if (!book) {
        outOfRangeChapters.push(`${block.bookId}:?`);
        continue;
      }
      coveredBookIds.add(book.id);

      for (const ch of block.chapters) {
        countedDayChapters += 1;
        const key = formatChapterKey(book.id, ch);
        if (ch < 1 || ch > book.chapters) {
          outOfRangeChapters.push(key);
        }
        if (seenChapters.has(key)) {
          duplicateChapters.push(key);
        } else {
          seenChapters.add(key);
        }
      }
    }

    if (countedDayChapters !== entry.totalChapters) {
      errors.push(
        `Dia ${entry.day}: totalChapters=${entry.totalChapters} diverge da contagem real (${countedDayChapters}).`,
      );
    }

    if (countedDayChapters < minChaptersPerDay) minChaptersPerDay = countedDayChapters;
    if (countedDayChapters > maxChaptersPerDay) maxChaptersPerDay = countedDayChapters;
  }

  const missingChapters           = [];
  for (const book of books) {
    for (let ch = 1; ch <= book.chapters; ch += 1) {
      const key = formatChapterKey(book.id, ch);
      if (!seenChapters.has(key)) {
        missingChapters.push(key);
      }
    }
  }

  if (duplicateChapters.length > 0) {
    errors.push(`Encontrados ${duplicateChapters.length} capítulos duplicados no plano.`);
  }
  if (missingChapters.length > 0) {
    errors.push(`Encontradas ${missingChapters.length} lacunas de capítulos no plano.`);
  }
  if (outOfRangeChapters.length > 0) {
    errors.push(`Encontrados ${outOfRangeChapters.length} capítulos fora dos limites canônicos.`);
  }

  const expectedChapters = getTotalCanonicalChapters(books);
  const coveredChapters = seenChapters.size;
  const coveragePercent =
    expectedChapters > 0 ? Math.round((coveredChapters / expectedChapters) * 10000) / 100 : 0;

  return {
    valid: errors.length === 0,
    totalDays: plan.length,
    expectedBooks: books.length,
    coveredBooks: coveredBookIds.size,
    expectedChapters,
    coveredChapters,
    coveragePercent,
    duplicateChapters,
    missingChapters,
    outOfRangeChapters,
    minChaptersPerDay: Number.isFinite(minChaptersPerDay) ? minChaptersPerDay : 0,
    maxChaptersPerDay,
    errors,
  };
}

function getDayChapterRefs(entry                )                        {
  const refs               = [];
  for (const block of entry.blocks) {
    for (const chapter of block.chapters) {
      refs.push({ bookId: block.bookId, chapter });
    }
  }
  return refs;
}

    return { TOTAL_PLAN_DAYS, generatePlan365, findDayForChapter, validatePlan365Integrity, getDayChapterRefs };
  })();
  __modules['src/data/storage/sqlDriver'] = (function() {
const { formatChapterKey } = __modules['src/domain/canon'];
             
                           
                 
                      
                     
                    
              
                            

const SQLITE_SCHEMA_STATEMENTS                    = [
  'PRAGMA journal_mode = WAL;',
  `CREATE TABLE IF NOT EXISTS translations (
    id TEXT PRIMARY KEY NOT NULL,
    name TEXT NOT NULL,
    short_name TEXT NOT NULL,
    language TEXT NOT NULL,
    license_notice TEXT NOT NULL,
    is_sample_seed INTEGER NOT NULL,
    canon_standard TEXT NOT NULL,
    checksum_sha256 TEXT NOT NULL
  );`,
  `CREATE TABLE IF NOT EXISTS verses (
    book_id TEXT NOT NULL,
    chapter INTEGER NOT NULL,
    verse INTEGER NOT NULL,
    text TEXT NOT NULL,
    PRIMARY KEY (book_id, chapter, verse)
  );`,
  'CREATE INDEX IF NOT EXISTS idx_verses_book_chapter ON verses (book_id, chapter);',
  `CREATE TABLE IF NOT EXISTS completed_days (
    day INTEGER PRIMARY KEY NOT NULL,
    completed_at_iso TEXT NOT NULL,
    completed_date_key TEXT NOT NULL
  );`,
  `CREATE TABLE IF NOT EXISTS bookmarks (
    id TEXT PRIMARY KEY NOT NULL,
    book_id TEXT NOT NULL,
    chapter INTEGER NOT NULL,
    verse INTEGER NOT NULL,
    created_at_iso TEXT NOT NULL,
    label TEXT
  );`,
  `CREATE TABLE IF NOT EXISTS personal_notes (
    id TEXT PRIMARY KEY NOT NULL,
    target_type TEXT NOT NULL,
    day INTEGER,
    book_id TEXT,
    chapter INTEGER,
    verse INTEGER,
    content TEXT NOT NULL,
    updated_at_iso TEXT NOT NULL
  );`,
  'CREATE INDEX IF NOT EXISTS idx_notes_target ON personal_notes (target_type, day, book_id, chapter);',
  `CREATE TABLE IF NOT EXISTS preferences (
    key TEXT PRIMARY KEY NOT NULL,
    payload_json TEXT NOT NULL
  );`,
];

                                   
                                    
                              
                                       
                                   
                   
                                                                     
                                                                                     
                                                  
                                                        
                                                              
                                                                 
                                                 
                                      
                                                     
                                                          
                                            
                                                     
                                                      
                                        
                                                      
                                                           
 

/**
 * Driver em memória compatível com o contrato SQLite para testes unitários determinísticos
 * em Node.js e fallback imediato em ambientes sem SQLite nativo.
 */
function createInMemorySqlStorageDriver()                   {
  let translation                                  = null;
  let allVerses                = [];
  const versesByChapter = new Map                       ();
  const completedDays = new Map                             ();
  const bookmarks = new Map                        ();
  const notes = new Map                            ();
  let preferences                           = null;

  return {
    async initializeSchema()                {
      // Schema lógico pronto em memória.
    },

    async replaceTranslationAndVerses(
      metadata                          ,
      verses                        ,
    )                {
      translation = { ...metadata };
      allVerses = verses.map((v             ) => ({ ...v }));
      versesByChapter.clear();

      for (const verse of allVerses) {
        const key = formatChapterKey(verse.bookId, verse.chapter);
        const existing = versesByChapter.get(key);
        if (existing) {
          existing.push(verse);
        } else {
          versesByChapter.set(key, [verse]);
        }
      }

      for (const list of versesByChapter.values()) {
        list.sort((a             , b             ) => a.verse - b.verse);
      }
    },

    async getTranslationMetadata()                                           {
      return translation ? { ...translation } : null;
    },

    async getChapterVerses(bookId        , chapter        )                                  {
      const key = formatChapterKey(bookId, chapter);
      const list = versesByChapter.get(key);
      return list ? list.map((v             ) => ({ ...v })) : [];
    },

    async getAllVerses()                                  {
      return allVerses.map((v             ) => ({ ...v }));
    },

    async getAvailableChapterKeys()                             {
      return Array.from(versesByChapter.keys()).sort();
    },

    async getCompletedDays()                                          {
      return Array.from(completedDays.values()).sort(
        (a                     , b                     ) => a.day - b.day,
      );
    },

    async upsertCompletedDay(record                     )                {
      completedDays.set(record.day, { ...record });
    },

    async deleteCompletedDay(day        )                {
      completedDays.delete(day);
    },

    async clearCompletedDays()                {
      completedDays.clear();
    },

    async getBookmarks()                                     {
      return Array.from(bookmarks.values()).sort((a                , b                ) =>
        b.createdAtIso.localeCompare(a.createdAtIso),
      );
    },

    async upsertBookmark(bookmark                )                {
      bookmarks.set(bookmark.id, { ...bookmark });
    },

    async deleteBookmark(id        )                {
      bookmarks.delete(id);
    },

    async getNotes()                                         {
      return Array.from(notes.values()).sort((a                    , b                    ) =>
        b.updatedAtIso.localeCompare(a.updatedAtIso),
      );
    },

    async upsertNote(note                    )                {
      notes.set(note.id, { ...note });
    },

    async deleteNote(id        )                {
      notes.delete(id);
    },

    async getPreferences()                                    {
      return preferences ? { ...preferences } : null;
    },

    async savePreferences(prefs                   )                {
      preferences = { ...prefs };
    },
  };
}

    return { SQLITE_SCHEMA_STATEMENTS, createInMemorySqlStorageDriver };
  })();
  __modules['src/data/ingestion'] = (function() {
const {
  CATHOLIC_CANON_BOOKS,
  formatChapterKey,
  getBookById,
  getTotalCanonicalChapters,
} = __modules['src/domain/canon'];
             
                   
                           
                
                   
                          
              
                         
const { sha256Hex } = __modules['src/data/sha256'];
                                                            

                                    
                                      
                                    
 

function isPlainRecord(value         )                                   {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Calcula checksum SHA-256 determinístico sobre todos os versículos ordenados canonicamente.
 */
function computeCanonicalVersesChecksum(verses                        )         {
  const sorted = [...verses].sort((a             , b             ) => {
    if (a.bookId !== b.bookId) return a.bookId.localeCompare(b.bookId);
    if (a.chapter !== b.chapter) return a.chapter - b.chapter;
    return a.verse - b.verse;
  });

  const payload = sorted
    .map((v             ) => `${v.bookId}|${v.chapter}|${v.verse}|${v.text.trim()}`)
    .join('\n');

  return sha256Hex(payload);
}

/**
 * Normaliza versículos da Nova Vulgata (Joel 4 / Malaquias 3,19-24) para o padrão
 * Vulgata Clementina (Pe. Matos Soares 1956: Joel 1–3, Malaquias 1–4, Ester 1–16).
 */
function normalizeToMatosSoaresVulgata(
  verses                        ,
  sourceVariant               ,
)                         {
  if (sourceVariant === 'catholic-73-vulgata-clementina') {
    return verses.map((v             ) => ({ ...v }));
  }

  let joelCh3MaxVerse = 0;
  for (const v of verses) {
    if (v.bookId === 'Jl' && v.chapter === 3 && v.verse > joelCh3MaxVerse) {
      joelCh3MaxVerse = v.verse;
    }
  }

  const normalized                = [];
  let joelCursor = joelCh3MaxVerse;
  let ml4Verse = 0;

  for (const v of verses) {
    if (v.bookId === 'Jl' && v.chapter === 4) {
      joelCursor += 1;
      normalized.push({ bookId: 'Jl', chapter: 3, verse: joelCursor, text: v.text });
    } else if (v.bookId === 'Ml' && v.chapter === 3 && v.verse >= 19) {
      ml4Verse += 1;
      normalized.push({ bookId: 'Ml', chapter: 4, verse: ml4Verse, text: v.text });
    } else {
      normalized.push({ ...v });
    }
  }

  return normalized;
}

/**
 * Normaliza variações históricas de numeração católica (ex.: Vulgata Clementina -> Nova Vulgata:
 * Ester 11–16 integrados a Ester 10, Malaquias 4 -> Malaquias 3).
 */
function normalizeLegacyCatholicChapterNumbering(
  verses                        ,
  sourceVariant                                       ,
)                         {
  if (sourceVariant === 'nova-vulgata') {
    return verses.map((v             ) => ({ ...v }));
  }

  const normalized                = [];
  let estherCh10MaxVerse = 0;
  let malachiCh3MaxVerse = 0;

  for (const v of verses) {
    if (v.bookId === 'Est' && v.chapter === 10 && v.verse > estherCh10MaxVerse) {
      estherCh10MaxVerse = v.verse;
    }
    if (v.bookId === 'Ml' && v.chapter === 3 && v.verse > malachiCh3MaxVerse) {
      malachiCh3MaxVerse = v.verse;
    }
  }

  let estherExtraCursor = estherCh10MaxVerse;
  let malachiExtraCursor = malachiCh3MaxVerse;

  for (const v of verses) {
    if (v.bookId === 'Est' && v.chapter > 10 && v.chapter <= 16) {
      estherExtraCursor += 1;
      normalized.push({
        bookId: 'Est',
        chapter: 10,
        verse: estherExtraCursor,
        text: v.text,
      });
    } else if (v.bookId === 'Ml' && v.chapter === 4) {
      malachiExtraCursor += 1;
      normalized.push({
        bookId: 'Ml',
        chapter: 3,
        verse: malachiExtraCursor,
        text: v.text,
      });
    } else {
      normalized.push({ ...v });
    }
  }

  return normalized;
}

function validateMetadata(rawMeta         , errors          )                                  {
  if (!isPlainRecord(rawMeta)) {
    errors.push('Campo "metadata" ausente ou inválido no pacote.');
    return null;
  }

  const id = rawMeta.id;
  const name = rawMeta.name;
  const shortName = rawMeta.shortName;
  const language = rawMeta.language;
  const licenseNotice = rawMeta.licenseNotice;
  const isSampleSeed = rawMeta.isSampleSeed;
  const canonStandard = rawMeta.canonStandard;
  const checksumSha256 = rawMeta.checksumSha256;

  if (typeof id !== 'string' || id.trim().length < 2) {
    errors.push('metadata.id deve ser uma string não vazia.');
  }
  if (typeof name !== 'string' || name.trim().length < 2) {
    errors.push('metadata.name deve ser uma string não vazia.');
  }
  if (typeof shortName !== 'string' || shortName.trim().length < 1) {
    errors.push('metadata.shortName deve ser uma string não vazia.');
  }
  if (typeof language !== 'string' || language.trim().length < 2) {
    errors.push('metadata.language deve ser uma string (ex.: pt-BR).');
  }
  if (typeof licenseNotice !== 'string' || licenseNotice.trim().length < 4) {
    errors.push('metadata.licenseNotice é obrigatório para conformidade autoral.');
  }
  if (typeof isSampleSeed !== 'boolean') {
    errors.push('metadata.isSampleSeed deve ser booleano.');
  }
  if (
    canonStandard !== 'catholic-73-vulgata-clementina' &&
    canonStandard !== 'catholic-73-nova-vulgata'
  ) {
    errors.push(
      'metadata.canonStandard deve ser "catholic-73-vulgata-clementina" ou "catholic-73-nova-vulgata".',
    );
  }
  if (typeof checksumSha256 !== 'string' || !/^[0-9a-f]{64}$/i.test(checksumSha256)) {
    errors.push('metadata.checksumSha256 deve ser um hash SHA-256 hexadecimal de 64 caracteres.');
  }

  if (errors.length > 0) return null;

  const validatedStandard                =
    canonStandard === 'catholic-73-nova-vulgata'
      ? 'catholic-73-nova-vulgata'
      : 'catholic-73-vulgata-clementina';

  return {
    id: String(id),
    name: String(name),
    shortName: String(shortName),
    language: String(language),
    licenseNotice: String(licenseNotice),
    isSampleSeed: Boolean(isSampleSeed),
    canonStandard: validatedStandard,
    checksumSha256: String(checksumSha256).toLowerCase(),
  };
}

/**
 * Valida rigorosamente schema, cânon católico de 73 livros, continuidade de versículos
 * e integridade criptográfica SHA-256 de pacotes bíblicos locais JSON/SQLite.
 */
function validateBiblePackage(
  rawPackage         ,
  options                    = {},
)                          {
  const requireFullCanon = options.requireFullCanon ?? false;
  const verifyChecksum = options.verifyChecksum ?? true;
  const errors           = [];
  const warnings           = [];

  if (!isPlainRecord(rawPackage)) {
    return {
      valid: false,
      computedChecksumSha256: null,
      totalVerses: 0,
      coveredBooks: 0,
      coveredChapters: 0,
      errors: ['Pacote JSON raiz deve ser um objeto com { metadata, verses }.'],
      warnings,
    };
  }

  const metadata = validateMetadata(rawPackage.metadata, errors);
  const rawVerses = rawPackage.verses;

  if (!Array.isArray(rawVerses) || rawVerses.length === 0) {
    errors.push('Campo "verses" deve ser um array não vazio de versículos.');
    return {
      valid: false,
      computedChecksumSha256: null,
      totalVerses: 0,
      coveredBooks: 0,
      coveredChapters: 0,
      errors,
      warnings,
    };
  }

  const validVerses                = [];
  const seenVerseKeys = new Set        ();
  const coveredBooks = new Set        ();
  const chapterVerseNumbers = new Map                  ();

  for (let i = 0; i < rawVerses.length; i += 1) {
    const item          = rawVerses[i];
    if (!isPlainRecord(item)) {
      errors.push(`Versículo no índice ${i} não é um objeto válido.`);
      continue;
    }

    const bookId = item.bookId;
    const chapter = item.chapter;
    const verse = item.verse;
    const text = item.text;

    if (typeof bookId !== 'string') {
      errors.push(`Versículo ${i}: bookId inválido.`);
      continue;
    }
    const bookSpec = getBookById(bookId);
    if (!bookSpec) {
      errors.push(`Versículo ${i}: livro "${bookId}" não pertence ao cânon católico de 73 livros.`);
      continue;
    }

    if (typeof chapter !== 'number' || !Number.isInteger(chapter) || chapter < 1 || chapter > bookSpec.chapters) {
      errors.push(
        `Versículo ${i}: capítulo ${String(chapter)} fora do intervalo de ${bookSpec.name} (1..${bookSpec.chapters}).`,
      );
      continue;
    }

    if (typeof verse !== 'number' || !Number.isInteger(verse) || verse < 1) {
      errors.push(`Versículo ${i}: número de versículo inválido (${String(verse)}).`);
      continue;
    }

    if (typeof text !== 'string' || text.trim().length === 0) {
      errors.push(`Versículo ${bookId} ${chapter}:${verse} possui texto vazio.`);
      continue;
    }

    const vKey = `${bookId}:${chapter}:${verse}`;
    if (seenVerseKeys.has(vKey)) {
      errors.push(`Versículo duplicado detectado: ${vKey}.`);
      continue;
    }
    seenVerseKeys.add(vKey);
    coveredBooks.add(bookId);

    const chKey = formatChapterKey(bookId, chapter);
    const list = chapterVerseNumbers.get(chKey);
    if (list) list.push(verse);
    else chapterVerseNumbers.set(chKey, [verse]);

    validVerses.push({
      bookId,
      chapter,
      verse,
      text: text.trim(),
    });
  }

  // Verificar continuidade de numeração de versículos (1..N sem lacunas) em cada capítulo presente
  for (const [chKey, nums] of chapterVerseNumbers.entries()) {
    nums.sort((a        , b        ) => a - b);
    if (nums[0] !== 1) {
      errors.push(`Capítulo ${chKey} não inicia no versículo 1 (inicia em ${String(nums[0])}).`);
    }
    for (let k = 1; k < nums.length; k += 1) {
      const prev = nums[k - 1];
      const curr = nums[k];
      if (prev !== undefined && curr !== undefined && curr !== prev + 1) {
        errors.push(`Lacuna de versículos em ${chKey}: salto de ${prev} para ${curr}.`);
      }
    }
  }

  const expectedChapters = getTotalCanonicalChapters(CATHOLIC_CANON_BOOKS);
  if (requireFullCanon) {
    if (coveredBooks.size !== 73) {
      errors.push(
        `Pacote integral exige 73 livros canônicos; encontrados apenas ${coveredBooks.size}.`,
      );
    }
    if (chapterVerseNumbers.size !== expectedChapters) {
      errors.push(
        `Pacote integral exige ${expectedChapters} capítulos; encontrados ${chapterVerseNumbers.size}.`,
      );
    }
  } else if (chapterVerseNumbers.size < expectedChapters) {
    warnings.push(
      `Pacote parcial/amostra carregado (${coveredBooks.size}/73 livros, ${chapterVerseNumbers.size}/${expectedChapters} capítulos).`,
    );
  }

  const computedChecksumSha256 =
    validVerses.length > 0 ? computeCanonicalVersesChecksum(validVerses) : null;

  if (verifyChecksum && metadata && computedChecksumSha256) {
    if (metadata.checksumSha256 !== computedChecksumSha256) {
      errors.push(
        `Falha de integridade SHA-256: esperado ${metadata.checksumSha256}, calculado ${computedChecksumSha256}.`,
      );
    }
  }

  return {
    valid: errors.length === 0,
    computedChecksumSha256,
    totalVerses: validVerses.length,
    coveredBooks: coveredBooks.size,
    coveredChapters: chapterVerseNumbers.size,
    errors,
    warnings,
  };
}

function extractValidatedPackage(rawPackage         )                   {
  const errors           = [];
  if (!isPlainRecord(rawPackage)) {
    throw new Error('Pacote bíblico inválido.');
  }
  const metadata = validateMetadata(rawPackage.metadata, errors);
  if (!metadata || !Array.isArray(rawPackage.verses)) {
    throw new Error('Metadados ou versículos inválidos no pacote.');
  }

  const verses                = [];
  for (const item of rawPackage.verses) {
    if (!isPlainRecord(item)) continue;
    verses.push({
      bookId: String(item.bookId),
      chapter: Number(item.chapter),
      verse: Number(item.verse),
      text: String(item.text).trim(),
    });
  }

  return { metadata, verses };
}

async function ingestPackageIntoDatabase(
  driver                  ,
  rawPackage         ,
  options                    = {},
)                            {
  const validation = validateBiblePackage(rawPackage, options);
  if (!validation.valid) {
    throw new Error(`Falha na validação do pacote bíblico:\n- ${validation.errors.join('\n- ')}`);
  }

  const pkg = extractValidatedPackage(rawPackage);
  await driver.initializeSchema();
  await driver.replaceTranslationAndVerses(pkg.metadata, pkg.verses);

  const expectedChapters = getTotalCanonicalChapters(CATHOLIC_CANON_BOOKS);

  return {
    translationId: pkg.metadata.id,
    translationName: pkg.metadata.name,
    insertedVerses: validation.totalVerses,
    coveredBooks: validation.coveredBooks,
    coveredChapters: validation.coveredChapters,
    checksumSha256: validation.computedChecksumSha256 ?? pkg.metadata.checksumSha256,
    isFullCanon: validation.coveredBooks === 73 && validation.coveredChapters === expectedChapters,
  };
}

    return { computeCanonicalVersesChecksum, normalizeToMatosSoaresVulgata, normalizeLegacyCatholicChapterNumbering, validateBiblePackage, ingestPackageIntoDatabase };
  })();
  __modules['src/data/compactCorpusLoader'] = (function() {
const { CATHOLIC_CANON_BOOKS } = __modules['src/domain/canon'];
                                                                                               
const { computeCanonicalVersesChecksum } = __modules['src/data/ingestion'];

                                     
                                              
                                                                           
 

/**
 * Expande um corpus compacto `{ metadata, books: { Gn: [["v1", ...], ...] } }`
 * (economia ~55% de memória/disco vs array de objetos) para `BiblePackageJson` completo.
 */
function expandCompactCorpus(corpus                    )                   {
  const verses                = [];

  for (const book of CATHOLIC_CANON_BOOKS) {
    const chapters = corpus.books[book.id];
    if (!chapters) continue;
    for (let cIdx = 0; cIdx < chapters.length; cIdx += 1) {
      const chVerses = chapters[cIdx];
      if (!chVerses) continue;
      for (let vIdx = 0; vIdx < chVerses.length; vIdx += 1) {
        const text = chVerses[vIdx];
        if (typeof text !== 'string' || text.trim().length === 0) continue;
        verses.push({
          bookId: book.id,
          chapter: cIdx + 1,
          verse: vIdx + 1,
          text: text.trim(),
        });
      }
    }
  }

  const checksum =
    corpus.metadata.checksumSha256 === '0'.repeat(64)
      ? computeCanonicalVersesChecksum(verses)
      : corpus.metadata.checksumSha256;

  return {
    metadata: {
      ...corpus.metadata,
      checksumSha256: checksum,
    },
    verses,
  };
}

function signCompactCorpus(corpus                    )                     {
  const expanded = expandCompactCorpus({
    ...corpus,
    metadata: { ...corpus.metadata, checksumSha256: '0'.repeat(64) },
  });
  return {
    metadata: expanded.metadata,
    books: corpus.books,
  };
}

    return { expandCompactCorpus, signCompactCorpus };
  })();
  __modules['src/data/matosSoaresCompiler'] = (function() {
const { resolveMatosSoaresBookId } = __modules['src/domain/canon'];
                                                                     
const { computeCanonicalVersesChecksum, validateBiblePackage } = __modules['src/data/ingestion'];

                                            
                                           
                                      
                              
                                
 

function isRecordObj(value         )                                   {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Compilador puro (sem dependência de Node fs) que converte dados brutos da edição
 * Pe. Matos Soares (1956 · Vulgata Sisto-Clementina) — JSON plano, JSON aninhado
 * `{ books: [{ name, chapters: [[...]] }] }`, pacote já formatado ou TSV/pipe —
 * em um `BiblePackageJson` assinado com SHA-256 e validado contra os 73 livros.
 */
function compileMatosSoaresRawInput(
  rawText        ,
  options                            = {},
)                   {
  const useVulgataKingsNaming = options.useVulgataKingsNaming ?? false;
  const verses                = [];
  const trimmed = rawText.trim();

  if (trimmed.length === 0) {
    throw new Error('Conteúdo de entrada vazio.');
  }

  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    const parsed          = JSON.parse(trimmed);

    // Já é um pacote no formato BiblePackageJson { metadata, verses }
    if (isRecordObj(parsed) && isRecordObj(parsed.metadata) && Array.isArray(parsed.verses)) {
      const check = validateBiblePackage(parsed, {
        requireFullCanon: options.requireFullCanon ?? false,
        verifyChecksum: true,
      });
      if (!check.valid) {
        throw new Error(`Pacote BiblePackageJson inválido:\n- ${check.errors.join('\n- ')}`);
      }
      const normalizedVerses                = [];
      for (const item of parsed.verses) {
        if (!isRecordObj(item)) continue;
        normalizedVerses.push({
          bookId: String(item.bookId),
          chapter: Number(item.chapter),
          verse: Number(item.verse),
          text: String(item.text).trim(),
        });
      }
      const meta = parsed.metadata;
      const std =
        meta.canonStandard === 'catholic-73-nova-vulgata'
          ? 'catholic-73-nova-vulgata'
          : 'catholic-73-vulgata-clementina';
      return {
        metadata: {
          id: String(meta.id),
          name: String(meta.name),
          shortName: String(meta.shortName),
          language: String(meta.language),
          licenseNotice: String(meta.licenseNotice),
          isSampleSeed: Boolean(meta.isSampleSeed),
          canonStandard: std,
          checksumSha256: String(meta.checksumSha256).toLowerCase(),
        },
        verses: normalizedVerses,
      };
    }

    if (Array.isArray(parsed)) {
      for (const item of parsed) {
        if (!isRecordObj(item)) continue;
        const rawBook = String(item.bookId ?? item.book ?? item.livro ?? '');
        const bookId = resolveMatosSoaresBookId(rawBook, useVulgataKingsNaming);
        if (!bookId) {
          throw new Error(`Livro não reconhecido no cânon Matos Soares 1956: "${rawBook}".`);
        }
        verses.push({
          bookId,
          chapter: Number(item.chapter ?? item.capitulo),
          verse: Number(item.verse ?? item.versiculo),
          text: String(item.text ?? item.texto ?? '').trim(),
        });
      }
    } else if (isRecordObj(parsed) && Array.isArray(parsed.books)) {
      for (const rawBookEntry of parsed.books) {
        if (!isRecordObj(rawBookEntry) || !Array.isArray(rawBookEntry.chapters)) continue;
        const rawName = String(rawBookEntry.id ?? rawBookEntry.abbrev ?? rawBookEntry.name ?? '');
        const bookId = resolveMatosSoaresBookId(rawName, useVulgataKingsNaming);
        if (!bookId) {
          throw new Error(`Livro não reconhecido no cânon Matos Soares 1956: "${rawName}".`);
        }
        for (let cIdx = 0; cIdx < rawBookEntry.chapters.length; cIdx += 1) {
          const chVerses          = rawBookEntry.chapters[cIdx];
          if (!Array.isArray(chVerses)) continue;
          for (let vIdx = 0; vIdx < chVerses.length; vIdx += 1) {
            const text = String(chVerses[vIdx] ?? '').trim();
            if (!text) continue;
            verses.push({
              bookId,
              chapter: cIdx + 1,
              verse: vIdx + 1,
              text,
            });
          }
        }
      }
    } else {
      throw new Error(
        'Formato JSON não suportado. Use BiblePackageJson, array de versículos ou { books: [...] }.',
      );
    }
  } else {
    // Formato TSV / pipe-delimited: Livro\tCapitulo\tVersiculo\tTexto
    const lines = trimmed.split(/\r?\n/);
    for (const line of lines) {
      const clean = line.trim();
      if (!clean || clean.startsWith('#')) continue;
      const parts = clean.includes('\t') ? clean.split('\t') : clean.split('|');
      if (parts.length < 4) continue;
      const rawBook = parts[0] ?? '';
      const bookId = resolveMatosSoaresBookId(rawBook, useVulgataKingsNaming);
      if (!bookId) {
        throw new Error(`Livro não reconhecido no TSV Matos Soares 1956: "${rawBook}".`);
      }
      verses.push({
        bookId,
        chapter: Number(parts[1]),
        verse: Number(parts[2]),
        text: parts.slice(3).join(' ').trim(),
      });
    }
  }

  const checksumSha256 = computeCanonicalVersesChecksum(verses);
  const pkg                   = {
    metadata: {
      id: options.packageId ?? 'matos-soares-1956',
      name:
        options.packageName ??
        'Bíblia Sagrada — Pe. Manuel de Matos Soares (6ª ed., 1956 · Vulgata Clementina)',
      shortName: 'Matos Soares 1956',
      language: 'pt-BR',
      licenseNotice:
        'Tradução da Vulgata Latina pelo Pe. Manuel de Matos Soares (1874–1958, 6ª ed. 1956 — apenas texto bíblico sem notas editoriais de terceiros). Verificar prazo legal da jurisdição (no Brasil/Portugal, domínio público pleno em 01/01/2029 pela Lei 9.610/98 art. 41).',
      isSampleSeed: false,
      canonStandard: 'catholic-73-vulgata-clementina',
      checksumSha256,
    },
    verses,
  };

  const report = validateBiblePackage(pkg, {
    requireFullCanon: options.requireFullCanon ?? false,
    verifyChecksum: true,
  });

  if (!report.valid) {
    throw new Error(`Falha na validação do pacote compilado:\n- ${report.errors.join('\n- ')}`);
  }

  return pkg;
}

    return { compileMatosSoaresRawInput };
  })();
  __modules['src/data/seedSample'] = (function() {
                                                                     
const { computeCanonicalVersesChecksum } = __modules['src/data/ingestion'];

/**
 * Dataset de amostra configurado para o perfil da Edição Pe. Manuel de Matos Soares
 * (6ª edição, 1956 — traduzida da Vulgata Sisto-Clementina, 73 livros · 1.334 capítulos).
 *
 * Sincronizado literalmente (verbatim) a partir do corpus integral revisado versículo por
 * versículo por colação diplomática com a edição correspondente de Bíblia Sagrada –
 * Padre Paulo Ricardo (padrepauloricardo.org/biblia).
 */

function chapterVerses(bookId        , chapter        , texts                   )                {
  return texts.map((text        , idx        ) => ({
    bookId,
    chapter,
    verse: idx + 1,
    text,
  }));
}

const SAMPLE_SEED_CHAPTERS                                                                                           = [
  { bookId: 'Gn', chapter: 1, label: 'Gênesis 1' },
  { bookId: 'Gn', chapter: 2, label: 'Gênesis 2' },
  { bookId: 'Sl', chapter: 1, label: 'Salmo 1' },
  { bookId: 'Sl', chapter: 22, label: 'Salmo 22 (Hebr. 23)' },
  { bookId: 'Tb', chapter: 1, label: 'Tobias 1 (Deuteroc.)' },
  { bookId: 'Est', chapter: 11, label: 'Ester 11 (Vulgata)' },
  { bookId: 'Sb', chapter: 1, label: 'Sabedoria 1 (Deuteroc.)' },
  { bookId: 'Br', chapter: 3, label: 'Baruque 3 (Deuteroc.)' },
  { bookId: 'Ml', chapter: 4, label: 'Malaquias 4 (Vulgata)' },
  { bookId: 'Jo', chapter: 1, label: 'João 1' },
  { bookId: '1Jo', chapter: 4, label: '1 João 4' },
];

const SAMPLE_VERSES                         = [
  // Gênesis 1 (31 versículos · Matos Soares 1956 revisado)
  ...chapterVerses('Gn', 1, [
    'No princípio criou Deus o céu e a terra.',
    'A terra, porém, estava informe e vazia, e as trevas cobriam a face do abismo, e o Espírito de Deus movia-Se sobre as águas.',
    'E Deus disse: Exista a luz. E a luz existiu.',
    'E Deus viu que a luz era boa, e separou a luz das trevas.',
    'Chamou à luz dia, e às trevas noite. E fez-se tarde e manhã, (foi) o primeiro dia.',
    'Disse também Deus: Faça-se o firmamento no meio das águas, e separe umas águas das outras águas.',
    'E fez Deus o firmamento, e separou as águas que estavam por baixo, das águas que estavam por cima do firmamento. E assim se fez.',
    'E Deus chamou ao firmamento céu. E fez-se tarde e manhã, (foi) o segundo dia.',
    'Disse também Deus: As águas, que estão debaixo do céu, juntem-se num só lugar, e apareça o (elemento) árido. E assim se fez.',
    'E Deus chamou ao (elemento) árido terra, e ao conjunto das águas chamou mares. E Deus viu que isto era bom.',
    'Deus disse: produza a terra verdura, plantas germinadoras de semente e árvores frutíferas, que dêem fruto segundo a sua espécie, cuja semente esteja nelas mesmas (para se reproduzirem) sobre a terra. E assim se fez.',
    'E a terra produziu verdura, plantas germinadoras de semente e árvores que dão fruto, e cada uma das quais tem semente segundo a sua espécie. E viu Deus que isto era bom.',
    'E fez-se tarde e manhã, (foi) o terceiro dia.',
    'Disse também Deus: Sejam feitos luzeiros no firmamento do céu, que separem o dia da noite e sirvam para sinais, e que distingam as estações, os dias e os anos,',
    'e que resplandeçam no firmamento do céu, para alumiar a terra. E assim se fez.',
    'Deus fez os dois grandes luzeiros: o luzeiro maior para presidir ao dia, e o luzeiro menor para presidir à noite, e (fez também) as estrelas.',
    'E colocou-as no firmamento do céu, para luzirem sobre a terra,',
    'e presidirem ao dia e à noite, e separarem a luz das trevas. E Deus viu que isto era bom.',
    'E fez-se tarde e manhã, (foi) o quarto dia.',
    'Disse também Deus: encham-se as águas de seres vivos, e voem aves sobre a terra, debaixo do firmamento do céu.',
    'Deus criou os grandes animais aquáticos, e todos os animais que têm vida e movimento e que abundam nas águas, segundo a sua espécie, e todas as aves seguindo a sua espécie. E Deus viu que isto era bom.',
    'E os abençoou, dizendo: Crescei e multiplicai-vos, e enchei as águas do mar: e as aves se multipliquem sobre a terra.',
    'E fez-se tarde e manhã (foi) o quinto dia.',
    'Disse também Deus: Produza a terra animais viventes segundo a sua espécie, animais domésticos, e répteis, e animais selváticos segundo a sua espécie. E assim se fez.',
    'E fez Deus os animais selváticos, segundo a sua espécie, e os animais domésticos, e todos os répteis da terra (cada um) segundo a sua espécie. E viu Deus que isto era bom,',
    'e (por fim) disse: Façamos o homem à nossa imagem e semelhança, e presida aos peixes do mar, e as aves do Céu, e aos animais selváticos, e a toda a terra, e a todos os répteis, que se movem sobre a terra.',
    'E criou Deus o homem à sua imagem; criou-o à imagem de Deus, varão e fêmea os criou.',
    'E Deus os abençoou, e disse: Crescei e multiplicai-vos, e enchei a terra, e sujeitai-a, e dominai sobre os peixes do mar e sobre as aves do céu, e sobre todos os animais que se movem sobre a terra.',
    'E Deus disse: Eis que vos dei todas as ervas, que dão semente sobre a terra, e todas as árvores, que encerram em si mesmas a semente do seu gênero, para que vos sirvam de alimento,',
    'e a todos os animais da terra, e a todas as aves do céu, e a tudo o que se move, sobre a terra, e em que há alma vivente, para que tenham que comer. E assim se fez.',
    'E Deus viu todas as coisas que tinha feito, e eram muito boas. E fez-se tarde e manhã, (foi) o sexto dia.',
  ]),

  // Gênesis 2 (25 versículos · Matos Soares 1956 revisado)
  ...chapterVerses('Gn', 2, [
    'Assim foram acabados o céu e a terra, e todos os seus ornatos.',
    'E Deus acabou no sétimo dia a obra que tinha feito: e descansou no sétimo dia de toda a obra que tinha feito.',
    'E abençoou o dia sétimo, e o santificou, porque nele tinha cessado de toda a sua obra, que, ao operar, tinha criado.',
    'Tal é a história da criação do céu e da terra. No dia em que o Senhor Deus fez a terra e o céu,',
    'nenhum arbusto campestre existia sobre a terra, e nenhuma erva do campo havia ainda brotado, porque o Senhor Deus não tinha (ainda) feito chover sobre a terra, nem havia homem que a cultivasse,',
    'embora da terra subisse um vapor que regava toda a sua superfície.',
    'O Senhor Deus formou, pois, o homem do barro da terra, e inspirou no seu rosto um sopro de vida, e o homem tornou-se alma (pessoa) vivente.',
    'Depois o Senhor Deus plantou um jardim no Eden, a Oriente, no qual pôs o homem que tinha formado.',
    'E o Senhor Deus tinha produzido da terra toda a casta de árvores formosas à vista, e de frutos doces para comer; e a árvore da vida no meio do paraíso, e a árvore da ciência do bem e do mal.',
    'Do Eden saía um rio para regar o jardim, o qual dali se dividiu em quatro braços.',
    'O nome do primeiro é Fison, e é aquele que torneia todo o pais de Evilath, onde se encontra o ouro.',
    'E o ouro deste país é ótimo; ali (também) se acha o bdélio e a pedra ónix.',
    'O nome do segundo rio é Geon, este é aquele que torneia toda a terra da Etiópia.',
    'O nome, porém, do terceiro rio é Tigre, que corre para a banda dos Assírios. E o quatro rio é o Eufrates.',
    'Tomou, pois, o Senhor Deus o homem, e colocou-o no jardim do Eden, para que o cultivasse e guardasse,',
    'E deu-lhe este preceito, dizendo: Come de todas as árvores do paraíso,',
    'mas não comas do fruto da árvore da ciência do bem e do mal, porque, em qualquer dia que comeres dele, morrerás indubitàvelmente.',
    'Disse mais o Senhor Deus: Não é bom que o homem esteja só: façamos-lhe um adjutório semelhante a ele.',
    'Tendo, pois, o Senhor Deus formado da terra todos os animais terrestres, e todas as aves do céu, levou-os diante de Adão, para este ver como os havia de chamar: e todo o nome que Adão pôs aos animais vivos, esse é o seu verdadeiro nome.',
    'E Adão pôs nomes convenientes a todos os animais (domésticos), a todas as aves do céu, e a todos os animais selváticos: mas não se achava para Adão um adjutório semelhante a ele.',
    'Mandou, pois, o Senhor Deus um profundo sono a Adão, e, enquanto ele estava dormindo, tirou uma das suas costelas, e pôs carne no lugar dela.',
    'E da costela, que tinha tirado de Adão, Formou o Senhor Deus uma mulher, e a levou a Adão.',
    'E Adão disse: eis aqui agora o osso de meus ossos e a carne da minha carne; ela se chamará Virago, porque do varão foi tomada.',
    'Por isso deixará o homem seu pai e a sua mãe, e se unirá a sua mulher, e os dois serão uma só carne.',
    'Ora um e outro, isto é, Adão e sua mulher, estavam nus, e não se envergonhavam (porque ainda eram inocentes).',
  ]),

  // Salmo 1 (6 versículos · Matos Soares 1956 revisado)
  ...chapterVerses('Sl', 1, [
    'Bem-aventurado o homem que não segue o conselho dos ímpios, e não anda pelo caminho dos pecadores, e não se senta na reunião (dos maus);',
    'antes põe as suas complacências na lei do Senhor, e na sua lei medita de dia e de noite.',
    'Ele é como a árvore plantada junto às correntes das águas, que a seu tempo dá fruto, cujas folhas não murcham, e todas as coisas que faz têm bom êxito.',
    'Não assim os ímpios, não assim; mas são como a palheira que o vento leva.',
    'Por isso os ímpios não se sustentarão no (dia do) juízo, nem os pecadores (estarão) na congregação dos justos,',
    'porque o Senhor cuida do caminho dos justos, e o caminho dos impios perecerá.',
  ]),

  // Salmo 22 (Hebr. 23) (6 versículos · Matos Soares 1956 revisado)
  ...chapterVerses('Sl', 22, [
    'Salmo. De Davide. O Senhor me apascenta: nada me falta;',
    'em verdes pastos me faz recostar. Conduz-me junto das águas para descansar;',
    'reconforta a minha alma, guia-me por veredas rectas, por causa do seu nome.',
    'Ainda que eu ande por um vale tenebroso, não temerei males, porque tu estás comigo. A tua vara e o teu báculo: são eles que me consolam.',
    'Preparas uma mesa para mim, à vista dos meus adversários; unges com óleos a minha cabeça; o meu cálice trasborda.',
    'Benignidade e graça me acompanharão todos os dias da minha vida. Habitarei na casa do Senhor, durante dilatadíssimos tempos.',
  ]),

  // Tobias 1 (Deuteroc.) (25 versículos · Matos Soares 1956 revisado)
  ...chapterVerses('Tb', 1, [
    'Tobias, da tribo e cidade de Neftali (que está situada na Galileia superior, acima de Naasson, por detrás do caminho que vai para o Ocidente, e tem à esquerda a cidade de Sefet),',
    'foi levado cativo no tempo de Salmanasar, rei dos Assirios. Não obstante encontrar-se no cativeiro, não abandonou o caminho da verdade,',
    'de sorte que, daquilo de que podia dispor, distribuía todos os dias pelos seus irmãos de raça, que estavam cativos com ele.',
    'Embora fosse o mais jovem de todos os da tribo de Neftali, nada praticava de pueril em suas acções.',
    'Além disso, quando todos iam adorar os bezerros de ouro que Jeroboão, rei de Israel, tinha feito, só ele fugia da companhia de todos',
    'e ia a Jerusalém ao templo do Senhor, onde adorava o Senhor Deus de Israel, oferecendo fielmente todas as suas primícias e os seus dízimos.',
    'De três em três anos distribuía aos prosélitos e aos estrangeiros toda a dízima (destinada a eles).',
    'Estas e outras coisas semelhantes, segundo a Lei de Deus, observava desde menino.',
    'Quando chegou à idade varonil, casou-se com Ana, mulher da sua tribo, e teve dela um filho, a quem pôs o seu nome,',
    'ao qual ensinou desde a infância a temer a Deus e a abster-se de todo o pecado.',
    'Portanto, quando foi levado cativo com sua mulher e filho, para junto da sua tribo, na cidade de Nínive,',
    'ainda que todos comessem dos alimentos dos gentios, ele conservou pura a sua alma, não se manchou nunca com as suas comidas.',
    'Porque ele de todo o seu coração se lembrou do Senhor, Deus concedeu-lhe graça diante do rei Salmanasar,',
    'o qual lhe deu permissão de ir aonde quisesse, com liberdade para fazer tudo o que lhe aprouvesse.',
    'Ia, pois, ter com todos os que estavam cativos, e dava-lhes conselhos salutares',
    'Tendo, certo dia, ido a Ragés, cidade dos Medos, e levado dez talentos de prata, daquelas dádivas com que tinha sido presenteado pelo rei,',
    'ao ver em necessidade, entre a muita gente da sua nação, a Gabelo, que era da sua tribo, deu-lhe a sobredita quantia de prata, mediante um recibo da sua própria mão.',
    'Muito tempo depois, morto o rei Salmanasar, reinou, em seu lugar, Senaquerib, seu filho, o qual não podia ver os filhos de Israel.',
    'Tobias ia visitar diariamente todos os da sua parentela, consolava-os, e distribuía por cada um, dos seus bens, segundo as suas posses.',
    'Alimentava os famintos, vestia os nus e dava com solicitude sepultura aos que tinham falecido e aos que tinham sido mortos.',
    'Finalmente, quando o rei Senaquerib se retirou, fugindo da Judeia à praga com que Deus o castigara pelas suas blasfémias, e, na sua ira, mandou matar muitos dos filhos de Israel, Tobias sepultava os seus cadáveres.',
    'Quando o rei teve conhecimento disto, mandou que o matassem e confiscou todos os seus bens.',
    'Tobias, porém, despojado de tudo, fugindo com seu filho e com sua mulher, escondeu-se, porque muitos lhe queriam bem.',
    'Passados quarenta e cinco dias, assassinaram o rei seus próprios filhos.',
    'Então Tobias voltou para sua casa, e todos os seus bens lhe foram restituídos.',
  ]),

  // Ester 11 (Vulgata) (12 versículos · Matos Soares 1956 revisado)
  ...chapterVerses('Est', 11, [
    'No ano quarto, reinando Ptolomeu e Cleópatra, Dositeu, que se dizia sacerdote e da linhagem de Levi, assim como Ptolomeu, seu filho, trouxeram esta carta de Purim, que disseram ter sido traduzida em Jerusalém por Lisímaco, filho de Ptolomeu.',
    'No ano segundo do reinado do mui grande Artaxerxes (ou Assuero), no primeiro dia do mês de Nisan, Mardoqueu, filho de Jair, filho de Semei, filho de Cis, da tribo de Benjamim, teve um sonho.',
    'Ele era um homem judeu, que morava na cidade de Susa, varão grande, dos primeiros da corte do rei.',
    'Era do número dos cativos, que Nabucodonosor, rei de Babilônia, tinha levado de Jerusalém com Jeconias, rei de Judá.',
    'O seu sonho foi este: Pareceu-lhe ouvir vozes, estrondos, trovões, terremotos e perturbações sobre a terra.',
    'Depois, subitamente, apareceram dois grandes dragões, prontos para combater um contra o outro.',
    'Ao grito deles, alvoroçaram-se todas as nações para combater o povo dos justos,',
    'Foi aquele um dia de trevas e de perigo, de tribulação e de angústia, e houve grande temor sobre a terra.',
    'Conturbou-se a nação dos justos, temendo os seus males, e preparou-se para a morte.',
    'Clamaram a Deus, e, quando levantaram o grito, uma pequena fonte tornou-se um rio muito grande, e derramou águas em grandíssima abundância.',
    'A luz e o sol brilharam, e os humildes foram exaltados e devoraram os grandes.',
    'Quando Mardoqueu viu isto, levantou-se do leito e pôs-se a pensar no que Deus quereria fazer; tinha o sonho fixo em seu espírito, desejando saber o que significaria.',
  ]),

  // Sabedoria 1 (Deuteroc.) (16 versículos · Matos Soares 1956 revisado)
  ...chapterVerses('Sb', 1, [
    'Amai a justiça, vós os que governais a terra. Que os vossos pensamentos sobre o Senhor sejam bons, e buscai-o com simplicidade de coração,',
    'porque ele se deixa encontrar pelos que o não tentam, e manifesta-se aos que têm confiança nele.',
    'Com efeito os pensamentos perversos afastam de Deus, e a Omnipotência, posta à prova, triunfa dos insensatos.',
    'E assim na alma maligna não entrará a sabedoria, nem habitará no corpo sujeito ao pecado,',
    'porque o Espírito Santo, educador (dos homens), foge do engano; afasta-se dos pensamentos desatinados, e retira-se ao aproximar-se a iniquidade.',
    'De facto a Sabedoria é um espírito que ama os homens, mas não deixará sem castigo o blasfemador, pelas suas palavras, porque Deus sonda os rins, penetra até ao fundo do seu coração, e ouve (as palavras) da sua língua.',
    'Com efeito, o Espírito do Senhor enche o universo, e, como abrange tudo, tem conhecimento de tudo o que se diz.',
    'Por isso aquele que profere palavras ímpias, não se pode ocultar, e a justiça vingadora não passará ao largo dele.',
    'O ímpio será interrogado sobre o seus próprios pensamentos, e o som das suas palavras chegará aos ouvidos de Deus, para castigo das suas iniquidades.',
    'Um ouvido cioso escuta todas as coisas, e o ruído das murmurações não se lhe esconderá.',
    'Abstende-vos, pois, de murmurações inúteis, e refreai a língua da detracção, porque a palavra (mais) secreta não passará em claro, e a boca que mente mata a alma.',
    'Não procureis ansiosos a morte com os descaminhos da vossa vida, nem atraiais a perdição com as obras das vossas mãos.',
    'Com efeito. Deus não fez a morte, nem se alegra com a perdição dos vivos.',
    'Porquanto ele criou todas as coisas para a existência, e fez saudáveis todas as criaturas do mundo; não há nelas nenhum princípio de destruição, nem o domínio da morte se estende sobre a terra.',
    'Porque a justiça é imortal.',
    'Os ímpios, porém, chamam a morte com as suas obras e palavras; julgando-a amiga, consomem-se de desejos por ela, fazem com ela aliança, e são, de facto, dignos de lhe pertencer.',
  ]),

  // Baruque 3 (Deuteroc.) (38 versículos · Matos Soares 1956 revisado)
  ...chapterVerses('Br', 3, [
    'Senhor todo poderoso. Deus de Israel, uma alma angustiada, um espírito aflito clama a ti.',
    'Ouve, Senhor, tem compaixão, porque pecamos na tua presença.',
    'Tu permaneces eternamente; nós perecemos para sempre.',
    'Senhor Omnipotente, Deus de Israel, ouve a oração dos mortos de Israel, dos filhos daqueles que pecaram diante de ti, que não ouviram a voz do Senhor seu Deus, do que resultou que se nos pegassem estes males.',
    'Não te lembres das iniquidades dos nossos pais; lembra-te, sim, nesta ocasião, do teu poder e do, teu nome.',
    'Sim, tu és o Senhor nosso Deus, e nós, Senhor, te louvaremos.',
    'Para isto é que puseste o teu temor em nossos corações: para que invoquemos o teu nome. Louvar-te-emos no nosso cativeiro, afastando-nos da maldade de nossos pais, que pecaram diante de ti.',
    'Eis aqui estamos nós hoje no nosso cativeiro, em que nos puseste dispersos, para sermos um objecto de afronta e de maldição, para sentirmos a pena do pecado, segundo todas as maldades de nossos pais, que se apartaram do Senhor nosso Deus.',
    'Ouve, ó Israel, os mandamentos de vida, aplica os teus ouvidos para aprenderes a prudência.',
    'Donde vem, ó Israel, estares tu na terra dos teus inimigos,',
    'teres envelhecido em terra estranha, haveres-te manchado com os mortos e colocado entre os que descem ao sepulcro?',
    'É que tu abandonaste a fonte da sabedoria.',
    'Se tivesses andado pelo caminho de Deus, seguramente perseverarias numa paz eterna.',
    'Aprende onde está a prudência, onde a força, onde a inteligência, para saberes ao mesmo tempo onde a dilatação dos dias e a vida, onde a luz dos olhos e a paz.',
    'Quem achou o lugar em que ela reside, quem penetrou nos seus tesouros?',
    'Onde estão os chefes das nações e os dominadores das alimárias da terra?',
    'Onde os que brincam com as aves do céu,',
    'que entesouram prata e ouro, em que confiam os homens cujos bens são inesgotáveis? Onde os que lavram a prata e andam afadigados, sem que fique vestígios das suas obras?',
    'Desapareceram, desceram aos infernos, e outros levantaram-se em seu lugar.',
    'Jovens (de nova geração) viram a luz e habitaram sobre a terra, mas ignoraram o caminho da sabedoria,',
    'não entenderam as suas veredas; seus filhos também a não apreenderam, ficaram longe do seu caminho.',
    'Não foi ouvida na terra de Canaan, nem foi vista em Teman.',
    'Também os filhos de Agar que buscam uma prudência, que vem da terra, os negociantes de Merra e de Teman, os intérpretes de parábolas e os pesquisadores da prudência e da inteligência, não conheceram o caminho da sabedoria, não notaram as suas veredas.',
    'ó Israel, quão grande é a casa de Deus, quão espaçoso o lugar da sua possessão!',
    'É vasto, não tem limites, é elevado e imenso.',
    'Ali nasceram aqueles antigos gigantes famosos, de grande estatura, dextros na guerra.',
    'Não escolheu o Senhor a estes, nem lhes ensinou o caminho da sabedoria. Pereceram',
    'porque não tiveram prudência, pereceram pela sua estultícia.',
    'Quem subiu ao céu e a tomou, e a tirou das nuvens?',
    'Quem atravessou o mar e a achou, e a trouxe em troca de ouro fino?',
    'Não há ninguém que possa conhecer os seus caminhos, que descubra as suas veredas.',
    'Mas aquele (Senhor) que sabe todas as coisas, conhece-a; descobriu-a pela sua prudência aquele que criou a terra para sempre, que a encheu de quadrúpedes,',
    'que envia a luz, e ela vai, que a chama, e ela lhe obedece tremendo.',
    'As estrelas dão luz nas suas estâncias e alegram-se;',
    'ele chama-as e elas dizem: Aqui estamos — e dão luz com alegria aquele que as fez.',
    'Este é o nosso Deus e nenhum outro lhe é comparável.',
    'Ele achou todo o caminho da ciência, e deu-a a Jacob, seu servo, a Israel, seu amado.',
    'Depois de tais coisas, foi visto sobre a terra, e conversou com os homens.',
  ]),

  // Malaquias 4 (Vulgata) (6 versículos · Matos Soares 1956 revisado)
  ...chapterVerses('Ml', 4, [
    'Porque eis que virá um dia ardente como uma fornalha acesa. Todos os soberbos, todos os que cometem a impiedade serão como a palha; este dia, que está para vir, os abrasará, diz o Senhor dos exércitos, sem lhes deixar nem raiz, nem ramos.',
    'Mas para vós que temeis o meu nome, nascerá (o Messias) o sol da justiça, que traz a salvação sob as suas asas (ou raias); saireis então e saltareis (alegres) como novilhos ao sair do estábulo.',
    'Calcareis os ímpios, que serão como cinza debaixo da planta de vossos pés, nesse dia em que eu agir, diz o Senhor dos exércitos.',
    'Lembrai-Vos da lei de Moisés, meu servo, a quem dei em Horeb, para todo o Israel, os meus preceitos e mandamentos.',
    'Eis que vos enviarei o profeta Elias, antes que venha o dia grande e horrível do Senhor.',
    'Ele converterá o coração dos pais aos filhos, e o coração dos filhos a seus pais, para não suceder que eu venha e fira a terra com anátema.',
  ]),

  // João 1 (51 versículos · Matos Soares 1956 revisado)
  ...chapterVerses('Jo', 1, [
    'No princípio existia o Verbo, e o Verbo estava junto de Deus, e o Verbo era Deus.',
    'Estava no princípio junto de Deus,',
    'Todas as coisas foram feitas por ele; e sem ele nada foi feito.',
    'Nele estava a vida, e a vida era a luz dos homens,',
    'e a luz resplandece nas trevas, e as trevas não o receberam.',
    'Apareceu um homem enviado por Deus que se chamava João.',
    'Veio como testemunha para dar testemunho da luz, a fim de que todos crêssem por meio dele.',
    'Não era a luz, mas veio para dar testemunho da luz,',
    'O Verbo era a luz verdadeira, que ilumina todo o homem que vem a este mundo.',
    'Estava no mundo, e o mundo foi feito por ele, e o mundo não o conheceu.',
    'Veio para o que era seu, e os seus não o receberam.',
    'Mas a todos os que o receberam, deu poder de se tornarem filhos de Deus, àqueles que crêem no seu nome;',
    'os quais não nasceram do sangue, nem da vontade da carne, nem da vontade do homem, mas de Deus.',
    'E o Verbo se fez carne, e habitou entre nós; e nós vimos a sua glória, glória como de Filho Unigénito do Pai, cheio de graça e de verdade.',
    'João dá testemunho dele e clama: Este era aquele de quem eu disse: O que há-de vir depois de mim, é mais do que eu, porque existia antes de mim.',
    'Todos nós participamos da sua plenitude, e recebemos graça sobre graça;',
    'porque a lei foi dada por Moisés, mas a graça e a verdade foi trazida por Jesus Cristo.',
    'Ninguém jamais viu Deus; o Filho Unigénito, que está no seio do Pai, ele mesmo é que o deu a conhecer.',
    'Eis o testemunho de João, quando os Judeus lhe enviaram de Jerusalém sacerdotes e levitas a perguntar-lhe: "Quem és tu"?',
    'Ele confessou a verdade, não a negou; e confessou: "Eu não sou o Cristo".',
    'Eles perguntaram-lhe: "Quem és pois? És tu Elias"? Ele respondeu: "Não sou". "És tu o profeta"? Respondeu: "Não".',
    'Disseram-lhe então: "Quem és, pois, para que possamos dar resposta aos que nos enviaram? Que dizes de ti mesmo?"',
    'Disse-lhes então: Eu sou a voz do que clama no deserto: Endireitai o caminho do Senhor, como disse o profeta Isaías (Is 40, 3)."',
    'Ora os que tinham sido enviados eram fariseus.',
    'Interrogaram-no, dizendo: "Como baptizas, pois, se não és o Cristo, nem Elias, nem o profeta?"',
    'João respondeu-lhes: "Eu baptizo em água, mas no meio de vós está quem vós não conheceis.',
    'Esse é o que há-de vir depois de mim, ao qual eu não sou digno de desatar a correia das sandálias."',
    'Estas coisas passaram-se em Betânia, da banda de além do Jordão, onde João estava baptizando.',
    'No dia seguinte João viu Jesus, que vinha ter com ele, e disse: "Eis o Cordeiro de Deus, eis o que tira o pecado do mundo.',
    'Este é aquele, de quem eu disse: Depois de mim vem um homem que é superior a mim, porque era antes de mim,',
    'e eu não o conhecia, mas vim baptizar em água, para ele ser reconhecido em Israel."',
    'João deu este testemunho: "Vi o Espírito descer do céu em forma de pomba, e repousou sobre ele.',
    'Eu não o conhecia, mas o que me mandou baptizar em água, disse-me: Aquele, sobre quem vires descer e repousar o Espírito, esse é o que baptiza no Espírito Santo.',
    'Eu o vi, e dei testemunho de que ele é o Filho de Deus."',
    'Ao outro dia João lá estava novamente com dois de seus discípulos.',
    'Vendo Jesus que ia passando, disse: "Eis o Cordeiro de Deus."',
    'Ouvindo as suas palavras, os dois discípulos seguiram Jesus.',
    'Jesus, voltando-se para trás, e vendo que o seguiam, disse-lhes: "Que buscais vós?" Eles disseram-lhe: "Rabi (que quer dizer Mestre), onde habitas?"',
    'Jesus disse-lhes: "Vinde ver." Foram, viram onde habitava, e ficaram com ele aquele dia. Era então quase a hora décima.',
    'André, irmão de Simão Pedro, era um dos dois que tinham ouvido o que João dissera, e que tinham seguido Jesus.',
    'Este encontrou primeiro seu irmão Simão, e disse-lhe: "Encontramos o Messias" (que quer dizer Cristo).',
    'Levou-o a Jesus. Jesus, fixando nele o olhar, disse: "Tu és Simão, filho de João, tu serás chamado Cefas, que quer dizer Pedro ou Pedra."',
    'No dia seguinte Jesus resolveu ir à Galileia. Encontrou Filipe, e disse-lhe: "Segue-me."',
    'Filipe era natural da cidade de Betsaida, pátria de André e de Pedro.',
    'Filipe encontrou Natanael, e disse-lhe: "Encontramos aquele de quem escreveram Moisés na lei e os profetas: Jesus de Nazaré, filho de José."',
    'Natanael disse-lhe: "De Nazaré pode porventura sair coisa que seja boa?" Filipe disse-lhe: "Vem ver."',
    'Jesus viu Natanael, que ia ter com ele, e disse dele: "Eis um verdadeiro Israelita, em quem não há dolo."',
    'Natanael disse-lhe: "Donde me conheces tu?" Jesus respondeu-lhe: "Antes que Filipe te chamasse, te vi eu, quando estavas debaixo da figueira."',
    'Natanael respondeu: "Mestre, tu és o filho de Deus, tu és o rei de Israel."',
    'Jesus respondeu-lhe: "Porque eu te disse que te vi debaixo da figueira, crês; verás coisas maiores que esta."',
    'E acrescentou: "Em verdade, em verdade vos digo, vereis o céu aberto, e os anjos de Deus subindo e descendo sobre o Filho do homem."',
  ]),

  // 1 João 4 (21 versículos · Matos Soares 1956 revisado)
  ...chapterVerses('1Jo', 4, [
    'Caríssimos, não acrediteis em todo o espírito, mas examinai os espíritos para ver se são de Deus, porque muitos falsos profetas apareceram no mundo.',
    'Nisto se conhece o Espírito de Deus: todo o espírito que confessa que Jesus Cristo veio em carne, é de Deus;',
    'todo o espírito que não confessa Jesus, não é de Deus, mas é um Anticristo, do qual vós ouvistes que vem, e agora está já no mundo (por meio dos seus precursores, os hereges).',
    'Vós, filhinhos, sois de Deus, e alcançastes vitória sobre eles, porque o (Deus) que está em vós, é mais poderoso que o (Anticristo) que está no mundo.',
    'Eles são do mundo, por isso falam a linguagem do mundo, e o mundo os ouve.',
    'Nós somos de Deus. Quem conhece a Deus, ouve-nos; quem não é de Deus, não nos ouve. Nisto reconhecemos o espírito da verdade e do espírito do erro.',
    'Caríssimos, amemo-nos uns aos outros, porque a caridade vem de Deus. Todo o que (assim) ama, nasceu de Deus e conhece a Deus.',
    'Quem não ama, não conheceu a Deus, porque Deus é caridade.',
    'Nisto se manifestou a caridade de Deus para conosco, em que Deus enviou o seu Filho unigênito ao mundo, para que por ele tenhamos a vida (da graça).',
    'A caridade (de Deus) consiste nisto: em não termos sido nós os que amamos a Deus, mas em ter sido ele que nos amou e enviou o seu Filho, como vítima de propiciação pelos nossos pecados.',
    'Caríssimos, se Deus nos amou assim, devemos nós também amar-nos uns aos outros.',
    'Ninguém jamais viu a Deus. (Porém) se nos amarmos mutuamente, Deus permanece em nós e a sua caridade em nós é perfeita.',
    'Por isto conhecemos que estamos nele e ele em nós: porque nos comunicou o seu Espírito.',
    'Nós vimos e testificamos que o Pai enviou o seu Filho como Salvador do mundo.',
    'Todo aquele que confessar que Jesus é o Filho de Deus, Deus permanece nele, e ele em Deus.',
    'Reconhecemos a caridade que Deus tem por nós e cremos nela. Deus é caridade; quem permanece na caridade, permanece em Deus, e Deus nele.',
    'Nisto (conhecemos que) é perfeita em nós a caridade de Deus, se tivermos confiança no dia do juízo, porque, qual é ele (Jesus), tais nós somos neste mundo.',
    'Na caridade não há temor; a caridade perfeita lança fora o temor, porque o temor supõe pena; (por isso) aquele que teme, não é perfeito na caridade.',
    'Nós, portanto, amemos, porque ele nos amou primeiro.',
    'Se alguém disser: — eu amo a Deus — e odiar o seu irmão, é um mentiroso. Aquele que não ama o seu irmão, a quem vê, como pode amar a Deus, a quem não vê?',
    'Temos de Deus este mandamento: que aquele que ama a Deus, ame também o seu irmão.',
  ]),

];

function buildSampleBiblePackage()                   {
  const checksumSha256 = computeCanonicalVersesChecksum(SAMPLE_VERSES);
  return {
    metadata: {
      id: 'matos-soares-1956-amostra',
      name: 'Bíblia Sagrada — Pe. Matos Soares (1956 · Vulgata Clementina · Amostra)',
      shortName: 'Matos Soares 1956',
      language: 'pt-BR',
      licenseNotice:
        'Texto bíblico na tradução do Pe. Manuel de Matos Soares (Vulgata Sisto-Clementina, 6ª ed. 1956), revisado versículo por versículo com base na edição correspondente de Bíblia Sagrada – Padre Paulo Ricardo (padrepauloricardo.org/biblia), sem notas nem comentários de terceiros.',
      isSampleSeed: true,
      canonStandard: 'catholic-73-vulgata-clementina',
      checksumSha256,
    },
    verses: SAMPLE_VERSES,
  };
}

const SAMPLE_BIBLE_PACKAGE                   = buildSampleBiblePackage();

    return { SAMPLE_SEED_CHAPTERS, buildSampleBiblePackage, SAMPLE_BIBLE_PACKAGE };
  })();
  __modules['src/data/searchIndex'] = (function() {
const { getBookById } = __modules['src/domain/canon'];
                                                                                               

function normalizePortugueseText(input        )         {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenizeSearchText(input        )                    {
  const normalized = normalizePortugueseText(input);
  if (normalized.length === 0) return [];
  return normalized.split(' ').filter((token        ) => token.length >= 2);
}

                                     
                                      
                           
                          
 

                                   
                                     
                                                                            
 

                        
                              
                               
                                  
 

/**
 * Índice invertido offline otimizado com buckets de prefixo de 2 caracteres (O(1) lookup)
 * e metadados de livro pré-vinculados para buscas instantâneas em bases de 31.000+ versículos.
 */
function buildLocalSearchIndex(verses                        )                   {
  const postingList = new Map                     ();
  const prefixBuckets = new Map                     ();
  const entries                 = [];

  for (const verse of verses) {
    const book = getBookById(verse.bookId);
    if (!book) continue;

    const idx = entries.length;
    const composite = `${book.name} ${book.vulgataTitle ?? ''} ${verse.text}`;
    const normalizedText = normalizePortugueseText(composite);
    entries.push({ verse, book, normalizedText });

    const tokens = tokenizeSearchText(composite);
    for (const token of tokens) {
      let bucket = postingList.get(token);
      if (!bucket) {
        bucket = new Set        ();
        postingList.set(token, bucket);
        const prefix = token.slice(0, 2);
        let words = prefixBuckets.get(prefix);
        if (!words) {
          words = new Set        ();
          prefixBuckets.set(prefix, words);
        }
        words.add(token);
      }
      bucket.add(idx);
    }
  }

  return {
    indexedVerseCount: entries.length,

    search(query        , options                     = {})                       {
      const terms = tokenizeSearchText(query);
      if (terms.length === 0) return [];

      const limit = options.limit ?? 50;
      let candidateIndices                     = null;

      for (const term of terms) {
        const termMatches = new Set        ();
        const prefix = term.slice(0, 2);
        const wordsInBucket = prefixBuckets.get(prefix);
        if (wordsInBucket) {
          for (const indexedWord of wordsInBucket) {
            if (indexedWord === term || indexedWord.startsWith(term)) {
              const postings = postingList.get(indexedWord);
              if (postings) {
                for (const idx of postings) {
                  termMatches.add(idx);
                }
              }
            }
          }
        }

        if (candidateIndices === null) {
          candidateIndices = termMatches;
        } else {
          const intersection = new Set        ();
          for (const idx of candidateIndices) {
            if (termMatches.has(idx)) {
              intersection.add(idx);
            }
          }
          candidateIndices = intersection;
        }

        if (candidateIndices.size === 0) return [];
      }

      if (!candidateIndices) return [];

      const hits              = [];
      const sortedIndices = Array.from(candidateIndices).sort((a        , b        ) => a - b);

      for (const idx of sortedIndices) {
        const entry = entries[idx];
        if (!entry) continue;

        if (options.section && entry.book.section !== options.section) continue;
        if (options.bookId && entry.book.id !== options.bookId) continue;

        const matchedTerms = terms.filter((t        ) => entry.normalizedText.includes(t));

        hits.push({
          bookId: entry.book.id,
          bookName: entry.book.name,
          abbreviation: entry.book.abbreviation,
          section: entry.book.section,
          chapter: entry.verse.chapter,
          verse: entry.verse.verse,
          text: entry.verse.text,
          matchedTerms,
        });

        if (hits.length >= limit) break;
      }

      return hits;
    },
  };
}

    return { normalizePortugueseText, tokenizeSearchText, buildLocalSearchIndex };
  })();
  __modules['src/data/bibleRepository'] = (function() {
const { estimateChapterMinutes, getBookById } = __modules['src/domain/canon'];
const { DEFAULT_READER_PREFERENCES } = __modules['src/domain/editorialTheme'];
const { calculateProgressSummary, getLocalTodayDateKey } = __modules['src/domain/progress'];
             
                           
                 
                   
                       
                 
                      
                   
                         
                     
                      
                    
            
                         
const { ingestPackageIntoDatabase } = __modules['src/data/ingestion'];
const { generatePlan365, validatePlan365Integrity } = __modules['src/data/plan365'];
const { buildLocalSearchIndex } = __modules['src/data/searchIndex'];
                                                      
const { SAMPLE_BIBLE_PACKAGE } = __modules['src/data/seedSample'];
                                                            

                                  
                              
                                                                                                  
                                                                     
                                                        
                                          
                                                
                                          
                                                                                    
                                                              
                                                                      
                                 
                                                                             
                                                      
                                                                                                   
                                            
                                                                                                        
                                                                                                                
                                                                           
                                        
               
                  
                                                                                                         
                                   
                                               
                                                                                   
 

function createBibleRepository(
  driver                  ,
  initialPackage          = SAMPLE_BIBLE_PACKAGE,
)                  {
  const plan365 = generatePlan365();
  let searchIndex                   = buildLocalSearchIndex([]);
  let initialized = false;
  let cachedPrefs                           = null;
  let cachedTranslation                                  = null;

  const rebuildSearchIndex = async ()                => {
    const allVerses = await driver.getAllVerses();
    searchIndex = buildLocalSearchIndex(allVerses);
  };

  return {
    async initialize()                {
      if (initialized) return;
      await driver.initializeSchema();

      const existingMeta = await driver.getTranslationMetadata();
      if (!existingMeta) {
        await ingestPackageIntoDatabase(driver, initialPackage, {
          requireFullCanon: false,
          verifyChecksum: true,
        });
      }
      cachedTranslation = await driver.getTranslationMetadata();

      const existingPrefs = await driver.getPreferences();
      if (!existingPrefs) {
        await driver.savePreferences(DEFAULT_READER_PREFERENCES);
        cachedPrefs = { ...DEFAULT_READER_PREFERENCES };
      } else {
        cachedPrefs = { ...DEFAULT_READER_PREFERENCES, ...existingPrefs };
      }

      await rebuildSearchIndex();
      initialized = true;
    },

    async importCustomPackage(
      rawPackage         ,
      requireFullCanon          = false,
    )                            {
      const summary = await ingestPackageIntoDatabase(driver, rawPackage, {
        requireFullCanon,
        verifyChecksum: true,
      });
      cachedTranslation = await driver.getTranslationMetadata();
      await rebuildSearchIndex();
      return summary;
    },

    async getTranslationMetadata()                                           {
      if (cachedTranslation) return { ...cachedTranslation };
      cachedTranslation = await driver.getTranslationMetadata();
      return cachedTranslation ? { ...cachedTranslation } : null;
    },

    async getAvailableChapterKeys()                             {
      return driver.getAvailableChapterKeys();
    },

    getPlan365()                            {
      return plan365;
    },

    getPlanIntegrityReport()                      {
      return validatePlan365Integrity(plan365);
    },

    getDayPlan(day        )                 {
      const clamped = Math.min(365, Math.max(1, Math.trunc(day)));
      const entry = plan365[clamped - 1];
      if (!entry) {
        throw new Error(`Dia do plano não encontrado: ${day}`);
      }
      return entry;
    },

    async getChapterContent(bookId        , chapter        )                                {
      const book = getBookById(bookId);
      if (!book) {
        throw new Error(`Livro não pertence ao cânon católico de 73 livros: ${bookId}`);
      }
      const clampedChapter = Math.min(book.chapters, Math.max(1, Math.trunc(chapter)));
      const verses = await driver.getChapterVerses(book.id, clampedChapter);
      const translation = await driver.getTranslationMetadata();
      return {
        book,
        chapter: clampedChapter,
        verses,
        isAvailableInInstalledPackage: verses.length > 0,
        translation,
        estimatedMinutes: estimateChapterMinutes(book.id, clampedChapter),
      };
    },

    async getCompletedDays()                                          {
      return driver.getCompletedDays();
    },

    async toggleDayCompleted(day        , dateKey         )                   {
      if (!Number.isInteger(day) || day < 1 || day > 365) {
        throw new Error(`Dia inválido para conclusão: ${day}`);
      }
      const existing = await driver.getCompletedDays();
      const alreadyDone = existing.some((d                     ) => d.day === day);
      if (alreadyDone) {
        await driver.deleteCompletedDay(day);
        return false;
      }

      const now = new Date();
      await driver.upsertCompletedDay({
        day,
        completedAtIso: now.toISOString(),
        completedDateKey: dateKey ?? getLocalTodayDateKey(now),
      });
      return true;
    },

    async resetProgress()                {
      await driver.clearCompletedDays();
    },

    async getProgressSummary(todayDateKey         )                                  {
      const completions = await driver.getCompletedDays();
      const prefs = await this.getPreferences();
      return calculateProgressSummary(
        plan365,
        completions,
        todayDateKey ?? getLocalTodayDateKey(),
        prefs.streakGraceDays,
      );
    },

    async listBookmarks()                                     {
      return driver.getBookmarks();
    },

    async toggleBookmark(
      bookId        ,
      chapter        ,
      verse        ,
      label         ,
    )                   {
      const id = `bm:${bookId}:${chapter}:${verse}`;
      const existing = await driver.getBookmarks();
      if (existing.some((b                ) => b.id === id)) {
        await driver.deleteBookmark(id);
        return false;
      }

      await driver.upsertBookmark({
        id,
        bookId,
        chapter,
        verse,
        createdAtIso: new Date().toISOString(),
        label,
      });
      return true;
    },

    async removeBookmark(id        )                {
      await driver.deleteBookmark(id);
    },

    async listNotes(
      filter                                            ,
    )                                         {
      const all = await driver.getNotes();
      if (!filter || !filter.targetType) return all;
      return all.filter((n                    ) => n.targetType === filter.targetType);
    },

    async upsertVerseNote(
      bookId        ,
      chapter        ,
      verse        ,
      content        ,
    )                              {
      const trimmed = content.trim();
      if (trimmed.length === 0) {
        throw new Error('O conteúdo da nota pessoal não pode ser vazio.');
      }
      const note                     = {
        id: `note:verse:${bookId}:${chapter}:${verse}`,
        targetType: 'verse',
        bookId,
        chapter,
        verse,
        content: trimmed,
        updatedAtIso: new Date().toISOString(),
      };
      await driver.upsertNote(note);
      return note;
    },

    async upsertDayNote(day        , content        )                              {
      const trimmed = content.trim();
      if (trimmed.length === 0) {
        throw new Error('O conteúdo da nota do dia não pode ser vazio.');
      }
      const note                     = {
        id: `note:day:${day}`,
        targetType: 'day',
        day,
        content: trimmed,
        updatedAtIso: new Date().toISOString(),
      };
      await driver.upsertNote(note);
      return note;
    },

    async deleteNote(id        )                {
      await driver.deleteNote(id);
    },

    async searchVerses(
      query        ,
      options                                                                                             ,
    )                                {
      return searchIndex.search(query, options);
    },

    async getPreferences()                             {
      if (cachedPrefs) return { ...cachedPrefs };
      const saved = await driver.getPreferences();
      cachedPrefs = saved
        ? { ...DEFAULT_READER_PREFERENCES, ...saved }
        : { ...DEFAULT_READER_PREFERENCES };
      return { ...cachedPrefs };
    },

    async updatePreferences(patch                            )                             {
      const current = await this.getPreferences();
      const updated                    = {
        ...current,
        ...patch,
      };
      await driver.savePreferences(updated);
      cachedPrefs = { ...updated };
      return updated;
    },
  };
}

    return { createBibleRepository };
  })();
  window.__LECTIO_CORE__ = Object.assign({},
    __modules['src/domain/canon'],
    __modules['src/domain/progress'],
    __modules['src/domain/editorialTheme'],
    __modules['src/domain/naturalSpeech'],
    __modules['src/domain/liturgy'],
    __modules['src/domain/gamification'],
    __modules['src/data/sha256'],
    __modules['src/data/plan365'],
    __modules['src/data/storage/sqlDriver'],
    __modules['src/data/ingestion'],
    __modules['src/data/compactCorpusLoader'],
    __modules['src/data/matosSoaresCompiler'],
    __modules['src/data/seedSample'],
    __modules['src/data/searchIndex'],
    __modules['src/data/bibleRepository'],
  );
})();


(function initLectio365WebApp() {
  'use strict';

  const core = window.__LECTIO_CORE__;
  if (!core) {
    throw new Error('Core Lectio 365 não carregado.');
  }

  const {
    CATHOLIC_CANON_BOOKS,
    CANONICAL_SECTIONS_ORDER,
    SECTION_LABELS,
    formatPsalmDisplayTitle,
    formatReadingBlockReference,
    formatChapterKey,
    getBookById,
    getTotalCanonicalChapters,
    getLocalTodayDateKey,
    resolveAutoAdvancedActiveDay,
    EDITORIAL_THEMES,
    FONT_SCALE_STEPS,
    LINE_SPACING_LABELS,
    DEFAULT_READER_PREFERENCES,
    computeContrastRatio,
    computeReaderTypographyMetrics,
    getPrayerByMoment,
    buildWelcomeStreakModalData,
    buildGoalCompletedModalData,
    buildGamificationHubData,
    VOICE_STYLE_ORDER,
    VOICE_STYLE_LABELS,
    VOICE_STYLE_DESCRIPTIONS,
    AI_VITS_URI_PREFIX,
    AI_CLOUD_URI_PREFIX,
    isBuiltinAiVoiceUri,
    mergeWithBuiltinNeuralAiVoices,
    buildHumanizedSpeechQueue,
    rankPortugueseVoices,
    findDayForChapter,
    sha256Hex,
    SAMPLE_BIBLE_PACKAGE,
    expandCompactCorpus,
    createBibleRepository,
    createInMemorySqlStorageDriver,
  } = core;

  // Congelar configuração do servidor no boot (impede mutação em runtime)
  const RAW_CONFIG =
    typeof window !== 'undefined' && window.LECTIO365_CONFIG && typeof window.LECTIO365_CONFIG === 'object'
      ? window.LECTIO365_CONFIG
      : {};

  const ORGANIZATION_NAME =
    typeof RAW_CONFIG.organizationName === 'string' && RAW_CONFIG.organizationName.trim().length > 0
      ? RAW_CONFIG.organizationName.trim()
      : 'Missão Católica Reavivamento';

  const SERVER_GOOGLE_CLIENT_ID =
    typeof RAW_CONFIG.googleClientId === 'string' ? RAW_CONFIG.googleClientId.trim() : '';

  const CLOUD_SYNC_ENDPOINT =
    typeof RAW_CONFIG.cloudSyncEndpoint === 'string'
      ? RAW_CONFIG.cloudSyncEndpoint.trim()
      : './api/sync.php';

  const AI_TTS_ENDPOINT =
    typeof RAW_CONFIG.aiTtsEndpoint === 'string' &&
    /^(https?:\/\/|\.\/)/i.test(RAW_CONFIG.aiTtsEndpoint.trim())
      ? RAW_CONFIG.aiTtsEndpoint.trim()
      : '';

  const ENABLE_GOOGLE_ONE_TAP = RAW_CONFIG.enableGoogleOneTap !== false;

  const ADMIN_EMAILS = Object.freeze(
    Array.isArray(RAW_CONFIG.adminEmails)
      ? RAW_CONFIG.adminEmails
          .filter((e) => typeof e === 'string' && e.includes('@'))
          .map((e) => e.trim().toLowerCase())
      : [],
  );

  const ADMIN_PIN_SHA256 =
    typeof RAW_CONFIG.adminPinSha256 === 'string' && /^[0-9a-f]{64}$/i.test(RAW_CONFIG.adminPinSha256.trim())
      ? RAW_CONFIG.adminPinSha256.trim().toLowerCase()
      : '';

  try {
    if (typeof window !== 'undefined' && window.LECTIO365_CONFIG && typeof window.LECTIO365_CONFIG === 'object') {
      Object.freeze(window.LECTIO365_CONFIG);
    }
  } catch {}

  const GUEST_STATE_KEY = 'lectio365_user_state_v1';
  const AUTH_SESSION_KEY = 'lectio365_auth_user_v1';

  const ALLOWED_THEMES = new Set(['parchment', 'sepia', 'amoled']);
  const ALLOWED_SPACINGS = new Set(['compact', 'editorial', 'relaxed']);
  const ALLOWED_VOICE_STYLES = new Set(['contemplative', 'natural', 'study']);
  const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

  const isHttpOrigin =
    typeof window !== 'undefined' &&
    window.location &&
    typeof window.location.protocol === 'string' &&
    window.location.protocol.startsWith('http');

  const isLocalLoopback =
    typeof window !== 'undefined' &&
    window.location &&
    (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost') &&
    isHttpOrigin;

  // Biblioteca de ícones vetoriais SVG sacro-editoriais (traço 1.8px)
  function svgIcon(paths, small) {
    return (
      '<svg class="icon-svg' +
      (small ? ' icon-svg-sm' : '') +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      paths +
      '</svg>'
    );
  }

  const ICONS = {
    sun: svgIcon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/>', false),
    sunSm: svgIcon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2"/>', true),
    moonSm: svgIcon('<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>', true),
    sepiaSm: svgIcon('<circle cx="12" cy="12" r="9"/><path d="M12 3v18"/>', true),
    calendar: svgIcon('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>', false),
    bookOpen: svgIcon('<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>', false),
    bookmark: svgIcon('<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>', false),
    sliders: svgIcon('<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="2" y1="14" x2="6" y2="14"/><line x1="10" y1="8" x2="14" y2="8"/><line x1="18" y1="16" x2="22" y2="16"/>', false),
    play: svgIcon('<polygon points="6 4 20 12 6 20 6 4"/>', true),
    pause: svgIcon('<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>', true),
    stop: svgIcon('<rect x="5" y="5" width="14" height="14" rx="2"/>', true),
    skipPrev: svgIcon('<polygon points="19 20 9 12 19 4 19 20"/><line x1="5" y1="19" x2="5" y2="5"/>', true),
    skipNext: svgIcon('<polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/>', true),
    pen: svgIcon('<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4z"/>', true),
    copy: svgIcon('<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>', true),
    check: svgIcon('<polyline points="20 6 9 17 4 12"/>', true),
    shield: svgIcon('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>', true),
    lock: svgIcon('<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>', true),
    user: svgIcon('<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>', true),
    type: svgIcon('<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>', true),
    volume: svgIcon('<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>', true),
    flame: svgIcon('<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>', true),
    trophy: svgIcon('<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>', true),
    close: svgIcon('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>', true),
    candle: svgIcon('<path d="M12 2c1.2 1.6 2 2.9 2 4a2 2 0 1 1-4 0c0-1.1.8-2.4 2-4z"/><rect x="9" y="10" width="6" height="11" rx="1.5"/><line x1="7" y1="21" x2="17" y2="21"/>', true),
    sunrise: svgIcon('<path d="M12 2v4M4.93 10.93l1.41 1.41M2 18h20M19.07 10.93l-1.41 1.41M8 18a4 4 0 0 1 8 0"/>', true),
    shieldCross: svgIcon('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 7v8M9 10h6"/>', true),
    laurelCrown: svgIcon('<path d="M3 17l2-9 4.5 4L12 6l2.5 6L19 8l2 9H3z"/><line x1="4" y1="20" x2="20" y2="20"/>', true),
    scroll: svgIcon('<path d="M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v3h4"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/>', true),
    pillar: svgIcon('<path d="M4 21h16M6 18h12M7 6h10M5 3h14M9 6v12M12 6v12M15 6v12"/>', true),
    harp: svgIcon('<path d="M6 3v18M6 21c7 0 12-4.5 12-11.5C18 6 15 3 11.5 3H6"/><line x1="10" y1="6" x2="10" y2="19"/><line x1="13.5" y1="7" x2="13.5" y2="17"/>', true),
    dove: svgIcon('<path d="M16 7h.01M3 19c3-1 5-3 6-6-2-1-3-3-3-5 3 0 5 1 7 3 2-3 5-5 8-5-1 4-2 7-5 9 1 2 1 4-1 6-3-1-6-1-12-2z"/>', true),
    chalice: svgIcon('<path d="M7 3h10v5a5 5 0 0 1-10 0V3z"/><path d="M12 13v7M8 20h8"/>', true),
    keys: svgIcon('<circle cx="8" cy="15" r="4"/><path d="M10.85 12.15L19 4M18 5l2 2M15 8l2 2"/>', true),
    bookmarkStar: svgIcon('<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/><path d="M12 7.5l.9 1.9 2.1.3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1-1.5-1.4 2.1-.3z"/>', true),
    quill: svgIcon('<path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/>', true),
    padlock: svgIcon('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', true),
    sparkles: svgIcon('<path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z"/>', true),
    grid: svgIcon('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>', true),
    list: svgIcon('<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>', true),
    arrowUp: svgIcon('<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>', true),
  };

  function getAchievementIconSvg(iconId) {
    return ICONS[iconId] || ICONS.trophy;
  }

  const CROSS_CREST_SVG =
    '<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
    '<rect x="27" y="9" width="10" height="46" rx="3" fill="currentColor"/>' +
    '<rect x="14" y="21" width="36" height="10" rx="3" fill="currentColor"/>' +
    '<circle cx="32" cy="26" r="3.4" fill="#D4AF6A"/>' +
    '</svg>';

  const HERO_WATERMARK_SVG =
    '<svg class="hero-watermark" viewBox="0 0 200 200" fill="none" aria-hidden="true">' +
    '<circle cx="100" cy="100" r="88" stroke="currentColor" stroke-width="1.5"/>' +
    '<circle cx="100" cy="100" r="64" stroke="currentColor" stroke-width="1" stroke-dasharray="4 6"/>' +
    '<path d="M100 18v164M18 100h164" stroke="currentColor" stroke-width="2"/>' +
    '<path d="M90 36h20M90 164h20M36 90v20M164 90v20" stroke="currentColor" stroke-width="2"/>' +
    '<circle cx="100" cy="100" r="14" stroke="currentColor" stroke-width="2"/>' +
    '</svg>';

  const GOOGLE_G_SVG =
    '<svg class="google-g-icon" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63v3.02h3.88c2.27-2.09 3.54-5.17 3.54-8.89z"/>' +
    '<path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.02c-1.08.72-2.45 1.15-4.05 1.15-3.12 0-5.77-2.11-6.72-4.96H1.29v3.11A12 12 0 0 0 12 24z"/>' +
    '<path fill="#FBBC05" d="M5.28 14.26a7.2 7.2 0 0 1 0-4.52V6.63H1.29a12 12 0 0 0 0 10.74l3.99-3.11z"/>' +
    '<path fill="#EA4335" d="M12 4.78c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0 7.31 0 3.25 2.69 1.29 6.63l3.99 3.11c.95-2.85 3.6-4.96 6.72-4.96z"/>' +
    '</svg>';

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function stripControlChars(str, maxLen) {
    return String(str ?? '')
      .replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g, '')
      .slice(0, maxLen);
  }

  function isSafeGoogleAvatarUrl(rawUrl) {
    if (typeof rawUrl !== 'string' || rawUrl.length === 0 || rawUrl.length > 512) return false;
    try {
      const parsed = new URL(rawUrl);
      if (parsed.protocol !== 'https:') return false;
      const host = parsed.hostname.toLowerCase();
      return host.endsWith('.googleusercontent.com') || host.endsWith('.ggpht.com');
    } catch {
      return false;
    }
  }

  function safeStorageGet(key) {
    try {
      return typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null;
    } catch {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      if (typeof localStorage !== 'undefined') localStorage.setItem(key, value);
    } catch {}
  }

  function safeStorageRemove(key) {
    try {
      if (typeof localStorage !== 'undefined' && typeof localStorage.removeItem === 'function') {
        localStorage.removeItem(key);
      }
    } catch {}
  }

  function getProfileStorageKey(authUser) {
    if (authUser && authUser.sub) {
      const safeSub = String(authUser.sub).replace(/[^a-zA-Z0-9_-]/g, '');
      return 'lectio365_user_state_google_' + safeSub;
    }
    return GUEST_STATE_KEY;
  }

  function getReadChaptersStorageKey(authUser) {
    if (authUser && authUser.sub) {
      const safeSub = String(authUser.sub).replace(/[^a-zA-Z0-9_-]/g, '');
      return 'lectio365_read_chapters_v1_google_' + safeSub;
    }
    return 'lectio365_read_chapters_v1_guest';
  }

  function loadReadChapterKeys(authUser) {
    const raw = safeStorageGet(getReadChaptersStorageKey(authUser));
    const set = new Set();
    if (!raw) return set;
    try {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) {
        for (const item of arr) {
          if (typeof item === 'string' && item.length <= 20 && item.includes(':')) {
            set.add(item);
            if (set.size >= 1334) break;
          }
        }
      }
    } catch {}
    return set;
  }

  function saveReadChapterKeys(authUser, keySet) {
    safeStorageSet(getReadChaptersStorageKey(authUser), JSON.stringify(Array.from(keySet)));
  }

  function decodeBase64UrlToUtf8(b64Url) {
    const padded = b64Url.replace(/-/g, '+').replace(/_/g, '/');
    const padLen = (4 - (padded.length % 4)) % 4;
    const base64 = padded + '='.repeat(padLen);
    if (typeof atob !== 'function') return '';
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    if (typeof TextDecoder === 'function') {
      return new TextDecoder('utf-8').decode(bytes);
    }
    let out = '';
    for (let i = 0; i < bytes.length; i += 1) {
      out += String.fromCharCode(bytes[i]);
    }
    return decodeURIComponent(escape(out));
  }

  function decodeGoogleIdToken(credential, expectedClientId) {
    if (typeof credential !== 'string') return null;
    const parts = credential.split('.');
    if (parts.length !== 3) return null;
    try {
      const payloadJson = decodeBase64UrlToUtf8(parts[1]);
      const payload = JSON.parse(payloadJson);
      if (!payload || typeof payload !== 'object') return null;
      const validIss =
        payload.iss === 'https://accounts.google.com' || payload.iss === 'accounts.google.com';
      if (!validIss || !payload.sub || !payload.email) return null;
      if (payload.email_verified === false) return null;
      if (expectedClientId && payload.aud !== expectedClientId) return null;
      const nowSec = Math.floor(Date.now() / 1000);
      if (typeof payload.exp !== 'number' || payload.exp < nowSec - 60) return null;
      const rawPic = typeof payload.picture === 'string' ? payload.picture : '';
      return {
        sub: String(payload.sub).replace(/[^0-9]/g, ''),
        email: String(payload.email).trim().toLowerCase(),
        emailVerified: payload.email_verified !== false,
        name: stripControlChars(payload.name || String(payload.email).split('@')[0], 120),
        givenName: stripControlChars(
          payload.given_name || (payload.name ? String(payload.name).split(' ')[0] : 'Leitor'),
          60,
        ),
        picture: isSafeGoogleAvatarUrl(rawPic) ? rawPic : '',
        exp: payload.exp,
        idToken: credential,
        sessionToken: '',
      };
    } catch {
      return null;
    }
  }

  function loadStoredAuthUser() {
    const raw = safeStorageGet(AUTH_SESSION_KEY);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || !parsed.sub || !parsed.email) return null;
      const nowSec = Math.floor(Date.now() / 1000);
      const validExp = typeof parsed.exp === 'number' && parsed.exp > nowSec - 60;
      return {
        sub: String(parsed.sub).replace(/[^0-9]/g, ''),
        email: String(parsed.email).trim().toLowerCase(),
        emailVerified: parsed.emailVerified !== false,
        name: stripControlChars(parsed.name || 'Leitor', 120),
        givenName: stripControlChars(parsed.givenName || 'Leitor', 60),
        picture: isSafeGoogleAvatarUrl(parsed.picture) ? parsed.picture : '',
        exp: typeof parsed.exp === 'number' ? parsed.exp : 0,
        idToken: validExp && typeof parsed.idToken === 'string' ? parsed.idToken : '',
        sessionToken: typeof parsed.sessionToken === 'string' ? parsed.sessionToken : '',
      };
    } catch {
      return null;
    }
  }

  function saveStoredAuthUser(user) {
    if (!user) {
      safeStorageRemove(AUTH_SESSION_KEY);
      return;
    }
    safeStorageSet(AUTH_SESSION_KEY, JSON.stringify(user));
  }

  /**
   * Sanitização defensiva anti-prototype-pollution e validação estrita de schema
   * para qualquer estado carregado de localStorage, sincronização remota ou restauração admin.
   */
  function sanitizeUserStateSnapshot(raw) {
    const clean = {
      completedDays: [],
      bookmarks: [],
      notes: [],
      preferences: { ...DEFAULT_READER_PREFERENCES },
      activeDay: 1,
      updatedAt: new Date().toISOString(),
    };
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return clean;

    if (Array.isArray(raw.completedDays)) {
      const seenDays = new Set();
      for (const item of raw.completedDays) {
        if (!item || typeof item !== 'object') continue;
        const day = Number(item.day);
        if (!Number.isInteger(day) || day < 1 || day > 365 || seenDays.has(day)) continue;
        seenDays.add(day);
        const dateKey =
          typeof item.completedDateKey === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(item.completedDateKey)
            ? item.completedDateKey
            : getLocalTodayDateKey();
        const atIso =
          typeof item.completedAtIso === 'string' && item.completedAtIso.length <= 40
            ? stripControlChars(item.completedAtIso, 40)
            : new Date().toISOString();
        clean.completedDays.push({ day, completedAtIso: atIso, completedDateKey: dateKey });
        if (clean.completedDays.length >= 365) break;
      }
      clean.completedDays.sort((a, b) => a.day - b.day);
    }

    if (Array.isArray(raw.bookmarks)) {
      const seenBm = new Set();
      for (const bm of raw.bookmarks) {
        if (!bm || typeof bm !== 'object') continue;
        const bookId = typeof bm.bookId === 'string' ? bm.bookId : '';
        const book = getBookById(bookId);
        if (!book) continue;
        const chapter = Number(bm.chapter);
        const verse = Number(bm.verse);
        if (!Number.isInteger(chapter) || chapter < 1 || chapter > book.chapters) continue;
        if (!Number.isInteger(verse) || verse < 1 || verse > 250) continue;
        const id = bookId + ':' + chapter + ':' + verse;
        if (seenBm.has(id)) continue;
        seenBm.add(id);
        clean.bookmarks.push({
          id,
          bookId,
          chapter,
          verse,
          label: typeof bm.label === 'string' ? stripControlChars(bm.label, 160) : undefined,
          createdAtIso:
            typeof bm.createdAtIso === 'string'
              ? stripControlChars(bm.createdAtIso, 40)
              : new Date().toISOString(),
        });
        if (clean.bookmarks.length >= 2000) break;
      }
    }

    if (Array.isArray(raw.notes)) {
      const seenNotes = new Set();
      for (const n of raw.notes) {
        if (!n || typeof n !== 'object') continue;
        const targetType = n.targetType === 'day' ? 'day' : n.targetType === 'verse' ? 'verse' : null;
        if (!targetType) continue;
        const content = stripControlChars(n.content || '', 4000).trim();
        if (!content) continue;
        const nowIso = new Date().toISOString();
        const createdAtIso =
          typeof n.createdAtIso === 'string' ? stripControlChars(n.createdAtIso, 40) : nowIso;
        const updatedAtIso =
          typeof n.updatedAtIso === 'string' ? stripControlChars(n.updatedAtIso, 40) : nowIso;

        if (targetType === 'day') {
          const day = Number(n.day);
          if (!Number.isInteger(day) || day < 1 || day > 365) continue;
          const id = 'day:' + day;
          if (seenNotes.has(id)) continue;
          seenNotes.add(id);
          clean.notes.push({ id, targetType: 'day', day, content, createdAtIso, updatedAtIso });
        } else {
          const bookId = typeof n.bookId === 'string' ? n.bookId : '';
          const book = getBookById(bookId);
          if (!book) continue;
          const chapter = Number(n.chapter);
          const verse = Number(n.verse);
          if (!Number.isInteger(chapter) || chapter < 1 || chapter > book.chapters) continue;
          if (!Number.isInteger(verse) || verse < 1 || verse > 250) continue;
          const id = 'verse:' + bookId + ':' + chapter + ':' + verse;
          if (seenNotes.has(id)) continue;
          seenNotes.add(id);
          clean.notes.push({
            id,
            targetType: 'verse',
            bookId,
            chapter,
            verse,
            content,
            createdAtIso,
            updatedAtIso,
          });
        }
        if (clean.notes.length >= 2000) break;
      }
    }

    if (raw.preferences && typeof raw.preferences === 'object' && !Array.isArray(raw.preferences)) {
      const p = raw.preferences;
      const safePrefs = { ...DEFAULT_READER_PREFERENCES };
      if (typeof p.theme === 'string' && ALLOWED_THEMES.has(p.theme)) safePrefs.theme = p.theme;
      if (typeof p.fontScale === 'number' && Number.isFinite(p.fontScale)) {
        safePrefs.fontScale = Math.min(1.55, Math.max(0.85, p.fontScale));
      }
      if (typeof p.lineSpacing === 'string' && ALLOWED_SPACINGS.has(p.lineSpacing)) {
        safePrefs.lineSpacing = p.lineSpacing;
      }
      if (typeof p.showVerseNumbers === 'boolean') safePrefs.showVerseNumbers = p.showVerseNumbers;
      if (typeof p.cleanReadingMode === 'boolean') safePrefs.cleanReadingMode = p.cleanReadingMode;
      if (typeof p.streakGraceDays === 'number' && (p.streakGraceDays === 0 || p.streakGraceDays === 1 || p.streakGraceDays === 2)) {
        safePrefs.streakGraceDays = p.streakGraceDays;
      }
      if (typeof p.reduceMotion === 'boolean') safePrefs.reduceMotion = p.reduceMotion;
      if (typeof p.showLiturgicalPrayers === 'boolean') safePrefs.showLiturgicalPrayers = p.showLiturgicalPrayers;
      if (typeof p.ttsRate === 'number' && Number.isFinite(p.ttsRate)) {
        safePrefs.ttsRate = Math.min(1.4, Math.max(0.7, p.ttsRate));
      }
      if (typeof p.voiceStyle === 'string' && ALLOWED_VOICE_STYLES.has(p.voiceStyle)) {
        safePrefs.voiceStyle = p.voiceStyle;
      }
      if (typeof p.preferredVoiceURI === 'string' && p.preferredVoiceURI.length <= 200) {
        safePrefs.preferredVoiceURI = stripControlChars(p.preferredVoiceURI, 200);
      }
      clean.preferences = safePrefs;
    }

    if (typeof raw.activeDay === 'number' && Number.isInteger(raw.activeDay) && raw.activeDay >= 1 && raw.activeDay <= 365) {
      clean.activeDay = raw.activeDay;
    }
    if (typeof raw.updatedAt === 'string' && raw.updatedAt.length <= 40) {
      clean.updatedAt = stripControlChars(raw.updatedAt, 40);
    }
    return clean;
  }

  function hasDangerousKeys(obj, depth) {
    if (!obj || typeof obj !== 'object' || depth > 8) return false;
    for (const k of Object.keys(obj)) {
      if (FORBIDDEN_KEYS.has(k)) return true;
      if (hasDangerousKeys(obj[k], depth + 1)) return true;
    }
    return false;
  }

  function mergeUserStateSnapshots(primary, secondary) {
    const base = sanitizeUserStateSnapshot(primary);
    const extra = sanitizeUserStateSnapshot(secondary);

    const dayMap = new Map();
    for (const src of [extra.completedDays, base.completedDays]) {
      for (const rec of src) {
        const prev = dayMap.get(rec.day);
        if (!prev || String(rec.completedAtIso || '') >= String(prev.completedAtIso || '')) {
          dayMap.set(rec.day, rec);
        }
      }
    }

    const bmMap = new Map();
    for (const src of [extra.bookmarks, base.bookmarks]) {
      for (const bm of src) bmMap.set(bm.id, bm);
    }

    const noteMap = new Map();
    for (const src of [extra.notes, base.notes]) {
      for (const n of src) {
        const prev = noteMap.get(n.id);
        if (!prev || String(n.updatedAtIso || '') >= String(prev.updatedAtIso || '')) {
          noteMap.set(n.id, n);
        }
      }
    }

    const extraIsNewer = String(extra.updatedAt || '') > String(base.updatedAt || '');
    return sanitizeUserStateSnapshot({
      completedDays: Array.from(dayMap.values()),
      bookmarks: Array.from(bmMap.values()),
      notes: Array.from(noteMap.values()),
      preferences: extraIsNewer
        ? { ...base.preferences, ...extra.preferences }
        : { ...extra.preferences, ...base.preferences },
      activeDay: extraIsNewer ? extra.activeDay : base.activeDay,
      updatedAt: new Date().toISOString(),
    });
  }

  async function tryDesktopFetch(url, options) {
    if (!isLocalLoopback || typeof fetch !== 'function') return null;
    try {
      const res = await fetch(url, options);
      if (!res.ok) return null;
      return res;
    } catch {
      return null;
    }
  }

  async function detectCloudSyncEndpoint() {
    if (!CLOUD_SYNC_ENDPOINT || !isHttpOrigin || typeof fetch !== 'function') return false;
    try {
      const sep = CLOUD_SYNC_ENDPOINT.includes('?') ? '&' : '?';
      const res = await fetch(CLOUD_SYNC_ENDPOINT + sep + 'action=health', {
        method: 'GET',
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) return false;
      const contentType = res.headers ? String(res.headers.get('content-type') || '') : '';
      if (!contentType.toLowerCase().includes('json')) return false;
      const json = await res.json();
      return Boolean(json && json.ok === true);
    } catch {
      return false;
    }
  }

  async function callCloudSyncApi(action, authUser, statePayload) {
    if (!CLOUD_SYNC_ENDPOINT || !authUser || typeof fetch !== 'function') return null;
    try {
      const body = {
        action,
        idToken: authUser.idToken || '',
        sessionToken: authUser.sessionToken || '',
        state: statePayload || undefined,
      };
      const res = await fetch(CLOUD_SYNC_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          'X-Requested-With': 'Lectio365Web',
        },
        body: JSON.stringify(body),
      });
      if (!res.ok) return null;
      const json = await res.json();
      if (json && json.sessionToken && authUser) {
        authUser.sessionToken = String(json.sessionToken);
        saveStoredAuthUser(authUser);
      }
      return json;
    } catch {
      return null;
    }
  }

  function createHybridPersistentDriver(getCurrentAuthUser, onStatePersisted) {
    const mem = createInMemorySqlStorageDriver();
    let desktopSyncAvailable = false;

    const readCurrentStateSnapshot = async () =>
      sanitizeUserStateSnapshot({
        completedDays: await mem.getCompletedDays(),
        bookmarks: await mem.getBookmarks(),
        notes: await mem.getNotes(),
        preferences: await mem.getPreferences(),
        activeDay: appState.activeDay,
        updatedAt: new Date().toISOString(),
      });

    const loadSnapshotIntoMem = async (rawState) => {
      const savedState = sanitizeUserStateSnapshot(rawState);
      await mem.clearCompletedDays();
      for (const bm of await mem.getBookmarks()) await mem.deleteBookmark(bm.id);
      for (const n of await mem.getNotes()) await mem.deleteNote(n.id);
      await mem.savePreferences({ ...DEFAULT_READER_PREFERENCES });

      for (const rec of savedState.completedDays) await mem.upsertCompletedDay(rec);
      for (const bm of savedState.bookmarks) await mem.upsertBookmark(bm);
      for (const note of savedState.notes) await mem.upsertNote(note);
      await mem.savePreferences(savedState.preferences);
    };

    const readLocalProfileSnapshot = (authUser) => {
      const key = getProfileStorageKey(authUser);
      const raw = safeStorageGet(key);
      if (!raw) return null;
      try {
        const parsed = JSON.parse(raw);
        return sanitizeUserStateSnapshot(parsed);
      } catch {
        return null;
      }
    };

    const persistUserState = async (skipCloudPush) => {
      const payload = await readCurrentStateSnapshot();
      const serialized = JSON.stringify(payload);
      const activeUser = getCurrentAuthUser();
      safeStorageSet(getProfileStorageKey(activeUser), serialized);

      if (desktopSyncAvailable && !activeUser) {
        await tryDesktopFetch('/__api/state', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: serialized,
        });
      }
      if (!skipCloudPush && typeof onStatePersisted === 'function') {
        onStatePersisted(payload);
      }
    };

    return {
      async initializeSchema() {
        await mem.initializeSchema();
        const health = await tryDesktopFetch('/__api/health');
        desktopSyncAvailable = Boolean(health);

        const activeUser = getCurrentAuthUser();
        let savedState = readLocalProfileSnapshot(activeUser);

        if (!savedState && desktopSyncAvailable && !activeUser) {
          const res = await tryDesktopFetch('/__api/state');
          if (res) {
            try {
              const json = await res.json();
              if (json && typeof json === 'object' && Object.keys(json).length > 0) {
                savedState = sanitizeUserStateSnapshot(json);
              }
            } catch {}
          }
        }

        if (savedState) {
          await loadSnapshotIntoMem(savedState);
          appState.activeDay = savedState.activeDay;
        }
      },

      async switchProfile(nextAuthUser, mergeGuestSnapshot) {
        const storedProfile = readLocalProfileSnapshot(nextAuthUser);
        const merged = mergeGuestSnapshot
          ? mergeUserStateSnapshots(storedProfile, mergeGuestSnapshot)
          : storedProfile;
        await loadSnapshotIntoMem(merged);
        if (merged) appState.activeDay = merged.activeDay;
        await persistUserState(true);
        return await readCurrentStateSnapshot();
      },

      async applyMergedSnapshot(snapshot, skipCloudPush) {
        const sanitized = sanitizeUserStateSnapshot(snapshot);
        await loadSnapshotIntoMem(sanitized);
        appState.activeDay = sanitized.activeDay;
        await persistUserState(Boolean(skipCloudPush));
      },

      readCurrentStateSnapshot,
      persistCurrentState: (skipCloudPush) => persistUserState(Boolean(skipCloudPush)),
      replaceTranslationAndVerses: (metadata, verses) => mem.replaceTranslationAndVerses(metadata, verses),
      getTranslationMetadata: () => mem.getTranslationMetadata(),
      getChapterVerses: (b, c) => mem.getChapterVerses(b, c),
      getAllVerses: () => mem.getAllVerses(),
      getAvailableChapterKeys: () => mem.getAvailableChapterKeys(),
      getCompletedDays: () => mem.getCompletedDays(),
      async upsertCompletedDay(record) {
        await mem.upsertCompletedDay(record);
        await persistUserState(false);
      },
      async deleteCompletedDay(day) {
        await mem.deleteCompletedDay(day);
        await persistUserState(false);
      },
      async clearCompletedDays() {
        await mem.clearCompletedDays();
        await persistUserState(false);
      },
      getBookmarks: () => mem.getBookmarks(),
      async upsertBookmark(bm) {
        await mem.upsertBookmark(bm);
        await persistUserState(false);
      },
      async deleteBookmark(id) {
        await mem.deleteBookmark(id);
        await persistUserState(false);
      },
      getNotes: () => mem.getNotes(),
      async upsertNote(note) {
        await mem.upsertNote(note);
        await persistUserState(false);
      },
      async deleteNote(id) {
        await mem.deleteNote(id);
        await persistUserState(false);
      },
      getPreferences: () => mem.getPreferences(),
      async savePreferences(prefs) {
        await mem.savePreferences(prefs);
        await persistUserState(false);
      },
      isDesktopSynced: () => desktopSyncAvailable,
    };
  }

  const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const MONTH_BUCKETS = (() => {
    const arr = [];
    let cursor = 1;
    for (let i = 0; i < MONTH_DAYS.length; i += 1) {
      arr.push({ index: i, label: 'Mês ' + (i + 1), startDay: cursor, endDay: cursor + MONTH_DAYS[i] - 1 });
      cursor += MONTH_DAYS[i];
    }
    return arr;
  })();

  const QUICK_TERMS = ['princípio', 'apascenta', 'Tobias', 'Mardoqueu', 'sabedoria', 'Verbo', 'caridade'];

  const appState = {
    tab: 'today',
    activeDay: 1,
    activeChapter: { bookId: 'Gn', chapter: 1 },
    selectedMonthIdx: 0,
    planStatusFilter: 'all',
    planSectionFilter: 'all',
    planViewMode: 'grid',
    studySubTab: 'search',
    badgeFilter: 'all',
    searchQuery: '',
    searchSection: 'all',
    searchHits: [],
    selectedVerseNum: null,
    showReaderTypography: false,
    prayerBeforeOpen: false,
    prayerAfterOpen: false,
    noteModal: null,
    gamificationModal: null,
    accountModalOpen: false,
    adminPinModalOpen: false,
    adminPinUnlocked: false,
    adminPinFailedAttempts: 0,
    adminPinLockedUntilMs: 0,
    integrityReport: null,
    confirmReset: false,
    // Conta Google & Sincronização
    authUser: loadStoredAuthUser(),
    gisReady: false,
    gisInitializedForId: '',
    cloudSyncSupported: false,
    cloudSyncStatus: 'idle',
    lastSyncedAt: null,
    // Motor de Voz Humanizada & IA Neural (VITS ONNX + Neural do Sistema)
    lastCalendarDateKey: getLocalTodayDateKey(),
    rankedVoices: [],
    rawVoicesByURI: new Map(),
    ttsStatus: 'idle',
    ttsQueue: [],
    ttsCursor: 0,
    ttsCurrentVerse: null,
    ttsSessionToken: 0,
    ttsTimer: null,
    ttsAudioEl: null,
    ttsAudioUrl: null,
    ttsLoadingStatus: '',
    toast: null,
    // Snapshots do Repositório
    plan: [],
    preferences: { ...DEFAULT_READER_PREFERENCES },
    completedRecords: [],
    completedDaySet: new Set(),
    readChapterKeys: new Set(),
    progress: null,
    gamificationHub: null,
    bookmarks: [],
    bookmarkVerseTexts: new Map(),
    notes: [],
    translation: null,
    availableKeys: new Set(),
    chapterData: null,
    desktopSync: false,
  };

  let driver = null;
  let repo = null;
  let toastTimer = null;
  let cloudPushTimer = null;
  let midnightTimer = null;
  let liveRolloverInFlight = false;

  /**
   * RBAC estrito: autoriza painel e ações administrativas SOMENTE para:
   *  (a) Conta Google verificada cujo e-mail esteja listado em config.js -> adminEmails, OU
   *  (b) Sessão validada por PIN SHA-256 configurado em config.js -> adminPinSha256.
   */
  function isAuthorizedAdmin() {
    if (ADMIN_PIN_SHA256 && appState.adminPinUnlocked === true) {
      return true;
    }
    const u = appState.authUser;
    if (!u || !u.email || u.emailVerified === false) return false;
    const nowSec = Math.floor(Date.now() / 1000);
    if (typeof u.exp !== 'number' || u.exp < nowSec - 60) return false;
    return ADMIN_EMAILS.includes(u.email.toLowerCase());
  }

  function showToast(message) {
    appState.toast = message;
    renderToast();
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      appState.toast = null;
      renderToast();
    }, 3600);
  }

  function renderToast() {
    if (typeof document === 'undefined' || !document.body) return;
    let el = document.getElementById('lectio-toast');
    if (!appState.toast) {
      if (el) el.remove();
      return;
    }
    if (!el) {
      el = document.createElement('div');
      el.id = 'lectio-toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = appState.toast;
  }

  function applyThemeToDocument() {
    const root = document.documentElement;
    if (!root || typeof root.setAttribute !== 'function') return;
    root.setAttribute('data-theme', appState.preferences.theme);
    root.setAttribute('data-reduce-motion', String(Boolean(appState.preferences.reduceMotion)));
  }

  function updateReadingScrollProgress() {
    if (typeof document === 'undefined' || typeof window === 'undefined') return;
    const bar = document.getElementById('reading-scroll-bar');
    if (!bar) return;
    if (appState.tab !== 'reader') {
      bar.style.width = '0%';
      return;
    }
    const docEl = document.documentElement;
    const scrollTop = window.scrollY || (docEl ? docEl.scrollTop : 0) || 0;
    const scrollHeight = docEl ? docEl.scrollHeight - docEl.clientHeight : 0;
    const pct = scrollHeight > 20 ? Math.min(100, Math.max(0, (scrollTop / scrollHeight) * 100)) : 0;
    bar.style.width = pct.toFixed(1) + '%';
  }

  // ---- URL Hash Routing (compatível com gesto Voltar do Android TWA) ----
  function syncUrlHash(pushHistory) {
    if (typeof window === 'undefined' || !window.location || !isHttpOrigin) return;
    let nextHash = '#hoje';
    if (appState.tab === 'today') {
      nextHash = appState.activeDay > 1 ? '#dia/' + appState.activeDay : '#hoje';
    } else if (appState.tab === 'plan') {
      nextHash = '#plano';
    } else if (appState.tab === 'reader') {
      nextHash = '#leitor/' + appState.activeChapter.bookId + '/' + appState.activeChapter.chapter;
    } else if (appState.tab === 'study') {
      nextHash = appState.studySubTab === 'badges' ? '#insignias' : '#estudo';
    } else if (appState.tab === 'settings') {
      nextHash = '#ajustes';
    }
    if (window.location.hash !== nextHash) {
      try {
        if (pushHistory && window.history && typeof window.history.pushState === 'function') {
          window.history.pushState(null, '', nextHash);
        } else if (window.history && typeof window.history.replaceState === 'function') {
          window.history.replaceState(null, '', nextHash);
        }
      } catch {}
    }
  }

  async function applyRouteFromHash() {
    if (typeof window === 'undefined' || !window.location || typeof window.location.hash !== 'string') return;
    const raw = window.location.hash.replace(/^#/, '').trim();
    if (!raw) return;
    const parts = raw.split('/');
    const head = (parts[0] || '').toLowerCase();
    if (head === 'hoje') {
      appState.tab = 'today';
    } else if (head === 'dia' && parts[1]) {
      const d = Math.min(365, Math.max(1, Number(parts[1]) || 1));
      appState.activeDay = d;
      appState.tab = 'today';
    } else if (head === 'plano') {
      appState.tab = 'plan';
    } else if (head === 'leitor' && parts[1]) {
      const book = getBookById(parts[1]);
      if (book) {
        const ch = Math.min(book.chapters, Math.max(1, Number(parts[2]) || 1));
        appState.activeChapter = { bookId: book.id, chapter: ch };
        appState.tab = 'reader';
        if (repo) appState.chapterData = await repo.getChapterContent(book.id, ch);
      }
    } else if (head === 'estudo') {
      appState.tab = 'study';
    } else if (head === 'insignias' || head === 'conquistas') {
      appState.tab = 'study';
      appState.studySubTab = 'badges';
    } else if (head === 'ajustes') {
      appState.tab = 'settings';
    }
  }

  // ---- Conta Google (Google Identity Services) & Sincronização ----
  function scheduleCloudPush(snapshot) {
    if (!appState.authUser || !appState.cloudSyncSupported) return;
    if (cloudPushTimer) clearTimeout(cloudPushTimer);
    appState.cloudSyncStatus = 'syncing';
    cloudPushTimer = setTimeout(async () => {
      cloudPushTimer = null;
      const resp = await callCloudSyncApi('push', appState.authUser, snapshot);
      if (resp && resp.ok) {
        appState.cloudSyncStatus = 'synced';
        appState.lastSyncedAt = new Date().toISOString();
      } else {
        appState.cloudSyncStatus = 'local';
      }
      render();
    }, 650);
  }

  async function pullAndMergeCloudProfile() {
    if (!appState.authUser || !appState.cloudSyncSupported || !driver) return false;
    appState.cloudSyncStatus = 'syncing';
    render();
    const resp = await callCloudSyncApi('pull', appState.authUser);
    if (resp && resp.ok) {
      const localSnap = await driver.readCurrentStateSnapshot();
      if (resp.state && typeof resp.state === 'object') {
        const merged = mergeUserStateSnapshots(localSnap, resp.state);
        await driver.applyMergedSnapshot(merged, true);
        await callCloudSyncApi('push', appState.authUser, merged);
      } else {
        await callCloudSyncApi('push', appState.authUser, localSnap);
      }
      await syncActiveDayAfterMidnight({
        alignReaderChapter: appState.tab !== 'reader',
        persistIfChanged: true,
        notifyUser: false,
      });
      await refreshRepoSnapshots();
      appState.cloudSyncStatus = 'synced';
      appState.lastSyncedAt = new Date().toISOString();
      syncUrlHash(false);
      render();
      return true;
    }
    appState.cloudSyncStatus = 'local';
    render();
    return false;
  }

  async function handleGoogleCredentialResponse(response) {
    const user = decodeGoogleIdToken(response && response.credential, SERVER_GOOGLE_CLIENT_ID);
    if (!user) {
      showToast('Não foi possível validar o token da Conta Google. Tente novamente.');
      return;
    }

    const previousUser = appState.authUser;
    const guestSnapshot =
      !previousUser && driver ? await driver.readCurrentStateSnapshot() : null;

    appState.authUser = user;
    saveStoredAuthUser(user);
    appState.accountModalOpen = false;

    const hasGuestProgress =
      guestSnapshot &&
      (guestSnapshot.completedDays.length > 0 ||
        guestSnapshot.bookmarks.length > 0 ||
        guestSnapshot.notes.length > 0);

    let rolledOnSignIn = false;
    if (driver) {
      await driver.switchProfile(user, hasGuestProgress ? guestSnapshot : null);
      appState.readChapterKeys = loadReadChapterKeys(user);
      rolledOnSignIn = await syncActiveDayAfterMidnight({
        alignReaderChapter: appState.tab !== 'reader',
        persistIfChanged: true,
        notifyUser: false,
      });
      await refreshRepoSnapshots();
    }

    if (appState.cloudSyncSupported) {
      await pullAndMergeCloudProfile();
      showToast('Paz e Bem, ' + user.givenName + '! Progresso sincronizado com sua Conta Google.');
    } else {
      appState.cloudSyncStatus = 'local';
      syncUrlHash(false);
      showToast(
        rolledOnSignIn
          ? 'Paz e Bem, ' + user.givenName + '! Novo dia pronto: Dia ' + appState.activeDay + ' de 365.'
          : 'Paz e Bem, ' + user.givenName + '! Conta Google conectada neste navegador.',
      );
      render();
    }
  }

  function ensureGoogleIdentityInitialized(promptOneTap) {
    if (!SERVER_GOOGLE_CLIENT_ID) return false;
    const g =
      typeof window !== 'undefined' &&
      window.google &&
      window.google.accounts &&
      window.google.accounts.id;
    if (!g) return false;

    appState.gisReady = true;
    if (appState.gisInitializedForId !== SERVER_GOOGLE_CLIENT_ID) {
      try {
        g.initialize({
          client_id: SERVER_GOOGLE_CLIENT_ID,
          callback: handleGoogleCredentialResponse,
          auto_select: false,
          cancel_on_tap_outside: true,
          itp_support: true,
        });
        appState.gisInitializedForId = SERVER_GOOGLE_CLIENT_ID;
      } catch {
        return false;
      }
    }

    if (promptOneTap && !appState.authUser && ENABLE_GOOGLE_ONE_TAP) {
      try {
        g.prompt();
      } catch {}
    }
    return true;
  }

  function mountGoogleButtonIfPresent() {
    if (typeof document === 'undefined') return;
    const mountEl = document.getElementById('google-signin-button-mount');
    if (!mountEl || !SERVER_GOOGLE_CLIENT_ID) return;
    if (!ensureGoogleIdentityInitialized(false)) return;
    try {
      mountEl.innerHTML = '';
      const isDark = appState.preferences.theme === 'amoled';
      window.google.accounts.id.renderButton(mountEl, {
        type: 'standard',
        theme: isDark ? 'filled_black' : 'outline',
        size: 'large',
        text: 'continue_with',
        shape: 'pill',
        locale: 'pt-BR',
        width: 300,
      });
    } catch {}
  }

  async function signOutGoogleAccount() {
    const g =
      typeof window !== 'undefined' &&
      window.google &&
      window.google.accounts &&
      window.google.accounts.id;
    if (g && typeof g.disableAutoSelect === 'function') {
      try {
        g.disableAutoSelect();
      } catch {}
    }
    appState.authUser = null;
    appState.cloudSyncStatus = 'idle';
    appState.lastSyncedAt = null;
    appState.accountModalOpen = false;
    saveStoredAuthUser(null);
    if (driver) {
      await driver.switchProfile(null, null);
      appState.readChapterKeys = loadReadChapterKeys(null);
      await syncActiveDayAfterMidnight({
        alignReaderChapter: appState.tab !== 'reader',
        persistIfChanged: true,
        notifyUser: false,
      });
      await refreshRepoSnapshots();
    }
    syncUrlHash(false);
    showToast('Você saiu da sua Conta Google com segurança.');
    render();
  }

  // ---- Virada Automática de Dia Após a Meia-Noite (Local + Conta Google) ----
  function alignActiveChapterToDay(dayNum) {
    const steps = getOrderedDayChapters(dayNum);
    if (steps.length > 0) {
      const firstUnread = steps.find((s) => !appState.readChapterKeys.has(s.key)) || steps[0];
      appState.activeChapter = { bookId: firstUnread.bookId, chapter: firstUnread.chapter };
    }
  }

  async function syncActiveDayAfterMidnight(options) {
    if (!repo) return false;
    const opts = options || {};
    const todayKey = getLocalTodayDateKey();
    appState.lastCalendarDateKey = todayKey;
    const completions = await repo.getCompletedDays();
    const resolvedDay = resolveAutoAdvancedActiveDay(appState.activeDay, completions, todayKey);
    if (resolvedDay !== appState.activeDay) {
      appState.activeDay = resolvedDay;
      if (opts.alignReaderChapter) {
        alignActiveChapterToDay(resolvedDay);
      }
      if (opts.persistIfChanged && driver && typeof driver.persistCurrentState === 'function') {
        await driver.persistCurrentState(false);
      }
      if (opts.notifyUser) {
        showToast('Novo dia de leitura! Avançamos automaticamente para o Dia ' + resolvedDay + ' de 365.');
      }
      return true;
    }
    return false;
  }

  async function checkLiveCalendarRollover() {
    if (!repo || liveRolloverInFlight) return;
    const todayKey = getLocalTodayDateKey();
    if (todayKey === appState.lastCalendarDateKey) return;
    liveRolloverInFlight = true;
    try {
      const advanced = await syncActiveDayAfterMidnight({
        alignReaderChapter: appState.tab !== 'reader',
        persistIfChanged: true,
        notifyUser: true,
      });
      await refreshRepoSnapshots();
      if (advanced) {
        syncUrlHash(false);
      }
      render();
    } catch {
    } finally {
      liveRolloverInFlight = false;
      scheduleMidnightRollover();
    }
  }

  function scheduleMidnightRollover() {
    if (midnightTimer !== null) {
      clearTimeout(midnightTimer);
      midnightTimer = null;
    }
    const now = new Date();
    const nextMidnight = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1,
      0,
      0,
      2,
      0,
    );
    const delayMs = Math.min(86405000, Math.max(1500, nextMidnight.getTime() - now.getTime()));
    midnightTimer = setTimeout(() => {
      midnightTimer = null;
      void checkLiveCalendarRollover();
    }, delayMs);
    if (midnightTimer && typeof midnightTimer.unref === 'function') {
      midnightTimer.unref();
    }
  }

  // ---- Motor de Voz Humanizada (IA Neural VITS ONNX + Neural do Navegador + Prosódia Natural) ----
  const VITS_HF_BASE = 'https://huggingface.co/diffusionstudio/piper-voices/resolve/main';
  const VITS_ORT_WASM_BASE = 'https://cdnjs.cloudflare.com/ajax/libs/onnxruntime-web/1.18.0/';
  const VITS_PIPER_WASM_BASE = 'https://cdn.jsdelivr.net/npm/@diffusionstudio/piper-wasm@1.0.0/build/piper_phonemize';
  const VITS_PIPER_JS = 'https://cdn.jsdelivr.net/npm/@diffusionstudio/vits-web@1.0.3/dist/piper-DeOu3H9E.js/+esm';
  const VITS_ORT_JS = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.18.0/+esm';
  const VITS_CACHE_STORAGE_NAME = 'lectio365-ai-voices-v1';
  const VITS_VOICE_PATHS = {
    'pt_BR-faber-medium': 'pt/pt_BR/faber/medium/pt_BR-faber-medium.onnx',
    'pt_BR-edresson-low': 'pt/pt_BR/edresson/low/pt_BR-edresson-low.onnx',
  };

  let vitsPiperMod = null;
  let vitsOrtMod = null;
  const vitsSessionCache = new Map();
  const vitsPrefetchMap = new Map();

  function encodePcmFloatToWav(samples, sampleRate) {
    const numSamples = samples.length;
    const headerBytes = 44;
    const view = new DataView(new ArrayBuffer(numSamples * 2 + headerBytes));
    view.setUint32(0, 1179011410, true); // RIFF
    view.setUint32(4, view.buffer.byteLength - 8, true);
    view.setUint32(8, 1163280727, true); // WAVE
    view.setUint32(12, 544501094, true); // fmt
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); // PCM
    view.setUint16(22, 1, true); // mono
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    view.setUint32(36, 1635017060, true); // data
    view.setUint32(40, numSamples * 2, true);
    let offset = headerBytes;
    for (let i = 0; i < numSamples; i += 1) {
      const s = samples[i];
      if (s >= 1) view.setInt16(offset, 32767, true);
      else if (s <= -1) view.setInt16(offset, -32768, true);
      else view.setInt16(offset, (s * 32768) | 0, true);
      offset += 2;
    }
    return view.buffer;
  }

  async function readCachedVitsFile(url) {
    const fileName = url.split('/').pop();
    if (
      typeof navigator !== 'undefined' &&
      navigator.storage &&
      typeof navigator.storage.getDirectory === 'function'
    ) {
      try {
        const rootDir = await navigator.storage.getDirectory();
        const dir = await rootDir.getDirectoryHandle('piper', { create: true });
        const fh = await dir.getFileHandle(fileName);
        const file = await fh.getFile();
        if (file && file.size > 0) return file;
      } catch {}
    }
    if (typeof caches !== 'undefined' && typeof caches.open === 'function') {
      try {
        const cache = await caches.open(VITS_CACHE_STORAGE_NAME);
        const matched = await cache.match(url);
        if (matched) return await matched.blob();
      } catch {}
    }
    return null;
  }

  async function writeCachedVitsFile(url, blob) {
    const fileName = url.split('/').pop();
    if (
      typeof navigator !== 'undefined' &&
      navigator.storage &&
      typeof navigator.storage.getDirectory === 'function'
    ) {
      try {
        const rootDir = await navigator.storage.getDirectory();
        const dir = await rootDir.getDirectoryHandle('piper', { create: true });
        const fh = await dir.getFileHandle(fileName, { create: true });
        if (typeof fh.createWritable === 'function') {
          const writable = await fh.createWritable();
          await writable.write(blob);
          await writable.close();
          return;
        }
      } catch {}
    }
    if (typeof caches !== 'undefined' && typeof caches.open === 'function') {
      try {
        const cache = await caches.open(VITS_CACHE_STORAGE_NAME);
        await cache.put(
          url,
          new Response(blob, { headers: { 'Content-Type': blob.type || 'application/octet-stream' } }),
        );
      } catch {}
    }
  }

  async function fetchVitsAssetWithCache(url, onProgress) {
    const cached = await readCachedVitsFile(url);
    if (cached) return cached;
    if (typeof fetch !== 'function') {
      throw new Error('Fetch indisponível para carregar modelo neural.');
    }
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error('Falha ao baixar voz neural IA (' + res.status + ').');
    }
    const total = Number(res.headers ? res.headers.get('Content-Length') || 0 : 0);
    const reader = res.body && typeof res.body.getReader === 'function' ? res.body.getReader() : null;
    let blob;
    if (reader) {
      const chunks = [];
      let loaded = 0;
      while (true) {
        const step = await reader.read();
        if (step.done) break;
        if (step.value) {
          chunks.push(step.value);
          loaded += step.value.length;
          if (typeof onProgress === 'function') {
            onProgress(loaded, total);
          }
        }
      }
      blob = new Blob(chunks, {
        type: (res.headers && res.headers.get('Content-Type')) || 'application/octet-stream',
      });
    } else {
      blob = await res.blob();
    }
    await writeCachedVitsFile(url, blob);
    return blob;
  }

  async function ensureVitsModelSession(voiceId, onStatus) {
    if (vitsSessionCache.has(voiceId)) {
      return vitsSessionCache.get(voiceId);
    }
    const relPath = VITS_VOICE_PATHS[voiceId];
    if (!relPath) {
      throw new Error('Modelo de IA Neural desconhecido: ' + voiceId);
    }

    if (typeof onStatus === 'function') {
      onStatus('Inicializando motor de IA Neural (1º uso salva offline)…');
    }
    if (!vitsPiperMod) {
      vitsPiperMod = await import(VITS_PIPER_JS);
    }
    if (!vitsOrtMod) {
      vitsOrtMod = await import(VITS_ORT_JS);
    }
    vitsOrtMod.env.allowLocalModels = false;
    vitsOrtMod.env.wasm.numThreads = 1;
    vitsOrtMod.env.wasm.wasmPaths = VITS_ORT_WASM_BASE;

    const cfgBlob = await fetchVitsAssetWithCache(VITS_HF_BASE + '/' + relPath + '.json');
    const config = JSON.parse(await cfgBlob.text());

    let lastPct = -1;
    const modelBlob = await fetchVitsAssetWithCache(VITS_HF_BASE + '/' + relPath, (loaded, total) => {
      if (typeof onStatus !== 'function') return;
      if (total > 0) {
        const pct = Math.min(100, Math.round((loaded / total) * 100));
        if (pct !== lastPct) {
          lastPct = pct;
          onStatus('Baixando voz IA Neural para uso offline (' + pct + '%)…');
        }
      } else {
        const mb = (loaded / 1048576).toFixed(1);
        onStatus('Baixando voz IA Neural (' + mb + ' MB)…');
      }
    });

    if (typeof onStatus === 'function') {
      onStatus('Preparando rede neural em memória…');
    }
    const modelBuffer = await modelBlob.arrayBuffer();
    const session = await vitsOrtMod.InferenceSession.create(modelBuffer);
    const entry = { session, config };
    vitsSessionCache.set(voiceId, entry);
    return entry;
  }

  async function synthesizeVitsSegmentWav(voiceId, spokenText, segRate, onStatus) {
    const { session, config } = await ensureVitsModelSession(voiceId, onStatus);
    let phonemeIds = null;
    const phonemizer = await vitsPiperMod.createPiperPhonemize({
      print: (line) => {
        try {
          const parsed = JSON.parse(line);
          if (parsed && Array.isArray(parsed.phoneme_ids) && parsed.phoneme_ids.length > 0) {
            phonemeIds = parsed.phoneme_ids;
          }
        } catch {}
      },
      printErr: () => {},
      locateFile: (file) =>
        file.endsWith('.wasm')
          ? VITS_PIPER_WASM_BASE + '.wasm'
          : file.endsWith('.data')
            ? VITS_PIPER_WASM_BASE + '.data'
            : file,
    });
    phonemizer.callMain([
      '-l',
      (config.espeak && config.espeak.voice) || 'pt-br',
      '--input',
      JSON.stringify([{ text: spokenText.trim() }]),
      '--espeak_data',
      '/espeak-ng-data',
    ]);
    if (!phonemeIds || phonemeIds.length === 0) {
      throw new Error('Fonemização neural vazia.');
    }

    const noiseScale =
      config.inference && typeof config.inference.noise_scale === 'number'
        ? config.inference.noise_scale
        : 0.667;
    const baseLengthScale =
      config.inference && typeof config.inference.length_scale === 'number'
        ? config.inference.length_scale
        : 1.0;
    const noiseW =
      config.inference && typeof config.inference.noise_w === 'number'
        ? config.inference.noise_w
        : 0.8;
    const clampedRate = Math.min(1.45, Math.max(0.75, segRate || 1.0));
    const effectiveLengthScale = baseLengthScale / clampedRate;

    const feeds = {
      input: new vitsOrtMod.Tensor('int64', phonemeIds, [1, phonemeIds.length]),
      input_lengths: new vitsOrtMod.Tensor('int64', [phonemeIds.length]),
      scales: new vitsOrtMod.Tensor('float32', [noiseScale, effectiveLengthScale, noiseW]),
    };
    if (config.speaker_id_map && Object.keys(config.speaker_id_map).length > 0) {
      feeds.sid = new vitsOrtMod.Tensor('int64', [0]);
    }
    const results = await session.run(feeds);
    const pcmData = results && results.output ? results.output.data : null;
    if (!pcmData || pcmData.length === 0) {
      throw new Error('Áudio neural vazio.');
    }
    const sampleRate = (config.audio && config.audio.sample_rate) || 22050;
    return new Blob([encodePcmFloatToWav(pcmData, sampleRate)], { type: 'audio/wav' });
  }

  async function synthesizeCloudAiSegment(spokenText, segRate) {
    if (!AI_TTS_ENDPOINT || typeof fetch !== 'function') {
      throw new Error('Endpoint de IA em nuvem não configurado.');
    }
    const res = await fetch(AI_TTS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'audio/mpeg, audio/wav, audio/ogg',
        'X-Requested-With': 'Lectio365Web',
      },
      body: JSON.stringify({
        text: spokenText,
        lang: 'pt-BR',
        rate: Math.min(1.45, Math.max(0.75, segRate || 1.0)),
      }),
    });
    if (!res.ok) {
      throw new Error('Falha no serviço de voz IA em nuvem (' + res.status + ').');
    }
    return await res.blob();
  }

  function refreshAvailableVoices() {
    const byUri = new Map();
    const descriptors = [];
    if (typeof window !== 'undefined' && window.speechSynthesis && typeof window.speechSynthesis.getVoices === 'function') {
      const rawList = window.speechSynthesis.getVoices() || [];
      for (const v of rawList) {
        byUri.set(v.voiceURI, v);
        descriptors.push({
          voiceURI: v.voiceURI,
          name: v.name,
          lang: v.lang,
          localService: v.localService,
        });
      }
    }
    appState.rawVoicesByURI = byUri;
    const systemRanked = rankPortugueseVoices(descriptors);
    appState.rankedVoices = mergeWithBuiltinNeuralAiVoices(systemRanked, {
      includeCloudAiVoice: Boolean(AI_TTS_ENDPOINT),
    });
  }

  function getSelectedRankedVoice() {
    if (appState.rankedVoices.length === 0) return null;
    if (appState.preferences.preferredVoiceURI) {
      const match = appState.rankedVoices.find(
        (v) => v.voiceURI === appState.preferences.preferredVoiceURI,
      );
      if (match) return match;
    }
    return appState.rankedVoices[0] || null;
  }

  function getBestSystemFallbackVoice() {
    for (const v of appState.rankedVoices) {
      if (!isBuiltinAiVoiceUri(v.voiceURI) && appState.rawVoicesByURI.has(v.voiceURI)) {
        return v;
      }
    }
    return null;
  }

  function clearTtsTimer() {
    if (appState.ttsTimer !== null) {
      clearTimeout(appState.ttsTimer);
      appState.ttsTimer = null;
    }
  }

  function releaseTtsAudio() {
    if (appState.ttsAudioEl) {
      try {
        appState.ttsAudioEl.onended = null;
        appState.ttsAudioEl.onerror = null;
        appState.ttsAudioEl.pause();
        appState.ttsAudioEl.src = '';
      } catch {}
      appState.ttsAudioEl = null;
    }
    if (appState.ttsAudioUrl) {
      try {
        if (typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
          URL.revokeObjectURL(appState.ttsAudioUrl);
        }
      } catch {}
      appState.ttsAudioUrl = null;
    }
  }

  function updateActiveSpokenVerseDom(verseNum, statusText) {
    if (typeof document === 'undefined') return;
    if (typeof document.querySelectorAll === 'function') {
      const prevRows = document.querySelectorAll('.verse-row.speaking');
      for (let i = 0; i < prevRows.length; i += 1) {
        if (prevRows[i] && prevRows[i].classList) {
          prevRows[i].classList.remove('speaking');
        }
      }
    }
    if (verseNum && typeof document.querySelector === 'function') {
      const activeRow = document.querySelector('.verse-row[data-verse="' + verseNum + '"]');
      if (activeRow && activeRow.classList) {
        activeRow.classList.add('speaking');
      }
    }
    if (typeof statusText === 'string' && typeof document.getElementById === 'function') {
      const statusEl = document.getElementById('voice-studio-status');
      if (statusEl) statusEl.textContent = statusText;
    }
  }

  function formatCurrentSpeakingStatus(verseNum) {
    if (appState.ttsLoadingStatus) return appState.ttsLoadingStatus;
    const ch = appState.chapterData;
    const title = ch
      ? ch.book.id === 'Sl'
        ? formatPsalmDisplayTitle(ch.chapter)
        : ch.book.name + ' ' + ch.chapter
      : 'capítulo';
    return 'Narrando ' + title + (verseNum ? ' · versículo ' + verseNum : ' · introdução');
  }

  function stopTts(silent) {
    appState.ttsSessionToken += 1;
    clearTtsTimer();
    releaseTtsAudio();
    vitsPrefetchMap.clear();
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }
    appState.ttsStatus = 'idle';
    appState.ttsLoadingStatus = '';
    appState.ttsQueue = [];
    appState.ttsCursor = 0;
    appState.ttsCurrentVerse = null;
    updateActiveSpokenVerseDom(null);
    if (!silent) render();
  }

  function pauseTts() {
    if (appState.ttsStatus !== 'speaking') return;
    clearTtsTimer();
    if (appState.ttsAudioEl && !appState.ttsAudioEl.paused) {
      try {
        appState.ttsAudioEl.pause();
      } catch {}
      appState.ttsStatus = 'paused';
      appState.ttsLoadingStatus = '';
      render();
      return;
    }
    appState.ttsSessionToken += 1;
    releaseTtsAudio();
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }
    appState.ttsStatus = 'paused';
    appState.ttsLoadingStatus = '';
    render();
  }

  function resumeTts() {
    if (appState.ttsStatus !== 'paused' || appState.ttsQueue.length === 0) return;
    if (appState.ttsAudioEl && appState.ttsAudioEl.paused && appState.ttsAudioEl.src) {
      appState.ttsStatus = 'speaking';
      render();
      try {
        const playPromise = appState.ttsAudioEl.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            appState.ttsSessionToken += 1;
            releaseTtsAudio();
            void speakQueueSegment(appState.ttsSessionToken, false);
          });
        }
        return;
      } catch {}
    }
    appState.ttsSessionToken += 1;
    appState.ttsStatus = 'speaking';
    render();
    void speakQueueSegment(appState.ttsSessionToken, false);
  }

  function scrollToSpokenVerse(verseNum) {
    if (!verseNum || typeof document.querySelector !== 'function') return;
    const el = document.querySelector('.verse-row[data-verse="' + verseNum + '"]');
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({
        behavior: appState.preferences.reduceMotion ? 'auto' : 'smooth',
        block: 'center',
      });
    }
  }

  function scheduleNextQueueSegment(token, pauseAfterMs) {
    if (token !== appState.ttsSessionToken) return;
    appState.ttsCursor += 1;
    if (appState.ttsCursor >= appState.ttsQueue.length) {
      stopTts(false);
      return;
    }
    appState.ttsTimer = setTimeout(() => {
      appState.ttsTimer = null;
      void speakQueueSegment(token, false);
    }, pauseAfterMs);
  }

  function speakSegmentWithSystemVoice(token, seg, rankedVoice) {
    if (typeof window === 'undefined' || !window.speechSynthesis || typeof SpeechSynthesisUtterance !== 'function') {
      stopTts(false);
      showToast('Síntese de voz indisponível neste navegador.');
      return;
    }
    const rawVoice = rankedVoice ? appState.rawVoicesByURI.get(rankedVoice.voiceURI) : null;
    const rateComp = rankedVoice ? rankedVoice.rateCompensation : 0.97;

    const utter = new SpeechSynthesisUtterance(seg.spokenText);
    utter.lang = rankedVoice ? rankedVoice.lang : 'pt-BR';
    if (rawVoice) utter.voice = rawVoice;
    utter.rate = Math.min(1.45, Math.max(0.75, seg.rate * rateComp));
    // pitch = 1.0 estritamente para preservar naturalidade humana sem artefatos DSP
    utter.pitch = 1.0;

    utter.onend = () => {
      scheduleNextQueueSegment(token, seg.pauseAfterMs);
    };
    utter.onerror = () => {
      if (token !== appState.ttsSessionToken) return;
      stopTts(false);
    };
    window.speechSynthesis.speak(utter);
  }

  function triggerVitsPrefetch(voiceId, nextIdx) {
    if (nextIdx >= appState.ttsQueue.length) return;
    const nextSeg = appState.ttsQueue[nextIdx];
    if (!nextSeg) return;
    const key = voiceId + '|' + nextIdx + '|' + nextSeg.rate;
    if (vitsPrefetchMap.has(key)) return;
    if (vitsPrefetchMap.size >= 2) {
      const oldest = vitsPrefetchMap.keys().next().value;
      if (oldest !== undefined) vitsPrefetchMap.delete(oldest);
    }
    const p = synthesizeVitsSegmentWav(voiceId, nextSeg.spokenText, nextSeg.rate).catch(() => null);
    vitsPrefetchMap.set(key, p);
  }

  async function playAudioBlobForSegment(token, seg, wavBlob, onPlaybackStarted) {
    if (token !== appState.ttsSessionToken) return;
    if (typeof Audio !== 'function' || typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') {
      throw new Error('Reprodutor HTMLAudioElement indisponível.');
    }
    releaseTtsAudio();
    const url = URL.createObjectURL(wavBlob);
    const audio = new Audio(url);
    appState.ttsAudioEl = audio;
    appState.ttsAudioUrl = url;

    audio.onended = () => {
      releaseTtsAudio();
      scheduleNextQueueSegment(token, seg.pauseAfterMs);
    };
    audio.onerror = () => {
      if (token !== appState.ttsSessionToken) return;
      releaseTtsAudio();
      stopTts(false);
    };

    if (typeof onPlaybackStarted === 'function') onPlaybackStarted();
    await audio.play();
  }

  async function speakQueueSegment(token, forceFullRender) {
    if (token !== appState.ttsSessionToken) return;
    const seg = appState.ttsQueue[appState.ttsCursor];
    if (!seg) {
      stopTts(false);
      return;
    }

    appState.ttsCurrentVerse = seg.verse;
    if (forceFullRender) {
      render();
    } else {
      updateActiveSpokenVerseDom(seg.verse, formatCurrentSpeakingStatus(seg.verse));
    }
    if (seg.verse) scrollToSpokenVerse(seg.verse);

    const ranked = getSelectedRankedVoice();
    if (ranked && isBuiltinAiVoiceUri(ranked.voiceURI)) {
      const isVits = ranked.voiceURI.startsWith(AI_VITS_URI_PREFIX);
      const voiceId = isVits ? ranked.voiceURI.slice(AI_VITS_URI_PREFIX.length) : '';
      try {
        let wavBlob = null;
        if (isVits) {
          const cacheKey = voiceId + '|' + appState.ttsCursor + '|' + seg.rate;
          if (vitsPrefetchMap.has(cacheKey)) {
            wavBlob = await vitsPrefetchMap.get(cacheKey);
            vitsPrefetchMap.delete(cacheKey);
          }
          if (!wavBlob) {
            wavBlob = await synthesizeVitsSegmentWav(voiceId, seg.spokenText, seg.rate, (statusMsg) => {
              if (token !== appState.ttsSessionToken) return;
              appState.ttsLoadingStatus = statusMsg;
              updateActiveSpokenVerseDom(seg.verse, statusMsg);
            });
          }
        } else {
          appState.ttsLoadingStatus = 'Gerando áudio com IA Neural em nuvem…';
          updateActiveSpokenVerseDom(seg.verse, appState.ttsLoadingStatus);
          wavBlob = await synthesizeCloudAiSegment(seg.spokenText, seg.rate);
        }

        if (token !== appState.ttsSessionToken) return;
        appState.ttsLoadingStatus = '';
        updateActiveSpokenVerseDom(seg.verse, formatCurrentSpeakingStatus(seg.verse));
        await playAudioBlobForSegment(token, seg, wavBlob, () => {
          if (isVits) {
            triggerVitsPrefetch(voiceId, appState.ttsCursor + 1);
          }
        });
        return;
      } catch {
        if (token !== appState.ttsSessionToken) return;
        appState.ttsLoadingStatus = '';
        const fallbackVoice = getBestSystemFallbackVoice();
        if (fallbackVoice && typeof window !== 'undefined' && window.speechSynthesis) {
          showToast('Voz IA offline indisponível no momento; usando locutor do dispositivo.');
          updateActiveSpokenVerseDom(seg.verse, formatCurrentSpeakingStatus(seg.verse));
          speakSegmentWithSystemVoice(token, seg, fallbackVoice);
          return;
        }
        stopTts(false);
        showToast('Conecte-se à internet uma primeira vez para baixar a voz IA Neural offline.');
        return;
      }
    }

    speakSegmentWithSystemVoice(token, seg, ranked);
  }

  function startHumanizedChapterReading(startFromVerse) {
    if (!appState.chapterData || !appState.chapterData.isAvailableInInstalledPackage) {
      showToast('Capítulo indisponível para leitura em voz.');
      return;
    }
    refreshAvailableVoices();
    const selected = getSelectedRankedVoice();
    const canUseAi = Boolean(selected && isBuiltinAiVoiceUri(selected.voiceURI));
    const hasWebSpeech = typeof window !== 'undefined' && Boolean(window.speechSynthesis);
    if (!canUseAi && !hasWebSpeech) {
      showToast('Síntese de voz indisponível neste navegador.');
      return;
    }
    stopTts(true);

    const { book, chapter, verses } = appState.chapterData;
    const style = appState.preferences.voiceStyle || 'natural';
    const queue = buildHumanizedSpeechQueue(
      book,
      chapter,
      verses,
      appState.preferences.ttsRate || 1.0,
      style,
      startFromVerse || 1,
    );

    if (queue.length === 0) return;
    appState.ttsSessionToken += 1;
    appState.ttsQueue = queue;
    appState.ttsCursor = 0;
    appState.ttsStatus = 'speaking';
    void speakQueueSegment(appState.ttsSessionToken, true);
  }

  function stepTtsSegment(delta) {
    if (appState.ttsQueue.length === 0) return;
    const nextIdx = Math.min(appState.ttsQueue.length - 1, Math.max(0, appState.ttsCursor + delta));
    appState.ttsSessionToken += 1;
    clearTtsTimer();
    releaseTtsAudio();
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }
    appState.ttsCursor = nextIdx;
    appState.ttsStatus = 'speaking';
    appState.ttsLoadingStatus = '';
    void speakQueueSegment(appState.ttsSessionToken, true);
  }

  async function refreshRepoSnapshots() {
    const [prefs, completed, progress, bookmarks, notes, translation, availKeys] = await Promise.all([
      repo.getPreferences(),
      repo.getCompletedDays(),
      repo.getProgressSummary(),
      repo.listBookmarks(),
      repo.listNotes(),
      repo.getTranslationMetadata(),
      repo.getAvailableChapterKeys(),
    ]);
    appState.preferences = prefs;
    appState.completedRecords = completed;
    appState.completedDaySet = new Set(completed.map((c) => c.day));
    appState.progress = progress;
    appState.bookmarks = bookmarks;
    appState.notes = notes;
    appState.gamificationHub = buildGamificationHubData({
      progress,
      completedDateKeys: completed.map((c) => c.completedDateKey),
      todayDateKey: getLocalTodayDateKey(),
      bookmarksCount: bookmarks.length,
      notesCount: notes.length,
    });
    const bmTexts = new Map();
    const loadedChapters = new Map();
    const maxBmPreview = Math.min(bookmarks.length, 80);
    for (let i = 0; i < maxBmPreview; i += 1) {
      const bm = bookmarks[i];
      const chKey = bm.bookId + ':' + bm.chapter;
      try {
        let chRes = loadedChapters.get(chKey);
        if (!chRes) {
          chRes = await repo.getChapterContent(bm.bookId, bm.chapter);
          loadedChapters.set(chKey, chRes);
        }
        const vObj = chRes && chRes.verses ? chRes.verses.find((x) => x.verse === bm.verse) : null;
        if (vObj && vObj.text) {
          bmTexts.set(bm.id, vObj.text);
        }
      } catch {}
    }
    appState.bookmarkVerseTexts = bmTexts;
    appState.translation = translation;
    appState.availableKeys = new Set(availKeys);
    appState.chapterData = await repo.getChapterContent(
      appState.activeChapter.bookId,
      appState.activeChapter.chapter,
    );
    applyThemeToDocument();
  }

  function normalizeLookupText(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function parseDirectBibleReference(rawQuery) {
    const trimmed = String(rawQuery || '').trim();
    if (trimmed.length < 3 || trimmed.length > 60) return null;
    const rawClean = trimmed.toLowerCase().replace(/\./g, ' ').replace(/\s+/g, ' ').trim();
    const rawMatch = /^([1-3]?\s*[a-zà-ÿ]+(?:\s+[a-zà-ÿ]+)*)\s+(\d{1,3})(?:\s*[,:.]\s*(\d{1,3}))?$/i.exec(rawClean);
    if (!rawMatch) return null;
    const rawBookSpaced = rawMatch[1].trim();
    const rawBookCompact = rawBookSpaced.replace(/\s+/g, '');
    const bookQuerySpaced = normalizeLookupText(rawBookSpaced);
    const bookQuery = bookQuerySpaced.replace(/\s+/g, '');
    const chapterNum = Number(rawMatch[2]);
    const verseNum = rawMatch[3] ? Number(rawMatch[3]) : null;
    if (!Number.isInteger(chapterNum) || chapterNum < 1) return null;

    let matchedBook = null;
    // Passo 1: correspondência exata com acentuação preservada em id, abreviação ou nome (diferencia "Jo" de "Jó")
    for (const b of CATHOLIC_CANON_BOOKS) {
      const idExact = b.id.toLowerCase().replace(/\s+/g, '');
      const abbrExact = b.abbreviation.toLowerCase().replace(/\s+/g, '');
      const nameExact = b.name.toLowerCase().trim();
      if (
        rawBookCompact === idExact ||
        rawBookCompact === abbrExact ||
        rawBookSpaced === nameExact
      ) {
        matchedBook = b;
        break;
      }
    }
    // Passo 2: correspondência exata acento-insensível (ex.: "Joao", "Genesis", "Eclesiastico")
    if (!matchedBook) {
      for (const b of CATHOLIC_CANON_BOOKS) {
        const idNorm = normalizeLookupText(b.id).replace(/\s+/g, '');
        const abbrNorm = normalizeLookupText(b.abbreviation).replace(/\s+/g, '');
        const nameNorm = normalizeLookupText(b.name);
        const nameCompact = nameNorm.replace(/\s+/g, '');
        if (
          bookQuery === idNorm ||
          bookQuery === abbrNorm ||
          bookQuery === nameCompact ||
          bookQuerySpaced === nameNorm
        ) {
          matchedBook = b;
          break;
        }
      }
    }
    // Passo 3: prefixo de nome com >= 3 letras (ex.: "Tob 1", "Sab 2", "Mat 5")
    if (!matchedBook && bookQuery.length >= 3) {
      for (const b of CATHOLIC_CANON_BOOKS) {
        const nameNorm = normalizeLookupText(b.name);
        const nameCompact = nameNorm.replace(/\s+/g, '');
        if (nameCompact.startsWith(bookQuery) || nameNorm.startsWith(bookQuerySpaced)) {
          matchedBook = b;
          break;
        }
      }
    }
    if (!matchedBook || chapterNum > matchedBook.chapters) return null;
    return {
      book: matchedBook,
      chapter: chapterNum,
      verse: verseNum && verseNum >= 1 ? verseNum : null,
    };
  }

  function getOrderedDayChapters(dayNum) {
    if (!repo || !dayNum || dayNum < 1 || dayNum > 365) return [];
    const entry = repo.getDayPlan(dayNum);
    if (!entry || !Array.isArray(entry.blocks)) return [];
    const list = [];
    for (const block of entry.blocks) {
      const bookSpec = getBookById(block.bookId);
      for (const chNum of block.chapters) {
        const shortLabel =
          block.bookId === 'Sl'
            ? 'Sl ' + chNum
            : (block.abbreviation || block.bookId) + ' ' + chNum;
        const fullLabel =
          block.bookId === 'Sl'
            ? formatPsalmDisplayTitle(chNum)
            : (bookSpec ? bookSpec.name : block.bookName) + ' ' + chNum;
        list.push({
          bookId: block.bookId,
          chapter: chNum,
          section: block.section,
          key: formatChapterKey(block.bookId, chNum),
          shortLabel,
          fullLabel,
        });
      }
    }
    return list;
  }

  function markChapterVisited(bookId, chapter) {
    if (!bookId || !chapter) return;
    const key = formatChapterKey(bookId, chapter);
    if (!appState.readChapterKeys.has(key)) {
      appState.readChapterKeys.add(key);
      saveReadChapterKeys(appState.authUser, appState.readChapterKeys);
    }
  }

  function markAllDayChaptersVisited(dayNum) {
    const steps = getOrderedDayChapters(dayNum);
    let changed = false;
    for (const step of steps) {
      if (!appState.readChapterKeys.has(step.key)) {
        appState.readChapterKeys.add(step.key);
        changed = true;
      }
    }
    if (changed) {
      saveReadChapterKeys(appState.authUser, appState.readChapterKeys);
    }
  }

  function findNextPendingDay(afterDay) {
    for (let d = Math.max(1, afterDay + 1); d <= 365; d += 1) {
      if (!appState.completedDaySet.has(d)) return d;
    }
    for (let d = 1; d < Math.min(365, afterDay); d += 1) {
      if (!appState.completedDaySet.has(d)) return d;
    }
    return null;
  }

  function renderDayPlaylistChipsHtml(daySteps, activeBookId, activeChapter, isDayDone) {
    return (
      '<div class="chip-group" role="group" aria-label="Capítulos da leitura do dia">' +
      daySteps
        .map((step, idx) => {
          const isCurrent = step.bookId === activeBookId && step.chapter === activeChapter;
          const isVisited = isDayDone || appState.readChapterKeys.has(step.key);
          const cls =
            'day-step-chip' +
            (isCurrent ? ' active' : isVisited ? ' visited' : '');
          return (
            '<button type="button" class="' +
            cls +
            '" data-action="open-chapter" data-book="' +
            escapeHtml(step.bookId) +
            '" data-chapter="' +
            step.chapter +
            '" aria-current="' +
            (isCurrent ? 'step' : 'false') +
            '">' +
            (isVisited && !isCurrent ? ICONS.check + ' ' : '') +
            '<span>' +
            (idx + 1) +
            '. ' +
            escapeHtml(step.shortLabel) +
            '</span></button>'
          );
        })
        .join('') +
      '</div>'
    );
  }

  async function openChapter(bookId, chapter, switchToReader, focusVerseNum) {
    stopTts(true);
    if (appState.tab === 'reader' && appState.activeChapter) {
      markChapterVisited(appState.activeChapter.bookId, appState.activeChapter.chapter);
    }
    markChapterVisited(bookId, chapter);
    if (appState.gamificationModal && appState.gamificationModal.kind === 'welcome_streak') {
      appState.gamificationModal = null;
    }
    appState.activeChapter = { bookId, chapter };
    appState.selectedVerseNum = focusVerseNum && Number.isInteger(focusVerseNum) ? focusVerseNum : null;
    appState.chapterData = await repo.getChapterContent(bookId, chapter);
    if (switchToReader) {
      appState.tab = 'reader';
    }
    syncUrlHash(Boolean(switchToReader));
    render();
    if (focusVerseNum && typeof document.querySelector === 'function') {
      const targetRow = document.querySelector('.verse-row[data-verse="' + focusVerseNum + '"]');
      if (targetRow && typeof targetRow.scrollIntoView === 'function') {
        targetRow.scrollIntoView({
          behavior: appState.preferences.reduceMotion ? 'auto' : 'smooth',
          block: 'center',
        });
        return;
      }
    }
    if (typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: appState.preferences.reduceMotion ? 'auto' : 'smooth' });
    }
  }

  async function runSearch() {
    if (appState.searchQuery.trim().length < 2) {
      appState.searchHits = [];
      return;
    }
    appState.searchHits = await repo.searchVerses(appState.searchQuery, {
      section: appState.searchSection === 'all' ? undefined : appState.searchSection,
      limit: 60,
    });
  }

  function renderUserAvatarHtml(user) {
    if (user && isSafeGoogleAvatarUrl(user.picture)) {
      return (
        '<img class="avatar-img" src="' +
        escapeHtml(user.picture) +
        '" alt="' +
        escapeHtml(user.name) +
        '" referrerpolicy="no-referrer" />'
      );
    }
    const initials = user && user.name ? user.name.trim().slice(0, 1).toUpperCase() : 'G';
    return '<span class="avatar-fallback" aria-hidden="true">' + escapeHtml(initials) + '</span>';
  }

  function renderSidebarAccountHtml() {
    const user = appState.authUser;
    if (user) {
      const syncLabel =
        appState.cloudSyncStatus === 'synced'
          ? 'Sincronizado na nuvem'
          : appState.cloudSyncStatus === 'syncing'
            ? 'Sincronizando...'
            : 'Conta Google ativa';
      return (
        '<div class="account-rail-card">' +
        '<button type="button" class="account-user-btn" data-action="open-account-modal" aria-label="Gerenciar Conta Google">' +
        renderUserAvatarHtml(user) +
        '<div class="account-meta"><div class="account-name">' +
        escapeHtml(user.name) +
        '</div><div class="account-status">' +
        escapeHtml(user.email) +
        '</div></div></button>' +
        '<div class="row-between" style="padding:0 4px">' +
        '<span class="sync-pill ' +
        (appState.cloudSyncStatus === 'synced' ? '' : 'local') +
        '">' +
        ICONS.shield +
        ' ' +
        escapeHtml(syncLabel) +
        '</span>' +
        '<button type="button" data-action="open-account-modal" style="background:none;border:none;color:var(--accent);font-size:12px;font-weight:700;cursor:pointer;padding:4px">Conta</button>' +
        '</div></div>'
      );
    }
    return (
      '<div class="account-rail-card">' +
      '<div class="muted" style="font-size:12px;padding:0 2px">Salve sua jornada bíblica e notas pessoais na sua Conta Google.</div>' +
      '<button type="button" class="google-btn" data-action="open-account-modal">' +
      GOOGLE_G_SVG +
      '<span>Entrar com Google</span></button></div>'
    );
  }

  function renderMobileMastheadHtml() {
    const user = appState.authUser;
    const p = appState.progress;
    const streakDays = p ? p.streak.currentStreak : 0;
    const activeToday = Boolean(p && p.streak.isActiveToday);
    const themeIcon =
      appState.preferences.theme === 'amoled'
        ? ICONS.moonSm
        : appState.preferences.theme === 'sepia'
          ? ICONS.sepiaSm
          : ICONS.sunSm;
    return (
      '<header class="mobile-masthead">' +
      '<div class="mobile-masthead-brand">' +
      '<span class="brand-crest">' +
      CROSS_CREST_SVG +
      '</span>' +
      '<div style="min-width:0"><div class="mobile-masthead-title">Lectio 365</div>' +
      '<div class="mobile-masthead-org">' +
      escapeHtml(ORGANIZATION_NAME) +
      '</div></div></div>' +
      '<div class="mobile-masthead-actions">' +
      '<button type="button" class="streak-pill-btn ' +
      (activeToday ? 'active-today' : '') +
      '" data-action="open-streak-modal" aria-label="Ver ofensiva diária (' +
      streakDays +
      ' dias)">' +
      ICONS.flame +
      '<span>' +
      streakDays +
      'd</span></button>' +
      '<button type="button" class="btn btn-icon" data-action="cycle-theme" aria-label="Alternar tema editorial" style="border-radius:999px">' +
      themeIcon +
      '</button>' +
      (user
        ? '<button type="button" class="btn" data-action="open-account-modal" aria-label="Minha Conta Google" style="padding:4px 10px 4px 4px;border-radius:999px;gap:6px">' +
          renderUserAvatarHtml(user) +
          '<span style="font-size:12px;max-width:76px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' +
          escapeHtml(user.givenName) +
          '</span></button>'
        : '<button type="button" class="google-btn google-btn-compact" data-action="open-account-modal">' +
          GOOGLE_G_SVG +
          '<span>Entrar</span></button>') +
      '</div></header>'
    );
  }

  function renderProgressCardHtml(compact) {
    const p = appState.progress;
    if (!p) return '';
    const sectionsHtml = compact
      ? ''
      : '<div style="margin-top:6px"><div class="kicker" style="margin-bottom:8px">Cobertura por Seção Canônica (73 Livros)</div><div class="sections-grid">' +
        p.sections
          .map(
            (s) =>
              '<div><div class="row-between" style="font-size:13px;margin-bottom:4px"><strong>' +
              escapeHtml(s.label) +
              '</strong><span class="muted">' +
              s.completedChapters +
              '/' +
              s.totalChapters +
              ' (' +
              s.percentage.toFixed(1) +
              '%)</span></div><div class="progress-track"><div class="progress-fill ' +
              (s.percentage >= 100 ? 'done' : '') +
              '" style="width:' +
              Math.min(100, s.percentage) +
              '%"></div></div></div>',
          )
          .join('') +
        '</div></div>';

    return (
      '<section class="card" aria-label="Resumo de progresso e sequência">' +
      '<div class="metrics-grid">' +
      '<div><div class="kicker">Sequência Atual</div><div class="metric-val">' +
      p.streak.currentStreak +
      ' <span style="font-size:15px;color:var(--ink);font-family:inherit">' +
      (p.streak.currentStreak === 1 ? 'dia' : 'dias') +
      '</span></div><div class="muted">Recorde: ' +
      p.streak.longestStreak +
      ' · Tolerância: ' +
      p.streak.graceDaysConfigured +
      'd</div></div>' +
      '<div><div class="kicker">Progresso Anual</div><div class="metric-val" style="color:var(--ink)">' +
      p.percentageDays.toFixed(1) +
      '%</div><div class="muted">' +
      p.completedDays +
      '/365 dias · ' +
      p.completedChapters +
      '/' +
      p.totalChapters +
      ' cap.</div></div>' +
      '</div>' +
      '<div class="progress-track"><div class="progress-fill" style="width:' +
      Math.min(100, p.percentageChapters) +
      '%"></div></div>' +
      sectionsHtml +
      '</section>'
    );
  }

  function renderPrayerCardHtml(moment, expanded, toggleAction) {
    const prayer = getPrayerByMoment(moment);
    return (
      '<section class="card card-elevated" style="padding:14px 18px">' +
      '<button type="button" class="row-between" data-action="' +
      toggleAction +
      '" aria-expanded="' +
      String(expanded) +
      '" style="background:none;border:none;width:100%;cursor:pointer;text-align:left;min-height:44px;padding:0">' +
      '<div><div class="kicker">Apoio Litúrgico</div><div style="font-weight:700;font-size:16px">' +
      escapeHtml(prayer.title) +
      '</div><div class="muted">' +
      escapeHtml(prayer.subtitle) +
      '</div></div>' +
      '<span style="font-size:22px;font-weight:800;color:var(--accent)">' +
      (expanded ? '−' : '+') +
      '</span></button>' +
      (expanded
        ? '<div style="border-top:1px solid var(--border);padding-top:12px"><p class="prayer-text">' +
          escapeHtml(prayer.text) +
          '</p><div class="muted" style="text-align:right;margin-top:8px">— ' +
          escapeHtml(prayer.attribution) +
          '</div></div>'
        : '') +
      '</section>'
    );
  }

  function renderTypographyPanelHtml(showPreview) {
    const prefs = appState.preferences;
    const metrics = computeReaderTypographyMetrics(prefs.fontScale, prefs.lineSpacing);
    const themes = ['parchment', 'sepia', 'amoled'];
    const spacings = ['compact', 'editorial', 'relaxed'];
    const stepIdx = Math.max(
      0,
      FONT_SCALE_STEPS.findIndex((s) => Math.abs(s - prefs.fontScale) < 0.03),
    );

    return (
      '<section class="card">' +
      '<div class="card-header-inline"><span class="card-header-icon">' +
      ICONS.type +
      '</span><h2 class="card-title">Tipografia & Conforto Visual</h2></div>' +
      '<div class="muted">Tema Editorial</div>' +
      '<div class="theme-swatch-grid">' +
      themes
        .map((id) => {
          const pal = EDITORIAL_THEMES[id];
          const active = prefs.theme === id;
          return (
            '<button type="button" class="theme-swatch-card" data-action="set-theme" data-val="' +
            id +
            '" aria-pressed="' +
            String(active) +
            '" style="background:' +
            pal.background +
            ';color:' +
            pal.ink +
            ';border:' +
            (active ? '2px solid ' + pal.accent : '1px solid ' + pal.border) +
            '">' +
            '<span class="theme-swatch-sample" style="color:' +
            pal.accent +
            '">Aa</span>' +
            '<span class="theme-swatch-label">' +
            escapeHtml(pal.label) +
            '</span></button>'
          );
        })
        .join('') +
      '</div>' +
      '<div class="row-between" style="margin-top:4px">' +
      '<span class="muted">Escala de fonte (' +
      Math.round(prefs.fontScale * 100) +
      '% · ' +
      metrics.fontSize.toFixed(0) +
      'px)</span>' +
      '<div class="row">' +
      '<button type="button" class="btn" data-action="font-dec" ' +
      (stepIdx <= 0 ? 'disabled' : '') +
      ' aria-label="Diminuir fonte">A−</button>' +
      '<button type="button" class="btn" data-action="font-inc" ' +
      (stepIdx >= FONT_SCALE_STEPS.length - 1 ? 'disabled' : '') +
      ' aria-label="Aumentar fonte">A+</button>' +
      '</div></div>' +
      '<div class="muted">Espaçamento de linha</div>' +
      '<div class="segmented segmented-compact">' +
      spacings
        .map((sp) => {
          const active = prefs.lineSpacing === sp;
          return (
            '<button type="button" class="btn ' +
            (active ? 'btn-primary' : '') +
            '" data-action="set-spacing" data-val="' +
            sp +
            '" aria-pressed="' +
            String(active) +
            '">' +
            escapeHtml(LINE_SPACING_LABELS[sp]) +
            '</button>'
          );
        })
        .join('') +
      '</div>' +
      '<div class="toggle-row">' +
      '<div><strong>Numeração de versículos</strong><div class="muted">Desative para prosa contínua com capitular iluminada</div></div>' +
      '<button type="button" class="toggle-pill" data-action="toggle-pref" data-key="showVerseNumbers" aria-pressed="' +
      String(prefs.showVerseNumbers) +
      '">' +
      (prefs.showVerseNumbers ? ICONS.check + ' Ativa' : 'Oculta') +
      '</button></div>' +
      '<div class="toggle-row">' +
      '<div><strong>Visão de leitura limpa</strong><div class="muted">Oculta barra lateral e metadados no leitor</div></div>' +
      '<button type="button" class="toggle-pill" data-action="toggle-pref" data-key="cleanReadingMode" aria-pressed="' +
      String(prefs.cleanReadingMode) +
      '">' +
      (prefs.cleanReadingMode ? ICONS.check + ' Ativa' : 'Padrão') +
      '</button></div>' +
      (showPreview
        ? '<div style="background:var(--bg);border:1px solid var(--border);border-radius:13px;padding:16px;margin-top:4px">' +
          '<div class="kicker" style="margin-bottom:6px">Prévia Editorial (João 1,1 · Pe. Matos Soares)</div>' +
          '<div style="font-family:Palatino Linotype,Georgia,serif;font-size:' +
          metrics.fontSize +
          'px;line-height:' +
          metrics.lineHeight +
          'px">' +
          (prefs.showVerseNumbers ? '<span class="verse-num">1</span>' : '') +
          'No princípio existia o Verbo, e o Verbo estava junto de Deus, e o Verbo era Deus.</div></div>'
        : '') +
      '</section>'
    );
  }

  function renderVoiceStudioHtml(displayTitle, isAvailable) {
    const prefs = appState.preferences;
    const style = prefs.voiceStyle || 'natural';
    const selectedVoice = getSelectedRankedVoice();
    const isSpeaking = appState.ttsStatus === 'speaking';
    const isPaused = appState.ttsStatus === 'paused';

    const voiceOptionsHtml =
      appState.rankedVoices.length > 0
        ? appState.rankedVoices
            .map(
              (v) =>
                '<option value="' +
                escapeHtml(v.voiceURI) +
                '" ' +
                (selectedVoice && selectedVoice.voiceURI === v.voiceURI ? 'selected' : '') +
                '>' +
                escapeHtml(isBuiltinAiVoiceUri(v.voiceURI) ? v.name : v.name + ' [' + v.tierLabel + ']') +
                '</option>',
            )
            .join('')
        : '<option value="">Voz padrão do navegador (pt-BR)</option>';

    const styleSubtitles = {
      contemplative: 'Pausas meditativas',
      natural: 'Cadência humana',
      study: 'Ritmo ágil',
    };

    return (
      '<div class="voice-studio">' +
      '<div class="row-between">' +
      '<div style="min-width:0"><div class="row" style="gap:8px"><span class="kicker" style="display:inline-flex;align-items:center;gap:5px">' +
      ICONS.volume +
      ' Leitura em Voz Humanizada</span>' +
      (selectedVoice
        ? '<span class="voice-badge ' +
          (selectedVoice.tier === 'neural' ? 'neural' : '') +
          '">' +
          escapeHtml(selectedVoice.tierLabel) +
          '</span>'
        : '') +
      '</div><div id="voice-studio-status" class="muted">' +
      (appState.ttsLoadingStatus
        ? escapeHtml(appState.ttsLoadingStatus)
        : isSpeaking
          ? 'Narrando ' +
            escapeHtml(displayTitle) +
            (appState.ttsCurrentVerse ? ' · versículo ' + appState.ttsCurrentVerse : ' · introdução')
          : isPaused
            ? 'Pausado em ' +
              escapeHtml(displayTitle) +
              (appState.ttsCurrentVerse ? ' · versículo ' + appState.ttsCurrentVerse : '')
            : escapeHtml(VOICE_STYLE_DESCRIPTIONS[style])) +
      '</div></div>' +
      '<div class="row">' +
      (isSpeaking
        ? '<button type="button" class="btn btn-icon" data-action="tts-prev" aria-label="Trecho anterior">' +
          ICONS.skipPrev +
          '</button>' +
          '<button type="button" class="btn" data-action="tts-pause">' +
          ICONS.pause +
          ' Pausar</button>' +
          '<button type="button" class="btn btn-icon" data-action="tts-next" aria-label="Próximo trecho">' +
          ICONS.skipNext +
          '</button>' +
          '<button type="button" class="btn btn-danger-solid" data-action="tts-stop">' +
          ICONS.stop +
          ' Parar</button>'
        : isPaused
          ? '<button type="button" class="btn btn-primary" data-action="tts-resume">' +
            ICONS.play +
            ' Continuar</button>' +
            '<button type="button" class="btn btn-danger" data-action="tts-stop">' +
            ICONS.stop +
            ' Parar</button>'
          : '<button type="button" class="btn btn-primary" data-action="tts-play" ' +
            (!isAvailable ? 'disabled' : '') +
            '>' +
            ICONS.play +
            ' Ouvir capítulo</button>') +
      '</div></div>' +
      '<div class="voice-studio-field">' +
      '<label class="voice-studio-label" for="voice-select">Locutor em Português</label>' +
      '<select id="voice-select" class="select" aria-label="Selecionar locutor em português">' +
      voiceOptionsHtml +
      '</select></div>' +
      '<div class="voice-studio-field">' +
      '<div class="voice-studio-label">Estilo de Leitura em Voz</div>' +
      '<div class="voice-style-grid" role="group" aria-label="Estilo de leitura em voz">' +
      VOICE_STYLE_ORDER.map((st) => {
        const active = style === st;
        return (
          '<button type="button" class="voice-style-btn ' +
          (active ? 'active' : '') +
          '" data-action="set-voice-style" data-val="' +
          st +
          '" aria-pressed="' +
          String(active) +
          '"><span class="voice-style-btn-title">' +
          escapeHtml(VOICE_STYLE_LABELS[st]) +
          '</span><span class="voice-style-btn-sub">' +
          escapeHtml(styleSubtitles[st] || '') +
          '</span></button>'
        );
      }).join('') +
      '</div></div></div>'
    );
  }

  function renderTodayView() {
    const entry = repo.getDayPlan(appState.activeDay);
    const done = appState.completedDaySet.has(appState.activeDay);
    const dayNote = appState.notes.find((n) => n.targetType === 'day' && n.day === appState.activeDay) || null;
    const p = appState.progress;
    const pct = p ? Math.min(100, Math.max(0, p.percentageDays)) : 0;
    const radius = 26;
    const circumference = 2 * Math.PI * radius;
    const dashOffset = circumference * (1 - pct / 100);
    const firstBlock = entry.blocks[0];
    const hub = appState.gamificationHub;
    const daySteps = getOrderedDayChapters(appState.activeDay);
    const visitedDayStepsCount = done
      ? daySteps.length
      : daySteps.filter((s) => appState.readChapterKeys.has(s.key)).length;
    const monthIdxForDay = MONTH_BUCKETS.findIndex(
      (m) => appState.activeDay >= m.startDay && appState.activeDay <= m.endDay,
    );
    const currentMonthLabel =
      monthIdxForDay >= 0 ? 'Mês ' + (monthIdxForDay + 1) + ' de 12' : 'Jornada Anual';
    const greeting = appState.authUser
      ? 'Paz e Bem, ' + appState.authUser.givenName + '!'
      : 'Paz e Bem · Jornada Anual da Palavra';

    const blocksHtml = entry.blocks
      .map((block) => {
        const book = getBookById(block.bookId);
        const refLabel = formatReadingBlockReference(block);
        const displayBook =
          block.bookId === 'Sl' && block.startChapter === block.endChapter
            ? formatPsalmDisplayTitle(block.startChapter)
            : block.bookName + ' (' + refLabel + ')';
        const blockRead =
          done ||
          block.chapters.every((chNum) =>
            appState.readChapterKeys.has(formatChapterKey(block.bookId, chNum)),
          );

        return (
          '<article class="reading-item" data-section="' +
          escapeHtml(block.section) +
          '">' +
          '<div style="min-width:0">' +
          '<div class="row" style="gap:6px;margin-bottom:5px">' +
          '<span class="pill">' +
          escapeHtml(SECTION_LABELS[block.section]) +
          '</span>' +
          (book && book.isDeuterocanonical
            ? '<span class="pill pill-deut">Deuterocanônico</span>'
            : '') +
          (blockRead ? '<span class="pill pill-read">✓ Lido</span>' : '') +
          '</div>' +
          '<div style="font-weight:700;font-size:16px">' +
          escapeHtml(displayBook) +
          '</div>' +
          '<div class="muted">~' +
          block.estimatedMinutes +
          ' min · Pe. Matos Soares (Revisado Integral)</div></div>' +
          '<button type="button" class="btn ' +
          (blockRead ? '' : 'btn-primary') +
          '" data-action="open-chapter" data-book="' +
          block.bookId +
          '" data-chapter="' +
          block.startChapter +
          '">' +
          (blockRead ? 'Reler →' : 'Ler →') +
          '</button></article>'
        );
      })
      .join('');

    const unlockedShowcase = hub ? hub.badges.filter((b) => b.unlocked) : [];
    const todayBadgesShowcaseHtml = hub
      ? '<section class="card card-elevated" aria-label="Vitrine de insígnias e conquistas">' +
        '<div class="row-between">' +
        '<div class="card-header-inline"><span class="card-header-icon">' +
        ICONS.trophy +
        '</span><div><div class="kicker">Conquistas na Palavra</div><h2 class="card-title">Insígnias & Ofensiva (' +
        hub.unlockedCount +
        '/' +
        hub.totalBadges +
        ')</h2></div></div>' +
        '<span class="xp-badge-pill">' +
        hub.levelInfo.totalXp +
        ' XP</span></div>' +
        '<div class="row-between" style="font-size:13px"><strong>Nível ' +
        hub.levelInfo.level +
        ' · ' +
        escapeHtml(hub.levelInfo.title) +
        '</strong><span class="muted">' +
        hub.levelInfo.levelProgressPct +
        '%</span></div>' +
        '<div class="progress-track"><div class="progress-fill" style="width:' +
        hub.levelInfo.levelProgressPct +
        '%"></div></div>' +
        renderFlameStripCompactHtml(hub.flameStrip) +
        (unlockedShowcase.length > 0
          ? '<div class="today-showcase-medallions">' +
            unlockedShowcase
              .slice(0, 4)
              .map(
                (b) =>
                  '<span class="medallion-chip"><span class="medallion-chip-icon">' +
                  getAchievementIconSvg(b.icon) +
                  '</span><span>' +
                  escapeHtml(b.title) +
                  '</span></span>',
              )
              .join('') +
            (unlockedShowcase.length > 4
              ? '<span class="pill">+' + (unlockedShowcase.length - 4) + ' mais</span>'
              : '') +
            '</div>'
          : hub.nextBadgeToUnlock
            ? '<div class="muted">Próxima insígnia: <strong>' +
              escapeHtml(hub.nextBadgeToUnlock.title) +
              '</strong> — ' +
              escapeHtml(hub.nextBadgeToUnlock.description) +
              '</div>'
            : '') +
        '<div class="reader-step-grid">' +
        '<button type="button" class="btn btn-primary" data-action="open-badges-page">' +
        ICONS.trophy +
        ' Galeria (' +
        hub.unlockedCount +
        '/' +
        hub.totalBadges +
        ')</button>' +
        '<button type="button" class="btn" data-action="open-streak-modal">' +
        ICONS.flame +
        ' Central de Ofensiva</button>' +
        '</div></section>'
      : '';

    return (
      '<section class="today-hero" aria-label="Santuário de leitura do dia">' +
      HERO_WATERMARK_SVG +
      '<div class="hero-top-grid">' +
      '<div class="hero-copy">' +
      '<div class="kicker">' +
      escapeHtml(ORGANIZATION_NAME) +
      ' · Bíblia Católica em 1 Ano · ' +
      escapeHtml(currentMonthLabel) +
      '</div>' +
      '<div class="hero-greeting">' +
      escapeHtml(greeting) +
      '</div>' +
      '<h1 class="page-title">Dia ' +
      appState.activeDay +
      ' de 365</h1>' +
      '<p class="page-sub">' +
      entry.totalChapters +
      ' capítulos · ~' +
      entry.estimatedMinutes +
      ' min de leitura · ' +
      escapeHtml(entry.title.replace(/^Dia \d+ · /, '')) +
      '</p>' +
      (hub
        ? '<div class="hero-pills-row">' +
          '<button type="button" class="hero-interactive-pill gold" data-action="open-streak-modal">' +
          ICONS.flame +
          '<span>' +
          (p ? p.streak.currentStreak : 0) +
          (p && p.streak.currentStreak === 1 ? ' dia de ofensiva' : ' dias de ofensiva') +
          '</span></button>' +
          '<button type="button" class="hero-interactive-pill emerald" data-action="open-streak-modal">' +
          ICONS.sparkles +
          '<span>Nível ' +
          hub.levelInfo.level +
          ' · ' +
          escapeHtml(hub.levelInfo.title) +
          ' · ' +
          hub.levelInfo.totalXp +
          ' XP</span></button>' +
          '<button type="button" class="hero-interactive-pill" data-action="open-badges-page">' +
          ICONS.trophy +
          '<span>' +
          hub.unlockedCount +
          '/' +
          hub.totalBadges +
          ' insígnias</span></button>' +
          '</div>'
        : '') +
      (firstBlock
        ? '<div class="row" style="margin-top:8px">' +
          '<button type="button" class="btn btn-primary" data-action="start-day-reading" data-day="' +
          appState.activeDay +
          '">' +
          ICONS.bookOpen +
          (visitedDayStepsCount > 0 && visitedDayStepsCount < daySteps.length
            ? ' Continuar leitura (' + visitedDayStepsCount + '/' + daySteps.length + ')'
            : ' Abrir leitura de hoje') +
          '</button>' +
          (!appState.authUser
            ? '<button type="button" class="google-btn google-btn-compact" data-action="open-account-modal">' +
              GOOGLE_G_SVG +
              '<span>Salvar com Google</span></button>'
            : '') +
          '</div>'
        : '') +
      '</div>' +
      '<div class="hero-ring-wrap">' +
      '<svg class="progress-ring-svg" viewBox="0 0 64 64" aria-hidden="true">' +
      '<circle class="progress-ring-bg" cx="32" cy="32" r="' +
      radius +
      '"/>' +
      '<circle class="progress-ring-fg" cx="32" cy="32" r="' +
      radius +
      '" stroke-dasharray="' +
      circumference.toFixed(2) +
      '" stroke-dashoffset="' +
      dashOffset.toFixed(2) +
      '"/>' +
      '</svg>' +
      '<div><div class="kicker">Jornada</div><div style="font-size:23px;font-weight:800;line-height:1.1;font-variant-numeric:tabular-nums">' +
      pct.toFixed(1) +
      '%</div><div class="muted">' +
      (p ? p.completedDays : 0) +
      '/365 dias · ' +
      (p ? p.streak.currentStreak : 0) +
      'd seq.</div></div></div>' +
      '</div>' +
      '<div class="hero-day-controls">' +
      '<button type="button" class="btn" data-action="day-prev" ' +
      (appState.activeDay <= 1 ? 'disabled' : '') +
      '>← Anterior</button>' +
      '<input type="number" class="input" id="day-jump-input" min="1" max="365" value="' +
      appState.activeDay +
      '" aria-label="Selecionar dia do plano (1 a 365)" style="width:90px;text-align:center;font-weight:700" />' +
      '<button type="button" class="btn" data-action="day-next-pending" style="flex:1;min-width:160px">Ir para próximo pendente</button>' +
      '<button type="button" class="btn" data-action="day-next" ' +
      (appState.activeDay >= 365 ? 'disabled' : '') +
      '>Próximo →</button>' +
      '</div></section>' +
      '<nav class="lectio-steps-strip" aria-label="Passos da Lectio Divina de hoje">' +
      '<button type="button" class="lectio-step-pill ' +
      (appState.prayerBeforeOpen ? 'done' : '') +
      '" data-action="toggle-prayer-before"><span class="lectio-step-num">1</span><span>Oração Inicial</span></button>' +
      '<button type="button" class="lectio-step-pill ' +
      (visitedDayStepsCount >= daySteps.length && daySteps.length > 0 ? 'done' : '') +
      '" data-action="start-day-reading" data-day="' +
      appState.activeDay +
      '"><span class="lectio-step-num">2</span><span>Escrituras (' +
      visitedDayStepsCount +
      '/' +
      daySteps.length +
      ')</span></button>' +
      '<button type="button" class="lectio-step-pill ' +
      (dayNote ? 'done' : '') +
      '" data-action="open-day-note"><span class="lectio-step-num">3</span><span>Reflexão</span></button>' +
      '<button type="button" class="lectio-step-pill ' +
      (done ? 'done' : '') +
      '" data-action="toggle-day-complete" data-day="' +
      appState.activeDay +
      '"><span class="lectio-step-num">' +
      (done ? '✓' : '4') +
      '</span><span>' +
      (done ? 'Dia Concluído' : 'Concluir (+25 XP)') +
      '</span></button>' +
      '</nav>' +
      '<div class="today-columns">' +
      '<div class="today-col">' +
      (appState.preferences.showLiturgicalPrayers
        ? renderPrayerCardHtml('before_reading', appState.prayerBeforeOpen, 'toggle-prayer-before')
        : '') +
      '<section class="card"><div class="row-between"><h2 class="card-title">Leituras do Dia</h2><span class="pill">73 Livros Católicos</span></div>' +
      blocksHtml +
      '<button type="button" class="btn btn-full ' +
      (done ? 'btn-success' : 'btn-primary') +
      '" data-action="toggle-day-complete" data-day="' +
      appState.activeDay +
      '" aria-pressed="' +
      String(done) +
      '">' +
      (done
        ? ICONS.check + ' Dia ' + appState.activeDay + ' concluído'
        : 'Marcar Dia ' + appState.activeDay + ' como concluído (+25 XP)') +
      '</button></section>' +
      (appState.preferences.showLiturgicalPrayers
        ? renderPrayerCardHtml('after_reading', appState.prayerAfterOpen, 'toggle-prayer-after')
        : '') +
      '</div>' +
      '<div class="today-col">' +
      todayBadgesShowcaseHtml +
      '<section class="card card-elevated"><div class="row-between"><h2 class="card-title">Reflexão do Dia ' +
      appState.activeDay +
      '</h2><button type="button" class="btn" data-action="open-day-note">' +
      ICONS.pen +
      ' ' +
      (dayNote ? 'Editar nota' : 'Escrever nota') +
      '</button></div><p class="' +
      (dayNote ? '' : 'muted') +
      '" style="margin:0;white-space:pre-wrap">' +
      escapeHtml(
        dayNote
          ? dayNote.content
          : 'Registre aqui os frutos da sua meditação bíblica de hoje. Suas anotações ficam salvas na sua conta.',
      ) +
      '</p></section>' +
      renderProgressCardHtml(false) +
      '</div></div>'
    );
  }

  function renderPlanView() {
    const bucket = MONTH_BUCKETS[appState.selectedMonthIdx] || MONTH_BUCKETS[0];
    const p = appState.progress;
    const hub = appState.gamificationHub;
    const daysWithNotesSet = new Set(
      appState.notes.filter((n) => n.targetType === 'day' && n.day).map((n) => n.day),
    );
    const filtered = appState.plan.filter((entry) => {
      if (entry.day < bucket.startDay || entry.day > bucket.endDay) return false;
      const done = appState.completedDaySet.has(entry.day);
      if (appState.planStatusFilter === 'completed' && !done) return false;
      if (appState.planStatusFilter === 'pending' && done) return false;
      if (appState.planStatusFilter === 'with_notes' && !daysWithNotesSet.has(entry.day)) return false;
      if (
        appState.planSectionFilter !== 'all' &&
        !entry.blocks.some((b) => b.section === appState.planSectionFilter)
      ) {
        return false;
      }
      return true;
    });

    const isListMode = appState.planViewMode === 'list';
    const daysHtml =
      filtered.length === 0
        ? '<div class="card" style="text-align:center"><h3 class="card-title">Nenhum dia encontrado neste filtro</h3><p class="muted">Ajuste o filtro ou escolha outro mês do plano anual.</p><div class="row" style="justify-content:center"><button type="button" class="btn btn-primary" data-action="clear-plan-filters">Limpar filtros</button></div></div>'
        : '<div class="' +
          (isListMode ? 'day-list' : 'day-grid') +
          '">' +
          filtered
            .map((entry) => {
              const done = appState.completedDaySet.has(entry.day);
              const isCur = entry.day === appState.activeDay;
              const hasNote = daysWithNotesSet.has(entry.day);
              const refs = entry.blocks.map((b) => formatReadingBlockReference(b)).join(' · ');
              return (
                '<div class="' +
                (isListMode ? 'day-list-row ' : 'day-card ') +
                (isCur ? 'current ' : '') +
                (done ? 'completed-day' : '') +
                '">' +
                '<button type="button" data-action="select-day" data-day="' +
                entry.day +
                '" style="flex:1;background:none;border:none;text-align:left;cursor:pointer;min-height:44px;padding:0;min-width:0">' +
                '<div class="row" style="gap:6px"><span class="kicker">Dia ' +
                entry.day +
                '</span>' +
                (hasNote ? '<span class="pill" style="padding:1px 7px;font-size:10px">✎ Nota</span>' : '') +
                '</div><div style="font-weight:700;font-size:15px">' +
                escapeHtml(refs) +
                '</div><div class="muted">' +
                entry.totalChapters +
                ' cap. · ~' +
                entry.estimatedMinutes +
                ' min</div></button>' +
                '<button type="button" class="btn btn-icon ' +
                (done ? 'btn-success' : '') +
                '" data-action="toggle-day-complete" data-day="' +
                entry.day +
                '" aria-label="' +
                (done ? 'Desmarcar dia ' + entry.day : 'Concluir dia ' + entry.day) +
                '">' +
                (done ? ICONS.check : '○') +
                '</button></div>'
              );
            })
            .join('') +
          '</div>';

    const planKpisHtml =
      p && hub
        ? '<div class="plan-kpi-grid">' +
          '<div class="plan-kpi-card"><div class="kicker">Dias Concluídos</div><div class="metric-val">' +
          p.completedDays +
          '<span style="font-size:15px;color:var(--muted-ink)">/365</span></div><div class="muted">' +
          p.percentageDays.toFixed(1) +
          '% da jornada anual</div></div>' +
          '<div class="plan-kpi-card"><div class="kicker">Capítulos Lidos</div><div class="metric-val" style="color:var(--ink)">' +
          p.completedChapters +
          '<span style="font-size:15px;color:var(--muted-ink)">/' +
          p.totalChapters +
          '</span></div><div class="muted">73 livros · Cânon Católico</div></div>' +
          '<div class="plan-kpi-card"><div class="kicker">Ofensiva & Nível</div><div class="metric-val">' +
          p.streak.currentStreak +
          'd</div><div class="muted">Nível ' +
          hub.levelInfo.level +
          ' · ' +
          hub.levelInfo.totalXp +
          ' XP</div></div>' +
          '<div class="plan-kpi-card"><div class="kicker">Insígnias</div><div class="metric-val" style="color:var(--success)">' +
          hub.unlockedCount +
          '/' +
          hub.totalBadges +
          '</div><button type="button" class="btn" data-action="open-badges-page" style="margin-top:4px;padding:6px 10px;font-size:12px">' +
          ICONS.trophy +
          ' Abrir Galeria →</button></div>' +
          '</div>'
        : '';

    return (
      '<header class="page-header"><div class="kicker">' +
      escapeHtml(ORGANIZATION_NAME) +
      ' · Plano Anual Verificado (100% de Cobertura)</div>' +
      '<h1 class="page-title">Calendário 365 Dias</h1>' +
      '<p class="page-sub">73 livros católicos · 1.334 capítulos integrais (Pe. Matos Soares revisado) · 0 duplicatas · 0 lacunas</p></header>' +
      planKpisHtml +
      renderProgressCardHtml(false) +
      '<section class="card card-elevated filter-panel" aria-label="Filtros do plano anual">' +
      '<div class="filter-group">' +
      '<div class="filter-label">Meses da Jornada (365 Dias)</div>' +
      '<div class="month-grid" role="tablist" aria-label="Meses do plano">' +
      MONTH_BUCKETS.map((m) => {
        let doneInMonth = 0;
        for (let d = m.startDay; d <= m.endDay; d += 1) {
          if (appState.completedDaySet.has(d)) doneInMonth += 1;
        }
        const span = m.endDay - m.startDay + 1;
        const pctMonth = Math.round((doneInMonth / span) * 100);
        return (
          '<button type="button" class="month-btn" role="tab" aria-selected="' +
          String(m.index === appState.selectedMonthIdx) +
          '" data-action="set-month" data-val="' +
          m.index +
          '">' +
          '<span class="month-btn-top"><span class="month-btn-label">' +
          m.label +
          '</span><span class="month-btn-count">' +
          doneInMonth +
          '/' +
          span +
          '</span></span>' +
          '<span class="month-btn-bar" aria-hidden="true"><span class="month-btn-fill" style="width:' +
          pctMonth +
          '%"></span></span>' +
          '</button>'
        );
      }).join('') +
      '</div></div>' +
      '<div class="filter-divider" aria-hidden="true"></div>' +
      '<div class="row-between">' +
      '<div class="filter-group" style="flex:1;min-width:220px">' +
      '<div class="filter-label">Situação das Leituras</div>' +
      '<div class="segmented segmented-compact">' +
      [
        ['all', 'Todos'],
        ['pending', 'Pendentes'],
        ['completed', 'Concluídos'],
        ['with_notes', 'Com nota'],
      ]
        .map(
          ([id, label]) =>
            '<button type="button" class="btn ' +
            (appState.planStatusFilter === id ? 'btn-primary' : '') +
            '" data-action="set-plan-status" data-val="' +
            id +
            '">' +
            label +
            '</button>',
        )
        .join('') +
      '</div></div>' +
      '<div class="filter-group" style="min-width:170px">' +
      '<div class="filter-label">Exibição</div>' +
      '<div class="segmented segmented-compact">' +
      '<button type="button" class="btn ' +
      (!isListMode ? 'btn-primary' : '') +
      '" data-action="set-plan-view" data-val="grid">' +
      ICONS.grid +
      ' Grade</button>' +
      '<button type="button" class="btn ' +
      (isListMode ? 'btn-primary' : '') +
      '" data-action="set-plan-view" data-val="list">' +
      ICONS.list +
      ' Lista</button>' +
      '</div></div></div>' +
      '<div class="filter-group">' +
      '<div class="filter-label">Bloco Canônico</div>' +
      '<div class="chip-group" role="group" aria-label="Filtrar por bloco canônico">' +
      '<button type="button" class="chip ' +
      (appState.planSectionFilter === 'all' ? 'active' : '') +
      '" aria-pressed="' +
      String(appState.planSectionFilter === 'all') +
      '" data-action="set-plan-section" data-val="all">Todas as seções</button>' +
      CANONICAL_SECTIONS_ORDER.map(
        (sec) =>
          '<button type="button" class="chip ' +
          (appState.planSectionFilter === sec ? 'active' : '') +
          '" aria-pressed="' +
          String(appState.planSectionFilter === sec) +
          '" data-action="set-plan-section" data-val="' +
          sec +
          '"><span class="section-dot" data-section="' +
          sec +
          '" aria-hidden="true"></span><span>' +
          escapeHtml(SECTION_LABELS[sec]) +
          '</span></button>',
      ).join('') +
      '</div></div></section>' +
      daysHtml
    );
  }

  function renderBookSelectOptionsHtml(selectedBookId) {
    return CANONICAL_SECTIONS_ORDER.map((sec) => {
      const booksInSec = CATHOLIC_CANON_BOOKS.filter((b) => b.section === sec);
      return (
        '<optgroup label="' +
        escapeHtml(SECTION_LABELS[sec]) +
        '">' +
        booksInSec
          .map(
            (b) =>
              '<option value="' +
              b.id +
              '" ' +
              (b.id === selectedBookId ? 'selected' : '') +
              '>' +
              escapeHtml(b.name) +
              (b.isDeuterocanonical ? ' (Deuteroc.)' : '') +
              '</option>',
          )
          .join('') +
        '</optgroup>'
      );
    }).join('');
  }

  function renderReaderView() {
    const ch = appState.chapterData;
    if (!ch) return '<div class="card">Carregando capítulo...</div>';

    const { book, chapter, verses, isAvailableInInstalledPackage, estimatedMinutes } = ch;
    const prefs = appState.preferences;
    const metrics = computeReaderTypographyMetrics(prefs.fontScale, prefs.lineSpacing);
    const displayTitle =
      book.id === 'Sl' ? formatPsalmDisplayTitle(chapter) : book.name + ' ' + chapter;
    const planDay = findDayForChapter(appState.plan, book.id, chapter);
    const isDayDone = planDay !== null && appState.completedDaySet.has(planDay);
    const daySteps = planDay !== null ? getOrderedDayChapters(planDay) : [];
    const stepIdx = daySteps.findIndex((s) => s.bookId === book.id && s.chapter === chapter);
    const prevDayStep = stepIdx > 0 ? daySteps[stepIdx - 1] : null;
    const nextDayStep = stepIdx >= 0 && stepIdx < daySteps.length - 1 ? daySteps[stepIdx + 1] : null;

    const bookmarkedVerses = new Set(
      appState.bookmarks
        .filter((b) => b.bookId === book.id && b.chapter === chapter)
        .map((b) => b.verse),
    );
    const notesByVerse = new Map();
    for (const n of appState.notes) {
      if (n.targetType === 'verse' && n.bookId === book.id && n.chapter === chapter) {
        notesByVerse.set(n.verse, n);
      }
    }

    const chapterOptions = [];
    for (let c = 1; c <= book.chapters; c += 1) {
      chapterOptions.push(
        '<option value="' + c + '" ' + (c === chapter ? 'selected' : '') + '>Cap. ' + c + '</option>',
      );
    }

    const headerHtml = prefs.cleanReadingMode
      ? '<div class="row-between" style="max-width:66ch;margin:0 auto;width:100%">' +
        '<span class="kicker">' +
        escapeHtml(displayTitle) +
        '</span>' +
        '<button type="button" class="btn" data-action="toggle-pref" data-key="cleanReadingMode">Mostrar metadados (Esc)</button></div>'
      : '<div class="row-between">' +
        '<button type="button" class="btn" data-action="toggle-pref" data-key="cleanReadingMode">Visão de leitura limpa</button>' +
        '<button type="button" class="btn ' +
        (appState.showReaderTypography ? 'btn-primary' : '') +
        '" data-action="toggle-reader-typo" aria-expanded="' +
        String(appState.showReaderTypography) +
        '">' +
        ICONS.type +
        ' Tipografia</button></div>' +
        (appState.showReaderTypography ? renderTypographyPanelHtml(false) : '') +
        '<section class="card card-elevated">' +
        '<div class="row" style="gap:6px">' +
        '<span class="pill">' +
        escapeHtml(SECTION_LABELS[book.section]) +
        '</span>' +
        (book.isDeuterocanonical ? '<span class="pill pill-deut">Deuterocanônico</span>' : '') +
        (planDay !== null ? '<span class="pill" style="color:var(--muted-ink)">Dia ' + planDay + '/365</span>' : '') +
        '</div>' +
        '<h1 class="page-title" style="margin:2px 0">' +
        escapeHtml(displayTitle) +
        '</h1>' +
        '<p class="page-sub">' +
        (book.vulgataTitle ? escapeHtml(book.vulgataTitle) + ' · ' : '') +
        'Capítulo ' +
        chapter +
        ' de ' +
        book.chapters +
        ' · ' +
        verses.length +
        ' versículos · ~' +
        estimatedMinutes +
        ' min</p>' +
        (planDay !== null && daySteps.length > 0
          ? '<div class="day-playlist-box">' +
            '<div class="row-between">' +
            '<div class="kicker">Roteiro do Dia ' +
            planDay +
            ' · Leitura ' +
            (stepIdx >= 0 ? stepIdx + 1 : 1) +
            ' de ' +
            daySteps.length +
            '</div>' +
            '<button type="button" class="btn" data-action="select-day" data-day="' +
            planDay +
            '" style="padding:6px 12px;font-size:12.5px">Painel do Dia ' +
            planDay +
            '</button></div>' +
            renderDayPlaylistChipsHtml(daySteps, book.id, chapter, isDayDone) +
            '</div>'
          : '') +
        '<div class="reader-nav-grid" style="margin-top:6px">' +
        '<select id="reader-book-select" class="select" aria-label="Selecionar livro dos 73 livros católicos">' +
        renderBookSelectOptionsHtml(book.id) +
        '</select>' +
        '<select id="reader-chapter-select" class="select" aria-label="Selecionar capítulo">' +
        chapterOptions.join('') +
        '</select></div>' +
        '<div class="reader-step-grid">' +
        '<button type="button" class="btn" data-action="chapter-prev" ' +
        (chapter <= 1 ? 'disabled' : '') +
        '>← Cap. anterior</button>' +
        '<button type="button" class="btn" data-action="chapter-next" ' +
        (chapter >= book.chapters ? 'disabled' : '') +
        '>Próx. capítulo →</button></div>' +
        renderVoiceStudioHtml(displayTitle, isAvailableInInstalledPackage) +
        '</section>';

    let bodyHtml = '';
    if (isAvailableInInstalledPackage) {
      const plaqueHtml =
        '<div class="scripture-plaque">' +
        '<div class="kicker">' +
        escapeHtml(SECTION_LABELS[book.section]) +
        ' · Pe. Matos Soares</div>' +
        '<div class="scripture-plaque-title">' +
        escapeHtml(displayTitle) +
        '</div>' +
        (book.vulgataTitle
          ? '<div class="scripture-plaque-vulgata">' + escapeHtml(book.vulgataTitle) + '</div>'
          : '') +
        '<div class="scripture-ornament" aria-hidden="true">─── ✦ ───</div></div>';

      if (!prefs.showVerseNumbers) {
        bodyHtml =
          '<section class="scripture-sheet"><article class="scripture-column">' +
          plaqueHtml +
          '<p class="scripture-prose" style="font-size:' +
          metrics.fontSize +
          'px;line-height:' +
          metrics.lineHeight +
          'px">' +
          escapeHtml(verses.map((v) => v.text).join(' ')) +
          '</p></article></section>';
      } else {
        bodyHtml =
          '<section class="scripture-sheet"><article class="scripture-column">' +
          plaqueHtml +
          verses
            .map((v) => {
              const selected = appState.selectedVerseNum === v.verse;
              const isSpoken =
                (appState.ttsStatus === 'speaking' || appState.ttsStatus === 'paused') &&
                appState.ttsCurrentVerse === v.verse;
              const isBm = bookmarkedVerses.has(v.verse);
              const note = notesByVerse.get(v.verse);
              return (
                '<div class="verse-row ' +
                (isSpoken ? 'speaking' : selected ? 'selected' : isBm ? 'bookmarked' : '') +
                '" role="button" tabindex="0" data-action="select-verse" data-verse="' +
                v.verse +
                '" style="font-size:' +
                metrics.fontSize +
                'px;line-height:' +
                metrics.lineHeight +
                'px">' +
                '<span class="verse-num">' +
                v.verse +
                '</span>' +
                escapeHtml(v.text) +
                (isBm ? ' <span style="color:var(--accent)" title="Favorito">★</span>' : '') +
                (note ? ' <span style="color:var(--muted-ink)" title="Com nota pessoal">✎</span>' : '') +
                '</div>' +
                (note
                  ? '<div class="verse-note-preview">Nota: ' + escapeHtml(note.content) + '</div>'
                  : '') +
                (selected
                  ? '<div class="verse-actions">' +
                    '<button type="button" class="btn btn-primary" data-action="tts-play-from" data-verse="' +
                    v.verse +
                    '">' +
                    ICONS.play +
                    ' Ouvir daqui</button>' +
                    '<button type="button" class="btn" data-action="toggle-bookmark" data-verse="' +
                    v.verse +
                    '">' +
                    (isBm ? '★ Remover favorito' : '☆ Favoritar') +
                    '</button>' +
                    '<button type="button" class="btn" data-action="open-verse-note" data-verse="' +
                    v.verse +
                    '">' +
                    ICONS.pen +
                    ' ' +
                    (note ? 'Editar nota' : 'Nota pessoal') +
                    '</button>' +
                    '<button type="button" class="btn" data-action="copy-verse" data-verse="' +
                    v.verse +
                    '">' +
                    ICONS.copy +
                    ' Copiar citação</button></div>'
                  : '')
              );
            })
            .join('') +
          '</article></section>';
      }
    } else {
      bodyHtml =
        '<section class="card"><div class="kicker">Aviso</div><h2 class="card-title">Capítulo indisponível</h2></section>';
    }

    let footerHtml = '';
    if (!prefs.cleanReadingMode) {
      if (planDay !== null && daySteps.length > 0) {
        const primaryDayActionHtml = nextDayStep
          ? '<button type="button" class="btn btn-primary btn-full reader-next-plan-btn" data-action="open-chapter" data-book="' +
            escapeHtml(nextDayStep.bookId) +
            '" data-chapter="' +
            nextDayStep.chapter +
            '">Próxima leitura do Dia ' +
            planDay +
            ': ' +
            escapeHtml(nextDayStep.fullLabel) +
            ' (' +
            (stepIdx + 2) +
            '/' +
            daySteps.length +
            ') →</button>'
          : !isDayDone
            ? '<button type="button" class="btn btn-primary btn-full reader-next-plan-btn" data-action="toggle-day-complete" data-day="' +
              planDay +
              '">' +
              ICONS.check +
              ' Concluir Meta do Dia ' +
              planDay +
              ' (' +
              daySteps.length +
              '/' +
              daySteps.length +
              ' leituras)</button>'
            : planDay < 365
              ? '<button type="button" class="btn btn-success btn-full reader-next-plan-btn" data-action="advance-to-day" data-day="' +
                (planDay + 1) +
                '">' +
                ICONS.check +
                ' Dia ' +
                planDay +
                ' Concluído · Ir para o Dia ' +
                (planDay + 1) +
                ' →</button>'
              : '<button type="button" class="btn btn-success btn-full reader-next-plan-btn" data-action="open-streak-modal">' +
                ICONS.trophy +
                ' Jornada de 365 Dias Concluída! Ver Conquista</button>';

        footerHtml =
          '<section class="reader-day-footer-card" aria-label="Prosseguir nas leituras do dia">' +
          '<div class="row-between">' +
          '<div><div class="kicker">Jornada do Dia ' +
          planDay +
          ' · Leitura ' +
          (stepIdx >= 0 ? stepIdx + 1 : 1) +
          ' de ' +
          daySteps.length +
          '</div>' +
          '<div class="muted">' +
          (nextDayStep
            ? 'Avance direto para o próximo capítulo/livro programado para hoje.'
            : isDayDone
              ? 'Todas as leituras do Dia ' + planDay + ' foram concluídas!'
              : 'Última leitura do Dia ' + planDay + '! Conclua sua meta diária.') +
          '</div></div>' +
          '<span class="pill">' +
          (isDayDone ? '✓ Dia ' + planDay + ' concluído' : 'Dia ' + planDay + '/365') +
          '</span></div>' +
          renderDayPlaylistChipsHtml(daySteps, book.id, chapter, isDayDone) +
          primaryDayActionHtml +
          '<div class="row">' +
          (prevDayStep
            ? '<button type="button" class="btn" data-action="open-chapter" data-book="' +
              escapeHtml(prevDayStep.bookId) +
              '" data-chapter="' +
              prevDayStep.chapter +
              '">← Anterior do Dia (' +
              escapeHtml(prevDayStep.shortLabel) +
              ')</button>'
            : '') +
          '<button type="button" class="btn" data-action="select-day" data-day="' +
          planDay +
          '">Ver Dia ' +
          planDay +
          '</button>' +
          (nextDayStep
            ? '<button type="button" class="btn ' +
              (isDayDone ? 'btn-success' : '') +
              '" data-action="toggle-day-complete" data-day="' +
              planDay +
              '">' +
              (isDayDone ? ICONS.check + ' Dia ' + planDay + ' concluído' : 'Concluir Dia ' + planDay) +
              '</button>'
            : '') +
          '</div>' +
          '<div class="filter-divider" aria-hidden="true"></div>' +
          '<div class="filter-label">Navegação livre no livro atual (' +
          escapeHtml(book.name) +
          ')</div>' +
          '<div class="reader-step-grid">' +
          '<button type="button" class="btn" data-action="chapter-prev" ' +
          (chapter <= 1 ? 'disabled' : '') +
          '>← Cap. anterior de ' +
          escapeHtml(book.abbreviation) +
          '</button>' +
          '<button type="button" class="btn" data-action="chapter-next" ' +
          (chapter >= book.chapters ? 'disabled' : '') +
          '>Próx. cap. de ' +
          escapeHtml(book.abbreviation) +
          ' →</button></div>' +
          '<div class="row" style="justify-content:flex-end"><button type="button" class="btn" data-action="scroll-top" style="font-size:12.5px">' +
          ICONS.arrowUp +
          ' Topo do capítulo</button></div></section>';
      } else {
        footerHtml =
          '<div class="reader-step-grid">' +
          '<button type="button" class="btn" data-action="chapter-prev" ' +
          (chapter <= 1 ? 'disabled' : '') +
          '>← Cap. anterior</button>' +
          '<button type="button" class="btn" data-action="chapter-next" ' +
          (chapter >= book.chapters ? 'disabled' : '') +
          '>Próx. cap. →</button></div>';
      }
    }

    return headerHtml + bodyHtml + footerHtml;
  }

  function highlightTermsHtml(text, terms) {
    let out = escapeHtml(text);
    for (const term of terms || []) {
      if (term.length < 2) continue;
      const safe = term.replace(/[.*+?^$()|[\]\\]/g, '\\$&');
      out = out.replace(new RegExp('(' + safe + ')', 'gi'), '<mark>$1</mark>');
    }
    return out;
  }

  function renderFlameStripCompactHtml(flameStrip) {
    if (!Array.isArray(flameStrip) || flameStrip.length === 0) return '';
    return (
      '<div class="flame-strip-box">' +
      '<div class="row-between"><span class="kicker">Chama dos Últimos 7 Dias</span><span class="muted" style="font-size:11.5px">Constância diária</span></div>' +
      '<div class="flame-strip-grid" role="list" aria-label="Chama dos últimos 7 dias">' +
      flameStrip
        .map(
          (slot) =>
            '<div class="flame-slot" role="listitem">' +
            '<span class="flame-slot-day">' +
            escapeHtml(slot.isToday ? 'Hoje' : slot.weekdayShort) +
            '</span>' +
            '<span class="flame-slot-circle ' +
            (slot.isCompleted ? 'lit ' : '') +
            (slot.isToday ? 'today' : '') +
            '" title="' +
            escapeHtml(slot.dateKey + (slot.isCompleted ? ' (Concluído)' : ' (Pendente)')) +
            '">' +
            (slot.isCompleted ? ICONS.flame : '<span style="opacity:0.28;display:inline-flex">' + ICONS.flame + '</span>') +
            '</span>' +
            '<span class="flame-slot-num">' +
            slot.dayOfMonth +
            '</span></div>',
        )
        .join('') +
      '</div></div>'
    );
  }

  function renderLevelProgressBoxHtml(levelInfo) {
    if (!levelInfo) return '';
    return (
      '<div class="level-box">' +
      '<div class="row-between">' +
      '<strong style="display:inline-flex;align-items:center;gap:6px">' +
      ICONS.sparkles +
      ' Nível ' +
      levelInfo.level +
      ' · ' +
      escapeHtml(levelInfo.title) +
      '</strong>' +
      '<span style="font-weight:800;font-size:13px;font-variant-numeric:tabular-nums">' +
      levelInfo.levelProgressPct +
      '%</span></div>' +
      '<div class="progress-track"><div class="progress-fill" style="width:' +
      levelInfo.levelProgressPct +
      '%"></div></div>' +
      '<div class="row-between muted" style="font-size:12px">' +
      '<span>' +
      (levelInfo.nextLevelTitle
        ? 'Faltam ' + levelInfo.xpToNextLevel + ' XP para ' + escapeHtml(levelInfo.nextLevelTitle)
        : 'Nível máximo espiritual alcançado!') +
      '</span><strong>' +
      levelInfo.totalXp +
      ' XP</strong></div></div>'
    );
  }

  function renderAchievementsGalleryHtml(showFilters) {
    const hub = appState.gamificationHub;
    if (!hub) return '';
    const filter = showFilters ? appState.badgeFilter : 'all';
    const lockedCount = Math.max(0, hub.totalBadges - hub.unlockedCount);

    const filterRowHtml = showFilters
      ? '<div class="chip-group" role="group" aria-label="Filtrar insígnias">' +
        [
          ['all', 'Todas (' + hub.totalBadges + ')'],
          ['unlocked', 'Conquistadas (' + hub.unlockedCount + ')'],
          ['locked', 'Pendentes (' + lockedCount + ')'],
        ]
          .map(
            ([val, label]) =>
              '<button type="button" class="chip ' +
              (filter === val ? 'active' : '') +
              '" aria-pressed="' +
              String(filter === val) +
              '" data-action="set-badge-filter" data-val="' +
              val +
              '">' +
              label +
              '</button>',
          )
          .join('') +
        '</div>'
      : '';

    const categoriesHtml = hub.categories
      .map((cat) => {
        const visibleBadges = cat.badges.filter((b) => {
          if (filter === 'unlocked') return b.unlocked;
          if (filter === 'locked') return !b.unlocked;
          return true;
        });
        if (visibleBadges.length === 0) return '';
        return (
          '<div class="achievement-category-block">' +
          '<div class="achievement-category-header">' +
          '<span class="achievement-category-title">' +
          escapeHtml(cat.label) +
          '</span>' +
          '<span class="muted" style="font-size:11.5px;font-weight:700;font-variant-numeric:tabular-nums">' +
          cat.unlockedCount +
          '/' +
          cat.totalCount +
          '</span></div>' +
          '<div class="achievements-grid">' +
          visibleBadges
            .map(
              (b) =>
                '<article class="achievement-card ' +
                (b.unlocked ? 'unlocked' : 'locked') +
                '" data-badge-id="' +
                escapeHtml(b.id) +
                '">' +
                '<div class="achievement-top">' +
                '<span class="achievement-crest" aria-hidden="true">' +
                getAchievementIconSvg(b.icon) +
                '</span>' +
                '<span class="achievement-status">' +
                (b.unlocked
                  ? ICONS.check + ' ' + escapeHtml(b.progressLabel)
                  : ICONS.padlock + ' ' + escapeHtml(b.progressLabel)) +
                '</span></div>' +
                '<div class="achievement-title">' +
                escapeHtml(b.title) +
                '</div>' +
                '<div class="achievement-desc">' +
                escapeHtml(b.description) +
                '</div>' +
                '<div class="achievement-mini-track" aria-hidden="true"><div class="achievement-mini-fill" style="width:' +
                b.progressPct +
                '%"></div></div></article>',
            )
            .join('') +
          '</div></div>'
        );
      })
      .join('');

    const emptyFilterHtml =
      categoriesHtml === ''
        ? '<div class="card" style="text-align:center"><h3 class="card-title">' +
          (filter === 'unlocked'
            ? 'Nenhuma insígnia conquistada ainda'
            : 'Todas as 14 insígnias já foram conquistadas!') +
          '</h3><p class="muted">' +
          (filter === 'unlocked'
            ? 'Conclua o Dia 1 para conquistar imediatamente a insígnia Primeira Chama (+35 XP).'
            : 'Louvado seja Deus pela sua perseverança exemplar na Palavra!') +
          '</p></div>'
        : categoriesHtml;

    return (
      '<section class="achievements-section" aria-label="Galeria de Insígnias e Conquistas">' +
      '<div class="achievements-header-row">' +
      '<div class="kicker">Galeria de Insígnias & Conquistas (' +
      hub.unlockedCount +
      '/' +
      hub.totalBadges +
      ')</div>' +
      '<span class="pill">' +
      hub.levelInfo.totalXp +
      ' XP acumulados</span></div>' +
      filterRowHtml +
      emptyFilterHtml +
      '</section>'
    );
  }

  function renderStudyView() {
    const hub = appState.gamificationHub;
    const badgesTabLabel = hub
      ? 'Insígnias (' + hub.unlockedCount + '/' + hub.totalBadges + ')'
      : 'Insígnias';
    const subTabs =
      '<div class="segmented segmented-compact" role="tablist">' +
      [
        ['search', 'Busca'],
        ['bookmarks', 'Favoritos (' + appState.bookmarks.length + ')'],
        ['notes', 'Notas (' + appState.notes.length + ')'],
        ['badges', badgesTabLabel],
      ]
        .map(
          ([id, label]) =>
            '<button type="button" role="tab" aria-selected="' +
            String(appState.studySubTab === id) +
            '" class="btn ' +
            (appState.studySubTab === id ? 'btn-primary' : '') +
            '" data-action="set-study-tab" data-val="' +
            id +
            '">' +
            label +
            '</button>',
        )
        .join('') +
      '</div>';

    let body = '';
    if (appState.studySubTab === 'search') {
      const directRef = parseDirectBibleReference(appState.searchQuery);
      const directRefHtml = directRef
        ? '<section class="direct-ref-banner" aria-label="Atalho para referência bíblica">' +
          '<div><div class="kicker">Referência Bíblica Direta</div>' +
          '<div style="font-weight:800;font-size:17px">' +
          escapeHtml(
            (directRef.book.id === 'Sl'
              ? formatPsalmDisplayTitle(directRef.chapter)
              : directRef.book.name + ' ' + directRef.chapter) +
              (directRef.verse ? ', ' + directRef.verse : ''),
          ) +
          '</div><div class="muted">' +
          escapeHtml(SECTION_LABELS[directRef.book.section]) +
          ' · Pe. Matos Soares</div></div>' +
          '<button type="button" class="btn btn-primary" data-action="open-chapter-verse" data-book="' +
          escapeHtml(directRef.book.id) +
          '" data-chapter="' +
          directRef.chapter +
          '" data-verse="' +
          (directRef.verse || '') +
          '">Abrir no Leitor →</button></section>'
        : '';

      const resultsHtml =
        appState.searchQuery.trim().length < 2
          ? '<section class="card"><div class="filter-label">Sugestões Rápidas de Pesquisa</div><div style="font-weight:700">Busca instantânea em todos os 73 livros e 35.816 versículos (por palavra ou referência, ex.: Jo 3,16 · Sl 22 · Tobias)</div><div class="chip-group">' +
            QUICK_TERMS.map(
              (term) =>
                '<button type="button" class="chip" data-action="quick-search" data-val="' +
                escapeHtml(term) +
                '">' +
                escapeHtml(term) +
                '</button>',
            ).join('') +
            '</div></section>'
          : appState.searchHits.length === 0 && !directRef
            ? '<section class="card" style="text-align:center"><h3 class="card-title">Nenhum versículo encontrado</h3><p class="muted">Sem correspondências para "' +
              escapeHtml(appState.searchQuery) +
              '".</p><div><button type="button" class="btn btn-primary" data-action="clear-search">Limpar busca</button></div></section>'
            : appState.searchHits.length > 0
              ? '<div class="muted">' +
                appState.searchHits.length +
                ' resultado(s) encontrados</div>' +
                appState.searchHits
                  .map((hit) => {
                    const refLabel = hit.bookName + ' ' + hit.chapter + ',' + hit.verse;
                    return (
                      '<article class="card card-elevated" style="padding:15px">' +
                      '<div class="row-between"><strong style="color:var(--accent)">' +
                      escapeHtml(refLabel) +
                      '</strong><span class="pill">' +
                      escapeHtml(SECTION_LABELS[hit.section]) +
                      '</span></div>' +
                      '<p style="margin:0;line-height:1.6">' +
                      highlightTermsHtml(hit.text, hit.matchedTerms) +
                      '</p>' +
                      '<div><button type="button" class="btn" data-action="open-chapter-verse" data-book="' +
                      hit.bookId +
                      '" data-chapter="' +
                      hit.chapter +
                      '" data-verse="' +
                      hit.verse +
                      '">Abrir no Leitor →</button></div></article>'
                    );
                  })
                  .join('')
              : '';

      body =
        '<section class="card card-elevated filter-panel" aria-label="Pesquisa bíblica por bloco canônico">' +
        '<div class="filter-group">' +
        '<label class="filter-label" for="study-search-input">Pesquisar nas Escrituras ou Ir para Referência</label>' +
        '<input type="search" id="study-search-input" class="input" value="' +
        escapeHtml(appState.searchQuery) +
        '" placeholder="Ex.: princípio, caridade, Jo 3,16, Sl 22, Tobias 1..." aria-label="Busca local indexada na Bíblia" />' +
        '</div>' +
        '<div class="filter-group">' +
        '<div class="filter-label">Filtrar por Bloco Canônico</div>' +
        '<div class="chip-group" role="group" aria-label="Blocos canônicos para busca">' +
        '<button type="button" class="chip ' +
        (appState.searchSection === 'all' ? 'active' : '') +
        '" aria-pressed="' +
        String(appState.searchSection === 'all') +
        '" data-action="set-search-section" data-val="all">Todas</button>' +
        CANONICAL_SECTIONS_ORDER.map(
          (sec) =>
            '<button type="button" class="chip ' +
            (appState.searchSection === sec ? 'active' : '') +
            '" aria-pressed="' +
            String(appState.searchSection === sec) +
            '" data-action="set-search-section" data-val="' +
            sec +
            '"><span class="section-dot" data-section="' +
            sec +
            '" aria-hidden="true"></span><span>' +
            escapeHtml(SECTION_LABELS[sec]) +
            '</span></button>',
        ).join('') +
        '</div></div></section>' +
        directRefHtml +
        resultsHtml;
    } else if (appState.studySubTab === 'bookmarks') {
      body =
        appState.bookmarks.length === 0
          ? '<section class="card" style="text-align:center"><h3 class="card-title">Nenhum favorito salvo</h3><p class="muted">Clique em qualquer versículo no Leitor para marcá-lo como favorito e montar seu devocionário pessoal.</p><div><button type="button" class="btn btn-primary" data-action="go-tab" data-val="reader">Abrir Leitor</button></div></section>'
          : appState.bookmarks
              .map((bm) => {
                const book = getBookById(bm.bookId);
                const ref = (book ? book.name : bm.bookId) + ' ' + bm.chapter + ',' + bm.verse;
                const verseText = appState.bookmarkVerseTexts.get(bm.id) || '';
                return (
                  '<article class="card card-elevated">' +
                  '<div class="row-between"><strong style="color:var(--accent)">★ ' +
                  escapeHtml(ref) +
                  '</strong>' +
                  (book ? '<span class="pill">' + escapeHtml(SECTION_LABELS[book.section]) + '</span>' : '') +
                  '</div>' +
                  (verseText
                    ? '<blockquote class="bookmark-verse-quote">«' + escapeHtml(verseText) + '»</blockquote>'
                    : '') +
                  '<div class="row">' +
                  '<button type="button" class="btn btn-primary" data-action="open-chapter-verse" data-book="' +
                  bm.bookId +
                  '" data-chapter="' +
                  bm.chapter +
                  '" data-verse="' +
                  bm.verse +
                  '">Abrir no Leitor →</button>' +
                  '<button type="button" class="btn btn-danger" data-action="remove-bookmark" data-id="' +
                  escapeHtml(bm.id) +
                  '">Remover</button></div></article>'
                );
              })
              .join('');
    } else if (appState.studySubTab === 'badges') {
      const p = appState.progress;
      body = hub
        ? '<section class="card card-elevated">' +
          '<div class="row-between">' +
          '<div class="card-header-inline"><span class="card-header-icon">' +
          ICONS.trophy +
          '</span><div><div class="kicker">Central de Conquistas · 73 Livros Católicos</div><h2 class="card-title">Insígnias & Perseverança na Palavra</h2></div></div>' +
          '<span class="xp-badge-pill">' +
          hub.levelInfo.totalXp +
          ' XP</span></div>' +
          '<div class="gamification-stats-grid">' +
          '<div class="gamification-stat-box"><div class="kicker">Ofensiva Atual</div><div class="gamification-stat-val">' +
          (p ? p.streak.currentStreak : 0) +
          'd</div><div class="muted">Recorde: ' +
          (p ? p.streak.longestStreak : 0) +
          'd</div></div>' +
          '<div class="gamification-stat-box"><div class="kicker">Insígnias</div><div class="gamification-stat-val" style="color:var(--success)">' +
          hub.unlockedCount +
          '/' +
          hub.totalBadges +
          '</div><div class="muted">' +
          Math.round((hub.unlockedCount / Math.max(1, hub.totalBadges)) * 100) +
          '% desbloqueadas</div></div>' +
          '<div class="gamification-stat-box"><div class="kicker">Jornada 365</div><div class="gamification-stat-val" style="color:var(--ink)">' +
          (p ? p.completedDays : 0) +
          '/365</div><div class="muted">' +
          (p ? p.percentageDays.toFixed(1) : '0.0') +
          '% concluído</div></div></div>' +
          renderFlameStripCompactHtml(hub.flameStrip) +
          renderLevelProgressBoxHtml(hub.levelInfo) +
          '</section>' +
          '<section class="card card-elevated">' +
          renderAchievementsGalleryHtml(true) +
          '</section>'
        : '';
    } else {
      body =
        appState.notes.length === 0
          ? '<section class="card" style="text-align:center"><h3 class="card-title">Nenhuma nota pessoal</h3><p class="muted">Registre reflexões por versículo no Leitor ou por dia na tela Hoje.</p><div><button type="button" class="btn btn-primary" data-action="go-tab" data-val="today">Ir para Hoje</button></div></section>'
          : appState.notes
              .map((note) => {
                const book = note.bookId ? getBookById(note.bookId) : null;
                const title =
                  note.targetType === 'day'
                    ? 'Dia ' + note.day + ' do Plano 365'
                    : (book ? book.name : note.bookId) + ' ' + note.chapter + ',' + note.verse;
                return (
                  '<article class="card card-elevated">' +
                  '<strong style="color:var(--accent)">' +
                  ICONS.pen +
                  ' ' +
                  escapeHtml(title) +
                  '</strong>' +
                  '<p style="margin:0;white-space:pre-wrap">' +
                  escapeHtml(note.content) +
                  '</p>' +
                  '<div class="row">' +
                  '<button type="button" class="btn" data-action="edit-existing-note" data-id="' +
                  escapeHtml(note.id) +
                  '">Editar</button>' +
                  '<button type="button" class="btn btn-danger" data-action="delete-note" data-id="' +
                  escapeHtml(note.id) +
                  '">Excluir</button></div></article>'
                );
              })
              .join('');
    }

    return (
      '<header class="page-header"><div class="kicker">' +
      escapeHtml(ORGANIZATION_NAME) +
      ' · Estudo Bíblico & Conquistas</div><h1 class="page-title">Busca & Salvos</h1></header>' +
      subTabs +
      body
    );
  }

  function renderAdminOnlyPanelHtml() {
    if (!isAuthorizedAdmin()) {
      return ADMIN_PIN_SHA256
        ? '<div class="row" style="justify-content:flex-end;margin-top:4px">' +
            '<button type="button" class="btn" data-action="open-admin-pin-modal" style="font-size:12.5px">' +
            ICONS.lock +
            ' Acesso restrito do administrador</button></div>'
        : '';
    }

    const totalCanonCh = getTotalCanonicalChapters();
    return (
      '<section class="admin-panel-card" aria-label="Painel exclusivo do administrador">' +
      '<div class="row-between">' +
      '<div class="card-header-inline"><span class="card-header-icon">' +
      ICONS.lock +
      '</span><div><div class="kicker">Acesso Restrito · RBAC Verificado</div><h2 class="card-title">Painel do Administrador</h2></div></div>' +
      (appState.adminPinUnlocked
        ? '<button type="button" class="btn" data-action="admin-lock">Bloquear painel</button>'
        : '<span class="security-pill">' + ICONS.shield + ' Admin Google</span>') +
      '</div>' +
      '<div class="card" style="padding:14px">' +
      '<strong>Diagnóstico do Servidor & Integridade Criptográfica</strong>' +
      '<div class="muted">Google OAuth Client ID: <strong>' +
      (SERVER_GOOGLE_CLIENT_ID ? 'Configurado em config.js' : 'Não configurado em config.js') +
      '</strong> · Endpoint Nuvem: <strong>' +
      (appState.cloudSyncSupported ? 'Ativo (' + escapeHtml(CLOUD_SYNC_ENDPOINT) + ')' : 'Modo estático/navegador') +
      '</strong></div>' +
      '<div class="muted">Capítulos no corpus imutável: <strong>' +
      appState.availableKeys.size.toLocaleString('pt-BR') +
      '/' +
      totalCanonCh.toLocaleString('pt-BR') +
      '</strong>' +
      (appState.translation
        ? ' · SHA-256: <code>' + escapeHtml(appState.translation.checksumSha256) + '</code>'
        : '') +
      '</div></div>' +
      '<div class="row">' +
      '<button type="button" class="btn" data-action="run-audit">' +
      ICONS.shield +
      ' Auditar Cânon Católico (73 livros · 1.334 cap.) e Plano 365</button>' +
      '</div>' +
      (appState.integrityReport
        ? '<div class="card" style="padding:12px"><strong style="color:' +
          (appState.integrityReport.valid ? 'var(--success)' : 'var(--danger)') +
          '">' +
          (appState.integrityReport.valid ? '✓ Integridade 100% Verificada' : '✗ Erro Detectado') +
          '</strong><div>' +
          appState.integrityReport.coveredBooks +
          '/' +
          appState.integrityReport.expectedBooks +
          ' livros · ' +
          appState.integrityReport.coveredChapters +
          '/' +
          appState.integrityReport.expectedChapters +
          ' capítulos (' +
          appState.integrityReport.coveragePercent.toFixed(2) +
          '%) · Duplicatas: ' +
          appState.integrityReport.duplicateChapters.length +
          ' · Lacunas: ' +
          appState.integrityReport.missingChapters.length +
          '</div></div>'
        : '') +
      '<div class="row">' +
      '<button type="button" class="btn btn-primary" data-action="export-backup">Exportar Backup JSON (Admin)</button>' +
      '<label class="btn" style="cursor:pointer">Restaurar Backup Validado (Admin)<input type="file" id="restore-backup-input" accept=".json" class="sr-only" /></label>' +
      '</div></section>'
    );
  }

  function renderSettingsView() {
    const prefs = appState.preferences;
    const pal = EDITORIAL_THEMES[prefs.theme];
    const inkContrast = computeContrastRatio(pal.ink, pal.background);
    const selectedVoice = getSelectedRankedVoice();
    const voiceStyle = prefs.voiceStyle || 'natural';
    const user = appState.authUser;

    return (
      '<header class="page-header"><div class="kicker">' +
      escapeHtml(ORGANIZATION_NAME) +
      ' · Conta, Leitura & Voz</div>' +
      '<h1 class="page-title">Configurações</h1></header>' +
      '<div class="settings-columns">' +
      '<div class="settings-col">' +
      '<section class="card card-elevated">' +
      '<div class="row-between">' +
      '<div class="card-header-inline"><span class="card-header-icon">' +
      ICONS.user +
      '</span><div><div class="kicker">Acesso Pessoal</div><h2 class="card-title">Conta Google</h2></div></div>' +
      (appState.cloudSyncSupported
        ? '<span class="sync-pill">' + ICONS.shield + ' Sync em Nuvem Ativo</span>'
        : '<span class="sync-pill local">' + ICONS.shield + ' Perfil Protegido</span>') +
      '</div>' +
      (user
        ? '<div class="row-between">' +
          '<div class="row">' +
          renderUserAvatarHtml(user) +
          '<div><strong>' +
          escapeHtml(user.name) +
          '</strong><div class="muted">' +
          escapeHtml(user.email) +
          '</div></div></div>' +
          '<div class="row">' +
          (appState.cloudSyncSupported
            ? '<button type="button" class="btn" data-action="cloud-sync-now">Sincronizar agora</button>'
            : '') +
          '<button type="button" class="btn btn-danger" data-action="google-signout">Sair</button>' +
          '</div></div>'
        : '<p class="muted" style="margin:0">Conecte sua Conta Google com um clique para salvar seu progresso de 365 dias, favoritos e reflexões pessoais com segurança.</p>' +
          '<div class="row"><button type="button" class="google-btn" style="max-width:300px" data-action="open-account-modal">' +
          GOOGLE_G_SVG +
          '<span>Entrar com Google</span></button></div>') +
      '</section>' +
      renderTypographyPanelHtml(true) +
      '</div>' +
      '<div class="settings-col">' +
      '<section class="card">' +
      '<div class="card-header-inline"><span class="card-header-icon">' +
      ICONS.volume +
      '</span><h2 class="card-title">Narração Humanizada, Liturgia & Acessibilidade</h2></div>' +
      '<div class="muted">Estilo de Leitura em Voz</div>' +
      '<div class="segmented">' +
      VOICE_STYLE_ORDER.map(
        (st) =>
          '<button type="button" class="btn ' +
          (voiceStyle === st ? 'btn-primary' : '') +
          '" data-action="set-voice-style" data-val="' +
          st +
          '">' +
          escapeHtml(VOICE_STYLE_LABELS[st]) +
          '</button>',
      ).join('') +
      '</div>' +
      '<div class="muted">' +
      escapeHtml(VOICE_STYLE_DESCRIPTIONS[voiceStyle]) +
      (selectedVoice ? ' · Locutor ativo: <strong>' + escapeHtml(selectedVoice.name) + '</strong> (' + escapeHtml(selectedVoice.tierLabel) + ')' : '') +
      '</div>' +
      '<div class="row"><span class="muted">Velocidade de narração:</span>' +
      [0.85, 1.0, 1.15]
        .map(
          (r) =>
            '<button type="button" class="btn ' +
            (Math.abs(prefs.ttsRate - r) < 0.05 ? 'btn-primary' : '') +
            '" data-action="set-tts-rate" data-val="' +
            r +
            '">' +
            r.toFixed(2) +
            'x</button>',
        )
        .join('') +
      '</div>' +
      '<div class="toggle-row"><div><strong>Orações inicial e final</strong><div class="muted">Exibir orações litúrgicas na tela Hoje</div></div>' +
      '<button type="button" class="toggle-pill" data-action="toggle-pref" data-key="showLiturgicalPrayers" aria-pressed="' +
      String(prefs.showLiturgicalPrayers) +
      '">' +
      (prefs.showLiturgicalPrayers ? ICONS.check + ' Exibir' : 'Ocultas') +
      '</button></div>' +
      '<div class="toggle-row"><div><strong>Reduzir animações</strong><div class="muted">Também respeita prefers-reduced-motion do navegador</div></div>' +
      '<button type="button" class="toggle-pill" data-action="toggle-pref" data-key="reduceMotion" aria-pressed="' +
      String(prefs.reduceMotion) +
      '">' +
      (prefs.reduceMotion ? ICONS.check + ' Ativa' : 'Padrão') +
      '</button></div>' +
      '<div class="muted">Acessibilidade WCAG 2.1 (' +
      escapeHtml(pal.label) +
      '): Contraste principal <strong>' +
      inkContrast.toFixed(1) +
      ':1 (AAA)</strong> · Alvos táteis mínimos 44px</div>' +
      '</section>' +
      '<section class="card">' +
      '<div class="card-header-inline"><span class="card-header-icon">' +
      ICONS.flame +
      '</span><h2 class="card-title">Ritmo da Jornada, Níveis & Insígnias</h2></div>' +
      (appState.gamificationHub
        ? '<div class="row-between" style="padding:10px 12px;border-radius:12px;background:var(--surface-elevated);border:1px solid var(--border)">' +
          '<div><strong>Nível ' +
          appState.gamificationHub.levelInfo.level +
          ' · ' +
          escapeHtml(appState.gamificationHub.levelInfo.title) +
          '</strong><div class="muted">' +
          appState.gamificationHub.unlockedCount +
          '/' +
          appState.gamificationHub.totalBadges +
          ' insígnias conquistadas · ' +
          appState.gamificationHub.levelInfo.totalXp +
          ' XP</div></div>' +
          '<button type="button" class="btn btn-primary" data-action="open-badges-page">' +
          ICONS.trophy +
          ' Ver Conquistas</button></div>'
        : '') +
      '<div class="muted">Tolerância da sequência de leitura (Streak)</div>' +
      '<div class="segmented">' +
      [
        [0, '0 dias (Rigoroso)'],
        [1, '1 dia (Equilibrado)'],
        [2, '2 dias (Flexível)'],
      ]
        .map(
          ([val, label]) =>
            '<button type="button" class="btn ' +
            (prefs.streakGraceDays === val ? 'btn-primary' : '') +
            '" data-action="set-grace" data-val="' +
            val +
            '">' +
            label +
            '</button>',
        )
        .join('') +
      '</div>' +
      '<div class="toggle-row">' +
      '<div><strong>Reiniciar minha jornada anual</strong><div class="muted">Limpa apenas os seus dias marcados como concluídos</div></div>' +
      (!appState.confirmReset
        ? '<button type="button" class="btn btn-danger" data-action="ask-reset">Reiniciar progresso</button>'
        : '<div class="row"><button type="button" class="btn" data-action="cancel-reset">Cancelar</button><button type="button" class="btn btn-danger-solid" data-action="confirm-reset">Confirmar</button></div>') +
      '</div></section>' +
      '<section class="card card-elevated">' +
      '<div class="row-between">' +
      '<div class="card-header-inline"><span class="card-header-icon">' +
      ICONS.shield +
      '</span><div><div class="kicker">Autoria Institucional</div><h2 class="card-title">' +
      escapeHtml(ORGANIZATION_NAME) +
      '</h2></div></div>' +
      '<span class="security-pill">' +
      ICONS.shield +
      ' Texto Bíblico Protegido</span>' +
      '</div>' +
      '<p class="muted" style="margin:0">Plataforma digital de leitura diária da Bíblia Católica em 365 dias concebida e mantida pela <strong>' +
      escapeHtml(ORGANIZATION_NAME) +
      '</strong> para a evangelização, lectio divina e formação bíblica fiel ao Magistério da Igreja.</p>' +
      '<p class="muted" style="margin:0"><strong>Edição Bíblica:</strong> Pe. Manuel de Matos Soares (Vulgata Sisto-Clementina, 73 livros · 1.334 capítulos · 35.816 versículos revisados versículo por versículo com integridade verificada).</p>' +
      '</section>' +
      '</div></div>' +
      renderAdminOnlyPanelHtml()
    );
  }

  function renderAccountModalHtml() {
    if (!appState.accountModalOpen) return '';
    const user = appState.authUser;

    if (user) {
      const p = appState.progress;
      return (
        '<div class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Conta Google">' +
        '<div class="modal-card">' +
        '<div class="row-between"><div class="kicker">Conta Google · ' +
        escapeHtml(ORGANIZATION_NAME) +
        '</div><button type="button" class="btn btn-icon" data-action="close-account-modal" aria-label="Fechar">' +
        ICONS.close +
        '</button></div>' +
        '<div class="row">' +
        renderUserAvatarHtml(user) +
        '<div><div style="font-size:17px;font-weight:700">' +
        escapeHtml(user.name) +
        '</div><div class="muted">' +
        escapeHtml(user.email) +
        '</div></div></div>' +
        '<div class="card" style="padding:14px">' +
        '<div class="row-between"><strong>Status da Conta</strong><span class="sync-pill ' +
        (appState.cloudSyncStatus === 'synced' ? '' : 'local') +
        '">' +
        ICONS.shield +
        ' ' +
        (appState.cloudSyncStatus === 'synced'
          ? 'Sincronizado no servidor'
          : appState.cloudSyncSupported
            ? 'Pronto para sincronizar'
            : 'Perfil Google salvo neste navegador') +
        '</span></div>' +
        '<div class="muted">Dias concluídos: <strong>' +
        (p ? p.completedDays : 0) +
        '/365</strong> · Favoritos: <strong>' +
        appState.bookmarks.length +
        '</strong> · Notas: <strong>' +
        appState.notes.length +
        '</strong></div>' +
        (appState.lastSyncedAt
          ? '<div class="muted">Última sincronização: ' +
            escapeHtml(new Date(appState.lastSyncedAt).toLocaleString('pt-BR')) +
            '</div>'
          : '') +
        '</div>' +
        (appState.cloudSyncSupported
          ? '<button type="button" class="btn btn-primary btn-full" data-action="cloud-sync-now">Sincronizar agora</button>'
          : '') +
        '<button type="button" class="btn btn-danger btn-full" data-action="google-signout">Sair da Conta Google</button>' +
        '</div></div>'
      );
    }

    return (
      '<div class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Entrar com Conta Google">' +
      '<div class="modal-card">' +
      '<div class="row-between"><div class="kicker">' +
      escapeHtml(ORGANIZATION_NAME) +
      '</div><button type="button" class="btn btn-icon" data-action="close-account-modal" aria-label="Fechar">' +
      ICONS.close +
      '</button></div>' +
      '<h2 class="card-title">Entrar com sua Conta Google</h2>' +
      '<p class="muted" style="margin:0">Vincule sua leitura diária, sequência, favoritos e notas pessoais à sua Conta Google com autenticação segura OAuth 2.0. Todo progresso marcado antes do login é preservado automaticamente.</p>' +
      (SERVER_GOOGLE_CLIENT_ID
        ? '<div class="google-mount-box" id="google-signin-button-mount">' +
          '<button type="button" class="google-btn" style="max-width:300px" data-action="trigger-google-prompt">' +
          GOOGLE_G_SVG +
          '<span>Continuar com Google</span></button></div>' +
          '<div class="muted" style="text-align:center;font-size:12px">Autenticação oficial via Google Identity Services (OAuth 2.0 / OIDC).</div>'
        : '<div class="card" style="padding:14px">' +
          '<div class="row" style="gap:8px;color:var(--accent)">' +
          ICONS.shield +
          '<strong>Login Google aguardando ativação pelo administrador</strong></div>' +
          '<p class="muted" style="margin:0">O acesso com Conta Google é habilitado diretamente pelo administrador do portal no arquivo protegido <code>config.js</code> do servidor. Enquanto isso, sua leitura continua sendo salva normalmente neste navegador.</p>' +
          '</div>') +
      '<div class="row" style="justify-content:flex-end">' +
      '<button type="button" class="btn" data-action="close-account-modal">Continuar leitura</button>' +
      '</div></div></div>'
    );
  }

  function renderAdminPinModalHtml() {
    if (!appState.adminPinModalOpen || !ADMIN_PIN_SHA256) return '';
    return (
      '<div class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Acesso Administrativo">' +
      '<div class="modal-card">' +
      '<div class="row-between"><div class="kicker">Acesso Restrito · ' +
      escapeHtml(ORGANIZATION_NAME) +
      '</div><button type="button" class="btn btn-icon" data-action="close-admin-pin-modal" aria-label="Fechar">' +
      ICONS.close +
      '</button></div>' +
      '<h2 class="card-title">Autenticação do Administrador</h2>' +
      '<p class="muted" style="margin:0">Informe a chave administrativa configurada no servidor (validada por hash SHA-256 com proteção anti-força-bruta).</p>' +
      '<input type="password" id="admin-pin-input" class="input" autocomplete="off" placeholder="Chave do administrador..." aria-label="Chave do administrador" />' +
      '<div class="row" style="justify-content:flex-end">' +
      '<button type="button" class="btn" data-action="close-admin-pin-modal">Cancelar</button>' +
      '<button type="button" class="btn btn-primary" data-action="submit-admin-pin">' +
      ICONS.lock +
      ' Validar acesso</button>' +
      '</div></div></div>'
    );
  }

  function renderNoteModalHtml() {
    const m = appState.noteModal;
    if (!m) return '';
    const title =
      m.mode === 'day'
        ? 'Nota Pessoal — Dia ' + m.day
        : 'Nota Pessoal — ' + m.bookId + ' ' + m.chapter + ',' + m.verse;
    return (
      '<div class="modal-backdrop" role="dialog" aria-modal="true" aria-label="' +
      escapeHtml(title) +
      '">' +
      '<div class="modal-card">' +
      '<h2 class="card-title">' +
      escapeHtml(title) +
      '</h2>' +
      '<textarea id="note-modal-textarea" class="textarea" maxlength="4000" placeholder="Registre sua meditação ou estudo...">' +
      escapeHtml(m.initialContent || '') +
      '</textarea>' +
      '<div class="row" style="justify-content:flex-end">' +
      (m.noteId
        ? '<button type="button" class="btn btn-danger" data-action="modal-delete-note">Excluir</button>'
        : '') +
      '<button type="button" class="btn" data-action="modal-close">Cancelar</button>' +
      '<button type="button" class="btn btn-primary" data-action="modal-save-note">Salvar nota</button>' +
      '</div></div></div>'
    );
  }

  function renderGamificationModalHtml() {
    const m = appState.gamificationModal;
    if (!m || !appState.progress) return '';
    const hub = appState.gamificationHub;

    if (m.kind === 'goal_completed') {
      const data = buildGoalCompletedModalData(
        appState.progress,
        m.completedDay,
        m.nextSuggestedDay,
      );
      const newlyUnlockedIds = Array.isArray(m.newlyUnlockedIds) ? m.newlyUnlockedIds : [];
      const newlyUnlockedBadges = hub
        ? hub.badges.filter((b) => newlyUnlockedIds.includes(b.id))
        : [];
      const nextHint =
        data.nextMilestoneDays !== null
          ? 'Faltam ' + data.daysToNextMilestone + (data.daysToNextMilestone === 1 ? ' dia' : ' dias') + ' p/ ' + data.nextMilestoneDays + 'd'
          : 'Marco máximo!';

      return (
        '<div class="modal-backdrop" role="dialog" aria-modal="true" data-gamification="goal_completed" aria-label="' +
        escapeHtml(data.headline) +
        '">' +
        '<div class="modal-card gamification-modal-card">' +
        '<div class="gamification-banner">' +
        '<div class="row-between">' +
        '<div class="kicker">' +
        escapeHtml(data.kicker) +
        '</div>' +
        '<button type="button" class="btn btn-icon" data-action="close-gamification-modal" aria-label="Fechar janela motivacional">' +
        ICONS.close +
        '</button></div>' +
        '<div class="gamification-emblem-row">' +
        '<span class="gamification-emblem" aria-hidden="true">' +
        ICONS.trophy +
        '</span>' +
        '<div style="min-width:0"><h2 class="gamification-title">' +
        escapeHtml(data.headline) +
        '</h2>' +
        '<div class="row" style="gap:6px">' +
        (hub
          ? '<span class="gamification-level-pill">' +
            ICONS.sparkles +
            ' Nível ' +
            hub.levelInfo.level +
            ' · ' +
            escapeHtml(hub.levelInfo.title) +
            '</span><span class="xp-badge-pill">' +
            hub.levelInfo.totalXp +
            ' XP</span>'
          : '<span class="gamification-level-pill">' +
            ICONS.flame +
            ' Insígnia: ' +
            escapeHtml(data.badgeTitle) +
            '</span>') +
        (data.isNewRecord ? '<span class="pill">★ Novo Recorde!</span>' : '') +
        '</div></div></div></div>' +
        '<div class="gamification-body">' +
        (newlyUnlockedBadges.length > 0
          ? '<div class="newly-unlocked-box">' +
            '<div class="kicker">✦ Nova(s) Insígnia(s) Conquistada(s)</div>' +
            '<div class="newly-unlocked-chips">' +
            newlyUnlockedBadges
              .map(
                (b) =>
                  '<span class="newly-unlocked-pill">' +
                  getAchievementIconSvg(b.icon) +
                  '<span>' +
                  escapeHtml(b.title) +
                  ' (+' +
                  b.xpReward +
                  ' XP)</span></span>',
              )
              .join('') +
            '</div></div>'
          : '') +
        '<div class="gamification-stats-grid">' +
        '<div class="gamification-stat-box"><div class="kicker">Ofensiva Atual</div><div class="gamification-stat-val">' +
        data.streakDays +
        ' ' +
        (data.streakDays === 1 ? 'dia' : 'dias') +
        '</div><div class="muted">Recorde: ' +
        data.longestStreak +
        'd</div></div>' +
        '<div class="gamification-stat-box"><div class="kicker">Jornada 365</div><div class="gamification-stat-val" style="color:var(--ink)">' +
        data.completedDaysTotal +
        '/365</div><div class="muted">' +
        data.percentageDays.toFixed(1) +
        '% concluído</div></div>' +
        '<div class="gamification-stat-box"><div class="kicker">Insígnias</div><div class="gamification-stat-val" style="color:var(--success)">' +
        (hub ? hub.unlockedCount + '/' + hub.totalBadges : '—') +
        '</div><div class="muted">' +
        escapeHtml(nextHint) +
        '</div></div></div>' +
        (hub ? renderFlameStripCompactHtml(hub.flameStrip) : '') +
        (hub ? renderLevelProgressBoxHtml(hub.levelInfo) : '') +
        '<p class="gamification-message">' +
        escapeHtml(data.motivationalMessage) +
        '</p>' +
        '<blockquote class="gamification-quote-box" style="margin:0">' +
        '<p class="gamification-quote-text">«' +
        escapeHtml(data.quote.text) +
        '»</p>' +
        '<div class="muted" style="text-align:right">— ' +
        escapeHtml(data.quote.referenceLabel) +
        ' (Pe. Matos Soares)</div></blockquote>' +
        renderAchievementsGalleryHtml(false) +
        '<div class="gamification-actions">' +
        (data.nextSuggestedDay !== null
          ? '<button type="button" class="btn btn-primary btn-full reader-next-plan-btn" data-action="advance-to-day" data-day="' +
            data.nextSuggestedDay +
            '">Avançar para o Dia ' +
            data.nextSuggestedDay +
            ' →</button>'
          : '<button type="button" class="btn btn-success btn-full reader-next-plan-btn" data-action="close-gamification-modal">Celebrar Jornada Concluída!</button>') +
        '<div class="reader-step-grid">' +
        '<button type="button" class="btn" data-action="gamification-open-note" data-day="' +
        data.completedDay +
        '">' +
        ICONS.pen +
        ' Reflexão do Dia ' +
        data.completedDay +
        '</button>' +
        '<button type="button" class="btn" data-action="close-gamification-modal">Continuar aqui</button>' +
        '</div></div></div></div></div>'
      );
    }

    const targetDay = appState.activeDay || 1;
    const isTargetDone = appState.completedDaySet.has(targetDay);
    const data = buildWelcomeStreakModalData(appState.progress, targetDay, isTargetDone);
    const nextHint =
      data.nextMilestoneDays !== null
        ? 'Faltam ' + data.daysToNextMilestone + (data.daysToNextMilestone === 1 ? ' dia' : ' dias') + ' p/ ' + data.nextMilestoneDays + 'd'
        : 'Jornada completa!';

    return (
      '<div class="modal-backdrop" role="dialog" aria-modal="true" data-gamification="welcome_streak" aria-label="Ofensiva Diária, Níveis e Insígnias">' +
      '<div class="modal-card gamification-modal-card">' +
      '<div class="gamification-banner">' +
      '<div class="row-between">' +
      '<div class="kicker">Ofensiva Diária, Níveis & Insígnias · ' +
      escapeHtml(ORGANIZATION_NAME) +
      '</div>' +
      '<button type="button" class="btn btn-icon" data-action="close-gamification-modal" aria-label="Fechar janela de ofensiva">' +
      ICONS.close +
      '</button></div>' +
      '<div class="gamification-emblem-row">' +
      '<span class="gamification-emblem" aria-hidden="true">' +
      ICONS.flame +
      '</span>' +
      '<div style="min-width:0"><h2 class="gamification-title">' +
      escapeHtml(data.headline) +
      '</h2>' +
      '<div class="row" style="gap:6px">' +
      (hub
        ? '<span class="gamification-level-pill">' +
          ICONS.sparkles +
          ' Nível ' +
          hub.levelInfo.level +
          ' · ' +
          escapeHtml(hub.levelInfo.title) +
          '</span><span class="xp-badge-pill">' +
          hub.levelInfo.totalXp +
          ' XP</span>'
        : '<span class="gamification-level-pill">' +
          ICONS.trophy +
          ' ' +
          escapeHtml(data.badgeTitle) +
          '</span>') +
      '<span class="pill">' +
      escapeHtml(data.statusPill) +
      '</span></div></div></div></div>' +
      '<div class="gamification-body">' +
      '<div class="gamification-stats-grid">' +
      '<div class="gamification-stat-box"><div class="kicker">Ofensiva Diária</div><div class="gamification-stat-val">' +
      data.streakDays +
      ' ' +
      (data.streakDays === 1 ? 'dia' : 'dias') +
      '</div><div class="muted">Recorde: ' +
      data.longestStreak +
      'd sem parar</div></div>' +
      '<div class="gamification-stat-box"><div class="kicker">Plano 365</div><div class="gamification-stat-val" style="color:var(--ink)">' +
      data.completedDays +
      '/365</div><div class="muted">' +
      data.percentageDays.toFixed(1) +
      '% concluído</div></div>' +
      '<div class="gamification-stat-box"><div class="kicker">Insígnias</div><div class="gamification-stat-val" style="color:var(--success)">' +
      (hub ? hub.unlockedCount + '/' + hub.totalBadges : '—') +
      '</div><div class="muted">' +
      escapeHtml(nextHint) +
      '</div></div></div>' +
      (hub ? renderFlameStripCompactHtml(hub.flameStrip) : '') +
      (hub ? renderLevelProgressBoxHtml(hub.levelInfo) : '') +
      '<p class="gamification-message">' +
      escapeHtml(data.motivationalMessage) +
      '</p>' +
      '<blockquote class="gamification-quote-box" style="margin:0">' +
      '<p class="gamification-quote-text">«' +
      escapeHtml(data.quote.text) +
      '»</p>' +
      '<div class="muted" style="text-align:right">— ' +
      escapeHtml(data.quote.referenceLabel) +
      ' (Pe. Matos Soares)</div></blockquote>' +
      renderAchievementsGalleryHtml(false) +
      '<div class="gamification-actions">' +
      '<button type="button" class="btn btn-primary btn-full reader-next-plan-btn" data-action="start-day-reading" data-day="' +
      data.targetDay +
      '">' +
      ICONS.bookOpen +
      ' ' +
      (data.isTargetDayDone
        ? 'Reler capítulos do Dia ' + data.targetDay + ' →'
        : 'Ler capítulos do Dia ' + data.targetDay + ' agora →') +
      '</button>' +
      '<div class="reader-step-grid">' +
      '<button type="button" class="btn" data-action="open-badges-page">' +
      ICONS.trophy +
      ' Tela de Insígnias</button>' +
      '<button type="button" class="btn" data-action="close-gamification-modal">Voltar à leitura</button>' +
      '</div></div></div></div></div>'
    );
  }

  function renderEditorialFooterHtml() {
    return (
      '<footer class="editorial-footer">' +
      '<div><strong>Autoria: ' +
      escapeHtml(ORGANIZATION_NAME) +
      '</strong> · Lectio 365 (Bíblia Católica em 1 Ano) · <a href="./privacidade.html" style="color:var(--accent);font-weight:700;text-decoration:none">Política de Privacidade</a></div>' +
      '<div>Tradução: Pe. Manuel de Matos Soares (Vulgata Sisto-Clementina · 73 livros · 35.816 versículos revisados)</div>' +
      '</footer>'
    );
  }

  function render() {
    const root = document.getElementById('app');
    if (!root) return;

    const cleanActive = appState.tab === 'reader' && appState.preferences.cleanReadingMode;
    const navItems = [
      ['today', ICONS.sun, 'Hoje'],
      ['plan', ICONS.calendar, 'Plano 365'],
      ['reader', ICONS.bookOpen, 'Leitor'],
      ['study', ICONS.bookmark, 'Estudo'],
      ['settings', ICONS.sliders, 'Ajustes'],
    ];

    let contentHtml = '';
    if (appState.tab === 'today') contentHtml = renderTodayView();
    else if (appState.tab === 'plan') contentHtml = renderPlanView();
    else if (appState.tab === 'reader') contentHtml = renderReaderView();
    else if (appState.tab === 'study') contentHtml = renderStudyView();
    else contentHtml = renderSettingsView();

    const viewClass =
      appState.tab === 'today' || appState.tab === 'plan' || appState.tab === 'settings'
        ? 'view-container wide-view'
        : appState.tab === 'reader'
          ? 'view-container reader-view'
          : 'view-container';

    const p = appState.progress;
    const curTheme = appState.preferences.theme;

    root.innerHTML =
      '<div class="reading-scroll-progress" aria-hidden="true"><div class="reading-scroll-progress-bar" id="reading-scroll-bar"></div></div>' +
      '<div class="app-shell ' +
      (cleanActive ? 'clean-mode' : '') +
      '">' +
      renderMobileMastheadHtml() +
      '<nav class="sidebar-nav" aria-label="Navegação Principal">' +
      '<div class="brand-box">' +
      '<div class="brand-header-row">' +
      '<span class="brand-crest">' +
      CROSS_CREST_SVG +
      '</span>' +
      '<div><div class="brand-kicker">Cânon Católico · 73 Livros</div><div class="brand-title">Lectio 365</div></div></div>' +
      '<div class="brand-org-badge">' +
      ICONS.shield +
      ' ' +
      escapeHtml(ORGANIZATION_NAME) +
      '</div>' +
      '<div class="brand-sub">Pe. Matos Soares (1956 · Texto Integral Revisado)</div>' +
      '</div>' +
      renderSidebarAccountHtml() +
      '<div class="nav-list" role="tablist">' +
      navItems
        .map(
          ([id, iconSvg, label]) =>
            '<button type="button" class="nav-btn" role="tab" aria-selected="' +
            String(appState.tab === id) +
            '" data-action="go-tab" data-val="' +
            id +
            '"><span class="nav-glyph" aria-hidden="true">' +
            iconSvg +
            '</span><span>' +
            label +
            '</span></button>',
        )
        .join('') +
      '</div>' +
      '<div class="sidebar-footer">' +
      '<button type="button" class="sidebar-gamification-card" data-action="open-streak-modal" aria-label="Abrir central de ofensiva, níveis e insígnias">' +
      '<div class="row-between" style="width:100%"><span style="display:inline-flex;align-items:center;gap:5px;color:var(--accent);font-weight:800;font-size:12.5px">' +
      ICONS.flame +
      ' Ofensiva: ' +
      (p ? p.streak.currentStreak : 0) +
      'd</span><span style="font-weight:800;color:var(--success);font-size:11.5px;font-variant-numeric:tabular-nums">' +
      (appState.gamificationHub ? appState.gamificationHub.levelInfo.totalXp + ' XP' : '0 XP') +
      '</span></div>' +
      (appState.gamificationHub
        ? '<div style="font-size:11.5px;font-weight:700;color:var(--ink)">Nível ' +
          appState.gamificationHub.levelInfo.level +
          ' · ' +
          escapeHtml(appState.gamificationHub.levelInfo.title) +
          '</div>'
        : '') +
      '<div class="progress-track" style="height:5px;width:100%"><div class="progress-fill" style="width:' +
      (p ? Math.min(100, p.percentageDays) : 0) +
      '%"></div></div>' +
      '<div class="row-between" style="width:100%;font-size:11.5px"><span class="muted">' +
      (appState.gamificationHub
        ? appState.gamificationHub.unlockedCount + '/' + appState.gamificationHub.totalBadges + ' insígnias'
        : '0/14 insígnias') +
      '</span><strong style="color:var(--accent)">Insígnias →</strong></div></button>' +
      '<div class="sidebar-theme-row" role="group" aria-label="Tema rápido">' +
      [
        ['parchment', ICONS.sunSm, 'Claro'],
        ['sepia', ICONS.sepiaSm, 'Sépia'],
        ['amoled', ICONS.moonSm, 'Escuro'],
      ]
        .map(
          ([tid, ticon, tlbl]) =>
            '<button type="button" class="theme-mini-btn" data-action="set-theme" data-val="' +
            tid +
            '" aria-pressed="' +
            String(curTheme === tid) +
            '">' +
            ticon +
            ' ' +
            tlbl +
            '</button>',
        )
        .join('') +
      '</div></div></nav>' +
      '<main class="main-stage"><div class="' +
      viewClass +
      '">' +
      contentHtml +
      '</div>' +
      renderEditorialFooterHtml() +
      '</main></div>' +
      renderNoteModalHtml() +
      renderAccountModalHtml() +
      renderAdminPinModalHtml() +
      renderGamificationModalHtml();

    bindDynamicListeners();
    mountGoogleButtonIfPresent();
    updateReadingScrollProgress();
  }

  function bindDynamicListeners() {
    const dayInput = document.getElementById('day-jump-input');
    if (dayInput) {
      dayInput.addEventListener('change', (ev) => {
        const val = Math.min(365, Math.max(1, Number(ev.target.value) || 1));
        appState.activeDay = val;
        if (driver) void driver.persistCurrentState(false);
        syncUrlHash();
        render();
      });
    }

    const bookSel = document.getElementById('reader-book-select');
    if (bookSel) {
      bookSel.addEventListener('change', (ev) => {
        void openChapter(ev.target.value, 1, false);
      });
    }

    const chSel = document.getElementById('reader-chapter-select');
    if (chSel) {
      chSel.addEventListener('change', (ev) => {
        void openChapter(appState.activeChapter.bookId, Number(ev.target.value) || 1, false);
      });
    }

    const voiceSel = document.getElementById('voice-select');
    if (voiceSel) {
      voiceSel.addEventListener('change', async (ev) => {
        const uri = ev.target.value;
        const wasSpeaking = appState.ttsStatus === 'speaking';
        const resumeVerse = appState.ttsCurrentVerse || 1;
        await repo.updatePreferences({ preferredVoiceURI: uri || undefined });
        await refreshRepoSnapshots();
        showToast('Locutor atualizado.');
        if (wasSpeaking) {
          startHumanizedChapterReading(resumeVerse);
        } else {
          render();
        }
      });
    }

    const searchInput = document.getElementById('study-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (ev) => {
        const pos = ev.target.selectionStart;
        appState.searchQuery = ev.target.value;
        void runSearch().then(() => {
          render();
          const refreshed = document.getElementById('study-search-input');
          if (refreshed) {
            refreshed.focus();
            if (typeof pos === 'number') refreshed.setSelectionRange(pos, pos);
          }
        });
      });
    }

    // Restauração administrativa validada — estritamente condicionada a isAuthorizedAdmin()
    const restoreInput = document.getElementById('restore-backup-input');
    if (restoreInput && isAuthorizedAdmin()) {
      restoreInput.addEventListener('change', async (ev) => {
        if (!isAuthorizedAdmin()) return;
        const file = ev.target.files && ev.target.files[0];
        if (!file) return;
        if (file.size > 524288) {
          showToast('Arquivo excede o limite máximo de segurança (512 KB).');
          return;
        }
        try {
          const parsed = JSON.parse(await file.text());
          if (hasDangerousKeys(parsed, 0)) {
            showToast('Arquivo rejeitado pela validação de segurança.');
            return;
          }
          const sanitized = sanitizeUserStateSnapshot(parsed);
          const cur = await driver.readCurrentStateSnapshot();
          const merged = mergeUserStateSnapshots(cur, sanitized);
          await driver.applyMergedSnapshot(merged, false);
          await refreshRepoSnapshots();
          showToast('Backup administrativo restaurado e validado com sucesso!');
          render();
        } catch {
          showToast('Arquivo de backup JSON inválido.');
        }
      });
    }
  }

  document.addEventListener('click', async (ev) => {
    const target = ev.target && typeof ev.target.closest === 'function' ? ev.target.closest('[data-action]') : null;
    if (!target) return;
    const action = target.getAttribute('data-action');

    try {
      switch (action) {
        case 'go-tab':
          appState.tab = target.getAttribute('data-val');
          if (appState.gamificationModal && appState.gamificationModal.kind === 'welcome_streak') {
            appState.gamificationModal = null;
          }
          if (appState.tab === 'study') await runSearch();
          syncUrlHash(true);
          render();
          if (typeof window.scrollTo === 'function') window.scrollTo(0, 0);
          break;
        case 'open-streak-modal':
          appState.gamificationModal = { kind: 'welcome_streak' };
          render();
          break;
        case 'open-badges-page':
          appState.gamificationModal = null;
          appState.tab = 'study';
          appState.studySubTab = 'badges';
          syncUrlHash(true);
          render();
          if (typeof window.scrollTo === 'function') window.scrollTo(0, 0);
          break;
        case 'set-badge-filter': {
          const bf = target.getAttribute('data-val');
          if (bf === 'all' || bf === 'unlocked' || bf === 'locked') {
            appState.badgeFilter = bf;
            render();
          }
          break;
        }
        case 'set-plan-view': {
          const pv = target.getAttribute('data-val');
          if (pv === 'grid' || pv === 'list') {
            appState.planViewMode = pv;
            render();
          }
          break;
        }
        case 'scroll-top':
          if (typeof window.scrollTo === 'function') {
            window.scrollTo({ top: 0, behavior: appState.preferences.reduceMotion ? 'auto' : 'smooth' });
          }
          break;
        case 'close-gamification-modal':
          appState.gamificationModal = null;
          render();
          break;
        case 'start-day-reading': {
          const day = Math.min(365, Math.max(1, Number(target.getAttribute('data-day')) || appState.activeDay || 1));
          appState.gamificationModal = null;
          appState.activeDay = day;
          const steps = getOrderedDayChapters(day);
          const firstUnread = steps.find((s) => !appState.readChapterKeys.has(s.key)) || steps[0];
          if (firstUnread) {
            await openChapter(firstUnread.bookId, firstUnread.chapter, true);
          } else {
            appState.tab = 'today';
            syncUrlHash();
            render();
          }
          break;
        }
        case 'advance-to-day': {
          const nextDay = Math.min(365, Math.max(1, Number(target.getAttribute('data-day')) || 1));
          appState.gamificationModal = null;
          appState.activeDay = nextDay;
          alignActiveChapterToDay(nextDay);
          if (driver) await driver.persistCurrentState(false);
          appState.tab = 'today';
          syncUrlHash(true);
          render();
          if (typeof window.scrollTo === 'function') window.scrollTo(0, 0);
          break;
        }
        case 'gamification-open-note': {
          const day = Math.min(365, Math.max(1, Number(target.getAttribute('data-day')) || appState.activeDay || 1));
          appState.gamificationModal = null;
          appState.activeDay = day;
          const existing = appState.notes.find((n) => n.targetType === 'day' && n.day === day);
          appState.noteModal = {
            mode: 'day',
            day,
            initialContent: existing ? existing.content : '',
            noteId: existing ? existing.id : null,
          };
          render();
          break;
        }
        case 'open-account-modal':
          appState.accountModalOpen = true;
          render();
          break;
        case 'close-account-modal':
          appState.accountModalOpen = false;
          render();
          break;
        case 'open-admin-pin-modal':
          if (!ADMIN_PIN_SHA256) return;
          appState.adminPinModalOpen = true;
          render();
          break;
        case 'close-admin-pin-modal':
          appState.adminPinModalOpen = false;
          render();
          break;
        case 'submit-admin-pin': {
          if (!ADMIN_PIN_SHA256) return;
          const now = Date.now();
          if (appState.adminPinLockedUntilMs > now) {
            const waitSec = Math.ceil((appState.adminPinLockedUntilMs - now) / 1000);
            showToast('Muitas tentativas. Aguarde ' + waitSec + 's para tentar novamente.');
            return;
          }
          const inp = document.getElementById('admin-pin-input');
          const pin = inp ? inp.value : '';
          if (sha256Hex(pin) === ADMIN_PIN_SHA256) {
            appState.adminPinUnlocked = true;
            appState.adminPinFailedAttempts = 0;
            appState.adminPinModalOpen = false;
            showToast('Painel Administrativo desbloqueado.');
            render();
          } else {
            appState.adminPinFailedAttempts += 1;
            if (appState.adminPinFailedAttempts >= 5) {
              appState.adminPinLockedUntilMs = now + 5 * 60 * 1000;
              showToast('Acesso temporariamente bloqueado por 5 minutos.');
            } else {
              showToast('Chave administrativa inválida.');
            }
          }
          break;
        }
        case 'admin-lock':
          appState.adminPinUnlocked = false;
          appState.integrityReport = null;
          showToast('Painel Administrativo bloqueado.');
          render();
          break;
        case 'trigger-google-prompt':
          if (ensureGoogleIdentityInitialized(true)) {
            mountGoogleButtonIfPresent();
          } else {
            showToast('Carregando serviços do Google. Verifique sua conexão e tente novamente.');
          }
          break;
        case 'cloud-sync-now':
          if (await pullAndMergeCloudProfile()) {
            showToast('Progresso, favoritos e notas sincronizados com sucesso!');
          } else {
            showToast('Sincronização em nuvem indisponível no momento; dados salvos localmente.');
          }
          break;
        case 'google-signout':
          await signOutGoogleAccount();
          break;
        case 'cycle-theme': {
          const order = ['parchment', 'sepia', 'amoled'];
          const next = order[(order.indexOf(appState.preferences.theme) + 1) % order.length];
          await repo.updatePreferences({ theme: next });
          await refreshRepoSnapshots();
          render();
          break;
        }
        case 'day-prev':
          appState.activeDay = Math.max(1, appState.activeDay - 1);
          if (driver) await driver.persistCurrentState(false);
          syncUrlHash();
          render();
          break;
        case 'day-next':
          appState.activeDay = Math.min(365, appState.activeDay + 1);
          if (driver) await driver.persistCurrentState(false);
          syncUrlHash();
          render();
          break;
        case 'day-next-pending': {
          let nextDay = 365;
          for (let d = 1; d <= 365; d += 1) {
            if (!appState.completedDaySet.has(d)) {
              nextDay = d;
              break;
            }
          }
          appState.activeDay = nextDay;
          if (driver) await driver.persistCurrentState(false);
          syncUrlHash();
          render();
          break;
        }
        case 'select-day':
          appState.activeDay = Number(target.getAttribute('data-day')) || 1;
          if (driver) await driver.persistCurrentState(false);
          appState.tab = 'today';
          syncUrlHash(true);
          render();
          break;
        case 'open-chapter':
          await openChapter(
            target.getAttribute('data-book'),
            Number(target.getAttribute('data-chapter')) || 1,
            true,
          );
          break;
        case 'open-chapter-verse': {
          const rawV = Number(target.getAttribute('data-verse'));
          await openChapter(
            target.getAttribute('data-book'),
            Number(target.getAttribute('data-chapter')) || 1,
            true,
            Number.isInteger(rawV) && rawV >= 1 ? rawV : null,
          );
          break;
        }
        case 'chapter-prev':
          await openChapter(
            appState.activeChapter.bookId,
            Math.max(1, appState.activeChapter.chapter - 1),
            false,
          );
          break;
        case 'chapter-next':
          await openChapter(
            appState.activeChapter.bookId,
            appState.activeChapter.chapter + 1,
            false,
          );
          break;
        case 'toggle-day-complete': {
          const day = Number(target.getAttribute('data-day'));
          const prevUnlockedIds = new Set(
            (appState.gamificationHub ? appState.gamificationHub.badges : [])
              .filter((b) => b.unlocked)
              .map((b) => b.id),
          );
          const done = await repo.toggleDayCompleted(day);
          if (done) {
            markAllDayChaptersVisited(day);
          }
          await refreshRepoSnapshots();
          if (done) {
            const nextSuggestedDay = findNextPendingDay(day);
            const newlyUnlockedIds = (appState.gamificationHub ? appState.gamificationHub.badges : [])
              .filter((b) => b.unlocked && !prevUnlockedIds.has(b.id))
              .map((b) => b.id);
            appState.gamificationModal = {
              kind: 'goal_completed',
              completedDay: day,
              nextSuggestedDay,
              newlyUnlockedIds,
            };
            showToast(
              newlyUnlockedIds.length > 0
                ? 'Meta do Dia ' + day + ' concluída! Nova insígnia desbloqueada!'
                : 'Meta do Dia ' + day + ' concluída! (+25 XP)',
            );
          } else {
            showToast('Dia ' + day + ' desmarcado.');
          }
          render();
          break;
        }
        case 'toggle-prayer-before':
          appState.prayerBeforeOpen = !appState.prayerBeforeOpen;
          render();
          break;
        case 'toggle-prayer-after':
          appState.prayerAfterOpen = !appState.prayerAfterOpen;
          render();
          break;
        case 'toggle-reader-typo':
          appState.showReaderTypography = !appState.showReaderTypography;
          render();
          break;
        case 'tts-play':
          startHumanizedChapterReading(1);
          break;
        case 'tts-play-from':
          startHumanizedChapterReading(Number(target.getAttribute('data-verse')) || 1);
          break;
        case 'tts-pause':
          pauseTts();
          break;
        case 'tts-resume':
          resumeTts();
          break;
        case 'tts-stop':
          stopTts(false);
          break;
        case 'tts-prev':
          stepTtsSegment(-1);
          break;
        case 'tts-next':
          stepTtsSegment(1);
          break;
        case 'set-voice-style': {
          const st = target.getAttribute('data-val');
          if (!ALLOWED_VOICE_STYLES.has(st)) return;
          await repo.updatePreferences({ voiceStyle: st });
          await refreshRepoSnapshots();
          if (appState.ttsStatus === 'speaking') {
            startHumanizedChapterReading(appState.ttsCurrentVerse || 1);
          } else {
            render();
          }
          break;
        }
        case 'select-verse': {
          const v = Number(target.getAttribute('data-verse'));
          appState.selectedVerseNum = appState.selectedVerseNum === v ? null : v;
          render();
          break;
        }
        case 'copy-verse': {
          const vNum = Number(target.getAttribute('data-verse'));
          const ch = appState.chapterData;
          const verseObj = ch && ch.verses.find((x) => x.verse === vNum);
          if (ch && verseObj) {
            const citation =
              '«' +
              verseObj.text +
              '» — ' +
              ch.book.name +
              ' ' +
              ch.chapter +
              ', ' +
              verseObj.verse +
              ' (Bíblia Sagrada, Pe. Matos Soares · ' +
              ORGANIZATION_NAME +
              ')';
            if (navigator && typeof navigator.share === 'function') {
              try {
                await navigator.share({ title: ch.book.name + ' ' + ch.chapter + ',' + verseObj.verse, text: citation });
                showToast('Citação compartilhada!');
                break;
              } catch {}
            }
            if (navigator && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
              await navigator.clipboard.writeText(citation);
              showToast('Citação copiada para a área de transferência!');
            } else {
              showToast('Selecione o texto do versículo para copiar.');
            }
          }
          break;
        }
        case 'toggle-bookmark': {
          const v = Number(target.getAttribute('data-verse'));
          const added = await repo.toggleBookmark(
            appState.activeChapter.bookId,
            appState.activeChapter.chapter,
            v,
          );
          await refreshRepoSnapshots();
          showToast(added ? 'Versículo adicionado aos favoritos.' : 'Favorito removido.');
          render();
          break;
        }
        case 'remove-bookmark':
          await repo.removeBookmark(target.getAttribute('data-id'));
          await refreshRepoSnapshots();
          render();
          break;
        case 'open-day-note': {
          const existing = appState.notes.find(
            (n) => n.targetType === 'day' && n.day === appState.activeDay,
          );
          appState.noteModal = {
            mode: 'day',
            day: appState.activeDay,
            initialContent: existing ? existing.content : '',
            noteId: existing ? existing.id : null,
          };
          render();
          break;
        }
        case 'open-verse-note': {
          const v = Number(target.getAttribute('data-verse'));
          const existing = appState.notes.find(
            (n) =>
              n.targetType === 'verse' &&
              n.bookId === appState.activeChapter.bookId &&
              n.chapter === appState.activeChapter.chapter &&
              n.verse === v,
          );
          appState.noteModal = {
            mode: 'verse',
            bookId: appState.activeChapter.bookId,
            chapter: appState.activeChapter.chapter,
            verse: v,
            initialContent: existing ? existing.content : '',
            noteId: existing ? existing.id : null,
          };
          render();
          break;
        }
        case 'edit-existing-note': {
          const note = appState.notes.find((n) => n.id === target.getAttribute('data-id'));
          if (note) {
            appState.noteModal = {
              mode: note.targetType,
              day: note.day,
              bookId: note.bookId,
              chapter: note.chapter,
              verse: note.verse,
              initialContent: note.content,
              noteId: note.id,
            };
            render();
          }
          break;
        }
        case 'modal-close':
          appState.noteModal = null;
          render();
          break;
        case 'modal-save-note': {
          const ta = document.getElementById('note-modal-textarea');
          const content = stripControlChars(ta ? ta.value : '', 4000).trim();
          if (!content) {
            showToast('Escreva uma anotação antes de salvar.');
            return;
          }
          const m = appState.noteModal;
          if (m.mode === 'day') await repo.upsertDayNote(m.day, content);
          else await repo.upsertVerseNote(m.bookId, m.chapter, m.verse, content);
          appState.noteModal = null;
          await refreshRepoSnapshots();
          showToast('Nota pessoal salva!');
          render();
          break;
        }
        case 'modal-delete-note':
          if (appState.noteModal && appState.noteModal.noteId) {
            await repo.deleteNote(appState.noteModal.noteId);
            appState.noteModal = null;
            await refreshRepoSnapshots();
            showToast('Nota removida.');
            render();
          }
          break;
        case 'delete-note':
          await repo.deleteNote(target.getAttribute('data-id'));
          await refreshRepoSnapshots();
          render();
          break;
        case 'set-month':
          appState.selectedMonthIdx = Number(target.getAttribute('data-val')) || 0;
          render();
          break;
        case 'set-plan-status':
          appState.planStatusFilter = target.getAttribute('data-val');
          render();
          break;
        case 'set-plan-section':
          appState.planSectionFilter = target.getAttribute('data-val');
          render();
          break;
        case 'clear-plan-filters':
          appState.planStatusFilter = 'all';
          appState.planSectionFilter = 'all';
          render();
          break;
        case 'set-study-tab':
          appState.studySubTab = target.getAttribute('data-val');
          syncUrlHash(false);
          render();
          break;
        case 'set-search-section':
          appState.searchSection = target.getAttribute('data-val');
          await runSearch();
          render();
          break;
        case 'quick-search':
          appState.searchQuery = target.getAttribute('data-val');
          await runSearch();
          render();
          break;
        case 'clear-search':
          appState.searchQuery = '';
          appState.searchSection = 'all';
          appState.searchHits = [];
          render();
          break;
        case 'set-theme': {
          const tVal = target.getAttribute('data-val');
          if (!ALLOWED_THEMES.has(tVal)) return;
          await repo.updatePreferences({ theme: tVal });
          await refreshRepoSnapshots();
          render();
          break;
        }
        case 'font-dec':
        case 'font-inc': {
          const idx = Math.max(
            0,
            FONT_SCALE_STEPS.findIndex((s) => Math.abs(s - appState.preferences.fontScale) < 0.03),
          );
          const nextIdx =
            action === 'font-dec'
              ? Math.max(0, idx - 1)
              : Math.min(FONT_SCALE_STEPS.length - 1, idx + 1);
          await repo.updatePreferences({ fontScale: FONT_SCALE_STEPS[nextIdx] });
          await refreshRepoSnapshots();
          render();
          break;
        }
        case 'set-spacing': {
          const spVal = target.getAttribute('data-val');
          if (!ALLOWED_SPACINGS.has(spVal)) return;
          await repo.updatePreferences({ lineSpacing: spVal });
          await refreshRepoSnapshots();
          render();
          break;
        }
        case 'toggle-pref': {
          const key = target.getAttribute('data-key');
          const allowedBooleans = new Set([
            'showVerseNumbers',
            'cleanReadingMode',
            'reduceMotion',
            'showLiturgicalPrayers',
          ]);
          if (!allowedBooleans.has(key)) return;
          await repo.updatePreferences({ [key]: !appState.preferences[key] });
          await refreshRepoSnapshots();
          render();
          break;
        }
        case 'set-grace': {
          const gVal = Number(target.getAttribute('data-val'));
          if (gVal !== 0 && gVal !== 1 && gVal !== 2) return;
          await repo.updatePreferences({ streakGraceDays: gVal });
          await refreshRepoSnapshots();
          render();
          break;
        }
        case 'set-tts-rate': {
          const rVal = Number(target.getAttribute('data-val'));
          if (!Number.isFinite(rVal) || rVal < 0.7 || rVal > 1.4) return;
          await repo.updatePreferences({ ttsRate: rVal });
          await refreshRepoSnapshots();
          render();
          break;
        }
        case 'run-audit':
          if (!isAuthorizedAdmin()) {
            showToast('Ação restrita ao administrador.');
            return;
          }
          appState.integrityReport = repo.getPlanIntegrityReport();
          render();
          break;
        case 'export-backup': {
          if (!isAuthorizedAdmin()) {
            showToast('Ação restrita ao administrador.');
            return;
          }
          const backup = {
            author: ORGANIZATION_NAME,
            exportedAt: new Date().toISOString(),
            activeDay: appState.activeDay,
            completedDays: await repo.getCompletedDays(),
            bookmarks: await repo.listBookmarks(),
            notes: await repo.listNotes(),
            preferences: await repo.getPreferences(),
          };
          const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'lectio365-reavivamento-backup-admin.json';
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 2000);
          showToast('Backup administrativo exportado.');
          break;
        }
        case 'ask-reset':
          appState.confirmReset = true;
          render();
          break;
        case 'cancel-reset':
          appState.confirmReset = false;
          render();
          break;
        case 'confirm-reset':
          await repo.resetProgress();
          appState.confirmReset = false;
          appState.readChapterKeys = new Set();
          saveReadChapterKeys(appState.authUser, appState.readChapterKeys);
          await refreshRepoSnapshots();
          showToast('Progresso do plano anual reiniciado.');
          render();
          break;
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Erro ao executar ação.');
    }
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') {
      if (appState.gamificationModal) {
        appState.gamificationModal = null;
        render();
      } else if (appState.adminPinModalOpen) {
        appState.adminPinModalOpen = false;
        render();
      } else if (appState.accountModalOpen) {
        appState.accountModalOpen = false;
        render();
      } else if (appState.noteModal) {
        appState.noteModal = null;
        render();
      } else if (appState.tab === 'reader' && appState.preferences.cleanReadingMode) {
        void repo.updatePreferences({ cleanReadingMode: false }).then(refreshRepoSnapshots).then(render);
      }
    } else if (
      appState.tab === 'reader' &&
      !appState.gamificationModal &&
      !appState.noteModal &&
      !appState.accountModalOpen &&
      !appState.adminPinModalOpen &&
      document.activeElement &&
      document.activeElement.tagName !== 'INPUT' &&
      document.activeElement.tagName !== 'TEXTAREA' &&
      document.activeElement.tagName !== 'SELECT'
    ) {
      if (ev.key === 'ArrowLeft' && appState.activeChapter.chapter > 1) {
        void openChapter(appState.activeChapter.bookId, appState.activeChapter.chapter - 1, false);
      } else if (
        ev.key === 'ArrowRight' &&
        appState.chapterData &&
        appState.activeChapter.chapter < appState.chapterData.book.chapters
      ) {
        void openChapter(appState.activeChapter.bookId, appState.activeChapter.chapter + 1, false);
      }
    }
  });

  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    const handleHardwareBackOrRoute = () => {
      if (appState.gamificationModal) {
        appState.gamificationModal = null;
        render();
        return;
      }
      if (appState.noteModal) {
        appState.noteModal = null;
        render();
        return;
      }
      if (appState.accountModalOpen) {
        appState.accountModalOpen = false;
        render();
        return;
      }
      if (appState.adminPinModalOpen) {
        appState.adminPinModalOpen = false;
        render();
        return;
      }
      void applyRouteFromHash().then(render);
    };
    window.addEventListener('hashchange', handleHardwareBackOrRoute);
    window.addEventListener('popstate', handleHardwareBackOrRoute);
    window.addEventListener('scroll', updateReadingScrollProgress, { passive: true });
    window.addEventListener('focus', () => {
      void checkLiveCalendarRollover();
    });
    window.addEventListener('load', () => {
      if (ensureGoogleIdentityInitialized(true)) {
        mountGoogleButtonIfPresent();
      }
    });
  }

  if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        void checkLiveCalendarRollover();
      }
    });
  }

  async function boot() {
    try {
      driver = createHybridPersistentDriver(
        () => appState.authUser,
        (snapshot) => scheduleCloudPush(snapshot),
      );
      const initialPkg = window.__LECTIO_FULL_CORPUS__
        ? expandCompactCorpus(window.__LECTIO_FULL_CORPUS__)
        : SAMPLE_BIBLE_PACKAGE;
      repo = createBibleRepository(driver, initialPkg);
      await repo.initialize();
      appState.plan = repo.getPlan365();
      appState.desktopSync = driver.isDesktopSynced();
      refreshAvailableVoices();
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.onvoiceschanged = () => {
          refreshAvailableVoices();
          if (appState.tab === 'reader' || appState.tab === 'settings') render();
        };
      }
      appState.readChapterKeys = loadReadChapterKeys(appState.authUser);
      const rawBootHash =
        typeof window !== 'undefined' && window.location && typeof window.location.hash === 'string'
          ? window.location.hash.replace(/^#/, '').trim().toLowerCase()
          : '';
      const hasExplicitDayHash = /^dia\/\d+$/.test(rawBootHash);
      const hasExplicitReaderHash = /^leitor\/[^/]+/.test(rawBootHash);
      await applyRouteFromHash();
      if (!hasExplicitDayHash) {
        const autoAdvanced = await syncActiveDayAfterMidnight({
          alignReaderChapter: !hasExplicitReaderHash,
          persistIfChanged: true,
          notifyUser: false,
        });
        if (!autoAdvanced && !hasExplicitReaderHash && appState.activeDay > 1) {
          alignActiveChapterToDay(appState.activeDay);
        }
      }
      if (appState.tab === 'reader' && appState.activeChapter) {
        markChapterVisited(appState.activeChapter.bookId, appState.activeChapter.chapter);
      }
      await refreshRepoSnapshots();
      scheduleMidnightRollover();

      if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator && isHttpOrigin && !appState.desktopSync) {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      }

      appState.gamificationModal = { kind: 'welcome_streak' };
      render();

      if (!appState.desktopSync && isHttpOrigin) {
        ensureGoogleIdentityInitialized(true);
        setTimeout(() => {
          if (ensureGoogleIdentityInitialized(true)) mountGoogleButtonIfPresent();
        }, 1200);
        const cloudOk = await detectCloudSyncEndpoint();
        appState.cloudSyncSupported = cloudOk;
        if (cloudOk && appState.authUser) {
          await pullAndMergeCloudProfile();
        } else if (cloudOk) {
          render();
        }
      }
    } catch (err) {
      const root = document.getElementById('app');
      if (root) {
        root.innerHTML =
          '<main class="main-stage"><section class="card"><h1>Erro ao inicializar Lectio 365</h1><p>' +
          escapeHtml(err instanceof Error ? err.message : String(err)) +
          '</p></section></main>';
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      void boot();
    });
  } else {
    void boot();
  }
})();
