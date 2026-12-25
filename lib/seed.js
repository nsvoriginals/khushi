import { hashPassword } from './crypto.js';
import { addDays, bookingRef, todayIST } from './util.js';

// ---------------------------------------------------------------------------
// Seed content for the Khushi Dental Clinic website.
// Everything here is editable from the admin dashboard (services, gallery,
// testimonials, blog, settings) or by editing this file and running `npm run seed`.
// NOTE: doctor names, reviews and gallery photos are placeholders for the demo.
// Replace them with the clinic's real, consented content before going live.
// ---------------------------------------------------------------------------

const services = [
  {
    id: 'svc-fillings',
    slug: 'dental-fillings',
    name: 'Dental Fillings',
    category: 'General',
    icon: 'tooth',
    tagline: 'Small cavities, quietly sorted.',
    summary: 'Tooth-coloured composite fillings that stop a small cavity before it turns into a root canal.',
    priceFrom: 800,
    priceNote: 'per tooth · composite filling',
    duration: '30–45 min',
    sessions: '1 visit',
    featured: true,
    active: true,
    image: '/images/treatment-tools.webp',
    overview: [
      'A cavity rarely hurts until it is close to the nerve. That is why we prefer to find and fill them early — when the fix is a 30-minute appointment instead of a root canal and a crown. Our fillings are made of tooth-coloured composite resin, so you will not have a dark metal spotwhen you laugh.',
      'We keep the appointment simple: a look at the tooth, a small X-ray only if needed, local anaesthetic so you are comfortable, and a filling that is shaped to fit your bite. You can usually eat on the other side the same evening.',
    ],
    benefits: [
      'Matches the shade of your natural tooth',
      'Stops decay from spreading deeper',
      'Usually completed in a single visit',
      'We numb first — you should feel pressure, not pain',
    ],
    steps: [
      { title: 'A quick look', text: 'We examine the tooth and, if the decay is deep, take a small digital X-ray to see how close it is to the nerve.' },
      { title: 'Numb and clean', text: 'A numbing gel goes on first, then local anaesthetic. We remove only the decayed part and leave as much healthy tooth as possible.' },
      { title: 'Fill and polish', text: 'The composite is placed in layers, set with a blue curing light, then shaped and polished so it sits flush with your bite.' },
    ],
    aftercare: [
      'Wait until the numbness fades before eating — usually 2–3 hours.',
      'Mild sensitivity to cold for a few days is normal and settles on its own.',
      'Brush gently and floss around the filling every day.',
    ],
    faqs: [
      { q: 'Does getting a filling hurt?', a: 'The numbing gel means most people feel only pressure or a slight pinch when the anaesthetic goes in. After that the tooth is numb and the appointment is comfortably boring.' },
      { q: 'How long does a composite filling last?', a: 'With good brushing, flossing and six-monthly check-ups, most composite fillings last 5–8 years. We may polish or replace the edges over time as they wear.' },
      { q: 'Can I eat right after?', a: 'The filling is hard as soon as it is set, but your lip and tongue are still numb. Eat once the numbness goes, and start on the opposite side if you are unsure.' },
    ],
  },
  {
    id: 'svc-root-canal',
    slug: 'root-canal-treatment',
    name: 'Root Canal Treatment',
    category: 'General',
    icon: 'rct',
    tagline: 'Save the tooth. Skip the sleepless night.',
    summary: 'Modern, single-sitting root canals using rotary files and apex locators — done gently, with clear pricing before we start.',
    priceFrom: 3500,
    priceNote: 'from · single-sitting option available',
    duration: '45–90 min',
    sessions: '1–2 visits',
    featured: true,
    active: true,
    image: '/images/treatment-xray.webp',
    overview: [
      'A root canal has a reputation it does not deserve. The toothache that keeps you up at night is the infection — the treatment is what finally switches the pain off. We use rotary instruments, an electronic apex locator and proper isolation so the procedure is faster, cleaner and far more comfortable than the old idea of a root canal.',
      'Most straightforward cases are finished in one sitting. If the infection is extensive, we may place a medicated dressing and bring you back once before sealing the canals. Either way, you will know the number of visits, the cost and what to expect before we begin.',
    ],
    benefits: [
      'Ends the throbbing toothache at its source',
      'Saves your natural tooth — no extraction needed',
      'Single-sitting treatment for most cases',
      'Digital X-rays and apex locators for precision',
    ],
    steps: [
      { title: 'Numb and isolate', text: 'We numb the tooth thoroughly and place a rubber dam so the area stays dry and protected throughout.' },
      { title: 'Clean the canals', text: 'The infected pulp is removed and each canal is shaped and disinfected with rotary files and medicated irrigants.' },
      { title: 'Seal and restore', text: 'The canals are filled with gutta-percha to seal them, then the tooth is built back up and usually protected with a crown.' },
    ],
    aftercare: [
      'A soft diet for the first 24 hours; avoid biting hard food with the treated tooth until the crown is placed.',
      'Mild tenderness to biting for 2–3 days is normal — your dentist will advise pain relief if needed.',
      'Do not miss the crown appointment: a root-treated tooth without a crown is more likely to crack.',
    ],
    faqs: [
      { q: 'Is a root canal painful?', a: 'With modern anaesthesia, the procedure itself is usually more comfortable than the toothache that brought you in. Most patients say the relief is immediate.' },
      { q: 'Do I always need a crown after a root canal?', a: 'Back teeth usually do, because chewing forces can crack a hollowed-out tooth. Front teeth sometimes need only a filling or a smaller restoration — we will tell you which applies to you.' },
      { q: 'How much does it cost?', a: 'Root canals start at ₹3,500 for anterior teeth. Molars and retreatments cost more, and a crown is quoted separately. You get a written estimate before treatment starts.' },
    ],
  },
  {
    id: 'svc-wisdom',
    slug: 'wisdom-teeth-removal',
    name: 'Wisdom Teeth Removal',
    category: 'Surgical',
    icon: 'extraction',
    tagline: 'Out of the way, without the drama.',
    summary: 'Impacted or painful wisdom teeth removed with careful planning, numbing and clear aftercare instructions.',
    priceFrom: 4500,
    priceNote: 'from · per tooth · depends on position',
    duration: '30–60 min',
    sessions: '1 visit',
    featured: false,
    active: true,
    image: '/images/treatment-surgery.webp',
    overview: [
      'Wisdom teeth are the last to arrive and often have the least room. When one gets stuck under the gum or pushes into the tooth in front, it can cause swelling, pain and infections that keep coming back. Removing it early is usually simpler than waiting for a bigger problem.',
      'We take an X-ray (or a CBCT scan for deeper cases) to map the roots and their relation to nearby nerves. The extraction is done under local anaesthetic; for anxious patients or complex cases, we can discuss sedation options.',
    ],
    benefits: [
      'Stops repeated gum infections and swelling',
      'Protects the molar in front from decay and damage',
      'Planned with imaging to keep the procedure safe',
      'Written and WhatsApp aftercare instructions included',
    ],
    steps: [
      { title: 'Image and plan', text: 'An X-ray or scan shows the angle of the tooth and the roots, so we know exactly what we are dealing with.' },
      { title: 'Numb, then remove', text: 'Local anaesthetic is given and checked. The tooth is removed carefully, with tiny dissolving stitches if needed.' },
      { title: 'Recover well', text: 'You leave with a gauze pack, a pain-relief plan and a WhatsApp number to reach us if anything feels off.' },
    ],
    aftercare: [
      'Bite on the gauze for 30–45 minutes; do not spit or rinse forcefully for the first day.',
      'Cold compress for 15 minutes at a time helps with swelling. Soft, cool food for 24–48 hours.',
      'Finish any prescribed medication and avoid smoking or straws for at least 3 days.',
    ],
    faqs: [
      { q: 'Will I be awake during the extraction?', a: 'Yes — the procedure is done under local anaesthetic, so you are awake but the area is fully numb. The pressure you feel is normal and not painful.' },
      { q: 'How many days will I miss work?', a: 'Most people take it easy for a day or two. Simple extractions often need less; impacted molars may need 2–3 days of soft food and rest.' },
      { q: 'Do all wisdom teeth need to come out?', a: 'No. If a wisdom tooth is straight, fully erupted, reachable with a toothbrush and not causing problems, we leave it alone and keep an eye on it.' },
    ],
  },
  {
    id: 'svc-braces-aligners',
    slug: 'braces-aligners',
    name: 'Braces & Aligners',
    category: 'Orthodontics',
    icon: 'braces',
    tagline: 'The straight smile you have been putting off.',
    summary: 'Metal, ceramic or clear aligner treatment for teens and adults — planned around your face, your bite and your schedule.',
    priceFrom: 25000,
    priceNote: 'from · EMI options available',
    duration: '30–45 min consults',
    sessions: '12–24 months',
    featured: true,
    active: true,
    image: '/images/smile-young.webp',
    overview: [
      'Crowded or spaced teeth are not just a looks issue. They make cleaning harder, wear teeth unevenly and can strain the jaw. Orthodontic treatment fixes the bite, and the straighter smile is the part everyone notices.',
      'Adults are welcome — a third of our orthodontic patients are over 25. After a full assessment (photos, scans and X-rays), we explain whether metal braces, ceramic braces or clear aligners suit you best, how long it will take and what it costs. You choose the option that fits your life.',
    ],
    benefits: [
      'Metal, tooth-coloured ceramic braces and clear aligners',
      'Monthly reviews with reminders on WhatsApp',
      'Adult orthodontics with discreet options',
      'Transparent total cost and EMI plans',
    ],
    steps: [
      { title: 'Records and plan', text: 'Photographs, intraoral scans and X-rays help us study your bite. We then show you the options and a realistic timeline.' },
      { title: 'Start treatment', text: 'Braces are bonded or your first aligner set is delivered. We show you how to clean and manage them at home.' },
      { title: 'Review and finish', text: 'Regular adjustments keep things moving. Once aligned, we fit retainers to hold the result — and give you a review plan.' },
    ],
    aftercare: [
      'Brush after every meal and use interdental brushes or floss threaders around wires.',
      'Wear aligners 20–22 hours a day, and always remove them for meals and brushing.',
      'Wear your retainer exactly as advised — teeth love to drift back once treatment ends.',
    ],
    faqs: [
      { q: 'Braces or aligners — which is better?', a: 'Aligners are removable and nearly invisible, which suits many adults with mild to moderate crowding. Complex bites still respond more predictably to braces. We will recommend honestly based on your scan, not on what is trending.' },
      { q: 'How long will treatment take?', a: 'Most cases take 12–24 months. Minor alignment can finish in 6–9 months. You will get an estimate before starting and a progress review at each visit.' },
      { q: 'Can adults get braces?', a: 'Absolutely. As long as the gums and bone are healthy, there is no upper age limit. Many of our patients start treatment in their 30s and 40s.' },
    ],
  },
  {
    id: 'svc-implants',
    slug: 'dental-implants',
    name: 'Dental Implants',
    category: 'Surgical',
    icon: 'implant',
    tagline: 'A permanent replacement for a missing tooth.',
    summary: 'Titanium implants placed with digital planning — a fixed replacement that looks, feels and functions like your own tooth.',
    priceFrom: 25000,
    priceNote: 'from · per implant · crown quoted separately',
    duration: '45–90 min',
    sessions: '2–4 visits over 3–4 months',
    featured: true,
    active: true,
    image: '/images/treatment-scan.webp',
    overview: [
      'A missing tooth changes more than your smile. The bone around it slowly shrinks, neighbouring teeth tip into the gap, and chewing shifts to the other side. A dental implant replaces the root itself with a biocompatible titanium post, so the bone stays stimulated and the crown above behaves like a natural tooth.',
      'We plan each implant on digital imaging to check bone height, width and nearby structures before surgery. Placement is done under local anaesthetic; most patients are surprised by how uneventful the appointment is. After a healing period, the implant is fitted with a custom crown.',
    ],
    benefits: [
      'No grinding down of neighbouring healthy teeth',
      'Stops jaw bone loss around the gap',
      'Looks and chews like a natural tooth',
      'Digital planning for accurate, safer placement',
    ],
    steps: [
      { title: 'Scan and plan', text: 'A CBCT scan and intraoral scan help us choose the implant size and position, and check bone quality.' },
      { title: 'Place the implant', text: 'Under local anaesthetic, the titanium post is placed into the jaw. Most people need only a day or two of soft food.' },
      { title: 'Heal, then crown', text: 'Over 3–4 months the implant fuses with bone. We then attach a custom crown matched to your teeth.' },
    ],
    aftercare: [
      'Soft diet for the first week; avoid very hot and spicy food for 48 hours.',
      'Take prescribed medicines on time and use the medicated rinse if advised.',
      'Once the crown is fitted, clean around the implant daily and keep six-monthly reviews.',
    ],
    faqs: [
      { q: 'Is implant surgery painful?', a: 'The surgery is done under local anaesthesia, so there is no pain during placement. Mild soreness and swelling for 2–3 days afterwards is typical and managed with routine painkillers.' },
      { q: 'Am I too old for an implant?', a: 'Age by itself is not a barrier — healthy older adults get implants regularly. What matters is bone volume, gum health and controlled medical conditions such as diabetes.' },
      { q: 'How long do implants last?', a: 'With good oral hygiene and regular reviews, implants can last decades. People who smoke or skip cleanings have higher risks of gum disease around the implant.' },
    ],
  },
  {
    id: 'svc-dentures',
    slug: 'dentures',
    name: 'Dentures',
    category: 'General',
    icon: 'denture',
    tagline: 'A complete smile that fits your life.',
    summary: 'Comfortable complete and partial dentures, including implant-supported options, made to fit your mouth — not the other way round.',
    priceFrom: 8000,
    priceNote: 'from · per arch · flexible & implant-supported options',
    duration: '30–45 min',
    sessions: '2–4 visits',
    featured: false,
    active: true,
    image: '/images/smile-woman-2.webp',
    overview: [
      'Losing several teeth makes eating, speaking and smiling harder than it should be. Well-made dentures give you back a full set of teeth and support for your lips and cheeks, so you look and feel like yourself again.',
      'We make conventional complete dentures, flexible partial dentures and implant-supported overdentures. If a traditional lower denture keeps floating, two implants can hold it firmly in place. You will see the teeth try-in before the final is processed, so there are no surprises.',
    ],
    benefits: [
      'Custom shade, shape and fit for your face',
      'Flexible partial options with no metal clasps',
      'Implant-supported dentures for better grip',
      'Trial fitting before the final denture is finished',
    ],
    steps: [
      { title: 'Impressions', text: 'We record your gums and bite, and choose a tooth shade and shape that suits your face.' },
      { title: 'Try-in', text: 'A wax try-in lets you see how the teeth look and check speech and fit before we finalise.' },
      { title: 'Fit and adjust', text: 'You receive the finished denture with instructions, and we fine-tune any sore spots at a review visit.' },
    ],
    aftercare: [
      'Remove and rinse the denture after meals; clean it over a basin of water so it does not break if dropped.',
      'Take it out at night so the gums can rest and breathe.',
      'Expect a short settling-in period for chewing and speaking — book adjustments if anything rubs.',
    ],
    faqs: [
      { q: 'Will dentures feel strange at first?', a: 'Yes, for the first week or two. Your tongue and cheeks need time to get used to the new shape. Reading aloud for ten minutes a day helps you adapt faster.' },
      { q: 'Can I sleep wearing my dentures?', a: 'We recommend removing them at night. It gives the gum tissue time to recover and lowers the risk of fungal irritation.' },
      { q: 'How long do dentures last?', a: 'Most dentures last 5–8 years. The gums and jaw change over time, so a reline or remake may be needed to keep the fit comfortable.' },
    ],
  },
  {
    id: 'svc-bridges-crowns',
    slug: 'bridges-crowns',
    name: 'Bridges & Crowns',
    category: 'Restorative',
    icon: 'crown',
    tagline: 'Strong caps for teeth that need backup.',
    summary: 'Zirconia and PFM crowns and fixed bridges that restore cracked, root-treated or missing teeth — matched to your smile.',
    priceFrom: 6000,
    priceNote: 'from · per unit · material-dependent',
    duration: '45–60 min',
    sessions: '2–3 visits',
    featured: true,
    active: true,
    image: '/images/smile-woman.webp',
    overview: [
      'A crown is a custom cap that covers a weak tooth and spreads biting forces evenly, which is why root-treated back teeth usually need one. A bridge goes one step further: it replaces a missing tooth by anchoring to the teeth on either side.',
      'We offer metal-free zirconia, ceramic and metal-ceramic options, and help you choose based on looks, strength and budget. Shade matching is done in natural daylight so the result sits seamlessly with your other teeth.',
    ],
    benefits: [
      'Protects cracked or root-treated teeth from splitting',
      'Closes gaps without implant surgery',
      'Zirconia and ceramic options for a natural look',
      'Digital impressions for a more comfortable fit',
    ],
    steps: [
      { title: 'Prepare and scan', text: 'The tooth is shaped under local anaesthetic and a digital scan or impression is taken. You leave with a temporary crown.' },
      { title: 'Lab crafting', text: 'Our lab builds the crown or bridge to match shade, shape and bite. We check the fit and appearance with you.' },
      { title: 'Cement and review', text: 'The final restoration is cemented in place and your bite is checked carefully so it feels natural.' },
    ],
    aftercare: [
      'Avoid sticky sweets and biting hard objects like ice or pens with the new crown.',
      'Clean under bridge units with floss threaders or interdental brushes daily.',
      'If the bite feels high after fitting, come back — a quick polish usually fixes it.',
    ],
    faqs: [
      { q: 'Crown or filling — how do I know which I need?', a: 'If more than half the tooth is lost, or the tooth has had a root canal, a crown is usually the safer choice. We will show you the X-ray and explain why.' },
      { q: 'Will a zirconia crown look natural?', a: 'Yes. Zirconia is metal-free and can be layered with ceramic for a translucency close to enamel. We pick the shade next to your natural teeth in daylight.' },
      { q: 'How long do crowns last?', a: 'Typically 10–15 years or more. Longevity depends on good oral hygiene, avoiding very hard foods and treating nighttime clenching.' },
    ],
  },
  {
    id: 'svc-whitening',
    slug: 'teeth-whitening',
    name: 'Teeth Whitening',
    category: 'Cosmetic',
    icon: 'sparkle',
    tagline: 'Brighter in an afternoon. Not in a filter.',
    summary: 'In-clinic professional whitening that lifts stains from tea, coffee and tobacco — safely, without damaging enamel.',
    priceFrom: 6000,
    priceNote: 'from · in-clinic session · take-home kits available',
    duration: '45–60 min',
    sessions: '1 visit',
    featured: true,
    active: true,
    image: '/images/smile-laugh.webp',
    overview: [
      'Years of chai, coffee and filter coffee leaves its mark on enamel. Professional whitening uses a controlled peroxide gel with a protective barrier on your gums to break down those stains safely. The result is several shades lighter in one appointment, not the chalk-white look you get from an app filter.',
      'Before whitening we check your gums and teeth. If there is tartar, decay or gum inflammation, we treat that first. Whitening is then done in short cycles, and we stop when you are happy with the shade or when the gel has done its job.',
    ],
    benefits: [
      'Visible results in a single 45–60 minute session',
      'Gum-protecting barrier for comfort',
      'Custom take-home trays to maintain the shade',
      'Safe for enamel when done by a dentist',
    ],
    steps: [
      { title: 'Check and clean', text: 'We confirm your gums are healthy and remove surface tartar, so the gel reaches enamel evenly.' },
      { title: 'Protect and whiten', text: 'A barrier is painted along the gumline and the whitening gel is applied in controlled cycles while we check sensitivity.' },
      { title: 'Review and maintain', text: 'We compare shades and share tips to keep the result. A custom maintenance kit can be made if you would like one.' },
    ],
    aftercare: [
      'Avoid tea, coffee, red wine, turmeric-heavy food and smoking for 48 hours.',
      'Use a sensitive-toothpaste if you feel mild zings for a day or two.',
      'Rinse with water after dark-coloured drinks and book a cleaning every six months.',
    ],
    faqs: [
      { q: 'Will whitening make my teeth sensitive?', a: 'Some people feel brief, mild sensitivity for 24–48 hours. We use a desensitising gel and shorter cycles for sensitive teeth, so tell us if you have had it before.' },
      { q: 'Do crowns or fillings whiten too?', a: 'No. Whitening only lightens natural tooth structure. Existing crowns and fillings keep their shade, which is why we may discuss replacing visible ones after whitening.' },
      { q: 'Is charcoal or baking soda safe?', a: 'We would skip both. They are abrasive and can wear enamel over time without giving you a lasting result. Dental whitening works chemically and is far more predictable.' },
    ],
  },
  {
    id: 'svc-smile-makeover',
    slug: 'smile-makeover',
    name: 'Smile Makeover',
    category: 'Cosmetic',
    icon: 'smile',
    tagline: 'The whole picture, planned tooth by tooth.',
    summary: 'A combined plan of whitening, veneers, crowns or alignment designed around your face, not a one-size template.',
    priceFrom: 15000,
    priceNote: 'from · depends on the plan',
    duration: '60 min consultation',
    sessions: 'Custom plan',
    featured: true,
    active: true,
    image: '/images/smile-woman-3.webp',
    overview: [
      'A smile makeover is not one treatment — it is a plan. Maybe you dislike two chipped front teeth, or a gap, or the grey shade. We look at your teeth, gums and lip line together and decide what will make the biggest difference for the least intervention.',
      'We start with photographs and a conversation about what you actually want. You will see a digital mock-up before any tooth is prepared, and we can stage treatment over time to suit your budget. No unnecessary drilling, no one-size-fits-all veneer package.',
    ],
    benefits: [
      'A plan built around your face and budget',
      'Digital preview before treatment begins',
      'Staged options if you cannot do it all at once',
      'Would rather preserve tooth structure than drill it away',
    ],
    steps: [
      { title: 'Chat and photographs', text: 'We listen to what bothers you and take close-up photos to study your smile from every angle.' },
      { title: 'Design preview', text: 'A digital design shows the proposed shape and shade. We adjust it together until it feels like you.' },
      { title: 'Treatment in stages', text: 'Whitening, small fillings, veneers or alignment are done in a sensible order, with reviews at each stage.' },
    ],
    aftercare: [
      'Attend hygiene cleanings every six months to keep restorations and gums healthy.',
      'Wear a night guard if you grind your teeth — it protects veneers and crowns.',
      'Avoid biting your nails or opening packets with your front teeth.',
    ],
    faqs: [
      { q: 'Do I need veneers for a makeover?', a: 'Usually not. Many smiles improve with whitening, a little bonding or alignment alone. We only suggest veneers when their shape or colour cannot be fixed less invasively.' },
      { q: 'How much does a smile makeover cost?', a: 'It depends on how many teeth are involved and which treatments you choose. After the consultation you receive an itemised plan with options at different budgets.' },
      { q: 'How long does the whole process take?', a: 'From a couple of weeks for whitening and bonding to several months if alignment or implants are part of the plan. We give you a realistic schedule in writing.' },
    ],
  },
  {
    id: 'svc-digital-smile-designing',
    slug: 'digital-smile-designing',
    name: 'Digital Smile Designing',
    category: 'Cosmetic',
    icon: 'scan',
    tagline: 'See your new smile before we touch a tooth.',
    summary: 'A 3D digital preview and mock-up of your proposed smile, so you can try it on and approve it before treatment starts.',
    priceFrom: 10000,
    priceNote: 'from · digital design + mock-up',
    duration: '30–45 min',
    sessions: '2 visits',
    featured: false,
    active: true,
    image: '/images/treatment-scan.webp',
    overview: [
      'Digital smile designing takes the guesswork out of cosmetic dentistry. We scan your teeth, photograph your face at rest and while smiling, and design the proposed tooth shapes and proportions on screen. You see the plan before anything permanent is done.',
      'On the second visit we place a temporary mock-up over your teeth using the design. You can look in the mirror, smile, talk and decide if you want tweaks. Only when you are happy do we move to the final treatment.',
    ],
    benefits: [
      'Preview the outcome before treatment',
      'Try a removable mock-up in your mouth',
      'Better communication — no vague promises',
      'Fewer surprises and fewer redos',
    ],
    steps: [
      { title: 'Scan and photos', text: 'Intraoral scans and facial photographs capture your teeth, gums and smile line.' },
      { title: 'Design review', text: 'We design the smile on screen and walk you through the changes tooth by tooth.' },
      { title: 'Try the mock-up', text: 'A trial smile is placed temporarily so you can approve it before final treatment.' },
    ],
    aftercare: [
      'Mock-ups are temporary — avoid staining food and hard biting while you have one on.',
      'Share honest feedback at the trial stage; changes at this point are easy.',
      'Follow the same home-care advice as for the final treatment you choose.',
    ],
    faqs: [
      { q: 'Is digital smile design only for veneers?', a: 'No. It helps plan alignment, bonding, crowns and even gum contouring. The design is a communication tool for any smile-changing treatment.' },
      { q: 'Does the mock-up cost extra?', a: 'The design fee includes the first mock-up. Small revisions are included; a completely new design after treatment starts may be charged separately.' },
      { q: 'Can I take the design elsewhere?', a: 'The design belongs to your treatment plan with us. We are happy to share it once you decide to proceed.' },
    ],
  },
  {
    id: 'svc-gum-treatment',
    slug: 'advanced-gum-treatment',
    name: 'Advanced Gum Treatment',
    category: 'General',
    icon: 'gum',
    tagline: 'For gums that bleed a little too easily.',
    summary: 'Scaling, root planing and laser-assisted gum care for bleeding gums, bad breath and receding gumlines.',
    priceFrom: 2500,
    priceNote: 'from · scaling & root planing',
    duration: '30–60 min',
    sessions: '1–2 visits',
    featured: false,
    active: true,
    image: '/images/dentist-consult.webp',
    overview: [
      'Bleeding while brushing is not normal, and bad breath rarely comes from the stomach. Both are usually signs of gum inflammation caused by plaque and tartar sitting below the gumline. Left alone, gums recede and the bone holding your teeth slowly goes down with them.',
      'Treatment starts with a careful assessment of your gum pockets. Deep cleaning (scaling and root planing) removes the hardened deposits above and below the gumline. For deeper pockets, laser-assisted therapy or a small gum procedure may be advised. We then show you exactly how to keep the gums stable at home.',
    ],
    benefits: [
      'Stops bleeding gums and persistent bad breath',
      'Slows gum recession and protects jaw bone',
      'Ultrasonic and laser-assisted cleaning',
      'A simple home-care routine you can actually follow',
    ],
    steps: [
      { title: 'Gum assessment', text: 'We measure pocket depth around each tooth and check for bleeding, mobility and recession.' },
      { title: 'Deep cleaning', text: 'Ultrasonic scaling removes tartar above the gumline; root planing smooths rough root surfaces below it.' },
      { title: 'Review and maintain', text: 'A review after 4–6 weeks checks healing. Most patients then need a cleaning every 3–6 months.' },
    ],
    aftercare: [
      'Expect some sensitivity and slight bleeding for a few days after deep cleaning — it settles.',
      'Use a soft toothbrush, brush twice daily and clean between teeth with floss or interdental brushes.',
      'If you smoke, cutting down makes the biggest difference to gum healing.',
    ],
    faqs: [
      { q: 'My gums bleed only sometimes — should I worry?', a: 'Intermittent bleeding is still worth checking early. Gingivitis at this stage is completely reversible with cleaning and better home care.' },
      { q: 'Is deep cleaning the same as regular cleaning?', a: 'Regular scaling cleans above the gumline. Root planing goes deeper under the gum to remove deposits on the root surface. The need is decided after measuring your gum pockets.' },
      { q: 'Can receded gums grow back?', a: 'Gum tissue does not regrow on its own. Treatment stops further recession; grafting or laser procedures can cover exposed roots in selected cases.' },
    ],
  },
  {
    id: 'svc-preventive',
    slug: 'preventive-dentistry',
    name: 'Preventive Dentistry',
    category: 'Preventive',
    icon: 'shield',
    tagline: 'The cheapest dental visit is the check-up you keep.',
    summary: 'Check-ups, scaling, polishing, fluoride and sealants that catch problems while they are still small and inexpensive.',
    priceFrom: 500,
    priceNote: 'consultation · scaling from ₹1,200',
    duration: '30 min',
    sessions: 'Every 6 months',
    featured: true,
    active: true,
    image: '/images/dentist-patient.webp',
    overview: [
      'Most dental problems are silent in the early stages. A small cavity, a hairline crack or early gum disease is easy and cheap to fix — and almost invisible to you until it starts hurting. A six-monthly check-up is the simplest way to stay ahead of that.',
      'Your visit includes a full examination of teeth, gums, bite and soft tissues, a scaling and polishing if needed, and fluoride or sealants where they make sense. You leave knowing exactly what needs attention now, what can wait, and how to look after it at home.',
    ],
    benefits: [
      'Catches cavities and gum disease early',
      'Professional scaling removes stains and tartar',
      'Fluoride and sealants for cavity-prone teeth',
      'A personal home-care plan, not a lecture',
    ],
    steps: [
      { title: 'Full check-up', text: 'We examine each tooth, your gums and bite, and take X-rays only when there is a reason.' },
      { title: 'Clean and protect', text: 'Scaling and polishing remove tartar and stains. Fluoride varnish or sealants are applied when needed.' },
      { title: 'Plan next steps', text: 'If something needs treatment, you get a clear priority list and cost estimate. Otherwise, we see you in six months.' },
    ],
    aftercare: [
      'Brush twice a day for two minutes with a fluoride toothpaste.',
      'Floss or use interdental brushes once a day — most cavities start between teeth.',
      'Limit sugary snacks and sweetened drinks between meals.',
    ],
    faqs: [
      { q: 'How often should I get my teeth cleaned?', a: 'Every six months for most people. If you have gum disease, wear braces or smoke, every 3–4 months is safer.' },
      { q: 'Does scaling make teeth loose or weak?', a: 'No. Scaling removes hardened deposits, not tooth structure. Any feeling of gaps afterwards is just space where tartar used to be.' },
      { q: 'Is fluoride safe?', a: 'In the small amounts used professionally and in toothpaste, yes. We tailor it for children and avoid it where there is a specific medical reason.' },
    ],
  },
  {
    id: 'svc-kids',
    slug: 'kids-dentistry',
    name: 'Kids Dentistry',
    category: 'Kids',
    icon: 'kids',
    tagline: 'First visits that do not end in tears.',
    summary: 'Gentle check-ups, fluoride, sealants, fillings and habit correction for children — at their pace, with plenty of patience.',
    priceFrom: 500,
    priceNote: 'consultation · fluoride & sealants extra',
    duration: '20–30 min',
    sessions: '1 visit',
    featured: true,
    active: true,
    image: '/images/kid-aligner.webp',
    overview: [
      'Children remember their first dental visits for a long time. Ours start with a chat and a look around — no sudden instruments, no being held down. We explain what we are going to do using simple words, show them the mirror, and let them touch the toothbrush before anything happens.',
      'We see children from the first tooth onwards for check-ups, fluoride application, pit-and-fissure sealants, fillings and habit correction (thumb sucking, mouth breathing). If a child has a dental injury or toothache, we keep same-day slots for them.',
    ],
    benefits: [
      'Tell–show–do approach for nervous children',
      'Fluoride and sealants to prevent cavities',
      'Coloured fillings and crown options kids like',
      'Parents stay informed at every step',
    ],
    steps: [
      { title: 'Say hello', text: 'A short, friendly first visit with no treatment unless there is pain. We count teeth and show the chair.' },
      { title: 'Gentle check', text: 'The dentist examines teeth and gums while the child sits comfortably, with the parent close by.' },
      { title: 'Prevent or treat', text: 'Fluoride, sealants or a small filling are done at the child\'s pace, with breaks whenever needed.' },
    ],
    aftercare: [
      'Brush your child\'s teeth twice daily — up to age 7 they still need help with the brushing.',
      'Avoid putting a baby to bed with a bottle of milk or juice.',
      'First dental visit by age one, or within six months of the first tooth.',
    ],
    faqs: [
      { q: 'My child is scared of the dentist. What can I do?', a: 'Do not use the dentist as a threat, and avoid words like "injection" or "drilling". Tell them the dentist is going to count their teeth and take a photo. We handle the rest.' },
      { q: 'Are milk teeth really important?', a: 'Yes. They hold space for adult teeth, help speech and chewing, and an untreated cavity can harm the adult tooth beneath it.' },
      { q: 'When should sealants be done?', a: 'Usually when the permanent molars arrive, around ages 6 and 12. Sealants fill the deep grooves where decay starts and are quick and painless.' },
    ],
  },
];

