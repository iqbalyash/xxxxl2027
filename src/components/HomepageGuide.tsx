import Link from "next/link";
import {
  HOMEPAGE_GENERAL_FAQS,
  HOMEPAGE_TOOL_FAQS,
} from "@/lib/homepageSeo";

function FaqList({
  faqs,
}: {
  faqs: readonly { question: string; answer: string }[];
}) {
  return (
    <div className="mt-4 space-y-3">
      {faqs.map((faq) => (
        <details
          key={faq.question}
          className="rounded-2xl border border-[#1F2937] bg-[#0B0F19] px-4 py-3"
        >
          <summary className="cursor-pointer text-sm font-semibold text-white">
            {faq.question}
          </summary>
          <p className="mt-2 text-sm leading-7 text-slate-300">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}

const STANDARD_4XL = [
  {
    measure: "Body chest",
    inches: '58" – 62"',
    cm: "147 – 157 cm",
  },
  {
    measure: "Flat-lay pit-to-pit",
    inches: '28" – 30"',
    cm: "71 – 76 cm",
  },
  {
    measure: "Front length",
    inches: '32" – 34"',
    cm: "81 – 86 cm",
  },
  {
    measure: "Shoulder width",
    inches: '22" – 24"',
    cm: "56 – 61 cm",
  },
] as const;

const REGION_RANGES = [
  {
    region: "US / North America",
    href: "/region/us",
    chest: '58" – 62" (147 – 157 cm)',
    pitToPit: '28" – 30" (71 – 76 cm)',
    length: '32" – 34" (81 – 86 cm)',
    shoulder: '22" – 24" (56 – 61 cm)',
  },
  {
    region: "UK / European Union",
    href: "/region/uk-eu",
    chest: '56" – 60" (142 – 152 cm)',
    pitToPit: '27" – 29" (69 – 74 cm)',
    length: '31" – 33" (79 – 84 cm)',
    shoulder: '21.5" – 23.5" (55 – 60 cm)',
  },
  {
    region: "South Asia (PK / IN)",
    href: "/region/south-asia",
    chest: '54" – 58" (137 – 147 cm)',
    pitToPit: '26" – 28" (66 – 71 cm)',
    length: '30.5" – 32.5" (77 – 83 cm)',
    shoulder: '21" – 22.5" (53 – 57 cm)',
  },
  {
    region: "East Asia (JP / CN / KR)",
    href: "/region/east-asia",
    chest: '48" – 52" (122 – 132 cm)',
    pitToPit: '23.5" – 25.5" (60 – 65 cm)',
    length: '29" – 30.5" (74 – 77 cm)',
    shoulder: '19.5" – 21" (50 – 53 cm)',
  },
  {
    region: "Australia / New Zealand",
    href: "/region/anz",
    chest: '55" – 59" (140 – 150 cm)',
    pitToPit: '27.5" – 29.5" (70 – 75 cm)',
    length: '31.5" – 33.5" (80 – 85 cm)',
    shoulder: '21.5" – 23.5" (55 – 60 cm)',
  },
] as const;

const INTERNATIONAL_NOTES = [
  {
    market: "USA",
    href: "/region/us",
    pitToPit: '28" – 30" (71 – 76 cm)',
    length: '32" – 34" (81 – 86 cm)',
    note: "Often wider and longer; workwear can run boxy.",
  },
  {
    market: "UK",
    href: "/region/uk-eu",
    pitToPit: '27" – 29" (69 – 74 cm)',
    length: '31" – 33" (79 – 84 cm)',
    note: "Usually a little narrower and shorter than US 4XL.",
  },
  {
    market: "Europe",
    href: "/region/uk-eu",
    pitToPit: '27" – 29" (69 – 74 cm)',
    length: '31" – 33" (79 – 84 cm)',
    note: "High-street cuts vary; slim European 4XL can feel closer to US 3XL.",
  },
  {
    market: "Pakistan / India",
    href: "/region/south-asia",
    pitToPit: '26" – 28" (66 – 71 cm)',
    length: '30.5" – 32.5" (77 – 83 cm)',
    note: "Local retail cuts often run shorter; export lines can sit closer to Western charts.",
  },
  {
    market: "Japan / China",
    href: "/region/east-asia",
    pitToPit: '23.5" – 25.5" (60 – 65 cm)',
    length: '29" – 30.5" (74 – 77 cm)',
    note: "Often 1–2 sizes smaller in the chest than a US 4XL.",
  },
  {
    market: "Australia",
    href: "/region/anz",
    pitToPit: '27.5" – 29.5" (70 – 75 cm)',
    length: '31.5" – 33.5" (80 – 85 cm)',
    note: "Often sits between UK/EU and US width.",
  },
] as const;

export function HomepageGuide() {
  return (
    <article className="mx-auto mt-8 max-w-5xl px-4 pb-16 lg:px-0">
      <div className="rounded-3xl border border-[#1F2937] bg-[#111827] p-5 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
          Global 4XL 2027 Sizing
        </p>
        <p className="mt-2 text-sm text-slate-400">
          Last Updated: December 2026 (2027 Sizing Standards)
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white">
          XXXXL Size Guide 2027: 4XL Size Chart, Measurements &amp;
          International Fitting Guide
        </h2>
        <p className="mt-4 text-base leading-7 text-slate-300">
          A US 4XL shirt in 2027 typically measures 28–30 inches pit-to-pit and
          32–34 inches long, while the same tag can vary 4–6 inches by region.
        </p>
        <p className="mt-4 text-base leading-7 text-slate-300">
          Determining the right XXXXL size in 2027 should not be a daunting
          task. When you pick a shirt for your body, you need the actual
          measurements, whether you are looking for a 4XL T-shirt, casual shirt,
          workwear, or athletic wear. Finding an accurate XXXXL size 2027
          should not feel like a guessing game. Between modern boxy cuts,
          shifting vanity sizing, and dramatic differences between US, UK/EU,
          South Asian, and East Asian labels, a tag that reads XXXXL or 4XL
          size 2027 can vary by more than 4 to 6 inches in the chest depending
          on who made it.
        </p>
        <p className="mt-4 text-base leading-7 text-slate-300">
          Sizing of clothing may differ from brand to brand and country to
          country. A 4XL shirt from a US brand could have a different chest,
          shoulder, and length measurement compared with a 4XL shirt from a UK,
          European, Pakistani, Indian, or Asian brand. This complete XXXXL size
          guide explains what 4XL represents, how to measure yourself and a
          shirt, how country size systems vary, and how to choose a suitable
          fit before you buy clothes online.
        </p>
        <p className="mt-4 text-base leading-7 text-slate-300">
          Whether you are shopping for a plain everyday t-shirt, heavyweight
          workwear, or athletic wear, this guide also covers 4XL, 4XB, and 4XT
          sizing, fabric shrinkage, and useful measurement methods. Use the
          interactive calculator above to compare your baseline with brands
          worldwide.
        </p>

        <section className="mt-8">
          <h3 className="text-xl font-semibold text-white">
            What Is XXXXL (4XL) Size in 2027?
          </h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            XXXXL and 4XL are the same 2027 size label, and a typical US 4XL
            shirt measures about 28–30 inches pit-to-pit and 32–34 inches long.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            4XL, also known as Four Extra Large, is an oversized clothing size
            for people who need larger measurements than XL, XXL, or XXXL. In
            2027 apparel standards, XXXXL size represents an extended plus-size
            fit designed for broader chests, fuller midsections, and wider
            shoulders. A 4XL shirt provides extra room in the chest, shoulders,
            waist, and stomach. Manufacturers, fabrics, designs, and intended
            fits can still change the actual dimensions.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            There is no universal measurement standard that every clothing
            company follows. Check the actual measurements rather than selecting
            a shirt based only on its size label. A standard 4XL size 2027
            plain shirt typically falls within these regional flat-lay ranges:
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-[720px] border-collapse text-left text-sm">
              <caption className="sr-only">
                Typical 4XL size 2027 body chest, flat-lay pit-to-pit, front
                length, and shoulder width by region
              </caption>
              <thead>
                <tr className="border-b border-[#1F2937] text-slate-400">
                  <th scope="col" className="px-3 py-2 font-medium">
                    Region / Standard
                  </th>
                  <th scope="col" className="px-3 py-2 font-medium">
                    Typical Chest (Body)
                  </th>
                  <th scope="col" className="px-3 py-2 font-medium">
                    Flat-Lay Pit-to-Pit (Shirt)
                  </th>
                  <th scope="col" className="px-3 py-2 font-medium">
                    Front Length
                  </th>
                  <th scope="col" className="px-3 py-2 font-medium">
                    Shoulder Width
                  </th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                {REGION_RANGES.map((row) => (
                  <tr
                    key={row.region}
                    className="border-b border-[#1F2937] last:border-b-0"
                  >
                    <th scope="row" className="px-3 py-2 font-medium text-white">
                      <Link
                        href={row.href}
                        className="text-white hover:text-[#10B981]"
                      >
                        {row.region}
                      </Link>
                    </th>
                    <td className="px-3 py-2">{row.chest}</td>
                    <td className="px-3 py-2">{row.pitToPit}</td>
                    <td className="px-3 py-2">{row.length}</td>
                    <td className="px-3 py-2">{row.shoulder}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Note: Figures above are approximate general ranges. Always compare
            your actual baseline measurements against the specific brand cut in
            our tool above.
          </p>
        </section>

        <section className="mt-8">
          <h3 className="text-xl font-semibold text-white">
            Which Types of Clothing Are Available in XXXXL Size?
          </h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            XXXXL sizing appears on T-shirts, casual shirts, hoodies, jackets,
            workwear, and athletic wear, with US 4XL tees often near 28–30
            inches pit-to-pit.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            The word XXXXL is frequently used in:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-300">
            <li>Men&apos;s casual shirts and T-shirts.</li>
            <li>Women&apos;s plus-size clothing.</li>
            <li>Hoodies and sweatshirts.</li>
            <li>Jackets and outerwear.</li>
            <li>Workwear and uniforms.</li>
            <li>Athletic clothing and apparel.</li>
          </ul>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            When buying clothes online, check the brand&apos;s size chart
            against your body measurements or a comfortably fitting shirt.
          </p>
        </section>

        <section className="mt-8">
          <h3 className="text-xl font-semibold text-white">
            XXXXL Size Chart 2027: Measurements and Fitting Guide
          </h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            A standard US 4XL shirt in 2027 typically measures 28–30 inches
            pit-to-pit, 32–34 inches long, and 22–24 inches across the
            shoulders.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Use this XXXXL size chart 2027 to estimate the approximate
            dimensions of international 4XL clothing. For a standard 4XL shirt,
            the following table provides approximate reference measurements.
            These are general fitting figures, not universal regional size
            standards.
          </p>
          <h4 className="mt-5 text-base font-semibold text-white">
            Standard 4XL Shirt Measurements in Inches and CM
          </h4>
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-[520px] border-collapse text-left text-sm">
              <caption className="sr-only">
                Standard US 4XL shirt measurements in inches and centimeters
                for 2027
              </caption>
              <thead>
                <tr className="border-b border-[#1F2937] text-slate-400">
                  <th scope="col" className="px-3 py-2 font-medium">
                    Measurement
                  </th>
                  <th scope="col" className="px-3 py-2 font-medium">
                    Inches
                  </th>
                  <th scope="col" className="px-3 py-2 font-medium">
                    Centimeters
                  </th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                {STANDARD_4XL.map((row) => (
                  <tr
                    key={row.measure}
                    className="border-b border-[#1F2937] last:border-b-0"
                  >
                    <th scope="row" className="px-3 py-2 font-medium text-white">
                      {row.measure}
                    </th>
                    <td className="px-3 py-2">{row.inches}</td>
                    <td className="px-3 py-2">{row.cm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Note: The following ranges are suggestions only. Actual size may
            vary from 4XL depending on brand, clothing type, and fit.
          </p>
        </section>

        <section className="mt-8">
          <h3 className="text-xl font-semibold text-white">
            International 4XL Size Chart: USA, UK, Europe, Pakistan, India,
            Japan, China and Australia
          </h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            US 4XL shirts often measure 28–30 inches pit-to-pit, while East
            Asian 4XL cuts commonly sit near 23.5–25.5 inches.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Clothing sizes can differ between international markets. Even when
            manufacturers use the same 4XL label, the actual garment
            measurements may not match. The fit of a 4XL shirt does not
            guarantee the same measurements globally. When ordering, always
            compare measurements in inches or centimeters.
          </p>
          <h4 className="mt-5 text-base font-semibold text-white">
            International 4XL Clothing Size Differences
          </h4>
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-[720px] border-collapse text-left text-sm">
              <caption className="sr-only">
                International 4XL clothing size differences for USA, UK,
                Europe, Pakistan, India, Japan, China, and Australia
              </caption>
              <thead>
                <tr className="border-b border-[#1F2937] text-slate-400">
                  <th scope="col" className="px-3 py-2 font-medium">
                    Market
                  </th>
                  <th scope="col" className="px-3 py-2 font-medium">
                    Flat-Lay Pit-to-Pit
                  </th>
                  <th scope="col" className="px-3 py-2 font-medium">
                    Front Length
                  </th>
                  <th scope="col" className="px-3 py-2 font-medium">
                    Fit note
                  </th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                {INTERNATIONAL_NOTES.map((row) => (
                  <tr
                    key={row.market}
                    className="border-b border-[#1F2937] last:border-b-0"
                  >
                    <th scope="row" className="px-3 py-2 font-medium text-white">
                      <Link
                        href={row.href}
                        className="text-white hover:text-[#10B981]"
                      >
                        {row.market}
                      </Link>
                    </th>
                    <td className="px-3 py-2">{row.pitToPit}</td>
                    <td className="px-3 py-2">{row.length}</td>
                    <td className="px-3 py-2">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-8">
          <h3 className="text-xl font-semibold text-white">
            How to Measure XXXXL (4XL) Size Properly
          </h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Measure pit-to-pit 1 inch below each armhole; a typical US 4XL
            baseline is 28–30 inches wide and 32–34 inches long.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Correct measurements are essential for finding the right 4XL
            clothing size. You can either measure your body directly or use a
            shirt that already fits you comfortably. To get the highest
            accuracy from our XXXXL size 2027 comparison tool, choose one of
            two methods.
          </p>

          <h4 className="mt-5 text-base font-semibold text-white">
            How to Measure a Shirt That Fits You
          </h4>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            One of the easiest ways to determine your 4XL shirt size is to
            measure a shirt you already own. This method is particularly useful
            when buying T-shirts or casual shirts online because you can
            compare the actual garment dimensions with the product&apos;s size
            chart. Lay a plain t-shirt or casual shirt that fits you
            comfortably flat on a bed or table. Smooth out any wrinkles without
            stretching the fabric.
          </p>
          <h4 className="mt-5 text-base font-semibold text-white">
            Step-by-Step Guide to Measuring a Shirt
          </h4>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Follow these steps to get accurate shirt measurements.
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-300">
            <li>
              <strong>1. Chest Measurement (Pit-to-Pit):</strong> Place your
              shirt on a flat surface. Flatten the fabric and measure
              horizontally across the body, about 1 inch below the armhole
              seams. Write down the measurement in either inches or
              centimeters. The approximate garment chest circumference can be
              calculated by multiplying the pit-to-pit measurement by two.
            </li>
            <li>
              <strong>2. Shirt Length Measurement:</strong> Measure from the
              highest shoulder point near the collar to the bottom hem. This
              measurement helps you decide between a standard 4XL shirt and a
              4XL Tall shirt.
            </li>
            <li>
              <strong>3. Shoulder Width Measurement:</strong> Measure across
              the back of the shirt from one shoulder seam to the other
              shoulder seam. Proper shoulder measurements help prevent
              tightness and improve overall comfort.
            </li>
            <li>
              <strong>4. Waist and Hem Width Measurement:</strong> Measure
              horizontally across the bottom hem of the shirt. If your shirt
              has a tapered design, you can also measure across the waist area
              to understand how much room it provides.
            </li>
          </ul>

          <h4 className="mt-5 text-base font-semibold text-white">
            How to Measure Your Body for 4XL Clothing
          </h4>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Another method is to measure your body directly using a flexible
            tailor&apos;s measuring tape. Stand relaxed and breathe normally.
          </p>
          <h4 className="mt-5 text-base font-semibold text-white">
            Body Chest, Waist, Shoulder, Length and Sleeve Measurements
          </h4>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-300">
            <li>
              <strong>Chest:</strong> Wrap the measuring tape around the widest
              part of your chest and ensure it remains level across your back
              and under your arms.
            </li>
            <li>
              <strong>Waist:</strong> Measure around your natural waist or the
              widest part of your stomach, whichever is wider, so the shirt
              drapes cleanly without pulling.
            </li>
            <li>
              <strong>Shoulders:</strong> Measure across your upper back from
              one outer shoulder bone to the other.
            </li>
            <li>
              <strong>Body Length:</strong> Measure from the base of your neck
              or shoulder area to your desired shirt hem length, usually
              mid-hip.
            </li>
            <li>
              <strong>Sleeve Length:</strong> For long-sleeved garments,
              measure from the shoulder seam to your wrist.
            </li>
          </ul>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Don&apos;t stretch the measuring tape. Maintain a relaxed body
            position and take each measurement carefully. No tape measure
            handy? Switch on No-Tape-Measure Mode in the calculator above to
            estimate your flat-lay shirt width using a standard A4 paper sheet,
            smartphone, or credit card.
          </p>
        </section>

        <section className="mt-8">
          <h3 className="text-xl font-semibold text-white">
            What Is the Difference Between 4XL and XXXXL?
          </h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            4XL and XXXXL are the same size label; only the spelling changes,
            while a US 4XL still typically measures 28–30 inches pit-to-pit.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            What does it really mean when you see 4XL versus XXXXL on a
            clothing label? In most clothing brands, 4XL and XXXXL represent
            the same size. The difference is simply how the manufacturer writes
            the size.
          </p>
          <h4 className="mt-5 text-base font-semibold text-white">
            4XL vs XXXXL: Are They the Same Size?
          </h4>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-300">
            <li>
              <strong>4XL:</strong> Four Extra Large.
            </li>
            <li>
              <strong>XXXXL:</strong> The Roman numeral representation of Four
              Extra Large.
            </li>
            <li>
              <strong>XXXX Large:</strong> Another written form of the same
              size.
            </li>
          </ul>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            The actual fit can still vary between manufacturers. One brand
            might produce a relaxed-fit 4XL shirt, while another offers a more
            fitted design. Never assume that two garments with the same size
            label will have identical measurements. Always refer to the
            manufacturer&apos;s size chart before purchasing.
          </p>
        </section>

        <section className="mt-8">
          <h3 className="text-xl font-semibold text-white">
            Difference Between 4XL, 4XB and 4XT Sizes
          </h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Standard 4XL balances width and length, 4XB adds waist room, and
            4XT adds 2–3 inches of extra front length.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            The 4XL, 4XB, and 4XT sizes are different clothing fit options
            designed to accommodate different body proportions. Not everyone
            has the same body shape. Some people need additional room around
            the stomach, while others need extra shirt length. One of the
            biggest reasons XXXXL shirts feel awkward is buying the wrong
            proportion, not the wrong size.
          </p>
          <h4 className="mt-5 text-base font-semibold text-white">
            What Is Standard 4XL Size?
          </h4>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Standard 4XL (XXXXL) provides additional room around the chest,
            shoulders, and body. It is built for balanced height and width, for
            people who need a regular 4XL clothing size without requiring a
            significantly different body shape or extra garment length.
          </p>
          <h4 className="mt-5 text-base font-semibold text-white">
            What Is 4XB (4XL Big) Size?
          </h4>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            4XB generally refers to a bigger or fuller-body clothing cut. It
            offers additional space around the chest, waist, and stomach
            compared with some standard 4XL garments, while keeping a standard
            torso length. It does not necessarily provide extra length. This
            size can help if regular shirts pull tightly around the waist or
            belly.
          </p>
          <h4 className="mt-5 text-base font-semibold text-white">
            What Is 4XT (4XL Tall) Size?
          </h4>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            4XT is the tall version of a 4XL garment. It keeps a similar chest
            width to a regular 4XL but adds length for people who need extra
            shirt length without significantly more width. Some manufacturers
            include approximately 2–3 extra inches of length, but this varies
            by brand, so the shirt does not ride up when you lift your arms or
            sit down.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Our interactive Baseline vs Selected Brand — 2027 Fit Overlay
            automatically flags whether your proportions need extra length
            (4XT) or extra midsection room (4XB).
          </p>
        </section>

        <section className="mt-8">
          <h3 className="text-xl font-semibold text-white">
            Why Fabric Type Matters for XXXXL (4XL) Clothing
          </h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            100% heavy cotton 4XL shirts typically shrink 3–5% in length after
            the first warm wash, often feeling one size smaller.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            The fabric used in a XXXXL shirt plays an important role in its
            comfort, flexibility, and overall fit. Two shirts with the same 4XL
            measurements can feel different depending on material, stretch,
            thickness, and construction. A shirt that matches your exact XXXXL
            size 2027 measurements right out of the packaging can feel one size
            smaller after its first wash.
          </p>
          <h4 className="mt-5 text-base font-semibold text-white">
            100% Cotton Fabric
          </h4>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Cotton shirts are popular because of their breathability and
            comfort. Some cotton garments may shrink after washing,
            particularly when exposed to high temperatures. Always follow the
            manufacturer&apos;s washing and care instructions to maintain the
            original shirt size.
          </p>
          <h4 className="mt-5 text-base font-semibold text-white">
            Cotton-Polyester Blend Fabric
          </h4>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Cotton-polyester blends combine the comfort of cotton with the
            durability and shape retention of polyester. They generally
            experience less shrinkage than some untreated 100% cotton fabrics,
            usually about 1% to 2%, although this depends on fabric
            construction and manufacturing.
          </p>
          <h4 className="mt-5 text-base font-semibold text-white">
            Polyester and Athletic Fabric Blends
          </h4>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Polyester is commonly used in sportswear and performance clothing.
            Some athletic fabrics also include elastane or spandex to provide
            additional stretch and flexibility. These materials can offer a
            comfortable fit while allowing enough room for movement, so a
            slightly trimmer pit-to-pit width can still feel wearable.
          </p>
          <h4 className="mt-5 text-base font-semibold text-white">
            Heavyweight Cotton Fabric
          </h4>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Heavyweight cotton shirts are thicker and commonly used for
            workwear and casual clothing. They are sturdy and breathable, with
            little stretch, and typically shrink 3% to 5% in length after the
            first warm wash. Their structured construction can feel less
            flexible than lightweight T-shirts, so checking the actual garment
            measurements is important. Use our First-Wash Shrinkage toggle to
            build in a safety margin.
          </p>
        </section>

        <section className="mt-8">
          <h3 className="text-xl font-semibold text-white">
            Global 4XL 2027 Sizing: Why Brands Differ
          </h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            US workwear 4XL shirts often run 0.5–1.5 inches wider than standard
            tees, while Asian 4XL cuts often run 1–2 sizes smaller.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            When you compare 4XL shirts against your baseline (2027) in the
            search matrix above, you will notice sharp differences by brand
            philosophy:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-300">
            <li>
              <strong>Workwear Brands (e.g., Carhartt, Dickies):</strong> Built
              with loose, boxy cuts designed to layer over clothing—often
              running 0.5&quot; to 1.5&quot; wider than standard tees.
            </li>
            <li>
              <strong>
                Everyday Basics (e.g., Gildan, Hanes, Port &amp; Company):
              </strong>{" "}
              Predictable regular cuts with reliable width-to-length ratios.
            </li>
            <li>
              <strong>
                Modern Fashion &amp; Streetwear (e.g., H&amp;M, Zara, ASOS):
              </strong>{" "}
              Frequently shift between oversized drop-shoulder fits and trimmer
              European silhouettes.
            </li>
            <li>
              <strong>
                Asian Retailers (e.g., Uniqlo JP, local South Asian labels):
              </strong>{" "}
              Often run 1 to 2 sizes smaller in the chest and shoulders than US
              equivalents. Always verify the flat-lay pit-to-pit measurement
              before ordering online.
            </li>
          </ul>
        </section>

        <section className="mt-8">
          <h3 className="text-xl font-semibold text-white">
            How to Choose the Right 4XL Shirt Size Online
          </h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Compare chest, waist, and shoulder numbers to the brand chart; a
            0.6-inch pit-to-pit gap can mean sizing up to 5XL or down to 3XL.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Selecting the right 4XL shirt online can be challenging because you
            cannot try on the clothing before purchasing it. When shopping for
            XXXXL clothing, paying attention to the manufacturer&apos;s
            measurements can help reduce sizing mistakes.
          </p>
          <h4 className="mt-5 text-base font-semibold text-white">
            4XL Online Shopping Fit Checklist
          </h4>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Here are some practical tips to help you choose the correct size:
          </p>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-7 text-slate-300">
            <li>Measure your chest, waist, and shoulder width.</li>
            <li>Refer to the manufacturer&apos;s official 4XL size chart.</li>
            <li>Compare to the measurement of a shirt that you already have.</li>
            <li>
              Determine if the fit is regular fit, relaxed fit, oversized, or
              slim fit.
            </li>
            <li>Review the fabric type and the amount of expected shrinkage.</li>
            <li>
              Pay attention to customer ratings and reviews regarding sizing
              and fit.
            </li>
            <li>
              Before ordering, make sure to read the return and exchange
              policy.
            </li>
            <li>
              If you are between sizes, take into account the type of clothes
              and fit before choosing.
            </li>
          </ol>
        </section>

        <section className="mt-8">
          <h3 className="text-xl font-semibold text-white">
            Common 4XL and XXXXL Sizing Mistakes to Avoid
          </h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            A 4XL tag is not a measurement; US 4XL often sits near 28–30 inches
            pit-to-pit, while other regions can run several inches narrower.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Several common mistakes can lead to uncomfortable 4XL clothing.
            Choosing the wrong shirt size can affect both comfort and
            appearance.
          </p>
          <h4 className="mt-5 text-base font-semibold text-white">
            Common Mistakes When Selecting 4XL Clothing
          </h4>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-300">
            <li>
              <strong>Choosing by size label alone:</strong> A 4XL label does
              not guarantee identical measurements across all brands.
            </li>
            <li>
              <strong>Ignoring shoulder measurements:</strong> A shirt may have
              enough chest room but still feel uncomfortable around the
              shoulders.
            </li>
            <li>
              <strong>Selecting the wrong length:</strong> People with longer
              torsos may need a tall size instead of standard 4XL.
            </li>
            <li>
              <strong>Ignoring fabric type:</strong> Cotton, polyester, and
              stretch fabrics can have different fitting characteristics.
            </li>
            <li>
              <strong>Forgetting about shrinkage:</strong> Some garments may
              shrink after washing, so always check the care label.
            </li>
            <li>
              <strong>Confusing body and garment measurements:</strong> Body
              chest circumference is different from the flat pit-to-pit
              measurement of a shirt.
            </li>
          </ul>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Understanding these differences can help you avoid unnecessary
            returns and exchanges.
          </p>
        </section>

        <section className="mt-8">
          <h3 className="text-xl font-semibold text-white">
            How to Use the XXXXL Size Calculator 2027
          </h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            The XXXXL Size Calculator 2027 compares your baseline with 60+
            brand charts and converts every inch figure to centimeters with one
            toggle.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            The XXXXL Size Calculator 2027 is designed to help you compare
            measurements with clothing sizes and find a suitable fit. If you
            already have a shirt that fits comfortably, you can use its
            measurements as a starting point when comparing other brands&apos;
            size charts.
          </p>
          <h4 className="mt-5 text-base font-semibold text-white">
            Key Features of the XXXXL Size Calculator
          </h4>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            A 4XL size comparison calculator can help you:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-300">
            <li>Compare chest and pit-to-pit measurements.</li>
            <li>Check whether a shirt has suitable length and shoulder width.</li>
            <li>Convert measurements between inches and centimeters.</li>
            <li>Understand international clothing size differences.</li>
            <li>Compare regular, big, and tall clothing fits.</li>
            <li>
              Estimate potential fabric shrinkage when reliable fabric
              information is available.
            </li>
          </ul>
          <h4 className="mt-5 text-base font-semibold text-white">
            No-Tape-Measure Mode: Estimating Clothing Measurements
          </h4>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            If you do not have a tailor&apos;s measuring tape, you can use
            familiar objects such as A4 paper, a mobile phone, or a standard
            credit card to estimate certain measurements. These objects can
            provide a rough reference, but they cannot replace accurate
            clothing measurements. For the most reliable results, use a
            flexible measuring tape whenever possible.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            Frequently Asked Questions About XXXXL (4XL) Size 2027
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            A typical US 4XL shirt in 2027 measures 28–30 inches pit-to-pit, and
            XXXXL is the same size label as 4XL.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Below are frequently asked questions about 4XL shirt sizes,
            international shirt sizes, and 4XL shirt measurement.
          </p>

          <div className="mt-6">
            <h3 className="text-xl font-semibold text-white">General FAQs</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              US 4XL body chest typically falls between 58 and 62 inches, equal
              to about 28–30 inches flat-lay pit-to-pit.
            </p>
            <FaqList faqs={HOMEPAGE_GENERAL_FAQS} />
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-semibold text-white">
              FAQs About Measurement Tools
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              Switch IN and CM anytime; a 29-inch pit-to-pit equals about 73.7
              centimeters and roughly a 58-inch garment chest.
            </p>
            <FaqList faqs={HOMEPAGE_TOOL_FAQS} />
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            Final Thoughts: How to Find the Right XXXXL (4XL) Size in 2027
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            The best 4XL fit comes from garment measurements, not the tag: start
            with a 28–30 inch US pit-to-pit baseline, then compare the brand
            chart.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Choosing the appropriate size doesn&apos;t just mean picking a
            number off a tag. Comfortable clothing depends on chest size, waist
            measurement, shoulder width, shirt length, fabric type, and
            personal taste. The best way to compare a 4XL shirt is to use the
            actual garment size, not just the international size label from the
            USA, UK, Europe, Pakistan, India, or other markets.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Knowing the difference between international sizing, measuring
            yourself properly, and checking clothing size charts can help you
            shop online with more confidence. Take accurate measurements,
            compare them with the manufacturer&apos;s official size chart, and
            select the 4XL fit that provides the comfort and flexibility you
            need.
          </p>
        </section>
      </div>
    </article>
  );
}
