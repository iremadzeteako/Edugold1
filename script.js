/* ============================================================
   EduGold — script.js
   Educational content & DOM manipulation (no page reloads)
   ============================================================ */

// ── SUBJECT DATA ─────────────────────────────────────────────

const DATA = {

  georgian: {
    title: "ქართული ლიტერატურა",
    sub: "კლასიკური და თანამედროვე ქართული ტექსტების ანალიზი",
    texts: [
      {
        title: "ვეფხისტყაოსანი",
        author: "შოთა რუსთაველი",
        year: "XII ს. (≈ 1180–1210)",
        genre: "ეპოსი",
        analysis: "ქართული ლიტერატურის უდიდესი შედევრი. პოემა მოგვითხრობს სამი მეგობრის — ტარიელის, ავთანდილისა და ფრიდონის — მიტრფოსა და სიყვარულის ძიების შესახებ. ნაწარმოები ქვათა და ვეფხვის სიმბოლიკით გამოხატავს სიყვარულს, სიმამაცესა და ერთგულებას."
      },
      {
        title: "ალუდა ქეთელაური",
        author: "ვაჟა-ფშაველა",
        year: "1888",
        genre: "პოემა",
        analysis: "ვაჟა-ფშაველას ერთ-ერთი ყველაზე ცნობილი პოემა. სიუჟეტი ეყრდნობა ქართულ მთის ეთიკას — სტუმარმასპინძლობის კანონს. ალუდა ქეთელაური, მიუხედავად ტომობრივი კონფლიქტისა, იცავს ადამიანურ ღირებულებებს."
      },
      {
        title: "გველის მჭამელი",
        author: "ვაჟა-ფშაველა",
        year: "1901",
        genre: "პოემა",
        analysis: "ფილოსოფიური ნაწარმოები, რომელშიც მინდია — გველის შეჭმის შემდეგ — ბუნების ენას ეუფლება. პოემა სიმბოლურად გამოხატავს ადამიანისა და ბუნების ერთიანობის იდეას, ასევე ცოდნის ტვირთს."
      },
      {
        title: "კვაჭი კვაჭანტირაძე",
        author: "მიხეილ ჯავახიშვილი",
        year: "1924",
        genre: "რომანი",
        analysis: "სატირული რომანი, რომელიც გვიჩვენებს ქართულ სოციალურ-პოლიტიკურ რეალობას XX საუკუნის დასაწყისში. კვაჭი — მომხვეჭელი ტიპი — სიმბოლოდ იქცა ზნეობრივი გადაგვარებისა."
      },
      {
        title: "დიდოსტატის მარჯვენა",
        author: "კონსტანტინე გამსახურდია",
        year: "1939",
        genre: "რომანი",
        analysis: "ისტორიული რომანი XI საუკუნის საქართველოს შესახებ. მოქმედება განვითარდება დავით აღმაშენებლის ეპოქაში. ნაწარმოები ასახავს ქართული ხელოვნებისა და ეროვნული სულის ძიებას."
      },
      {
        title: "მე ვხედავ მზეს",
        author: "ანა კალანდაძე",
        year: "1957",
        genre: "ლირიკა",
        analysis: "ანა კალანდაძის პოეტური კრებულის ნაწილი. ლექსები გამოირჩევა სინატიფითა და ბუნების ლირიკული გამოსახვით. ავტორის პოეზია ქართული ემოციურობის კლასიკური გამოხატულებაა."
      }
    ]
  },

  english: {
    title: "English Literature",
    sub: "Classic and modern English texts for study and analysis",
    texts: [
      {
        title: "Romeo and Juliet",
        author: "William Shakespeare",
        year: "1597",
        genre: "Tragedy",
        analysis: "One of Shakespeare's most celebrated plays, exploring the doomed love between two young people from rival families. The play examines themes of fate, feuding, and the intensity of young love, culminating in a tragic ending that transcends generations."
      },
      {
        title: "Pride and Prejudice",
        author: "Jane Austen",
        year: "1813",
        genre: "Novel",
        analysis: "Austen's masterwork satirizes the social norms and marriage conventions of 19th-century England. Through the sharp-witted Elizabeth Bennet and the proud Mr. Darcy, the novel examines class, morality, and the importance of marrying for love rather than status."
      },
      {
        title: "1984",
        author: "George Orwell",
        year: "1949",
        genre: "Dystopia",
        analysis: "A chilling vision of a totalitarian future state where 'Big Brother' controls every aspect of thought and life. Orwell's novel remains one of the most powerful warnings against authoritarianism, surveillance, and the manipulation of truth."
      },
      {
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        year: "1925",
        genre: "Novel",
        analysis: "Set in the Jazz Age of 1920s America, this novel explores themes of wealth, ambition, and the American Dream through the mysterious millionaire Jay Gatsby's obsessive pursuit of the unattainable Daisy Buchanan."
      },
      {
        title: "Hamlet",
        author: "William Shakespeare",
        year: "1603",
        genre: "Tragedy",
        analysis: "Arguably Shakespeare's greatest work, Hamlet explores themes of revenge, mortality, and existential doubt. Prince Hamlet's famous soliloquies represent the pinnacle of English dramatic literature and psychological complexity."
      },
      {
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        year: "1960",
        genre: "Novel",
        analysis: "A landmark of American literature that confronts racial injustice in the Deep South through the eyes of young Scout Finch. Her father Atticus, a lawyer defending a Black man falsely accused of a crime, stands as a moral icon of compassion and integrity."
      }
    ]
  },

  history: {
    title: "საქართველოს ისტორია",
    sub: "ქართველი ხალხის ისტორიული ეპოქები და მოვლენები",
    texts: [
      {
        title: "კოლხეთის სამეფო",
        author: "ძვ. წ. XII–I სს.",
        year: "ძვ. წ. XII საუკუნე",
        genre: "ანტიკური ეპოქა",
        analysis: "კოლხეთი — ერთ-ერთი უძველესი სახელმწიფო დასავლეთ საქართველოში — ცნობილი იყო სიმდიდრითა და კულტურით. ბერძნული მითოლოგიაში ის ოქროს სატყაოსნის სამშობლოდ არის მოხსენიებული. ვაჭრობა და ხელოვნება მაღალ დონეზე იდგა."
      },
      {
        title: "ქართული სამეფოების გაერთიანება",
        author: "დავით IV აღმაშენებელი",
        year: "1008–1125",
        genre: "შუა საუკუნეები",
        analysis: "დავით IV-მ გაამთლიანა დაქუცმაცებული ქართული სამეფოები, განდევნა სელჩუკი დამპყრობლები და ქართული სახელმწიფო კავკასიის უძლიერეს ძალად აქცია. 1121 წლის დიდგორის ბრძოლა ამ ეპოქის კულმინაცია იყო."
      },
      {
        title: "თამარ მეფის ოქროს ხანა",
        author: "თამარ მეფე",
        year: "1184–1213",
        genre: "შუა საუკუნეები",
        analysis: "თამარ მეფის მეფობა ქართული ისტორიის ოქროს ხანად ითვლება. ქვეყნის საზღვრები მნიშვნელოვნად გაიზარდა, ხელოვნება და ლიტერატურა (მათ შორის 'ვეფხისტყაოსანი') აყვავდა. ქართული სახელმწიფო გახდა რეგიონის წამყვანი ძალა."
      },
      {
        title: "მონღოლთა შემოსევები",
        author: "ისტორიული ეპოქა",
        year: "1220–1260",
        genre: "სამხედრო ისტორია",
        analysis: "XIII საუკუნეში მონღოლებმა რამდენჯერმე შეიჭრნენ საქართველოში. ამ შემოსევებმა მნიშვნელოვნად შეარყია ქვეყნის ეკონომიკა და მოსახლეობა. ეს პერიოდი ქართული სახელმწიფოებრიობის განსაცდელი გახდა."
      },
      {
        title: "რუსეთთან შეერთება",
        author: "გიორგი XII",
        year: "1801",
        genre: "ახალი ისტორია",
        analysis: "1801 წელს ქართლ-კახეთის სამეფო რუსეთის იმპერიას შეუერთდა. ამ ნაბიჯმა, მიუხედავად ეროვნული სუვერენიტეტის დაკარგვისა, ქართველი ხალხი სპარსეთ-ოსმალეთის მუდმივი საფრთხისგან დაიცვა. ის ერთ-ერთი ყველაზე საკამათო გადაწყვეტილებაა ქართულ ისტორიაში."
      },
      {
        title: "საქართველოს დამოუკიდებლობა",
        author: "ეროვნული მოძრაობა",
        year: "1991",
        genre: "თანამედროვე ისტორია",
        analysis: "1991 წლის 9 აპრილს საქართველომ გამოაცხადა დამოუკიდებლობა საბჭოთა კავშირისგან. ამ მოვლენამ დაასრულა ტოტალიტარული რეჟიმის ეპოქა და დაიწყო ქართული სახელმწიფოებრიობის აღდგენის ახალი თავი."
      }
    ]
  }

};

