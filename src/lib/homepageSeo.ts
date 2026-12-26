export const HOMEPAGE_GENERAL_FAQS = [
  {
    question: "What is the difference between XXXXL and 4XL?",
    answer:
      "There is no physical difference. XXXXL and 4XL are two ways of writing the exact same size label. North American brands usually print 4XL, while international and online marketplaces frequently use XXXXL.",
  },
  {
    question: "What chest size is a 4XL shirt in 2027?",
    answer:
      "For US and international 4XL size 2027 standards, a body chest measurement typically falls between 58 and 62 inches (147–157 cm), which translates to roughly 28 to 30 inches (71–76 cm) flat-lay pit-to-pit on a regular-fit plain shirt.",
  },
  {
    question: "What is the standard length of a 4XL size 2027 shirt?",
    answer:
      "In US and North American 2027 sizing, a regular 4XL size plain shirt generally measures 32 to 34 inches (81–86 cm) from the highest point of the shoulder to the bottom hem. UK/EU and South Asian cuts typically sit between 30.5 and 33 inches, while 4XT (Tall) versions add about 2 to 3 inches of extra length.",
  },
  {
    question: "What does pit-to-pit mean on a XXXXL shirt?",
    answer:
      "Pit-to-pit is the flat-lay width measured straight across the front of a shirt from 1 inch below one armhole seam to 1 inch below the other. Doubling the pit-to-pit number gives the approximate full chest circumference of the garment (for example, a 29-inch pit-to-pit equals roughly a 58-inch chest).",
  },
  {
    question:
      "Why does my 4XL size vary between US, South Asian, and East Asian brands?",
    answer:
      "Apparel brands grade their sizes to local body averages and fit styles. A XXXXL size 2027 label from a US workwear brand can measure 29–30.5 inches pit-to-pit, whereas an East Asian or slim-cut South Asian 4XL often measures 25–27 inches—sometimes 1 to 2 sizes smaller than US equivalents.",
  },
  {
    question: "Should I size up to 5XL or down to 3XL?",
    answer:
      "If your baseline shirt width is more than 0.6 inches wider than a brand's listed pit-to-pit measurement (especially in 100% non-stretch cotton), size up to 5XL. If a brand is more than 0.6 inches wider than your baseline and you prefer a cleaner silhouette, you can comfortably consider sizing down to 3XL.",
  },
  {
    question: "When should I choose 4XB or 4XT instead of standard XXXXL?",
    answer:
      "Choose 4XB (Big) if your waist or belly needs extra width while standard shirt lengths feel right. Choose 4XT (Tall) if the chest fits well but regular 4XL shirts ride up over your belt when you sit down or lift your arms. Our Baseline vs Selected Brand — 2027 Fit Overlay flags these proportions automatically.",
  },
  {
    question: "When should I choose 4XT clothing?",
    answer:
      "Choose 4XT if you need additional garment length because of your height or longer torso. Being taller than 5 feet 7 inches does not automatically mean you need 4XT; compare the actual shirt length before purchasing. Some manufacturers add about 2–3 extra inches of length, but this varies by brand.",
  },
  {
    question: "Does cotton fabric shrink after washing?",
    answer:
      "Some cotton garments can shrink after washing, especially when exposed to high temperatures. Heavy 100% cotton 4XL tees commonly lose about 3% to 5% in length after the first warm wash and dry cycle. The amount of shrinkage depends on the fabric treatment, construction, and washing conditions, so follow the care label.",
  },
  {
    question: "Is 4XL size available for both men and women?",
    answer:
      "Yes. Many clothing brands offer 4XL sizes for men's and women's clothing. However, measurements, garment shapes, and fitting styles can differ between collections, so compare the specific product chart rather than assuming unisex numbers.",
  },
  {
    question: "What is the difference between US 4XL and UK or European 4XL?",
    answer:
      "US, UK, and European clothing sizes are not completely standardized. A typical US 4XL shirt measures about 28–30 inches pit-to-pit, while UK/EU 4XL often sits nearer 27–29 inches. Always check the manufacturer's actual chest, waist, shoulder, and length measurements.",
  },
] as const;

