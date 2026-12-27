import altan from './assets/altan-v2.webp'
import fonster from './assets/fonster-v2.webp'
import kok from './assets/kok-v2.webp'
import stomme from './assets/stomme.webp'
import tak from './assets/tak.webp'
import golv from './assets/golv.webp'
import ladugard from './assets/ladugard-v2.webp'
import takkupa from './assets/takkupa.webp'
import kokso from './assets/kokso.webp'
import panel from './assets/panel.webp'
import trall from './assets/trall.webp'
import reglar from './assets/reglar.webp'

// Telefonnumren ligger i den serie som PTS har reserverat för fiktiva sammanhang.
export const company = {
  phone: '070-174 06 40',
  phoneHref: 'tel:+46701740640',
  urgentPhone: '070-174 06 99',
  urgentHref: 'tel:+46701740699',
  email: 'hej@spikochpanik.example',
  address: 'Exempelgatan 4, Mjölby',
  hours: 'Mån–fre 07.00–16.00',
}

export const nav = [
  ['#tjanster', 'Tjänster'],
  ['#sa-gar-det-till', 'Så går det till'],
  ['#rot', 'ROT-kalkyl'],
  ['#byggstandard', 'Byggstandard'],
  ['#projekt', 'Projekt'],
  ['#om-oss', 'Om oss'],
]

export const services = [
  {
    id: 'altan', name: 'Altan och trädäck', icon: 'deck', image: altan,
    alt: 'Trädäck med brett trappstegsparti och räcke vid ett rött trähus',
    text: 'Trädäck, räcken, trappor och pergola. Vi gräver plintarna under frostdjup så att altanen står kvar där vi ställde den.',
    fact: 'Tryckimpregnerat i klass NTR A mot mark och NTR AB ovan mark.',
  },
  {
    id: 'fonster', name: 'Fönster och dörrar', icon: 'window', image: fonster,
    alt: 'Spröjsat fönster och grön ytterdörr på en röd träfasad',
    text: 'Byte eller renovering av fönster, ytterdörrar och altandörrar. Nya foder, rätt drevning och inget mer drag i nacken.',
    fact: 'Vi mäter varje öppning på plats innan något beställs.',
  },
  {
    id: 'kok', name: 'Kök och inredning', icon: 'cabinet', image: kok,
    alt: 'Kök med salviagröna luckor och bänkskiva i ek',
    text: 'Köksmontage, platsbyggda garderober, bokhyllor och trappor. Lådorna stängs mjukt även när du inte gör det.',
    fact: 'Vattentätt underlag under diskbänk, kyl och diskmaskin.',
  },
  {
    id: 'tillbyggnad', name: 'Tillbyggnad och stomme', icon: 'house', image: stomme,
    alt: 'Takstolar och bjälkar i trä mot blå himmel',
    text: 'Större vardagsrum, uterum, garage eller ett litet hus på tomten. Vi hjälper till från första skiss till slutbesked.',
    fact: 'Vi stämmer av lov och anmälan med kommunen innan byggstart.',
  },
  {
    id: 'tak', name: 'Tak och fasad', icon: 'roof', image: tak,
    alt: 'Två snickare lägger röda takpannor på en svensk villa med byggställning',
    text: 'Omläggning av tak, ny råspont, panelbyte och vindskivor. Vi lagar orsaken, inte bara fläcken i innertaket.',
    fact: 'Fallskydd och ställning ingår alltid i offerten.',
  },
  {
    id: 'renovering', name: 'Golv och renovering', icon: 'floor', image: golv,
    alt: 'Snickare med knäskydd lägger ljust trägolv vid ett spröjsat fönster',
    text: 'Golvläggning, innerväggar, listverk och allt det där som blev kvar efter förra ägaren. Vi har sett värre.',
    fact: 'Fuktmätning av underlaget innan nytt golv läggs.',
  },
]

