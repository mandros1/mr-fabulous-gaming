import type { Dictionary } from './en'
import type { LegalSection, Locale } from './types'

export const hr: Dictionary = {
  locale: 'hr' as Locale,
  nav: {
    home: 'Početna',
    terms: 'Uvjeti',
    privacy: 'Privatnost',
    switchTo: 'EN',
  },
  footer: {
    home: 'Početna',
    terms: 'Uvjeti korištenja',
    privacy: 'Pravila privatnosti',
    rights: (year: number) => `© ${year} Mr. Fabulous Gaming. Sva prava pridržana.`,
  },
  home: {
    metadata: {
      title: 'Mr. Fabulous Gaming',
      description:
        'Softverski inženjer, otac dvoje djece i gamer koji odbija odrasti. Uživo streamovi na Twitchu, highlightsi na TikToku i Instagramu.',
    },
    hero: {
      eyebrow: 'Live streaming i gaming sadržaj',
      titlePrefix: 'Dobrodošli na',
      titleBrand: 'Mr. Fabulous',
      titleSuffix: 'Gaming',
      sub: 'Energični streamovi, gaming highlightsi i zajednica napravljena za lege i legende. Bez rasporeda — samo dobre gaming sesije.',
      followLabel: 'Zapratite',
      watchLiveLabel: 'Gledaj uživo',
    },
    about: {
      eyebrow: 'O meni',
      heading: 'Softverski inženjer, otac dvoje djece i gamer koji odbija odrasti 🎮',
      p1: 'Igram R6 Siege, Dark and Darker, Tarkov, Baldur\'s Gate, Oblivion i skoro sve ostalo što mi zapne za oko. Ponekad ozbiljno. Ponekad katastrofalno. Uvijek zabavno.',
      p2: 'Streamam nekoliko puta tjedno, solo ili s ekipom. Bez rasporeda, bez pritiska samo uživancija i opuštanje.',
      tags: ['R6 Siege', 'Dark and Darker', 'Escape from Tarkov', "Baldur's Gate 3", 'Oblivion Remastered', 'Croatian Gaming', 'FPS', 'RPG'],
    },
    features: {
      sectionTitle: 'Što možete očekivati',
      cards: [
        {
          icon: '🎮',
          title: 'Live gaming streamovi',
          desc: 'Energični i humoristični streamovi — R6 Siege, Dark and Darker, Tarkov, RPG-ovi i što god se već nađe na radaru. Solo ili s ekipom.',
        },
        {
          icon: '🎵',
          title: 'TikTok highlightsi',
          desc: 'Najbolji klipovi, najsmješniji trenuci i najluđi potezi — objavljuju se svaki dan na TikToku.',
        },
        {
          icon: '📸',
          title: 'Instagram highlightsi',
          desc: 'Pogled iza kulisa, rekapitulacije streamova i odabrani gaming trenuci sačuvani u Instagram highlightsima.',
        },
        {
          icon: '📺',
          title: 'YouTube snimke',
          desc: 'Propustili ste stream? Cijele sesije i montirani highlightsi izlaze na YouTubeu, tako da ne propustite ništa.',
        },
        {
          icon: '💬',
          title: 'Legendarna zajednica',
          desc: 'Bez botova, bez lažnog hypea. Aktivan chat i ekipa stalnih gledatelja koji se pojave na kad nemaju šta pametnije radit.',
        },
        {
          icon: '🎲',
          title: 'Kaos svega',
          desc: 'Nijedan stream nije isti. Nova igra? Idemo je odigrati. Idiotska taktika u 23h? Radimo je.',
        },
      ],
    },
    legalStrip: {
      prefix: 'Korištenjem našeg sadržaja ili usluga prihvaćate naše',
      termsLink: 'Uvjete korištenja',
      and: 'i',
      privacyLink: 'Pravila privatnosti',
      suffix: '.',
    },
  },
  privacy: {
    metadata: {
      title: 'Pravila privatnosti — Mr. Fabulous Gaming',
      description: 'Pravila privatnosti za TikTok integraciju i platformu sadržaja Mr. Fabulous Gaming.',
    },
    hero: {
      eyebrow: 'Pravno',
      title: 'Pravila privatnosti',
      meta: 'Zadnje ažurirano: 28. lipnja 2025. · Na snazi odmah',
    },
    intro:
      'Mr. Fabulous Gaming ("mi", "nas" ili "naš") posvećen je zaštiti vaše privatnosti. Ova Pravila privatnosti objašnjavaju koje informacije prikupljamo, kako ih koristimo i koja su vaša prava vezana uz te informacije kada koristite našu web stranicu ili sudjelujete u interakciji s našim sadržajem.',
    sections: <LegalSection[]>[
      {
        heading: '1. Informacije koje prikupljamo',
        blocks: [
          { type: 'p', text: 'Možemo prikupljati sljedeće vrste informacija:' },
          {
            type: 'ul',
            items: [
              { lead: 'Informacije koje dobrovoljno pružite:', text: 'poput vašeg imena ili adrese e-pošte ako nas izravno kontaktirate.' },
              { lead: 'Podaci o korištenju:', text: 'informacije o tome kako komunicirate s našom web stranicom, uključujući posjećene stranice, provedeno vrijeme i referentne URL-ove. Ovo se automatski prikuplja putem standardnih zapisa web poslužitelja i alata za analitiku.' },
              { lead: 'Kolačići i tehnologije praćenja:', text: 'male datoteke pohranjene na vašem uređaju koje nam pomažu razumjeti korištenje stranice. Pogledajte odjeljak 5 za više detalja.' },
            ],
          },
        ],
      },
      {
        heading: '2. Podaci putem TikTok API-ja',
        blocks: [
          { type: 'p', text: 'Koristimo TikTok Content Posting API za objavu gaming sadržaja na TikTok računu Mr. Fabulous Gaming. Kroz ovu integraciju:' },
          {
            type: 'ul',
            items: [
              { text: 'Pristupamo samo onim podacima TikTok računa koji su nužni za prijenos i upravljanje vlastitim sadržajem (npr. pristupni tokeni, metapodaci videozapisa, status objave).' },
              { text: 'Ne prikupljamo, ne pohranjujemo niti ne obrađujemo osobne podatke drugih korisnika TikToka putem API-ja.' },
              { text: 'Pristupni tokeni pohranjuju se sigurno i koriste se isključivo za operacije objave sadržaja na računu Mr. Fabulous Gaming.' },
              { text: 'Podaci dobiveni putem TikTok API-ja ne dijele se s trećim stranama, ne prodaju se i ne koriste u oglašivačke svrhe.' },
            ],
          },
          {
            type: 'p-link',
            before: 'Vaše interakcije s našim TikTok sadržajem (lajkovi, komentari, praćenja) uređene su TikTokovim vlastitim',
            linkText: 'Pravilima privatnosti',
            href: 'https://www.tiktok.com/legal/page/global/privacy-policy/en',
            after: '.',
          },
        ],
      },
      {
        heading: '3. Kako koristimo vaše informacije',
        blocks: [
          { type: 'p', text: 'Informacije koje prikupljamo koristimo za:' },
          {
            type: 'ul',
            items: [
              { text: 'Rad, održavanje i poboljšanje ove web stranice;' },
              { text: 'Odgovaranje na vaše upite ili poruke;' },
              { text: 'Razumijevanje načina na koji posjetitelji koriste našu stranicu kako bismo poboljšali iskustvo;' },
              { text: 'Objavu gaming sadržaja na našim društvenim mrežama putem ovlaštenih API integracija;' },
              { text: 'Ispunjavanje primjenjivih pravnih obveza.' },
            ],
          },
          { type: 'p', text: 'Ne prodajemo, ne iznajmljujemo niti ne razmjenjujemo vaše osobne podatke s trećim stranama.' },
        ],
      },
      {
        heading: '4. Pravna osnova za obradu (GDPR)',
        blocks: [
          { type: 'p', text: 'Ako se nalazite u Europskom gospodarskom prostoru (EGP), naša pravna osnova za prikupljanje i korištenje vaših osobnih podataka ovisi o vrsti podataka:' },
          {
            type: 'ul',
            items: [
              { lead: 'Legitimni interes:', text: 'za analitiku i poboljšanje stranice;' },
              { lead: 'Privola:', text: 'za neobvezne kolačiće i tehnologije praćenja;' },
              { lead: 'Pravna obveza:', text: 'kada smo obvezni postupati u skladu s primjenjivim zakonom.' },
            ],
          },
        ],
      },
      {
        heading: '5. Kolačići',
        blocks: [
          { type: 'p', text: 'Ova web stranica može koristiti nužne kolačiće potrebne za funkcioniranje stranice, kao i neobvezne analitičke kolačiće (npr. Google Analytics) za razumijevanje interakcije posjetitelja s našim stranicama. Preglednik možete konfigurirati da odbija kolačiće, iako to može utjecati na neke funkcionalnosti stranice.' },
        ],
      },
      {
        heading: '6. Zadržavanje podataka',
        blocks: [
          { type: 'p', text: 'Osobne podatke zadržavamo samo onoliko dugo koliko je potrebno za ispunjenje svrha navedenih u ovim pravilima, ili prema zakonskim zahtjevima. Kontakt podaci iz izravnih upita brišu se u roku od 12 mjeseci od zadnje komunikacije.' },
        ],
      },
      {
        heading: '7. Sigurnost podataka',
        blocks: [
          { type: 'p', text: 'Provodimo odgovarajuće tehničke i organizacijske mjere za zaštitu vaših osobnih podataka od neovlaštenog pristupa, izmjene, otkrivanja ili uništenja. Međutim, nijedna internetska usluga nije potpuno sigurna te ne možemo jamčiti apsolutnu sigurnost.' },
        ],
      },
      {
        heading: '8. Vaša prava',
        blocks: [
          { type: 'p', text: 'Ovisno o vašoj jurisdikciji, možete imati pravo na:' },
          {
            type: 'ul',
            items: [
              { text: 'Pristup osobnim podacima koje čuvamo o vama;' },
              { text: 'Zahtjev za ispravak netočnih podataka;' },
              { text: 'Zahtjev za brisanje vaših osobnih podataka ("pravo na zaborav");' },
              { text: 'Prigovor ili ograničenje obrade vaših podataka;' },
              { text: 'Zahtjev za prijenosivost vaših podataka u strojno čitljivom obliku;' },
              { text: 'Povlačenje privole u bilo kojem trenutku kada se obrada temelji na privoli.' },
            ],
          },
          { type: 'p', text: 'Za ostvarivanje bilo kojeg od ovih prava, kontaktirajte nas putem podataka navedenih u odjeljku 11 u nastavku.' },
        ],
      },
      {
        heading: '9. Privatnost djece',
        blocks: [
          { type: 'p', text: 'Naša usluga nije namijenjena djeci mlađoj od 13 godina. Ne prikupljamo svjesno osobne podatke djece mlađe od 13 godina. Ako saznamo da smo prikupili osobne podatke djeteta mlađeg od 13 godina bez roditeljske privole, poduzet ćemo korake za brzo brisanje tih podataka.' },
        ],
      },
      {
        heading: '10. Izmjene ovih pravila',
        blocks: [
          { type: 'p', text: 'Ova Pravila privatnosti možemo s vremena na vrijeme ažurirati. Izmjene će biti objavljene na ovoj stranici s ažuriranim datumom "Zadnje ažurirano". Potičemo vas da povremeno pregledate ova pravila. Vaše daljnje korištenje usluge nakon objave izmjena predstavlja prihvaćanje revidiranih pravila.' },
        ],
      },
    ],
    contact: {
      heading: '11. Kontaktirajte nas',
      before: 'Ako imate pitanja o ovim Pravilima privatnosti ili želite ostvariti svoja prava na podatke, kontaktirajte nas na:',
      email: 'contact@mrfabulousgaming.com',
    },
  },
  terms: {
    metadata: {
      title: 'Uvjeti korištenja — Mr. Fabulous Gaming',
      description: 'Uvjeti korištenja za TikTok integraciju i platformu sadržaja Mr. Fabulous Gaming.',
    },
    hero: {
      eyebrow: 'Pravno',
      title: 'Uvjeti korištenja',
      meta: 'Zadnje ažurirano: 28. lipnja 2025. · Na snazi odmah',
    },
    intro:
      'Molimo pažljivo pročitajte ove Uvjete korištenja ("Uvjeti") prije korištenja web stranice, TikTok sadržaja ili bilo koje povezane usluge Mr. Fabulous Gaming (zajednički, "Usluga"). Pristupanjem ili korištenjem Usluge, prihvaćate da ste vezani ovim Uvjetima. Ako se ne slažete, molimo nemojte koristiti Uslugu.',
    sections: <LegalSection[]>[
      {
        heading: '1. Tko smo mi',
        blocks: [
          { type: 'p', text: 'Mr. Fabulous Gaming osobni je gaming brend sadržaja kojim upravlja pojedinačni kreator sadržaja. Objavljujemo highlightse uživo streamova, gaming klipove i zabavni sadržaj prvenstveno putem TikToka i drugih društvenih mreža.' },
        ],
      },
      {
        heading: '2. Prihvaćanje uvjeta',
        blocks: [
          { type: 'p', text: 'Pristupanjem ovoj web stranici ili bilo kojem sadržaju objavljenom pod brendom Mr. Fabulous Gaming, potvrđujete da imate najmanje 13 godina, da ste pročitali i razumjeli ove Uvjete te da pristajete biti njima vezani. Ako ste mlađi od 18 godina, izjavljujete da je roditelj ili zakonski skrbnik pregledao i pristao na ove Uvjete u vaše ime.' },
        ],
      },
      {
        heading: '3. Korištenje usluge',
        blocks: [
          { type: 'p', text: 'Suglasni ste koristiti Uslugu samo u zakonite svrhe i na način koji ne:' },
          {
            type: 'ul',
            items: [
              { text: 'Krši prava drugih, uključujući prava intelektualnog vlasništva;' },
              { text: 'Prenosi neželjeni ili neovlašteni oglasni ili promotivni materijal;' },
              { text: 'Uznemirava, zlostavlja, prijeti ili zastrašuje druge korisnike ili kreatora sadržaja;' },
              { text: 'Pokušava neovlašteno pristupiti bilo kojem dijelu Usluge ili povezanih sustava;' },
              { text: 'Koristi Uslugu u bilo koju komercijalnu svrhu bez našeg izričitog pisanog pristanka;' },
              { text: 'Krši bilo koje primjenjivo lokalno, nacionalno ili međunarodno pravo ili propise.' },
            ],
          },
        ],
      },
      {
        heading: '4. Intelektualno vlasništvo',
        blocks: [
          { type: 'p', text: 'Sav sadržaj koji objavljuje Mr. Fabulous Gaming — uključujući, ali ne ograničavajući se na snimke streamova, video klipove, sličice, logotipe i pisani tekst — isključivo je vlasništvo kreatora sadržaja i zaštićen je primjenjivim zakonima o autorskim pravima i intelektualnom vlasništvu.' },
          { type: 'p', text: 'Ne smijete reproducirati, redistribuirati, prenositi, mijenjati niti komercijalno iskorištavati bilo koji sadržaj s ove Usluge bez prethodnog pisanog dopuštenja. Dijeljenje klipova putem TikTokovih ugrađenih funkcija dijeljenja dopušteno je pod uvjetom da se zadrži odgovarajuće navođenje izvora.' },
        ],
      },
      {
        heading: '5. Platforme trećih strana',
        blocks: [
          { type: 'p', text: 'Naš sadržaj distribuira se putem platformi trećih strana, uključujući TikTok, Twitch, YouTube i druge. Vaše korištenje tih platformi uređeno je njihovim vlastitim uvjetima korištenja. Ne odgovaramo za prakse, pravila ili sadržaj platformi trećih strana.' },
          { type: 'p', text: 'Koristimo TikTok API za automatizaciju objave sadržaja. To znači da praćenjem ili interakcijom s našim TikTok računom prihvaćate TikTokove Uvjete korištenja, uz ove Uvjete.' },
        ],
      },
      {
        heading: '6. TikTok API integracija',
        blocks: [
          { type: 'p', text: 'Mr. Fabulous Gaming koristi TikTok API za objavu gaming sadržaja, uključujući prijenos videozapisa i upravljanje metapodacima. Pristupni tokeni i podaci dobiveni putem TikTok API-ja koriste se isključivo u svrhu upravljanja i objave sadržaja s računa Mr. Fabulous Gaming. Ne koristimo pristup TikTok API-ju za prikupljanje ili obradu podataka o drugim korisnicima TikToka izvan onoga što je nužno za rad našeg računa.' },
        ],
      },
      {
        heading: '7. Odricanje od jamstava',
        blocks: [
          { type: 'p', text: 'Usluga se pruža "kakva jest" i "kako je dostupna", bez ikakvih jamstava, izričitih ili podrazumijevanih. Ne jamčimo da će Usluga biti neprekidna, bez pogrešaka ili bez virusa i drugih štetnih komponenti. Ne dajemo nikakvo jamstvo da će Usluga zadovoljiti vaše zahtjeve ili da će bilo koji sadržaj biti točan ili pouzdan.' },
        ],
      },
      {
        heading: '8. Ograničenje odgovornosti',
        blocks: [
          { type: 'p', text: 'U najvećoj mjeri dopuštenoj zakonom, Mr. Fabulous Gaming neće biti odgovoran za bilo kakvu neizravnu, slučajnu, posebnu, posljedičnu ili kaznenu štetu, uključujući gubitak dobiti, podataka, ugleda ili druge nematerijalne gubitke, proizašle iz vašeg pristupa ili korištenja (ili nemogućnosti pristupa ili korištenja) Usluge.' },
        ],
      },
      {
        heading: '9. Poveznice na vanjske stranice',
        blocks: [
          { type: 'p', text: 'Usluga može sadržavati poveznice na web stranice trećih strana. Te poveznice pružene su isključivo radi vaše praktičnosti. Nemamo kontrolu nad sadržajem tih stranica i ne prihvaćamo nikakvu odgovornost za njih niti za bilo kakav gubitak ili štetu koja može nastati njihovim korištenjem.' },
        ],
      },
      {
        heading: '10. Izmjene ovih uvjeta',
        blocks: [
          { type: 'p', text: 'Zadržavamo pravo izmijeniti ove Uvjete u bilo kojem trenutku. Izmjene stupaju na snagu odmah po objavi na ovoj stranici s ažuriranim datumom "Zadnje ažurirano". Vaše daljnje korištenje Usluge nakon takvih izmjena predstavlja prihvaćanje novih Uvjeta.' },
        ],
      },
      {
        heading: '11. Mjerodavno pravo',
        blocks: [
          { type: 'p', text: 'Ovi Uvjeti uređeni su i tumače se u skladu sa zakonima jurisdikcije u kojoj kreator sadržaja ima prebivalište, bez obzira na njegova pravila o sukobu zakona.' },
        ],
      },
    ],
    contact: {
      heading: '12. Kontaktirajte nas',
      before: 'Ako imate pitanja o ovim Uvjetima korištenja, kontaktirajte nas na:',
      email: 'contact@mrfabulousgaming.com',
    },
  },
}
