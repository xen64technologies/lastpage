/* =====================================================================
   LASTPAGE CATALOGUE — every book in the store lives in this file.

   TO ADD A NEW BOOK
   1. Make a folder for its images:   assets/books/<book-id>/
      e.g. assets/books/python-cheatbook/cover.jpg  (+ sample-1.jpg ...)
   2. Copy the TEMPLATE at the bottom of this file, paste it inside the
      list below (after the last book's closing  },  ), and fill it in.
   3. Save, commit and push to GitHub. Netlify publishes it in ~1 minute.
      The book automatically appears on: Home (if featured), Books,
      Pricing, and its own page:  product.html?id=<book-id>

   RULES
   - "id" must be unique, lowercase, words joined with dashes.
     It becomes the page link, so don't change it after you share it.
   - Text goes inside "double quotes". Every field ends with a comma.
   - Image paths are relative to the site root, e.g. "assets/books/x/cover.jpg".
     Best cover size: 1000 × 1400 px (5:7), JPG under 300 KB.
   - No cover yet? Leave cover: "" and a clean cover is drawn automatically.
   - To hide a book without deleting it, add:  hidden: true,
   ===================================================================== */

window.LASTPAGE_PRODUCTS = [

  {
    id: "embedded-controllers-handbook",
    title: "The Embedded Controllers Handbook",
    shortTitle: "Embedded Handbook · PDF", // used in the small mobile buy bar (optional)
    subtitle: "A Complete Technical Reference for Embedded Engineers",
    niche: "Electronics",                          // topic — the Books page filter is built from these
    author: "",                                    // optional
    publisher: "DEMON OSIRIS",
    price: 99,                                     // in INR, numbers only
    format: "PDF",
    status: "available",                           // "available" or "coming-soon"
    featured: true,                                // show on the Home page
    razorpayButtonId: "pl_U7ES56LFUyzCAf",                   // this book's Razorpay Payment Button ID, e.g. "pl_ABC123".
                                                   // Leave "" to show "Payments opening soon".
    cover: "",                                     // e.g. "assets/books/embedded-controllers-handbook/cover.jpg"
    coverColor: "#0B0D12",                         // auto-cover top band colour (used when cover is "")
    coverAccent: "#007AFE",                        // auto-cover accent colour
    description: "60 microcontrollers and boards, each documented with specs, pinouts, GPIO maps, interfaces, starter code, common fixes and a practical project — in one clean 242-page PDF.",
    facts: [["60", "controllers"], ["242", "pages"], ["PDF", "format"], ["EN", "language"]],

    includesTitle: "60 controllers. Seven answers each.",
    includesIntro: "Every controller gets the same seven-part treatment, so you always know where to look.",
    includes: [
      ["Manufacturer & model", "Who makes it, the exact part or board, and a clear image so you know you're looking at the right thing."],
      ["Specifications table", "Core, clock, memory, voltage, I/O count and peripherals — laid out the same way for every controller."],
      ["Pinout + GPIO mapping", "A clean pin diagram with what each GPIO can do, so wiring stops being guesswork."],
      ["Communication interfaces", "UART, SPI, I²C and other buses the controller supports, and the pins they live on."],
      ["Programming", "Supported languages, the IDE and toolchain to use, and starter code that runs."],
      ["Common issues", "The problems people actually hit — upload errors, resets, wrong voltages — and how to fix them."],
      ["Practical project", "A hands-on project for each controller so you go from reading to building."]
    ],

    samplePages: ["assets/books/embedded-controllers-handbook/sample-1.jpg"],
    sampleCaption: "Illustrative mock-up of the page style. Pages in the handbook cover each controller in more depth.",

    audience: [
      ["Students", "Lab work, mini-projects and final-year projects — with the pinout and code in one place."],
      ["Makers & hobbyists", "Pick the right board for the idea, wire it correctly, and get it running faster."],
      ["Embedded engineers", "A quick desk reference when you're switching between families and vendors."],
      ["Teachers & trainers", "A consistent structure that makes comparing controllers easy to explain."]
    ],

    faq: [
      ["Which controllers are covered?", "Sixty microcontrollers and development boards used across education, hobby and professional work. Want to check a specific one before buying? Message us on the Contact page and we'll tell you."],
      ["Is it suitable for beginners?", "Yes, if you know basic electronics — what voltage, ground and a GPIO pin are. Each controller starts from identification and specs and ends with a guided project."],
      ["Can I print it?", "Yes — you may print it for your own personal use."]
    ]
  },

  /* ---- paste new books here ---- */

];

/* ===================== TEMPLATE — copy from { to }, ===================

  {
    id: "my-new-book",
    title: "My New Book",
    shortTitle: "",
    subtitle: "One line that says what the book is",
    niche: "Programming",
    author: "",
    publisher: "LastPage",
    price: 149,
    format: "PDF",
    status: "available",
    featured: false,
    razorpayButtonId: "",
    cover: "assets/books/my-new-book/cover.jpg",
    coverColor: "#0B0D12",
    coverAccent: "#007AFE",
    description: "Two or three sentences shown under the title on the book's page.",
    facts: [["120", "pages"], ["PDF", "format"], ["EN", "language"]],

    includesTitle: "What you'll find inside.",
    includesIntro: "",
    includes: [
      ["Chapter or section name", "One line about it."],
      ["Another section", "One line about it."]
    ],

    samplePages: ["assets/books/my-new-book/sample-1.jpg"],
    sampleCaption: "",

    audience: [
      ["Who it's for", "Why it helps them."]
    ],

    faq: [
      ["A question buyers ask?", "The answer."]
    ]
  },

  Every field except id, title and price is optional — delete what you
  don't need (e.g. remove samplePages if you have no sample images).
======================================================================= */