export const panicLevels = [
  {
    label: 'Lugnt', quote: 'Vi drömmer om en altan till sommaren.',
    advice: 'Bästa läget. Med god framförhållning hinner vi planera, jämföra material och kolla om bygget kräver lov.',
    todo: ['Samla bilder på sådant du gillar', 'Mät ytan ungefär, vi mäter ordentligt sen', 'Boka ett kostnadsfritt hembesök'],
    answer: 'Hembesök inom två veckor',
  },
  {
    label: 'Lite skavigt', quote: 'Dörren kärvar. Igen.',
    advice: 'Småfel är billigast att laga medan de är små. En dörr som kärvar kan vara gångjärnen, men också fukt eller en sättning.',
    todo: ['Notera när det började', 'Ta en bild på karm och tröskel', 'Skriv till oss så föreslår vi en åtgärd'],
    answer: 'Svar inom två arbetsdagar',
  },
  {
    label: 'Svajigt', quote: 'Golvet låter som ett spökslott.',
    advice: 'Knarr är oftast ofarligt. Svikt är det inte. Om golvet ger efter vill vi titta på bjälklaget innan något annat görs.',
    todo: ['Markera var golvet sviktar', 'Undvik tung möblering där', 'Boka en besiktning på plats'],
    answer: 'Besök inom en vecka',
  },
  {
    label: 'Svettigt', quote: 'Svågern började. Svågern har slutat.',
    advice: 'Halvfärdiga byggen är vår specialitet. Vi går igenom vad som är gjort, vad som kan sparas och vad som måste göras om.',
    todo: ['Rör inget bärande', 'Spara kvitton och ritningar', 'Bjud svågern på fika ändå'],
    answer: 'Besök inom tre arbetsdagar',
  },
  {
    label: 'Full panik', quote: 'Det regnar. Inne.',
    advice: 'Ring oss direkt. Vi täcker och säkrar först, och pratar om resten när det är torrt.',
    todo: ['Bryt strömmen om vatten är nära el', 'Ställ hinkar, flytta möbler, ta bilder', 'Anmäl skadan till försäkringsbolaget'],
    answer: 'Ring jouren nu',
    urgent: true,
  },
]

export const steps = [
  ['Du hör av dig', 'Ring, mejla eller fyll i formuläret. Bilder och ungefärliga mått räcker långt.', 'Svar inom två arbetsdagar'],
  ['Vi kommer hem till dig', 'Vi mäter, lyssnar och säger ärligt om något är en dålig idé.', 'Kostnadsfritt i Mjölby med omnejd'],
  ['Du får en skriftlig offert', 'Arbete, material och ROT-avdrag på egna rader. Tilläggsarbete görs först när du har sagt ja.', 'Ingen bindning'],
  ['Vi bygger och går igenom', 'Egenkontroll under arbetet och slutgenomgång tillsammans. Vi städar efter oss.', 'Du får dokumentationen'],
]

export const layers = [
  ['Träpanel', 'Ytterpanel i gran som tar emot regn, sol och fotbollar.'],
  ['Luftspalt', 'Spikläkt ger en ventilerad spalt så att fukt bakom panelen torkar ut.'],
  ['Vindskydd', 'Stoppar blåsten från att kyla ner isoleringen.'],
  ['Regelstomme och isolering', 'Reglar med centrumavstånd 600 mm. Isoleringen ska fylla facken helt, utan glipor.'],
  ['Ångspärr', 'Tejpade skarvar hindrar varm inomhusluft från att ta med sig fukt in i väggen.'],
  ['Skiva på insidan', 'Gips på installationsregel. Eldosorna hamnar innanför ångspärren, som förblir hel.'],
]

export const standards = [
  ['Boverkets byggregler', 'De nya reglerna gäller fullt ut sedan 1 juli 2026. Vi håller koll så att du slipper.'],
  ['AMA Hus', 'Branschens beskrivning av fackmässigt utförande. Det är vår lägstanivå.'],
  ['Hantverkarformuläret 17', 'Skriftligt avtal vid reparation och ombyggnad, framtaget med Konsumentverket.'],
  ['Konsumenttjänstlagen', 'Du kan reklamera fel i arbete på din byggnad i upp till tio år.'],
]

