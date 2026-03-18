import { useState, useEffect } from "react";

const FONT_URL =
  "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap";

const PARTY_COLORS = {
  Svoboda: "#1a5276",
  SDS: "#1a3c6e",
  "NSi/SLS/Fokus": "#2e7d32",
  "Levica/Vesna": "#b71c1c",
  SD: "#c62828",
  Demokrati: "#0277bd",
  "Resni.ca": "#e65100",
  SNS: "#4a148c",
  Prerod: "#37474f",
};

const PARTY_DESC = {
  Svoboda:
    "Socialno-liberalna stranka. Poudarja odprto družbo, zeleni prehod, vladavino prava in tesno vključenost v EU.",
  SDS:
    "Konservativna krščansko-demokratska stranka. Zagovarja nižje davke, trdno varnostno politiko in ohranjanje kulturne identitete.",
  "NSi/SLS/Fokus":
    "Desnosredinska koalicija treh strank. Prioritete so razumni davki, dostopno zdravstvo, dostopna stanovanja in krepitev pravne države.",
  "Levica/Vesna":
    "Zeleno-leva koalicija. Zagovarja socialno pravičnost, okoljsko politiko, ekonomsko demokracijo in umik iz NATA.",
  SD:
    "Socialdemokratska stranka. Osredotoča se na blaginjo, socialno državo, zeleni prehod in enakopravnost.",
  Demokrati:
    "Desnosredinska stranka Anžeta Logarja. Poudarja podjetništvo, deregulacijo, tehnološki razvoj in krepitev obrambe.",
  "Resni.ca":
    "Stranka s poudarkom na boju proti korupciji, nižjih davkih, suvereni demokraciji in odpravi nepremičninskega davka.",
  SNS:
    "Nacionalistična stranka. Zahteva strogo upravljanje migracij, temeljito reformo EU in zaščito slovenskega naroda.",
  Prerod:
    "Levosredinska stranka Vladimirja Prebiliča. Zagovarja delujočo državo, regionalizacijo in modernizacijo javnih storitev.",
};