const doctors = [
  {
    id: 'doc-ananya',
    name: 'Dr. Ananya Rao',
    role: 'Founder & Chief Dental Surgeon',
    qualifications: 'BDS, MDS — Conservative Dentistry & Endodontics',
    experience: '12+ years',
    focus: ['Root canals', 'Smile makeovers', 'Implants'],
    languages: 'English · Telugu · Hindi',
    bio: 'Ananya started Khushi with one idea: dental visits should calm people down, not scare them. She has performed over 4,000 root canals and still explains every step before she starts.',
    image: '/images/doctor-ananya.webp',
  },
  {
    id: 'doc-karthik',
    name: 'Dr. Karthik Varma',
    role: 'Orthodontist & Implantologist',
    qualifications: 'BDS, MDS — Orthodontics',
    experience: '9+ years',
    focus: ['Braces & aligners', 'Adult orthodontics', 'Implants'],
    languages: 'English · Telugu · Hindi',
    bio: 'Karthik is the calm voice behind our braces and aligner plans. He treats as many adults as teenagers, and is known for finishing treatment on schedule.',
    image: '/images/doctor-karthik.webp',
  },
];

const testimonials = [
  { id: 'tst-1', name: 'Sravani M.', area: 'Nacharam', rating: 5, treatment: 'Root Canal Treatment', date: '2026-11-08', approved: true, featured: true, text: 'I had put off my root canal for eight months because I was terrified. Dr. Ananya explained every step and kept checking if I was okay. Honestly, the injection was the only thing I felt. I slept through the night for the first time in weeks.' },
  { id: 'tst-2', name: 'Rahul K.', area: 'Uppal', rating: 5, treatment: 'Kids Dentistry', date: '2026-11-21', approved: true, featured: true, text: 'Took my six-year-old for a cavity and expected a meltdown. The doctor showed her the mirror, let her hold the brush, and did the filling while she watched cartoons. She has been asking when we are going back.' },
  { id: 'tst-3', name: 'Ayesha S.', area: 'Habsiguda', rating: 5, treatment: 'Braces & Aligners', date: '2026-10-30', approved: true, featured: true, text: 'What I liked most was the price being clear from day one. No surprise charges added later. I am 11 months into my aligner treatment and the difference in my front teeth is already obvious in photos.' },
  { id: 'tst-4', name: 'Venkat R.', area: 'Mallapur', rating: 5, treatment: 'Bridges & Crowns', date: '2026-11-14', approved: true, featured: true, text: 'Walked in at 9:30 with a broken molar, walked out at 11 with a temporary crown and a proper explanation of what it would cost. The permanent zirconia crown matches so well that even my wife did not notice.' },
  { id: 'tst-5', name: 'Priyanka D.', area: 'Moula Ali', rating: 5, treatment: 'Advanced Gum Treatment', date: '2026-11-02', approved: true, featured: true, text: 'My gums bled every time I brushed. The deep cleaning took about 40 minutes and was much gentler than I expected. Two weeks later there is no blood, and they actually followed up on WhatsApp to ask how I was doing.' },
  { id: 'tst-6', name: 'Imran A.', area: 'ECIL', rating: 5, treatment: 'Dental Implants', date: '2026-09-19', approved: true, featured: true, text: 'Got two implants done for my father. Everything was explained in Hindi, the scans were done in the clinic, and the follow-up calls were on time. He is eating roti and dal comfortably again. Worth every rupee.' },
  { id: 'tst-7', name: 'Lakshmi B.', area: 'Cherlapally', rating: 4, treatment: 'Teeth Whitening', date: '2026-10-12', approved: true, featured: false, text: 'The clinic is spotless and the staff are welcoming. Whitening gave me a visible change after one sitting, though I did have some sensitivity for a day. They had warned me about that beforehand.' },
  { id: 'tst-8', name: 'Suresh P.', area: 'Boduppal', rating: 5, treatment: 'Dental Fillings', date: '2026-11-25', approved: true, featured: false, text: 'Third dentist in two years and the first one who did not make me feel judged about my teeth. Filling was done in 30 minutes and the colour is a perfect match. Fair price too.' },
  { id: 'tst-9', name: 'Kavya T.', area: 'Ramanthapur', rating: 5, treatment: 'Preventive Dentistry', date: '2026-12-04', approved: true, featured: false, text: 'Honestly, I chose this place because I could book on WhatsApp at 11 pm. But the check-up itself was thorough and unhurried. First clinic that explained why I keep getting cavities between my back teeth.' },
];