// ── AMBIENT ORBS CREATION ────────────────────────────────────
function createAmbient() {
  const container = document.getElementById('ambient');
  for (let i = 0; i < 3; i++) {
    const orb = document.createElement('div');
    orb.className = 'ambient-orb';
    container.appendChild(orb);
  }
}

// ── SHOW SUBJECT VIEW ────────────────────────────────────────
function showSubject(subjectKey) {
  const subject = DATA[subjectKey];
  if (!subject) return;

  // Hide home, show subject view
  const homeView    = document.getElementById('homeView');
  const subjectView = document.getElementById('subjectView');
  const breadcrumb  = document.getElementById('breadcrumb');
  const breadcrumbCurrent = document.getElementById('breadcrumbCurrent');

  homeView.style.display = 'none';
  subjectView.style.display = 'block';

  // Reset animation
  subjectView.style.animation = 'none';
  subjectView.offsetHeight; // force reflow
  subjectView.style.animation = '';

  // Update header breadcrumb
  breadcrumb.style.display = 'flex';
  breadcrumbCurrent.textContent = subject.title;

  // Update subject header
  document.getElementById('subjectTitle').textContent = subject.title;
  document.getElementById('subjectSub').textContent   = subject.sub;

  // Render text cards
  renderTexts(subject.texts);

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── RENDER TEXT CARDS ────────────────────────────────────────
function renderTexts(texts) {
  const grid = document.getElementById('textsGrid');
  grid.innerHTML = '';

  texts.forEach((text, i) => {
    const card = document.createElement('div');
    card.className = 'text-card';

    card.innerHTML = `
      <div class="text-card-meta">
        <span class="text-year">${escapeHTML(text.year)}</span>
        <span class="text-genre">${escapeHTML(text.genre)}</span>
      </div>
      <h3 class="text-title">${escapeHTML(text.title)}</h3>
      <p class="text-author">${escapeHTML(text.author)}</p>
      <div class="text-divider"></div>
      <p class="text-analysis">${escapeHTML(text.analysis)}</p>
    `;

    // Stagger delay via inline style
    card.style.animationDelay = `${0.05 + i * 0.07}s`;

    grid.appendChild(card);
  });
}

// ── GO HOME ──────────────────────────────────────────────────
function goHome() {
  const homeView    = document.getElementById('homeView');
  const subjectView = document.getElementById('subjectView');
  const breadcrumb  = document.getElementById('breadcrumb');

  subjectView.style.display = 'none';
  homeView.style.display    = 'block';
  breadcrumb.style.display  = 'none';

  // Reset animation
  homeView.style.animation = 'none';
  homeView.offsetHeight;
  homeView.style.animation = '';

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── SAFE HTML ESCAPE ─────────────────────────────────────────
function escapeHTML(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ── INIT ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  createAmbient();
});