export const projects = [
  { title: 'Lockpanel i djupblått', place: 'Skänninge', type: 'Utomhus', image: panel, alt: 'Blåmålad stående träpanel', text: 'Ny panel, luftspalt och vindskydd på en 60-talsvilla.' },
  { title: 'Kök med plats för alla', place: 'Mantorp', type: 'Inomhus', image: kokso, alt: 'Ljust nyrenoverat kök med köksö i ek och öppning mot vardagsrum', text: 'Vägg borttagen, balk inlagd och kök monterat.' },
  { title: 'Fönster i gammal ladugård', place: 'Väderstad', type: 'Utomhus', image: ladugard, alt: 'Litet fyrkantigt vitt fönster med fyra rutor på en faluröd ladugård', text: 'Handgjorda bågar som passar in i den gamla fasaden.' },
  { title: 'Takkupa mot söder', place: 'Boxholm', type: 'Stomme och tak', image: takkupa, alt: 'Röd svensk trävilla med tegeltak och nybyggd takkupa med vitt fönster', text: 'Vinden blev sovrum med ljus och ståhöjd.' },
  { title: 'Altan i varm träton', place: 'Vadstena', type: 'Utomhus', image: trall, alt: 'Mörkoljat trädäck sett ovanifrån', text: 'Raka skruvrader och jämna springor hela vägen.' },
  { title: 'Tillbyggnad på 24 kvadrat', place: 'Mjölby', type: 'Stomme och tak', image: reglar, alt: 'Tillbyggnad med regelstomme och takstolar vid en röd svensk villa', text: 'Stomme rest och under tak på två veckor.' },
]

export const faqs = [
  ['Hur fungerar ROT-avdraget?', 'Avdraget är 30 procent av arbetskostnaden, högst 50 000 kronor per person och år. Vi drar av det direkt på fakturan och ansöker hos Skatteverket. Du behöver äga bostaden, ha betalat tillräckligt med skatt och inte redan ha använt upp årets avdrag. Material och resor räknas inte. Avdraget gäller inte nybyggda fristående hus, som ett garage på tomten, och inte om- eller tillbyggnad av småhus som är yngre än fem år.'],
  ['Behöver jag bygglov?', 'Det beror på vad du bygger och var. Reglerna ändrades den 1 december 2025 och många altaner, mindre tillbyggnader och komplementbyggnader kan byggas utan lov, med villkor för bland annat yta, höjd och avstånd till tomtgräns. Vissa arbeten kräver ändå en anmälan. Vi går igenom ditt fall innan offerten, och kommunen har alltid sista ordet.'],
  ['Är priset i offerten fast?', 'Du väljer. Vid tydliga jobb lämnar vi fast pris. Vid renoveringar där vi inte ser vad som gömmer sig bakom väggen kan löpande räkning vara rimligare, och då kommer vi överens om ett ungefärligt pris och stämmer av under vägen.'],
  ['Kan jag köpa materialet själv?', 'Ja. Hör av dig före köpet så kontrollerar vi mått och kvalitet. Tänk på att vi ansvarar för arbetet, men inte för fel i material som du har köpt själv.'],
  ['Vad händer om något blir fel?', 'Då rättar vi till det. Säg till så snart du ser felet, gärna med en bild. Enligt konsumenttjänstlagen kan du reklamera fel i arbete på byggnader i upp till tio år.'],
  ['Heter ni verkligen Spik och Panik?', 'På papperet, ja. Panik är den som mäter tre gånger, ringer leverantören en gång till och ligger vaken så att du slipper.'],
]

export const areas = ['Mjölby', 'Mantorp', 'Skänninge', 'Boxholm', 'Väderstad', 'Vadstena', 'Motala', 'Ödeshög']