const gallery = [
  { id: 'gal-1', title: 'The waiting lounge', category: 'Clinic', image: '/images/clinic-reception.webp', sort: 1 },
  { id: 'gal-2', title: 'Operatory 1', category: 'Clinic', image: '/images/clinic-operatory.webp', sort: 2 },
  { id: 'gal-3', title: 'A brighter kind of clinic', category: 'Clinic', image: '/images/clinic-interior.webp', sort: 3 },
  { id: 'gal-4', title: 'Consultation room', category: 'Clinic', image: '/images/clinic-room.webp', sort: 4 },
  { id: 'gal-5', title: 'Digital X-ray, right in the room', category: 'Technology', image: '/images/treatment-xray.webp', sort: 5 },
  { id: 'gal-6', title: 'Intraoral scanning for aligners', category: 'Technology', image: '/images/treatment-scan.webp', sort: 6 },
  { id: 'gal-7', title: 'Sterilised instruments, opened in front of you', category: 'Technology', image: '/images/treatment-tools.webp', sort: 7 },
  { id: 'gal-8', title: 'Time to talk it through', category: 'Clinic', image: '/images/dentist-consult.webp', sort: 8 },
  { id: 'gal-9', title: 'Room to smile', category: 'Smiles', image: '/images/smile-laugh.webp', sort: 9 },
  { id: 'gal-10', title: 'A lighter kind of Monday', category: 'Smiles', image: '/images/smile-man.webp', sort: 10 },
  { id: 'gal-11', title: 'Confidence, without the filter', category: 'Smiles', image: '/images/smile-young.webp', sort: 11 },
  { id: 'gal-12', title: 'Little victories', category: 'Kids', image: '/images/kid-aligner.webp', sort: 12 },
  { id: 'gal-13', title: 'The after-photo you ask for', category: 'Smiles', image: '/images/smile-woman.webp', sort: 13 },
  { id: 'gal-14', title: 'In safe hands', category: 'Clinic', image: '/images/dentist-patient.webp', sort: 14 },
];