const questions = [
  {
    id: 1,
    topic: "Davki",
    text: "Kakšna naj bo dohodninska obremenitev dela v Sloveniji?",
    answers: [
      {
        text: "Splošno olajšavo je treba bistveno dvigniti – do 10.500 EUR –, da bo neto plača višja in delo bolj nagrajeno.",
        weights: { SDS: 3, "NSi/SLS/Fokus": 3, Demokrati: 2, "Resni.ca": 2 },
      },
      {
        text: "Davčni sistem mora biti pravičen in stabilen; postopna razbremenitev nizkih dohodkov ob ohranjanju fiskalne vzdržnosti.",
        weights: { Svoboda: 3, SD: 2, Prerod: 3 },
      },
      {
        text: "Večja progresivnost – bogatejši plačajo več, revnejši manj; izkupiček se nameni kakovostnim javnim storitvam.",
        weights: { "Levica/Vesna": 3, SD: 2 },
      },
      {
        text: "Ničelna davčna stopnja do povprečne plače, odprava progresije in socialna kapica – država pobira manj, delavci dobijo več.",
        weights: { "Resni.ca": 3, SNS: 2, Demokrati: 2 },
      },
    ],
  },
  {
    id: 2,
    topic: "Zdravstvo",
    text: "Kako naj Slovenija reši problem dolgih čakalnih vrst v zdravstvu?",
    answers: [
      {
        text: "Javno zdravstvo mora ostati temelj; treba je vlagati v javne kapacitete in digitalizacijo, zasebniki pa sistem dopolnjujejo.",
        weights: { Svoboda: 3, SD: 3, Prerod: 2 },
      },
      {
        text: "Odpraviti je treba ideološke spore z zdravniki; zasebni izvajalci morajo enakopravno vstopiti v sistem – denar sledi bolniku.",
        weights: { "NSi/SLS/Fokus": 3, SDS: 2, Demokrati: 3 },
      },
      {
        text: "Zdravstvo mora biti v celoti javno in brez dopolnilnega zavarovanja; vse storitve se financirajo iz davkov.",
        weights: { "Levica/Vesna": 3, "Resni.ca": 2 },
      },
      {
        text: "Spodbujati je treba preventivo in krepitev primarne ravni; odpraviti birokratske ovire, ki zavirajo zdravnike pri delu.",
        weights: { "NSi/SLS/Fokus": 2, Demokrati: 2, SDS: 2, Prerod: 2 },
      },
    ],
  },
  {
    id: 3,
    topic: "Stanovanja",
    text: "Kako reševati stanovanjski problem za mlade?",
    answers: [
      {
        text: "Država mora zgraditi vsaj 20.000 novih javnih najemnih stanovanj do leta 2032 – trg tega problema sam ne more rešiti.",
        weights: { "Levica/Vesna": 3, SD: 2, Prerod: 2 },
      },
      {
        text: "Poenostaviti je treba gradbena dovoljenja, spodbujati gradnjo z davčnimi olajšavami in krepiti stanovanjske sklade.",
        weights: { "NSi/SLS/Fokus": 3, SDS: 2, Demokrati: 2 },
      },
      {
        text: "Kombinacija: javne najemniške sheme za socialno ranljive in spodbude za lastniško stanovanjsko gradnjo za mlade.",
        weights: { Svoboda: 3, SD: 2, Prerod: 3 },
      },
      {
        text: "Slovencem se oprosti davek pri nakupu prvega stanovanja; trg – ne država – naj uravnava ponudbo in cene.",
        weights: { SNS: 3, "Resni.ca": 2, SDS: 2 },
      },
    ],
  },
  {
    id: 4,
    topic: "Migracije",
    text: "Kakšna naj bo politika do priseljevanja v Slovenijo?",
    answers: [
      {
        text: "Ilegalne migracije je treba učinkovito preprečevati z nadzorom meja; urejene delovne migracije pa so dobrodošle za zapolnitev kadrovskih vrzeli.",
        weights: { Svoboda: 2, SDS: 2, Demokrati: 2, Prerod: 2 },
      },
      {
        text: "Stroge kvote, popolna zaustavitev ilegalnih migracij, hitra deportacija in azil zgolj na uradnih vstopnih točkah.",
        weights: { SNS: 3, SDS: 3, "Resni.ca": 2 },
      },
      {
        text: "Slovenija mora spoštovati mednarodne azilne konvencije; solidarnost z begunci je moralna in pravna obveza.",
        weights: { "Levica/Vesna": 3, SD: 2, Svoboda: 2 },
      },
      {
        text: "Priseljevanje je treba urediti s sistemom upravljanja delovnih migracij; ne sme biti prepuščeno samovolji trga.",
        weights: { Prerod: 3, SD: 2, "NSi/SLS/Fokus": 2 },
      },
    ],
  },
  {
    id: 5,
    topic: "Energetika",
    text: "Kakšna naj bo energetska prihodnost Slovenije?",
    answers: [
      {
        text: "Jedrska energija je hrbtenica dolgoročne energetske varnosti in znižanja emisij – čas je za odločitev o gradnji novega bloka.",
        weights: { SDS: 3, "NSi/SLS/Fokus": 3, Demokrati: 3, "Resni.ca": 3 },
      },
      {
        text: "Zeleni prehod: masivno vlaganje v obnovljive vire – sončno, vetrno in vodno energijo; jedrska ostaja le prehodna rešitev.",
        weights: { Svoboda: 3, SD: 3, Prerod: 2 },
      },
      {
        text: "Takojšen izhod iz jedrske in fosilnih virov; 100-odstotni prehod na obnovljive vire do leta 2040.",
        weights: { "Levica/Vesna": 3 },
      },
      {
        text: "Energetska neodvisnost je strateška prioriteta: jedrska osnova plus domači obnovljivi viri – čim manj uvozne odvisnosti.",
        weights: { Prerod: 3, Demokrati: 2, SDS: 2 },
      },
    ],
  },
  {
    id: 6,
    topic: "Evropska unija",
    text: "Kakšna naj bo vloga Slovenije v Evropski uniji?",
    answers: [
      {
        text: "Slovenija mora biti aktivna in vplivna članica EU; poglabljanje evropskega sodelovanja je naša strateška prihodnost.",
        weights: { Svoboda: 3, SD: 3, Prerod: 3, Demokrati: 2 },
      },
      {
        text: "EU je treba reformirati v smeri večje subsidiarnosti; Slovenija mora zavarovati suverenost pri ključnih odločitvah.",
        weights: { SDS: 3, "NSi/SLS/Fokus": 2, Demokrati: 2 },
      },
      {
        text: "EU mora postati bolj socialna in okoljsko odgovorna; Slovenija mora glasneje zagovarjati delavce in podnebje na ravni EU.",
        weights: { "Levica/Vesna": 3, SD: 2 },
      },
      {
        text: "Slovenija mora temeljito prevetriti razmerje z EU; ob neuspehu reform je treba resno razmisliti o izstopu.",
        weights: { SNS: 3, "Resni.ca": 2 },
      },
    ],
  },
  {
    id: 7,
    topic: "Obramba",
    text: "Kako naj Slovenija zagotovi svojo varnost?",
    answers: [
      {
        text: "NATO ostaja temelj naše obrambe; Slovenija mora čim prej doseči cilj dveh odstotkov BDP za oborožene sile.",
        weights: { SDS: 3, "NSi/SLS/Fokus": 2, Demokrati: 3 },
      },
      {
        text: "Slovenija mora krepiti obrambo znotraj skupnega evropskega varnostnega okvira; obramba do 2,5 odstotka BDP z razumnimi roki.",
        weights: { Svoboda: 2, SD: 2, Prerod: 3, Demokrati: 2 },
      },
      {
        text: "Slovenija naj zapusti NATO in skupaj z EU oblikuje novo varnostno arhitekturo brez ameriškega vodenja.",
        weights: { "Levica/Vesna": 3 },
      },
      {
        text: "Obrambni izdatki naj rastejo postopno in premišljeno; vojska mora biti profesionalna in resnično sposobna, ne le papirna zaveza.",
        weights: { "Resni.ca": 2, SNS: 2, Prerod: 2 },
      },
    ],
  },
  {
    id: 8,
    topic: "Šolstvo",
    text: "Katera je najpomembnejša prioriteta v izobraževalnem sistemu?",
    answers: [
      {
        text: "Šolstvo mora razvijati kritično mišljenje, digitalne veščine in okoljsko pismenost; učna vsebina mora slediti prihodnosti.",
        weights: { Svoboda: 3, SD: 2, "Levica/Vesna": 2 },
      },
      {
        text: "Tesnejše sodelovanje s podjetji, dualni sistem vajeništva in usmerjenost v poklice, ki jih trg dela dejansko potrebuje.",
        weights: { Demokrati: 3, "NSi/SLS/Fokus": 3, SDS: 2 },
      },
      {
        text: "Brezplačno šolstvo na vseh ravneh, vključno z vrtcem; kakovostno znanje ne sme biti privilegij premožnih.",
        weights: { "Levica/Vesna": 3, SD: 3, Prerod: 2 },
      },
      {
        text: "Šola mora vzgajati v skladu z vrednotami in narodno identiteto; preprečiti je treba ideološko indoktrinacijo učencev.",
        weights: { SNS: 3, SDS: 2, "Resni.ca": 2 },
      },
    ],
  },
  {
    id: 9,
    topic: "Okolje",
    text: "Kako ambiciozna naj bo okoljska in podnebna politika?",
    answers: [
      {
        text: "Slovenija mora do leta 2050 doseči ogljično nevtralnost; zeleni prehod je hkrati gospodarska priložnost za nova delovna mesta.",
        weights: { Svoboda: 3, SD: 3, Prerod: 2 },
      },
      {
        text: "Podnebni cilji so smiselni, a morajo upoštevati konkurenčnost gospodarstva; zelene politike ne smejo uničevati delovnih mest.",
        weights: { "NSi/SLS/Fokus": 3, SDS: 2, Demokrati: 2 },
      },
      {
        text: "Takoj ukiniti subvencije fosilnim gorivom, uvesti ogljični davek in z zavezujočimi cilji zaščititi biotsko raznovrstnost.",
        weights: { "Levica/Vesna": 3 },
      },
      {
        text: "Okolje je vrednota, a ukrepanje mora biti praktično, ne ideološko; prehitre spremembe škodijo kmetom in malim podjetjem.",
        weights: { SDS: 2, "Resni.ca": 2, SNS: 2 },
      },
    ],
  },
  {
    id: 10,
    topic: "Korupcija",
    text: "Kako se najučinkoviteje spopasti s korupcijo v Sloveniji?",
    answers: [
      {
        text: "Okrepiti je treba neodvisne institucije – sodišča, KPK, računsko sodišče –, ki delujejo brez vmešavanja politike.",
        weights: { Svoboda: 3, SD: 2, Prerod: 3, Demokrati: 2 },
      },
      {
        text: "Korupcija je sistemski problem; potreben je zakon o prevladi nacionalnega interesa in absolutna ničelna toleranca.",
        weights: { "Resni.ca": 3, SNS: 2 },
      },
      {
        text: "Transparentnost financiranja strank, lobistov in medijev je ključ; boj proti korupciji mora začeti s politiko samo.",
        weights: { "Levica/Vesna": 3, SD: 2, Prerod: 2 },
      },
      {
        text: "Korupcija nastaja tam, kjer je preveč državnega vmešavanja; deregulacija in manj birokracije zmanjšata korupcijska tveganja.",
        weights: { Demokrati: 3, SDS: 2, "Resni.ca": 2 },
      },
    ],
  },
  {
    id: 11,
    topic: "Pokojnine",
    text: "Kako zagotoviti vzdržen pokojninski sistem ob staranju prebivalstva?",
    answers: [
      {
        text: "Pokojnine morajo biti dostojne; sistem je treba financirati z rastjo gospodarstva in prilagojenimi prispevki, ne z varčevalnimi ukrepi.",
        weights: { SD: 3, Svoboda: 2, Prerod: 2 },
      },
      {
        text: "Spodbujati je treba daljše ostajanje v zaposlitvi, upokojencem omogočiti delo brez rezanja pokojnine in povečati nataliteto.",
        weights: { "NSi/SLS/Fokus": 3, SDS: 2, SNS: 2 },
      },
      {
        text: "Pokojnine morajo bistveno porasti; financirati jih je treba z davki na kapital in visoke dohodke, ne zgolj s prispevki delavcev.",
        weights: { "Levica/Vesna": 3, "Resni.ca": 2 },
      },
      {
        text: "Uvesti je treba delni kapitalski steber; posameznik sam varčuje za del pokojnine, država zagotavlja le osnovno socialno mrežo.",
        weights: { Demokrati: 3, SDS: 2, "Resni.ca": 2 },
      },
    ],
  },
  {
    id: 12,
    topic: "Gospodarstvo",
    text: "Kakšna naj bo vloga države v gospodarstvu?",
    answers: [
      {
        text: "Država mora biti aktiven razvojni partner – spodbujati inovacije, strateške panoge in odgovorno upravljati javna podjetja.",
        weights: { SD: 3, Svoboda: 2, Prerod: 3 },
      },
      {
        text: "Manj birokracije, manj regulacije, nižji davki – država odstranjuje ovire in ustvarja pogoje, trg pa ustvarja bogastvo.",
        weights: { Demokrati: 3, SDS: 3, "NSi/SLS/Fokus": 2, "Resni.ca": 2 },
      },
      {
        text: "Krepitev lastništva zaposlenih, zadrug in socialnih podjetij; ekonomija mora biti demokratična, ne le učinkovita.",
        weights: { "Levica/Vesna": 3, SD: 2 },
      },
      {
        text: "Posebne ekonomske cone, selektivna skladnost z regulativo EU in energetska neodvisnost kot temelj gospodarske suverenosti.",
        weights: { "Resni.ca": 3, SNS: 2 },
      },
    ],
  },
  {
    id: 13,
    topic: "Digitalizacija",
    text: "Kako napredovati na področju digitalizacije javnih storitev?",
    answers: [
      {
        text: "Digitalizacija mora biti postopna in vključujoča; ne sme izključevati starejših ali socialno ranljivih skupin.",
        weights: { SD: 3, Svoboda: 2, Prerod: 2 },
      },
      {
        text: "Slovenija mora postati digitalni prvak – e-uprava, umetna inteligenca v zdravstvu in izobraževanju ter pametno odločanje.",
        weights: { Demokrati: 3, Svoboda: 2, Prerod: 3 },
      },
      {
        text: "Digitalizacija mora potekati ob strogem varstvu osebnih podatkov; javne platforme ne smejo biti v rokah zasebnih korporacij.",
        weights: { "Levica/Vesna": 3, SD: 2 },
      },
      {
        text: "Uvesti je treba spletne volitve, referendum po švicarskem vzoru in celotno e-upravo – brez papirnih nadomestil.",
        weights: { SNS: 3, "Resni.ca": 2 },
      },
    ],
  },
  {
    id: 14,
    topic: "Socialna politika",
    text: "Kdo bi moral biti upravičen do socialne pomoči v Sloveniji?",
    answers: [
      {
        text: "Vsi, ki pomoč potrebujejo, ne glede na poreklo; socialna država mora temeljiti na pravici, ne na narodnosti.",
        weights: { "Levica/Vesna": 3, SD: 3, Svoboda: 2 },
      },
      {
        text: "Prednost imajo tisti, ki so prispevali v sistem; socialna pomoč mora aktivirati prejemnike, ne ustvarjati trajne odvisnosti.",
        weights: { Demokrati: 3, "NSi/SLS/Fokus": 2, Prerod: 2 },
      },
      {
        text: "Socialna varnost mora biti zagotovljena vsem, ki v Sloveniji dolgoročno živijo in delajo – prednost imajo slovenskie državljani.",
        weights: { SNS: 3, SDS: 2, "Resni.ca": 2 },
      },
      {
        text: "Socialni transferji morajo biti ciljno usmerjeni in vezani na aktivno iskanje zaposlitve ali vključenost v izobraževanje.",
        weights: { SDS: 3, Demokrati: 2, "NSi/SLS/Fokus": 2 },
      },
    ],
  },
  {
    id: 15,
    topic: "Demokracija",
    text: "Kako okrepiti demokratično participacijo državljanov?",
    answers: [
      {
        text: "Vključiti je treba civilno družbo, nevladne organizacije in mlade v odločanje; posvetovalni procesi morajo biti obvezni.",
        weights: { Svoboda: 3, SD: 2, "Levica/Vesna": 2, Prerod: 2 },
      },
      {
        text: "Uvesti je treba obvezne referendume ob ustavnih spremembah in ključnih odločitvah – neposredna demokracija po švicarskem vzoru.",
        weights: { SNS: 3, "Resni.ca": 3 },
      },
      {
        text: "Ekonomska demokracija je temelj politične; moč odločanja mora priti do delavcev in skupnosti, ne le do politične elite.",
        weights: { "Levica/Vesna": 3 },
      },
      {
        text: "Regionalizacija in decentralizacija – odločitve morajo biti sprejete čim bliže ljudem, ne v osrednjem državnem aparatu.",
        weights: { Prerod: 3, "NSi/SLS/Fokus": 2, SDS: 2 },
      },
    ],
  },
];