export const HOMEPAGE_TOOL_FAQS = [
  {
    question:
      "How accurate is measuring a plain shirt compared to measuring my body?",
    answer:
      "Measuring a well-fitting plain shirt laid flat is usually more reliable for online shopping because it directly matches the garment specs retailers publish (pit-to-pit and front length). It also removes the guesswork of deciding how much breathing room or drape you prefer around your chest and stomach.",
  },
  {
    question: "How do I measure my XXXXL size without a tailor’s tape?",
    answer:
      "Lay a well-fitting plain shirt flat and use an everyday reference object—such as an A4 sheet of paper (8.27\" wide), a standard smartphone, or a credit card (3.37\" wide)—to count how many lengths span across the chest. Enter that count into our No-Tape-Measure Mode above for an instant calculation.",
  },
  {
    question: "How does the First-Wash Shrinkage toggle work in the calculator?",
    answer:
      "Heavy 100% cotton plain tees can shrink roughly 3% to 5% in length after the first warm wash and dry cycle. Turning on the First-Wash Shrinkage toggle builds an estimated buffer into your target measurement so a shirt that fits out of the bag won’t feel too short after laundry day.",
  },
  {
    question:
      "Can I switch the measurement tool between inches (IN) and centimeters (CM)?",
    answer:
      "Yes. Use the IN | CM toggle in the top bar at any time to convert every input field, slider, 2D shirt overlay badge, and brand comparison table row instantaneously without losing your saved numbers.",
  },
  {
    question: "Are my body and shirt measurements saved privately?",
    answer:
      "Your measurements, fit preferences, and saved Fit Card stay locally in your browser via localStorage with no login required. Nothing is stored in a user account database—you only share your specs if you voluntarily copy and send a Fit Card link.",
  },
  {
    question:
      "How do I share my XXXXL size 2027 measurements with a tailor or family?",
    answer:
      "Click My Fit Card in the top utility bar to view a summary of your body and flat-lay specs in both inches and centimeters alongside your top matching brands. You can download it as a PNG image for your phone or copy a shareable link that reloads your exact measurements.",
  },
  {
    question: "How do I convert 4XL shirt measurements from inches to centimeters?",
    answer:
      "To convert inches into centimeters, multiply the measurement by 2.54. For example, 30 inches × 2.54 = 76.2 cm. You can also use the IN | CM toggle in the calculator to convert every field instantly.",
  },
  {
    question: "How should I give my 4XL measurements to a tailor?",
    answer:
      "Write down your chest, waist, shoulder, sleeve, and preferred garment length measurements in inches or centimeters. Share these measurements with your tailor and explain whether you prefer a regular, relaxed, or loose fit.",
  },
] as const;

export const HOMEPAGE_FAQS = [
  ...HOMEPAGE_GENERAL_FAQS,
  ...HOMEPAGE_TOOL_FAQS,
] as const;

const FAQ_BY_QUESTION = new Map(
  HOMEPAGE_FAQS.map((faq) => [faq.question, faq.answer]),
);

const FAQ_JSON_LD_QUESTIONS = [
  "What is the difference between XXXXL and 4XL?",
  "What chest size is a 4XL shirt in 2027?",
  "Should I size up to 5XL or down to 3XL?",
  "How do I measure my XXXXL size without a tailor’s tape?",
  "What is the standard length of a 4XL size 2027 shirt?",
  "How accurate is measuring a plain shirt compared to measuring my body?",
  "What does pit-to-pit mean on a XXXXL shirt?",
  "Why does my 4XL size vary between US, South Asian, and East Asian brands?",
  "When should I choose 4XB or 4XT instead of standard XXXXL?",
  "How does the First-Wash Shrinkage toggle work in the calculator?",
  "Can I switch the measurement tool between inches (IN) and centimeters (CM)?",
  "Are my body and shirt measurements saved privately?",
  "How do I share my XXXXL size 2027 measurements with a tailor or family?",
  "When should I choose 4XT clothing?",
  "Does cotton fabric shrink after washing?",
  "Is 4XL size available for both men and women?",
  "What is the difference between US 4XL and UK or European 4XL?",
  "How do I convert 4XL shirt measurements from inches to centimeters?",
  "How should I give my 4XL measurements to a tailor?",
] as const;

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_JSON_LD_QUESTIONS.map((question) => {
    const text = FAQ_BY_QUESTION.get(question);
    if (!text) {
      throw new Error(`Missing homepage FAQ answer for: ${question}`);
    }
    return {
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text,
      },
    };
  }),
};

export const HOMEPAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "XXXXL Size 2027",
      url: "https://xxxxlsize2027.com/",
    },
    {
      "@type": "WebApplication",
      name: "XXXXL Size 2027",
      url: "https://xxxxlsize2027.com",
      applicationCategory: "LifestyleApplication",
      operatingSystem: "Any",
      description:
        "Find your exact XXXXL size 2027 using our dual-mode body and plain shirt measurement tool. Compare chest, waist, shoulder, and length specs across global 4XL brands instantly.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },
  ],
};