const blog = [
  {
    id: 'post-root-canal',
    slug: 'do-you-really-need-that-root-canal',
    title: 'Do you really need that root canal? A straight answer.',
    category: 'Dental health',
    date: '2026-11-18',
    readMins: 5,
    image: '/images/treatment-xray.webp',
    excerpt: 'Not every toothache needs a root canal — and not every tooth can be saved without one. Here is how dentists decide, in plain language.',
    published: true,
    content: `"Do I really need a root canal, or can I just take antibiotics?" It is one of the most common questions we hear, usually from someone hoping the answer is antibiotics. The honest answer is: it depends on where the infection is.

## The toothache is the messenger, not the problem

Once decay or a deep crack reaches the pulp — the soft tissue with nerves and blood vessels inside the tooth — bacteria get in and set up an infection. The pulp cannot heal itself, and antibiotics cannot reach inside a dead, sealed space. They may calm the swelling for a few days, but the infection comes back.

That is when a root canal is needed: to clean out the infected pulp, disinfect the canals and seal them so the infection has nowhere left to live.

## When you might NOT need one

- The decay is still in the outer enamel or dentin and a normal filling is enough.
- The sensitivity is from a worn surface or receded gum, not from an infected pulp.
- The tooth is cracked in a way that cannot be restored and is better removed.

An X-ray and a proper examination — cold tests, tapping, sometimes a small scan — tell us which of these is happening. A dentist who recommends a root canal without examining and imaging the tooth is guessing.

## What about just removing the tooth?

Extraction is cheaper today and more expensive later. Once a back tooth is gone, neighbouring teeth tip into the gap, the opposing tooth over-erupts, and the jaw bone shrinks. Replacing it with an implant or bridge costs several times more than the root canal and crown you were trying to avoid.

## How we make it comfortable

Modern root canals are not the ordeal people remember. We numb the tooth properly, isolate it with a rubber dam, clean the canals with rotary files, and finish most straightforward cases in one sitting. The terrible pain people associate with root canals is almost always the infection before treatment — not the treatment itself.

## The bottom line

If a tooth is savable, saving it is usually the better long-term decision. If it is not, we will tell you that too. What you should never accept is a treatment plan without an explanation, an X-ray, and a clear cost estimate.`,
  },
  {
    id: 'post-braces-after-25',
    slug: 'braces-after-25-what-to-know',
    title: 'Braces after 25: what nobody tells you about adult orthodontics',
    category: 'Orthodontics',
    date: '2026-12-02',
    readMins: 6,
    image: '/images/smile-young.webp',
    excerpt: 'Around a third of our orthodontic patients are adults. Here is what changes — and what does not — when you straighten your teeth after your twenties.',
    published: true,
    content: `More adults are getting their teeth straightened than ever, and it is not only about looks. Crowded teeth trap plaque, wear unevenly and can strain the jaw joint. Fixing the bite in your thirties or forties is a perfectly sensible health decision.

## The biology does not care about your birthday

Teeth move through bone the same way at 35 as at 15, as long as the gums and bone supporting them are healthy. What changes is the starting point: adults are more likely to have gum disease, worn teeth or missing teeth that need to be sorted out before or alongside orthodontics.

That is why an adult orthodontic assessment should always include a gum check and X-rays, not just photos of your smile.

## You have more choices than teenagers do

- **Metal braces** are the most predictable and the least expensive. Modern brackets are smaller and more comfortable than the ones you remember from school.
- **Ceramic braces** use tooth-coloured brackets. They are less obvious, though the wire is still visible and they can stain if you drink a lot of tea or coffee.
- **Clear aligners** are removable and almost invisible. They work best for mild to moderate crowding and spacing. Complex bites, extractions and significant jaw discrepancies are still more reliably treated with braces.

Ask your orthodontist which option suits your bite, not which one is trending on Instagram.

## What nobody warns you about

- **It takes longer than you hope.** Most adult cases run 18–24 months. Anyone promising six months for significant crowding is overselling.
- **You will be asked to wear retainers for life.** Teeth drift back. A night-time retainer is the price of keeping the result.
- **Your speech changes for a week or two.** Aligners give you a slight lisp at first; braces can make your lips feel bulky. It passes faster than you think.
- **You may need extractions or TADs.** Sometimes creating room is unavoidable. Ask why, and what happens if you do not do it.

## Is it worth it?

Our adult patients say the biggest surprise is how much easier their teeth are to clean and how much less they think about their smile. The treatment is a commitment — monthly visits, careful hygiene, retainers — but unlike many things you do for your health, you get to see the result every time you look in the mirror.`,
  },
  {
    id: 'post-whitening',
    slug: 'whitening-at-home-or-in-the-chair',
    title: 'Whitening at home or in the chair — what actually works?',
    category: 'Cosmetic',
    date: '2026-12-14',
    readMins: 4,
    image: '/images/smile-laugh.webp',
    excerpt: 'Charcoal, whitening strips, LED kits, dentist whitening. We separate the evidence from the marketing.',
    published: true,
    content: `Walk into any pharmacy or open any shopping app and you will find a dozen ways to whiten your teeth. Some work, some waste your money, and a few can damage your enamel if used carelessly.

## What actually whitens teeth

Hydrogen peroxide and carbamide peroxide are the only whitening ingredients with solid evidence behind them. They break down stain molecules inside the enamel. The key variables are the concentration of peroxide, how long it stays on the tooth, and how well the gums are protected.

## Dentist whitening vs. store-bought strips

- **In-clinic whitening** uses a stronger, professionally applied gel with a gum barrier, usually in 2–3 short cycles in one sitting. You get a supervised, even result and someone checking for sensitivity.
- **Whitening strips** work for mild staining, but they are flat, so they often miss the contours between teeth and can irritate gums if they slip.
- **Custom take-home trays** from a dentist sit properly on your teeth and let you top up the shade at home over several days. They are gentler for sensitive teeth.

## What does not work

- **Activated charcoal** is abrasive. It may scrub off surface stains, but it scratches enamel and has no chemical whitening effect.
- **Baking soda and lemon juice** are acidic and abrasive. Kind to your sink, not to your teeth.
- **LED kits without peroxide** do little more than a good brushing.
- **Banana peels, oil pulling and strawberries** are folklore.

## Before you whiten anything

Whitening does not change the colour of crowns, fillings or veneers, and it will make sensitivity worse if your gums are inflamed or there is a cavity. Get a check-up and a scaling first. If a tooth is darker because the nerve is dead, whitening the outside will not fix it — that needs a different treatment.

## How long does it last?

Twelve to eighteen months on average, depending on tea, coffee, wine and smoking. A hygiene cleaning every six months and prompt rinsing after dark drinks keep the result looking fresh for longer.`,
  },
  {
    id: 'post-first-visit-kids',
    slug: 'your-childs-first-dental-visit',
    title: "Your child's first dental visit: a 5-step no-tears plan",
    category: 'Kids',
    date: '2026-12-20',
    readMins: 4,
    image: '/images/kid-aligner.webp',
    excerpt: 'The first visit is rarely about treatment. It is about building a child who is not afraid of the dentist. Here is how to set it up for success.',
    published: true,
    content: `A child's first dental visit has one job: make the next one easy. If all we do on day one is count teeth, look in the mirror and stick on a sticker, that is a successful appointment.

## When should the first visit be?

By your child's first birthday, or within six months of the first tooth appearing. Early visits catch things while they are simple and, just as importantly, get your child used to the chair, the light and the sounds while nothing is wrong.

## A 5-step plan for parents

- **Keep it casual.** Book a morning slot when your child is rested. Do not take time off work in a way that makes the visit feel like a big event.
- **Watch your words.** Avoid "the dentist will pull your tooth" or "it will not hurt". Say: "The dentist is going to count your teeth and take a look. I will be right here." Let us handle the explanations.
- **Bring a comfort item.** A favourite toy or blanket is welcome. If they want to hold it on the chair, even better.
- **Do not promise rewards for not crying.** It tells them crying is the expected thing. A "well done" and a sticker after the visit is plenty.
- **Have a snack before, brush after.** A hungry child is a cranky child. A sugary snack right before the visit is not ideal either.

## What happens at the visit

We use a tell–show–do approach: tell the child what we are going to do, show them the mirror or brush, then do it. For the first visit that usually means a lap exam for toddlers or a check-up in the chair for older children, plus fluoride varnish if needed. Treatment is only done if there is pain or active decay.

## What if my child has a meltdown?

It happens, and it is not your fault. We slow down, give them time, and sometimes split the visit into two shorter ones. A child who leaves without a traumatic memory is much more likely to cooperate next time.

## The first tooth is a habit

Once the first tooth is out, brush twice a day with a rice-grain smear of fluoride toothpaste. No bottle of milk or juice in bed. These two habits matter more than any treatment we can give.`,
  },
];