const PARTIES = Object.keys(PARTY_COLORS);
const LETTERS = ["A", "B", "C", "D"];

// ─── Scoring ──────────────────────────────────────────────────────────────────
function calcScores(answers) {
  const raw = {};
  const possible = {};
  PARTIES.forEach((p) => { raw[p] = 0; possible[p] = 0; });

  // Compute max possible per party (sum of max weight across all questions)
  questions.forEach((q) => {
    const partyMaxInQ = {};
    q.answers.forEach((a) => {
      Object.entries(a.weights).forEach(([party, w]) => {
        partyMaxInQ[party] = Math.max(partyMaxInQ[party] || 0, w);
      });
    });
    Object.entries(partyMaxInQ).forEach(([party, w]) => {
      possible[party] += w;
    });
  });

  answers.forEach(({ q, a }) => {
    if (a === null) return;
    const answer = questions[q].answers[a];
    Object.entries(answer.weights).forEach(([party, w]) => {
      raw[party] += w;
    });
  });

  const result = {};
  PARTIES.forEach((p) => {
    result[p] = possible[p] > 0 ? Math.min(100, Math.round((raw[p] / possible[p]) * 100)) : 0;
  });
  return result;
}

function getMatchingTopics(party, answers) {
  const matched = [];
  answers.forEach(({ q, a }) => {
    if (a === null) return;
    const answer = questions[q].answers[a];
    if ((answer.weights[party] || 0) >= 2) {
      matched.push(questions[q].topic);
    }
  });
  return [...new Set(matched)];
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function App() {
  const [phase, setPhase] = useState("intro");
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [scores, setScores] = useState({});
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap";
    document.head.appendChild(link);
    document.title = "Volilni kompas · Slovenija 2026";
  }, []);

  const progress =
    phase === "result" ? 100 : phase === "quiz" ? (current / questions.length) * 100 : 0;

  function advance(answerIdx) {
    const newAnswers = [...answers, { q: current, a: answerIdx }];
    setAnswers(newAnswers);
    setVisible(false);
    setTimeout(() => {
      if (current + 1 >= questions.length) {
        setScores(calcScores(newAnswers));
        setPhase("result");
      } else {
        setCurrent((c) => c + 1);
        setSelected(null);
        setVisible(true);
      }
    }, 280);
  }

  const topParties = Object.entries(scores).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const allSorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);

  // ── Shared style tokens ──────────────────────────────────────────────────────
  const S = {
    serif: { fontFamily: "'Playfair Display', Georgia, serif" },
    sans: { fontFamily: "'DM Sans', system-ui, sans-serif" },
    bg: "#fafaf8",
    ink: "#1a1a1a",
    muted: "#888",
    border: "#e2ddd6",
    cardBg: "#ffffff",
    pillBg: "#f2ede6",
  };

  return (
    <div style={{ ...S.sans, background: S.bg, minHeight: "100vh", color: S.ink }}>
      {/* ── Progress bar ── */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: 3, background: "#e8e4dd", zIndex: 200 }}>
        <div
          style={{
            height: "100%",
            background: S.ink,
            width: `${progress}%`,
            transition: "width 0.55s cubic-bezier(0.4,0,0.2,1)",
          }}
        />
      </div>

      {/* ── Masthead ── */}
      <div
        style={{
          textAlign: "center",
          padding: "28px 24px 0",
          fontSize: 11,
          letterSpacing: "0.12em",
          fontWeight: 500,
          color: S.muted,
          textTransform: "uppercase",
        }}
      >
        Volilni kompas &middot; Slovenija 2026
      </div>

      <div style={{ maxWidth: 700, margin: "0 auto", padding: "0 20px 80px" }}>

        {/* ═════════════ INTRO ═════════════ */}
        {phase === "intro" && (
          <div style={{ paddingTop: 72, textAlign: "center" }}>
            <h1
              style={{
                ...S.serif,
                fontSize: "clamp(38px,6vw,58px)",
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: "-0.01em",
                marginBottom: 24,
              }}
            >
              Katera stranka<br />se ujema z vami?
            </h1>
            <p
              style={{
                fontSize: 17,
                fontWeight: 300,
                color: "#555",
                lineHeight: 1.7,
                maxWidth: 480,
                margin: "0 auto 48px",
              }}
            >
              Odgovorite na 15 vprašanj iz volilnih programov strank za parlamentarne
              volitve 2026 in preverite, katera politična stran je vam najbližje.
            </p>

            <button
              onClick={() => setPhase("quiz")}
              style={{
                background: S.ink,
                color: "#fff",
                border: "none",
                borderRadius: 2,
                padding: "16px 52px",
                fontSize: 15,
                fontWeight: 500,
                cursor: "pointer",
                letterSpacing: "0.04em",
              }}
              onMouseOver={(e) => (e.currentTarget.style.opacity = "0.8")}
              onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
            >
              Začni kviz
            </button>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: 48,
                marginTop: 52,
              }}
            >
              {[["15", "vprašanj"], ["9", "strank"], ["~5 min", "čas"]].map(([n, l]) => (
                <div key={l} style={{ textAlign: "center" }}>
                  <span style={{ ...S.serif, fontSize: 28, fontWeight: 700, display: "block" }}>{n}</span>
                  <span style={{ fontSize: 11, color: S.muted, letterSpacing: "0.08em", textTransform: "uppercase" }}>{l}</span>
                </div>
              ))}
            </div>

            <div style={{ width: 40, height: 1, background: "#ddd", margin: "52px auto 0" }} />
            <p style={{ fontSize: 12, color: "#aaa", marginTop: 16, lineHeight: 1.6 }}>
              Odgovori temeljijo izključno na objavljenih volilnih programih strank.
            </p>
          </div>
        )}

        {/* ═════════════ QUIZ ═════════════ */}
        {phase === "quiz" && (
          <div style={{ paddingTop: 56 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
              <span
                style={{
                  fontSize: 11,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: S.muted,
                  fontWeight: 500,
                }}
              >
                {questions[current].topic}
              </span>
              <span style={{ fontSize: 13, color: "#bbb" }}>
                {current + 1}&thinsp;/&thinsp;{questions.length}
              </span>
            </div>

            <h2
              style={{
                ...S.serif,
                fontSize: "clamp(20px,3.5vw,27px)",
                fontWeight: 600,
                lineHeight: 1.35,
                letterSpacing: "-0.01em",
                marginBottom: 30,
              }}
            >
              {questions[current].text}
            </h2>

            {/* Answers */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 10,
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(8px)",
                transition: "opacity 0.26s ease, transform 0.26s ease",
              }}
            >
              {questions[current].answers.map((answer, idx) => {
                const isSel = selected === idx;
                return (
                  <div
                    key={idx}
                    onClick={() => setSelected(idx)}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 14,
                      padding: "15px 18px",
                      border: isSel ? `1.5px solid ${S.ink}` : `1.5px solid ${S.border}`,
                      borderRadius: 3,
                      background: isSel ? "#f4f1ec" : S.cardBg,
                      cursor: "pointer",
                      transition: "border-color 0.14s, background 0.14s",
                    }}
                  >
                    <span
                      style={{
                        flexShrink: 0,
                        width: 22,
                        height: 22,
                        borderRadius: "50%",
                        background: isSel ? S.ink : "transparent",
                        border: isSel ? "none" : `1.5px solid #ccc`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 11,
                        fontWeight: 600,
                        color: isSel ? "#fff" : "#999",
                        marginTop: 1,
                        flexShrink: 0,
                      }}
                    >
                      {LETTERS[idx]}
                    </span>
                    <span style={{ fontSize: 15, lineHeight: 1.6, color: "#333" }}>
                      {answer.text}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Actions */}
            <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 28 }}>
              <button
                disabled={selected === null}
                onClick={() => selected !== null && advance(selected)}
                style={{
                  background: selected === null ? "#ccc" : S.ink,
                  color: "#fff",
                  border: "none",
                  borderRadius: 2,
                  padding: "13px 38px",
                  fontSize: 14,
                  fontWeight: 500,
                  cursor: selected === null ? "not-allowed" : "pointer",
                  letterSpacing: "0.04em",
                  transition: "background 0.14s",
                }}
              >
                Naprej
              </button>
              <button
                onClick={() => advance(null)}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#999",
                  fontSize: 13,
                  cursor: "pointer",
                  letterSpacing: "0.02em",
                  textDecoration: "underline",
                  textDecorationColor: "#ddd",
                  padding: "13px 0",
                }}
              >
                Preskoči
              </button>
            </div>
          </div>
        )}

        {/* ═════════════ RESULT ═════════════ */}
        {phase === "result" && (
          <div style={{ paddingTop: 56 }}>
            <h2 style={{ ...S.serif, fontSize: "clamp(26px,4vw,36px)", fontWeight: 700, marginBottom: 8 }}>
              Vaš volilni profil
            </h2>
            <p style={{ color: "#777", fontSize: 14, lineHeight: 1.6, marginBottom: 44 }}>
              Na podlagi vaših odgovorov smo izračunali ujemanje z volilnimi programi devetih strank za volitve 2026.
            </p>

            {/* Top 3 cards */}
            <div style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: S.muted, fontWeight: 500, marginBottom: 16 }}>
              Najboljše ujemanje
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))",
                gap: 14,
                marginBottom: 52,
              }}
            >
              {topParties.map(([party, pct], rank) => {
                const color = PARTY_COLORS[party];
                const topics = getMatchingTopics(party, answers);
                return (
                  <div
                    key={party}
                    style={{
                      border: `1px solid ${S.border}`,
                      borderRadius: 3,
                      overflow: "hidden",
                      background: S.cardBg,
                      boxShadow: rank === 0 ? "0 2px 20px rgba(0,0,0,0.07)" : "none",
                    }}
                  >
                    <div style={{ height: 5, background: color }} />
                    <div style={{ padding: 20 }}>
                      {rank === 0 && (
                        <div style={{ fontSize: 10, color: "#aaa", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 7 }}>
                          Najboljše ujemanje
                        </div>
                      )}
                      <div style={{ ...S.serif, fontSize: 17, fontWeight: 700, marginBottom: 4, lineHeight: 1.2 }}>
                        {party}
                      </div>
                      <div style={{ ...S.serif, fontSize: 30, fontWeight: 700, color, marginBottom: 10 }}>
                        {pct}&thinsp;%
                      </div>
                      <div style={{ fontSize: 12.5, color: "#666", lineHeight: 1.6, marginBottom: 14 }}>
                        {PARTY_DESC[party]}
                      </div>
                      {topics.length > 0 && (
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                          {topics.map((t) => (
                            <span
                              key={t}
                              style={{
                                fontSize: 10,
                                padding: "3px 8px",
                                background: S.pillBg,
                                borderRadius: 2,
                                color: "#666",
                                letterSpacing: "0.04em",
                              }}
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* All parties */}
            <div style={{ borderTop: `1px solid ${S.border}`, paddingTop: 32 }}>
              <div style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: S.muted, fontWeight: 500, marginBottom: 20 }}>
                Vse stranke
              </div>
              {allSorted.map(([party, pct]) => (
                <div key={party} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 13 }}>
                  <span
                    style={{
                      width: 130,
                      fontSize: 13,
                      fontWeight: 500,
                      flexShrink: 0,
                      color: S.ink,
                    }}
                  >
                    {party}
                  </span>
                  <div style={{ flex: 1, background: "#f0ece5", borderRadius: 2, height: 6, overflow: "hidden" }}>
                    <div
                      style={{
                        width: `${pct}%`,
                        height: "100%",
                        background: PARTY_COLORS[party],
                        borderRadius: 2,
                        transition: "width 0.9s cubic-bezier(0.4,0,0.2,1)",
                      }}
                    />
                  </div>
                  <span style={{ width: 38, textAlign: "right", fontSize: 12, color: "#888", flexShrink: 0 }}>
                    {pct}&thinsp;%
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                setPhase("intro");
                setCurrent(0);
                setSelected(null);
                setAnswers([]);
                setScores({});
                setVisible(true);
              }}
              style={{
                marginTop: 44,
                background: "transparent",
                border: `1.5px solid ${S.ink}`,
                borderRadius: 2,
                padding: "12px 36px",
                fontSize: 13,
                cursor: "pointer",
                letterSpacing: "0.04em",
              }}
              onMouseOver={(e) => (e.currentTarget.style.background = "#f0ece5")}
              onMouseOut={(e) => (e.currentTarget.style.background = "transparent")}
            >
              Ponovi kviz
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