export function seedData() {
  const today = todayIST();
  const admin = {
    id: 'usr-admin',
    name: 'Dr. Ananya Rao',
    email: process.env.ADMIN_EMAIL || 'admin@khushidental.com',
    role: 'admin',
    passwordHash: hashPassword(process.env.ADMIN_PASSWORD || 'Khushi@2026'),
    createdAt: new Date().toISOString(),
  };

  const settings = {
    clinicName: 'Khushi Dental Clinic',
    tagline: 'Gentle dentistry for every smile.',
    phonePrimary: '9985043999',
    phoneSecondary: '9985943999',
    phoneTertiary: '8142127555',
    whatsapp: '919985043999',
    email: 'info@khushidentalclinic.com',
    addressLine1: '#3-4-98/231/A, Above Achireddy Sweet House',
    addressLine2: 'Beside Indian Oil Petrol Pump, Mallapur',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500076',
    area: 'Mallapur',
    mapQuery: 'Khushi Dental Clinic, Mallapur, Hyderabad, Telangana 500076',
    hoursWeekday: 'Mon – Sat · 9:30 AM – 8:30 PM',
    hoursSunday: 'Sunday · 10:00 AM – 1:00 PM',
    announcement: 'Same-day emergency dental slots available today',
    rating: 4.9,
    reviewCount: 128,
    patientsCount: 12000,
    yearsCount: 12,
    social: {
      facebook: 'https://www.facebook.com/',
      instagram: 'https://www.instagram.com/',
      youtube: 'https://www.youtube.com/',
    },
    updatedAt: new Date().toISOString(),
  };

  const patients = [
    ['pat-1', 'Sravani Reddy', '9848012345', 'sravani.reddy@example.com', 'Nacharam', 'Prefers evening appointments. Mild dental anxiety.'],
    ['pat-2', 'Rahul Kumar', '9701123456', 'rahul.kumar@example.com', 'Uppal', ''],
    ['pat-3', 'Ayesha Siddiqua', '9652345678', 'ayesha.s@example.com', 'Habsiguda', 'Adult orthodontics patient. Monthly aligner reviews.'],
    ['pat-4', 'Venkat Rao', '9849054321', 'venkat.rao@example.com', 'Mallapur', 'Crown patient — follow up on fit.'],
    ['pat-5', 'Priyanka Desai', '9676543210', 'priyanka.d@example.com', 'Moula Ali', 'Sensitive gums; use extra-gentle scaling.'],
    ['pat-6', 'Imran Ahmed', '9866123456', 'imran.ahmed@example.com', 'ECIL', 'Primary contact for his father Abdul Ahmed (implants).'],
    ['pat-7', 'Lakshmi Bai', '9856789012', 'lakshmi.b@example.com', 'Cherlapally', ''],
    ['pat-8', 'Suresh Prasad', '9666123987', 'suresh.p@example.com', 'Boduppal', 'Prefers Hindi.'],
    ['pat-9', 'Kavya Teja', '9618765432', 'kavya.t@example.com', 'Ramanthapur', 'Books everything on WhatsApp.'],
    ['pat-10', 'Mohammed Arif', '9849123456', 'arif.m@example.com', 'Nacharam', ''],
    ['pat-11', 'Anitha Sharma', '9705987654', 'anitha.s@example.com', 'Uppal', 'Evening slots only.'],
    ['pat-12', 'Ravi Shankar', '9640876543', 'ravi.s@example.com', 'Mallapur', 'Walk-in regular. Scaling every 6 months.'],
  ].map(([id, name, phone, email, area, notes], i) => ({
    id,
    name,
    phone,
    email,
    area,
    notes,
    createdAt: `${addDays(today, -90 + i * 5)}T07:30:00.000Z`,
  }));

  const svcBySlug = Object.fromEntries(services.map((s) => [s.slug, s]));
  const docIds = [doctors[0].id, doctors[1].id];
  const docNames = [doctors[0].name, doctors[1].name];

  // [dayOffset, time, patientIndex, serviceSlug, doctorIndex, status, source, notes]
  const rawAppointments = [
    [-6, '10:00', 1, 'dental-fillings', 0, 'completed', 'website', 'Two upper molars filled.'],
    [-6, '11:30', 4, 'bridges-crowns', 1, 'completed', 'phone', ''],
    [-6, '17:30', 8, 'root-canal-treatment', 1, 'completed', 'walk-in', 'First sitting done.'],
    [-5, '10:00', 7, 'teeth-whitening', 0, 'completed', 'website', ''],
    [-5, '12:00', 5, 'preventive-dentistry', 1, 'completed', 'phone', 'Sensitive gums noted.'],
    [-5, '18:00', 2, 'kids-dentistry', 1, 'cancelled', 'website', 'Child unwell — will rebook.'],
    [-5, '18:30', 10, 'wisdom-teeth-removal', 1, 'completed', 'walk-in', ''],
    [-4, '10:30', 3, 'braces-aligners', 1, 'completed', 'whatsapp', 'Aligner scan.'],
    [-4, '17:00', 6, 'dental-implants', 0, 'completed', 'phone', 'Consultation for father.'],
    [-4, '19:00', 11, 'root-canal-treatment', 0, 'no-show', 'website', 'Did not turn up. Follow up sent.'],
    [-3, '10:00', 12, 'preventive-dentistry', 0, 'completed', 'walk-in', 'Routine cleaning.'],
    [-3, '11:30', 9, 'preventive-dentistry', 1, 'completed', 'whatsapp', ''],
    [-3, '17:30', 1, 'root-canal-treatment', 1, 'completed', 'whatsapp', 'Review after RCT.'],
    [-3, '18:30', 2, 'wisdom-teeth-removal', 0, 'cancelled', 'phone', 'Postponed to next month.'],
    [-2, '10:00', 7, 'teeth-whitening', 0, 'completed', 'website', ''],
    [-2, '12:00', 5, 'advanced-gum-treatment', 1, 'completed', 'walk-in', 'Deep cleaning.'],
    [-2, '17:00', 4, 'bridges-crowns', 0, 'completed', 'website', 'Crown fit review.'],
    [-2, '18:00', 3, 'braces-aligners', 1, 'completed', 'whatsapp', ''],
    [-1, '10:30', 8, 'dental-fillings', 1, 'completed', 'walk-in', ''],
    [-1, '11:00', 10, 'wisdom-teeth-removal', 1, 'completed', 'website', ''],
    [-1, '17:30', 9, 'preventive-dentistry', 0, 'completed', 'whatsapp', ''],
    [-1, '19:00', 11, 'root-canal-treatment', 0, 'no-show', 'website', 'Reschedule requested.'],
    [0, '10:00', 1, 'root-canal-treatment', 0, 'completed', 'phone', 'Second sitting.'],
    [0, '11:00', 5, 'advanced-gum-treatment', 1, 'completed', 'walk-in', ''],
    [0, '12:00', 12, 'preventive-dentistry', 0, 'completed', 'walk-in', ''],
    [0, '17:30', 2, 'wisdom-teeth-removal', 0, 'confirmed', 'whatsapp', 'Lower left molar.'],
    [0, '18:30', 11, 'dental-fillings', 1, 'new', 'website', ''],
    [0, '19:30', 6, 'dental-implants', 0, 'new', 'whatsapp', 'Asking about EMI options.'],
    [1, '10:00', 4, 'bridges-crowns', 0, 'confirmed', 'phone', ''],
    [1, '11:30', 3, 'braces-aligners', 1, 'confirmed', 'whatsapp', ''],
    [1, '17:30', 7, 'teeth-whitening', 0, 'new', 'website', ''],
    [1, '18:30', 10, 'dental-fillings', 1, 'new', 'website', ''],
    [2, '10:30', 8, 'root-canal-treatment', 1, 'confirmed', 'website', ''],
    [2, '12:00', 9, 'preventive-dentistry', 0, 'new', 'whatsapp', ''],
    [2, '17:00', 1, 'root-canal-treatment', 0, 'confirmed', 'phone', ''],
    [3, '11:00', 11, 'dental-fillings', 0, 'new', 'website', ''],
    [3, '18:00', 5, 'advanced-gum-treatment', 1, 'confirmed', 'phone', ''],
    [3, '19:00', 12, 'preventive-dentistry', 0, 'new', 'phone', ''],
    [4, '10:00', 2, 'wisdom-teeth-removal', 1, 'confirmed', 'whatsapp', ''],
    [4, '17:30', 4, 'bridges-crowns', 0, 'new', 'phone', ''],
    [5, '10:00', 6, 'dental-implants', 0, 'new', 'website', ''],
    [5, '11:30', 7, 'teeth-whitening', 1, 'confirmed', 'phone', ''],
    [5, '18:30', 3, 'braces-aligners', 1, 'new', 'whatsapp', ''],
  ];

  const appointments = rawAppointments.map(([offset, time, pIdx, slug, dIdx, status, source, notes], i) => {
    const patient = patients[pIdx - 1];
    const svc = svcBySlug[slug];
    const date = addDays(today, offset);
    return {
      id: `apt-${String(i + 1).padStart(3, '0')}`,
      ref: bookingRef(),
      patientId: patient.id,
      name: patient.name,
      phone: patient.phone,
      email: patient.email,
      treatmentId: svc.id,
      treatmentName: svc.name,
      doctorId: docIds[dIdx],
      doctorName: docNames[dIdx],
      date,
      time,
      notes,
      source,
      status,
      createdAt: `${addDays(date, offset <= 0 ? -1 : -2)}T0${7 + (i % 3)}:${String(10 + (i * 7) % 50).padStart(2, '0')}:00.000Z`,
    };
  });

  const messages = [
    { id: 'msg-1', name: 'Deepak Verma', phone: '9848011223', email: 'deepak.v@example.com', subject: 'Braces cost for my daughter', message: 'Hi, my daughter is 14 and has crowded front teeth. Could you share the approximate cost and EMI options for braces? We are in Nacharam.', status: 'unread', createdAt: `${today}T05:40:00.000Z` },
    { id: 'msg-2', name: 'Fatima Begum', phone: '9700098765', email: '', subject: 'Emergency — broken tooth', message: 'I broke a front tooth this morning. Is there any slot today evening? I can come by 6 pm.', status: 'unread', createdAt: `${today}T07:15:00.000Z` },
    { id: 'msg-3', name: 'Naveen Reddy', phone: '9666654321', email: 'naveen.r@example.com', subject: 'Second opinion on implant', message: 'I was advised two implants for lower molars. Would like a second opinion and a rough estimate. Do you take night appointments?', status: 'read', createdAt: `${addDays(today, -1)}T11:20:00.000Z` },
    { id: 'msg-4', name: 'Shalini Gupta', phone: '9849090909', email: 'shalini.g@example.com', subject: 'Kids dental check-up', message: 'My son is 4 years old and has never been to a dentist. He is a bit scared. How do you usually handle first visits?', status: 'replied', createdAt: `${addDays(today, -2)}T08:05:00.000Z` },
  ];

  return {
    meta: { version: 1, seededAt: new Date().toISOString() },
    admin,
    settings,
    services,
    doctors,
    testimonials,
    gallery,
    blog,
    patients,
    appointments,
    messages,
  };
}
