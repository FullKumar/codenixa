// সব কনটেন্ট এখানে। টেক্সট, দাম, ফোন নাম্বার, প্রজেক্ট সব এখান থেকেই বদলান।

export const company = {
  name: "Codenixa",
  legal: "Codenixa IT Solutions",
  phone: "+880 1763-980832",
  email: "info@codenixa.com.bd",
  supportEmail: "info@codenixa.com.bd",
  address: "Agargaon, Dhaka",
  hours: "Saturday to Thursday, 10am to 7pm",
  whatsapp: "https://wa.me/8801763980832",
  founded: 2021,
  mapEmbed: "https://www.google.com/maps?q=Agargaon,Dhaka&output=embed",
  socials: [
    { name: "Facebook", href: "#" },
    { name: "LinkedIn", href: "#" },
    { name: "GitHub", href: "#" },
  ],
};

export const nav = [
  { label: "Services", href: "/services", dropdown: true },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

// icon: components/Icon.js এর নাম
export const services = [
  {
    slug: "web-development",
    nodes: ["CMS","SEO","Analytics"],
    icon: "code",
    title: "Web development",
    short: "Company websites, landing pages and web apps built with Next.js, React, Laravel or WordPress.",
    intro:
      "We build websites that load quickly, rank well on Google and are easy for your team to update. Every site is designed for your business, not adapted from a template.",
    features: [
      ["Designed for your brand", "Layouts and visuals made around your business, your audience and the content you actually have."],
      ["Fast on every connection", "Optimised images, clean code and caching, so pages open quickly on mobile data."],
      ["Search engine basics included", "Page titles, meta descriptions, sitemap, Google Search Console and analytics set up before launch."],
      ["Content you can edit", "An admin panel for pages, blog posts and images, with a short training session for your team."],
      ["Works on every screen", "Tested on phones, tablets and desktops in Chrome, Safari and Firefox."],
      ["Secure and backed up", "SSL certificate, regular updates and daily backups on our hosting."],
    ],
    deliverables: ["Company websites", "Landing pages", "News and blog portals", "Educational institution sites", "NGO and organisation sites", "Custom web applications"],
    stack: ["Next.js", "React", "Laravel", "WordPress", "MySQL"],
    faqs: [
      ["How long does a company website take?", "Usually 7 to 14 working days once we have your content (text, logo and photos)."],
      ["Can I update the website myself?", "Yes. You get an admin panel and we show you how to use it before handover."],
    ],
  },
  {
    slug: "ecommerce",
    nodes: ["bKash / Nagad","Courier","Stock"],
    icon: "cart",
    title: "E-commerce development",
    short: "Online shops with bKash, Nagad, SSLCommerz, courier booking and stock management.",
    intro:
      "We build online shops for the Bangladeshi market: local payment gateways, courier integration and an admin panel that handles orders, stock and reports in one place.",
    features: [
      ["Local payment gateways", "bKash, Nagad, SSLCommerz and aamarPay, plus cash on delivery."],
      ["Courier integration", "Book Steadfast, Pathao or RedX parcels directly from the order page."],
      ["Products and stock", "Variants such as size and colour, SKUs, stock counts and low stock alerts."],
      ["Order management", "Order status, printable invoices and SMS updates to customers."],
      ["Marketing tools", "Coupons, Facebook Pixel with Conversion API, and Google Analytics 4."],
      ["Sales reports", "Daily and monthly sales, top products and customer reports."],
    ],
    deliverables: ["Single vendor shops", "Multi vendor marketplaces", "Wholesale (B2B) portals", "Electronics and gadget stores", "Fashion and lifestyle shops", "Grocery delivery"],
    stack: ["Laravel", "Next.js", "WooCommerce", "MySQL", "Redis"],
    faqs: [
      ["Which payment gateways can you connect?", "bKash, Nagad, SSLCommerz and aamarPay for local payments. Stripe and PayPal for international customers."],
      ["Is there a limit on products?", "No. You can add as many products, categories and orders as you need."],
    ],
  },
  {
    slug: "custom-software",
    nodes: ["Sales","Inventory","Reports"],
    icon: "cpu",
    title: "Custom software",
    short: "ERP, POS, inventory, HR and accounting software built around how your business works.",
    intro:
      "When ready-made software doesn't fit your process, we build a system that does. We start by understanding your workflow, then automate the parts that take your team the most time.",
    features: [
      ["Workflow analysis first", "We document how your team works today before we design anything."],
      ["User roles and permissions", "Owners, managers and staff each see only what they need."],
      ["Reports and dashboards", "Live figures with export to Excel and PDF."],
      ["Cloud or local server", "Hosted online, or installed on a server in your office."],
      ["Integrations", "SMS, email, payment gateways and accounting software."],
      ["Ongoing maintenance", "Bug fixes, new features and staff training after launch."],
    ],
    deliverables: ["ERP systems", "POS and billing", "Inventory management", "HR and payroll", "CRM", "School and hospital management"],
    stack: ["Laravel", "Node.js", "React", "PostgreSQL", "Docker"],
    faqs: [
      ["Do I own the source code?", "Yes. Full source code ownership is transferred to you after final payment."],
      ["Can the software work without internet?", "Yes, we can build it to work offline and sync when the connection returns."],
    ],
  },
  {
    slug: "mobile-apps",
    nodes: ["Android","iOS","Push alerts"],
    icon: "phone",
    title: "Mobile app development",
    short: "Android and iOS apps from one codebase using Flutter or React Native.",
    intro:
      "We design and build mobile apps for Android and iOS from a single codebase, which keeps development time and cost lower without giving up a native feel.",
    features: [
      ["Android and iOS together", "One Flutter or React Native codebase for both platforms."],
      ["Smooth performance", "Native components and careful testing on low and mid range phones."],
      ["Push notifications", "Firebase notifications for orders, offers and reminders."],
      ["Store publishing", "We prepare listings and publish to Google Play and the App Store."],
      ["Works on weak networks", "Local caching so key screens open without a connection."],
      ["Admin panel", "A web dashboard to manage app content, users and orders."],
    ],
    deliverables: ["E-commerce apps", "Delivery apps", "Booking apps", "Education apps", "Company apps", "Community apps"],
    stack: ["Flutter", "React Native", "Firebase", "Node.js"],
    faqs: [
      ["Do you publish the app to the stores?", "Yes. Publishing to Google Play and the App Store is part of the project."],
      ["What does an app cost?", "It depends on the features. Send us a short description and we will reply with a quote."],
    ],
  },
  {
    slug: "ui-ux-design",
    nodes: ["Wireframe","UI","Prototype"],
    icon: "layout",
    title: "UI/UX design",
    short: "Website and app interfaces, prototypes and brand identity designed in Figma.",
    intro:
      "Good design makes a product easier to use and easier to trust. We research your users, design the screens in Figma and test the flow with a clickable prototype before development starts.",
    features: [
      ["User research", "Competitor review, user goals and key journeys."],
      ["Wireframes", "Simple layouts to agree on structure before visual design."],
      ["Visual design", "Final screens in your brand colours and typography."],
      ["Clickable prototype", "A Figma prototype you can test on your own phone."],
      ["Design system", "Reusable components so future pages stay consistent."],
      ["Brand identity", "Logo, colours, typography and a short brand guide."],
    ],
    deliverables: ["Website design", "Mobile app design", "Dashboard design", "Logo and brand identity", "Design systems", "Social media templates"],
    stack: ["Figma", "Illustrator", "Photoshop"],
    faqs: [
      ["Will I get the design files?", "Yes. You receive the Figma source files and all exported assets."],
      ["How many revisions are included?", "Up to three rounds of revisions at each stage."],
    ],
  },
  {
    slug: "domain-hosting",
    nodes: ["Domain","SSL","Email"],
    icon: "server",
    title: "Domain and hosting",
    short: "Domain registration, NVMe hosting, SSL and business email, managed by our team.",
    intro:
      "We register your domain, host your website on fast NVMe servers and set up business email, so everything is in one place and one team is responsible for it.",
    features: [
      ["NVMe SSD servers", "Faster loading than standard SSD or HDD hosting."],
      ["Uptime monitoring", "Servers are monitored around the clock."],
      ["Free SSL", "HTTPS on every domain at no extra cost."],
      ["Business email", "Addresses like you@yourcompany.com on phone and desktop."],
      ["Daily backups", "Automatic daily backups with quick restore."],
      ["Local support", "Support in Bangla and English by phone and WhatsApp."],
    ],
    deliverables: [".com, .net and .org domains", ".com.bd and .bd domains", "Shared hosting", "VPS hosting", "Business email", "SSL certificates"],
    stack: ["cPanel", "LiteSpeed", "Cloudflare"],
    faqs: [
      ["Can you move my existing website?", "Yes. We migrate your website, email and database free of charge."],
      ["Do you register .com.bd domains?", "Yes, with the documents required by BTCL."],
    ],
  },
  {
    slug: "seo-digital-marketing",
    nodes: ["Google","Facebook","Reports"],
    icon: "chart",
    title: "SEO and digital marketing",
    short: "Search engine optimisation, Facebook and Google ads, and monthly reporting.",
    intro:
      "We help the right people find your business. That means fixing technical SEO, writing content that answers real searches, and running ad campaigns you can measure.",
    features: [
      ["Technical SEO", "Site audit, speed fixes, structured data and indexing."],
      ["On-page SEO", "Keyword research, content updates and internal links."],
      ["Local SEO", "Google Business Profile setup and optimisation."],
      ["Facebook and Instagram ads", "Campaign setup with Pixel and Conversion API."],
      ["Google Ads", "Search, display and shopping campaigns."],
      ["Monthly reports", "Rankings, traffic, leads and ad spend in one report."],
    ],
    deliverables: ["SEO audits", "Keyword research", "Content writing", "Social media management", "Paid ad campaigns", "Analytics setup"],
    stack: ["Search Console", "Google Analytics 4", "Meta Business Suite", "Google Ads"],
    faqs: [
      ["How long does SEO take to show results?", "Usually two to three months for early movement, and four to six months for steady results."],
      ["Is the ad budget included?", "No. You pay the ad budget directly to Meta or Google. Our fee covers setup and management."],
    ],
  },
];

// কোম্পানির নীতিমালা (নিজের মতো বদলান)
export const facts = [
  ["7 to 14 days", "Typical delivery for a company website"],
  ["50 / 50", "Payment: half to start, half before launch"],
  ["100%", "Source code and domain ownership is yours"],
  ["Free support", "Included after launch with every package"],
];

export const techGroups = [
  ["Frontend", ["Next.js", "React", "Tailwind CSS", "TypeScript"]],
  ["Backend", ["Laravel", "Node.js", "PHP", "REST APIs"]],
  ["Mobile", ["Flutter", "React Native", "Firebase"]],
  ["Database and cloud", ["MySQL", "PostgreSQL", "AWS", "cPanel / LiteSpeed"]],
  ["CMS and e-commerce", ["WordPress", "WooCommerce", "Shopify"]],
  ["Design", ["Figma", "Illustrator", "Photoshop"]],
];

// পোর্টফোলিও। নতুন প্রজেক্ট যোগ করতে একটি অবজেক্ট যোগ করুন, স্ক্রিনশট রাখুন public/work/ ফোল্ডারে
// image = কার্ডে দেখানো ছবি, full = প্রজেক্ট পেজে footer সহ পুরো পেজের ছবি (না দিলে image দেখাবে)
export const projects = [
  {
    slug: "techsanor",
    name: "Techsanor",
    url: "https://www.techsanor.com.bd/",
    domain: "techsanor.com.bd",
    image: "/work/techsanor.jpg",
    category: "E-commerce",
    industry: "Gadgets and home appliances",
    text: "Online shop for gadgets, home appliances and accessories, with a large product catalogue and a PC builder.",
    challenge:
      "Techsanor sells a wide and frequently changing range of gadgets, appliances and computer parts. The shop needed to stay easy to browse on mobile while handling a large catalogue.",
    solution:
      "We built a category led storefront with product search, promotional banners, a PC builder entry point and a simple checkout connected to payment and delivery.",
    scope: ["Storefront design and development", "Product catalogue and categories", "Search", "Cart and checkout", "Admin panel for products and orders", "Mobile layout"],
  },
  {
    slug: "mi-shop-bd",
    name: "MI Shop BD",
    url: "https://www.mishopbd.com/",
    domain: "mishopbd.com",
    image: "/work/mishopbd.jpg",
    category: "E-commerce",
    industry: "IT and computer accessories",
    text: "IT and computer accessories shop serving both retail customers and wholesale buyers.",
    challenge:
      "MI Shop BD needed one shop for two kinds of buyer: retail customers and wholesale buyers who expect different prices and offers.",
    solution:
      "We delivered a store with offer sections, wholesale pricing, product comparison and a wishlist, plus an admin panel for stock, orders and campaigns.",
    scope: ["Storefront design and development", "Wholesale pricing", "Product comparison and wishlist", "Offer and campaign sections", "Payment gateway", "Admin panel"],
  },
  {
    slug: "webteamhost",
    name: "WebTeam Host",
    url: "https://www.webteamhost.com/",
    domain: "webteamhost.com",
    image: "/work/webteamhost.jpg",
    category: "Hosting",
    industry: "Web hosting",
    text: "Website for a web hosting company, with hosting plans, domain search and a client billing area.",
    challenge:
      "WebTeam Host needed a website that explains hosting plans clearly and moves visitors smoothly from choosing a plan to paying for it.",
    solution:
      "We designed a clear plan comparison, added domain search and connected the site to the client billing area so customers can order and pay in one flow.",
    scope: ["Website design and development", "Hosting plan pages", "Domain search", "Billing area integration", "Mobile layout"],
  },
  {
    slug: "nixatech",
    name: "NixaTech",
    url: "",
    domain: "nixatech.com",
    image: "/work/nixatech.jpg",
    full: "/work/nixatech-full.jpg",
    category: "E-commerce",
    industry: "Multi-category online shop",
    text: "Multi-category online shop for groceries, fashion, cosmetics and watches, with campaign banners and order tracking.",
    challenge:
      "NixaTech needed one storefront for many unrelated product ranges, from groceries to fashion, that stays easy to browse on mobile and supports regular campaigns.",
    solution:
      "We built a category led storefront with a sliding hero banner, category shortcuts, offer banners, product sections per category, a blog and order tracking.",
    scope: ["Storefront design and development", "Category and product sections", "Promotional banners", "Wishlist and cart", "Order tracking", "Blog", "Mobile layout"],
  },
  {
    slug: "starit",
    name: "StarIT",
    url: "",
    domain: "starit.com.bd",
    image: "/work/starit.jpg",
    full: "/work/starit-full.jpg",
    category: "E-commerce",
    industry: "Computers, laptops and gadgets",
    text: "Computer and gadget shop with a custom PC builder, EMI offers, home service booking and multiple retail branches.",
    challenge:
      "StarIT sells laptops, PC components and gadgets online and through several branches. The shop needed a large catalogue that stays easy to browse, plus services beyond simple product sales.",
    solution:
      "We built a category led storefront with a custom PC builder, campaign banners, featured and trending product sections, home service booking and a branch directory.",
    scope: ["Storefront design and development", "Custom PC builder", "Product catalogue and categories", "Campaign and EMI banners", "Home service booking", "Branch directory", "Mobile layout"],
  },
  {
    slug: "techshop",
    name: "TechShop",
    url: "",
    domain: "techshop.com.bd",
    image: "/work/techshop.jpg",
    full: "/work/techshop-full.jpg",
    category: "E-commerce",
    industry: "Computers, electronics and home appliances",
    text: "Computer, electronics and home appliance shop with flash sale countdowns, a PC builder and campaign banners.",
    challenge:
      "TechShop sells everything from PC components to air conditioners and kitchen appliances. Shoppers needed to find the right category quickly and notice time limited deals.",
    solution:
      "We built a storefront with icon based featured categories, flash sale products with live countdown timers, featured, latest and best seller sections, and a PC builder.",
    scope: ["Storefront design and development", "Featured categories", "Flash sale with countdown", "Product sections", "PC builder", "Offers and tools pages", "Mobile layout"],
  },
  {
    slug: "easybuy",
    name: "EasyBuy",
    url: "",
    domain: "easybuy.com.bd",
    image: "/work/easybuy.jpg",
    full: "/work/easybuy-full.jpg",
    category: "E-commerce",
    industry: "Electronics marketplace (demo)",
    text: "Demo storefront for a large electronics marketplace, with flash deals, shopping tools and curated collections.",
    challenge:
      "A large electronics store carries thousands of products across many departments. Shoppers need to find deals and the right category quickly without feeling lost.",
    solution:
      "We designed a department menu with a category sidebar, flash deals with a countdown and stock bars, curated collection panels, best seller grids and shopping tools such as a PC builder, laptop finder and EMI calculator.",
    scope: ["Storefront UI design", "Department and category navigation", "Flash deals with countdown", "Curated collections", "Shopping tools", "Brand and newsletter sections", "Responsive layout"],
  },
  {
    slug: "ghorbazar",
    name: "GhorBazar",
    url: "",
    domain: "ghorbazar.com.bd",
    image: "/work/ghorbazar.jpg",
    full: "/work/ghorbazar-full.jpg",
    category: "E-commerce",
    industry: "Online grocery delivery (demo)",
    text: "Demo storefront for a Dhaka grocery delivery service, with one hour delivery, fresh produce sections and flash deals.",
    challenge:
      "Grocery shoppers buy many small items at once and care most about freshness and delivery time. The store needed to make weekly shopping quick, in both Bangla and English.",
    solution:
      "We designed a bilingual storefront with a category sidebar, flash deals with stock bars, fresh produce and daily essentials sections, clear unit prices and a one tap add to bag button on every product.",
    scope: ["Storefront UI design", "Bangla and English content", "Category navigation", "Flash deals with countdown", "Fresh produce and essentials sections", "App download section", "Responsive layout"],
  },
  {
    slug: "rangtori",
    name: "Rangtori",
    url: "",
    domain: "rangtori.com.bd",
    image: "/work/rangtori.jpg",
    full: "/work/rangtori-full.jpg",
    category: "E-commerce",
    industry: "Fashion and lifestyle (demo)",
    text: "Demo storefront for a Bangladeshi fashion brand, with ethnic wear, menswear, jewellery and accessories in an editorial layout.",
    challenge:
      "Fashion shoppers browse by mood and occasion, not just by category. The store needed to feel like a premium brand while still making it fast to find a size, a price and a deal.",
    solution:
      "We designed an editorial storefront with a split hero, arch shaped category cards, a shoppable lookbook, a jewellery showcase, a year end sale band with countdown, and product cards with colour swatches and quick add.",
    scope: ["Storefront UI design", "Editorial brand styling", "Shoppable lookbook", "Category and collection pages", "Sale campaign with countdown", "Bangla and English content", "Responsive layout"],
  },
  {
    slug: "tejpata",
    name: "Tejpata Kitchen & Grill",
    url: "",
    domain: "tejpata.com.bd",
    image: "/work/tejpata.jpg",
    full: "/work/tejpata-full.jpg",
    category: "Restaurant",
    industry: "Restaurant and grill (demo)",
    text: "Demo website for a Dhaka restaurant and grill, with table booking, a full menu, weekly offers, online ordering and event bookings.",
    challenge:
      "A busy restaurant gets most of its bookings by phone and its delivery orders through apps that take a commission. It needed a site that sells the food, takes reservations and brings orders in directly.",
    solution:
      "We designed a dark, appetite-first website with a reservation widget in the hero, a tabbed menu with prices, a Friday festival banner, combo deals, direct online ordering, private event booking and branch details with opening hours.",
    scope: ["Website UI design", "Table reservation flow", "Menu with categories and prices", "Offers and combo deals", "Online ordering section", "Events and branch pages", "Responsive layout"],
  },
  {
    slug: "cheezychomp",
    name: "Cheezy Chomp",
    url: "",
    domain: "cheezychomp.com.bd",
    image: "/work/cheezychomp.jpg",
    full: "/work/cheezychomp-full.jpg",
    category: "Restaurant",
    industry: "Fast food and delivery (demo)",
    text: "Demo website for a Dhaka burger, pizza and fried chicken brand, built around fast online ordering and weekly deals.",
    challenge:
      "Fast food customers decide in seconds and order mostly on their phones. The brand needed a loud, fun site that pushes deals and gets people to the order button quickly.",
    solution:
      "We designed a bold, playful site with sticker style badges, a craving picker, a build-your-own-burger flow, a Tuesday pizza campaign, combo boxes, app download with live rider tracking and outlet details.",
    scope: ["Website UI design", "Brand styling", "Menu and category picker", "Build-your-own burger flow", "Deals and combo campaigns", "App and delivery section", "Responsive layout"],
  },
  {
    slug: "gizmohaat",
    name: "GizmoHaat",
    url: "",
    domain: "gizmohaat.com.bd",
    image: "/work/gizmohaat.jpg",
    full: "/work/gizmohaat-full.jpg",
    category: "E-commerce",
    industry: "Gadgets and accessories (demo)",
    text: "Demo storefront for a gadget shop selling earbuds, smartwatches, keyboards, cameras and drones, with flash sales and EMI.",
    challenge:
      "Gadget buyers compare specs, prices and warranty before they buy. The shop needed to show many products clearly while still feeling modern and trustworthy.",
    solution:
      "We designed a bento grid storefront with spec chips on every product, an hourly flash sale with stock bars, an audio zone, a side by side compare and EMI banner, a gaming setup campaign, verified reviews and buying guides.",
    scope: ["Storefront UI design", "Bento grid hero", "Product cards with specs", "Flash sale with countdown", "Compare and EMI section", "Reviews and buying guides", "Responsive layout"],
  },
  {
    slug: "pipili",
    name: "Pipili Bakehouse",
    url: "",
    domain: "pipili.com.bd",
    image: "/work/pipili.jpg",
    full: "/work/pipili-full.jpg",
    category: "Restaurant",
    industry: "Café & bakery (demo)",
    text: "A website for a small-batch bakery and coffee bar with three branches in Dhaka.",
    challenge:
      "Most of the bakery's orders came through Facebook messages, so custom cake requests were slow and prices were often unclear. Customers also did not know when fresh items came out of the oven.",
    solution:
      "The site shows a live bake-time board, a full priced menu, and a step-by-step cake builder with a price estimate, along with pickup, delivery and catering options.",
    scope: ["Bake-time board", "Menu with categories and prices", "Custom cake builder", "Combo boxes and offers", "Delivery and pre-order info", "Catering requests", "Branch locations and hours"],
  },
  {
    slug: "dupurbox",
    name: "Dupur Box",
    url: "",
    domain: "dupurbox.com.bd",
    image: "/work/dupurbox.jpg",
    full: "/work/dupurbox-full.jpg",
    category: "Restaurant",
    industry: "Cloud kitchen & lunch delivery (demo)",
    text: "A website for a delivery-only kitchen that sends home-style lunch boxes to offices across Dhaka.",
    challenge:
      "The kitchen had no dining room, so the website had to do all of the selling. Office workers needed to see the weekly menu, plan prices, delivery areas and order cut-off times quickly.",
    solution:
      "The site puts the order cut-off, the weekly menu calendar and the subscription plans up front, then explains delivery zones, office billing and kitchen hygiene.",
    scope: ["Weekly menu calendar", "Meal plan pricing", "À la carte ordering", "Office lunch cost estimate", "Delivery zones and time slots", "Kitchen and sourcing story", "Reviews and FAQ"],
  },
  {
    slug: "probaho",
    name: "Probaho Specialized Hospital",
    url: "",
    domain: "probaho.com.bd",
    image: "/work/probaho.jpg",
    full: "/work/probaho-full.jpg",
    category: "Healthcare",
    industry: "Multi-specialty hospital (demo)",
    text: "A website for a 250-bed multi-specialty hospital in Dhaka with online booking, doctor search and report download.",
    challenge:
      "Patients had to phone the hospital to find the right doctor, check fees or get a serial number, so the lines were busy all day. Test reports, packages and branch details were spread across printed leaflets and the front desk.",
    solution:
      "The homepage puts an appointment booking box and a doctor search with filters near the top. It then covers departments, check-up packages, online report download, emergency contacts, insurance partners and branches.",
    scope: ["Appointment booking widget", "Doctor search and profiles", "Department directory", "Health check-up packages", "Online report download", "Emergency and ambulance strip", "Insurance, branches and FAQ"],
  },
  {
    slug: "labnagar",
    name: "LabNagar Diagnostics",
    url: "",
    domain: "labnagar.com.bd",
    image: "/work/labnagar.jpg",
    full: "/work/labnagar-full.jpg",
    category: "Healthcare",
    industry: "Diagnostic centre (demo)",
    text: "A website for a diagnostic and imaging centre with a searchable test price list, test cart and home sample collection.",
    challenge:
      "Patients could not see test prices or report times before visiting, so the counter was crowded with questions. Home sample collection was booked by phone and was hard to track.",
    solution:
      "The site shows a clear price list with sample type and report time, a test cart with fasting notes, and online booking for home collection. Patients can download reports and track each step of their sample.",
    scope: ["Test search and price list", "Test cart with booking", "Home sample collection flow", "Imaging and radiology prices", "Health packages", "Report download and sample tracking", "Collection points, corporate tie-ups and FAQ"],
  },
  {
    slug: "hashimukh",
    name: "Hashimukh Dental Studio",
    url: "",
    domain: "hashimukh.com.bd",
    image: "/work/hashimukh.jpg",
    full: "/work/hashimukh-full.jpg",
    category: "Healthcare",
    industry: "Dental clinic (demo)",
    text: "A friendly website for a family dental clinic with two branches, online slot booking and a clear price menu.",
    challenge:
      "Many people avoid the dentist because they fear pain and do not know the cost upfront. The clinic took bookings only by phone, so evening slots were hard to manage.",
    solution:
      "The design uses soft colours and plain language, and puts a day-and-time booking calendar right after the treatments. It lists every treatment price and adds a kids' section, family plans and an emergency toothache contact.",
    scope: ["Treatment cards with starting prices", "Day and time slot booking", "Full price menu", "Dentist profiles", "Kids' corner", "Family and senior yearly plans", "Branches, emergency strip and FAQ"],
  },
  {
    slug: "nirmoy",
    name: "Nirmoy Health",
    url: "",
    domain: "nirmoy.com.bd",
    image: "/work/nirmoy.jpg",
    full: "/work/nirmoy-full.jpg",
    category: "Healthcare",
    industry: "Telemedicine and online pharmacy (demo)",
    text: "A website for an online doctor service with video consultations, an e-pharmacy and home lab tests.",
    challenge:
      "People outside big hospitals wait hours to see a doctor for common problems, then go out again to buy medicines. The service needed to show that online consultations are quick, clearly priced and linked to medicine delivery.",
    solution:
      "The page starts with symptom shortcuts and a live count of doctors online. It then shows specialties with fees, monthly plans, prescription upload, a medicine catalogue, refills, home lab tests and a clear emergency warning.",
    scope: ["Symptom-based consult start", "Specialties and online doctor list", "Consultation pricing plans", "Prescription upload and medicine catalogue", "Monthly refill and delivery info", "Home lab test booking", "App promo, emergency notice and FAQ"],
  },
  {
    slug: "shaplagrove",
    name: "Shapla Grove School",
    url: "",
    domain: "shaplagrove.com.bd",
    image: "/work/shaplagrove.jpg",
    full: "/work/shaplagrove-full.jpg",
    category: "Education",
    industry: "English-medium school (demo)",
    text: "A website for an English-medium school in Uttara, covering Playgroup to A Level.",
    challenge:
      "Parents had to phone the school or visit in person to learn about fees, admission dates and notices. The school also wanted to show its results and campus to new families before they visited.",
    solution:
      "A warm, easy-to-read site that puts admission dates, fees by stage, the notice board and results on the home page, with an online enquiry form and a tour booking button.",
    scope: ["Academic stages with monthly fees", "Notice board and events", "Results and toppers", "Weekly class routine", "Faculty and campus gallery", "Admission steps and enquiry form", "Fee table, scholarships and FAQ"],
  },
  {
    slug: "medhapath",
    name: "Medhapath Admission Care",
    url: "",
    domain: "medhapath.com.bd",
    image: "/work/medhapath.jpg",
    full: "/work/medhapath-full.jpg",
    category: "Education",
    industry: "Admission coaching centre (demo)",
    text: "A website for a coaching centre that prepares HSC students for medical, engineering and university admission tests.",
    challenge:
      "Students compare many coaching centres in a short window after HSC, so batch details, fees and results need to be easy to find. The centre also runs weekly model tests and wanted students to see ranks and schedules online.",
    solution:
      "A bold, dark site that shows batches with seats left, the model test schedule, merit results and fees up front, plus a free mock test sign-up to bring in new students.",
    scope: ["Batch cards with seats-left bars", "Model test schedule", "Merit list and live rank board", "Mentor profiles", "Free mock test registration form", "Fee table, discounts and scholarship test", "Notice board, branches and FAQ"],
  },
  {
    slug: "skillnagar",
    name: "Skillnagar",
    url: "",
    domain: "skillnagar.com.bd",
    image: "/work/skillnagar.jpg",
    full: "/work/skillnagar-full.jpg",
    category: "Education",
    industry: "Online skills platform (demo)",
    text: "A website for an online learning platform that teaches job skills in Bangla and English.",
    challenge:
      "The platform has more than 100 courses, and new visitors found it hard to see which ones suit them and what each costs. It also needed to show that its certificates and graduates are real to earn trust.",
    solution:
      "A clean grid layout with a course search, category list, course cards with price and rating, a step-by-step career track and a certificate check, so visitors can choose and buy with confidence.",
    scope: ["Course search and category index", "Course catalogue with prices and ratings", "Career track with modules and fees", "Weekly live class schedule", "Mentors and student project gallery", "Certificate preview and verification", "Pricing plans, scholarship, app and FAQ"],
  },
  {
    slug: "lingora",
    name: "Lingora Language Institute",
    url: "",
    domain: "lingora.com.bd",
    image: "/work/lingora.jpg",
    full: "/work/lingora-full.jpg",
    category: "Education",
    industry: "IELTS and language institute (demo)",
    text: "A website for an IELTS and spoken English institute with branches in Dhanmondi, Bashundhara and Chattogram.",
    challenge:
      "Students planning to study abroad want to know how fast they can reach their target band and what it will cost. The institute also needed an easy way to fill mock test seats and book free level tests.",
    solution:
      "A calm, trustworthy site that shows course fees, real band improvement, a mock test calendar and upcoming batches, with a free assessment form on the page.",
    scope: ["Course cards with fees and duration", "Band score results chart", "Mock test calendar and booking", "Free assessment form", "Trainer profiles and score wall", "Study abroad destinations and events", "Batch schedule, scholarship and FAQ"],
  },
  {
    slug: "sutoloom",
    name: "Sutoloom Apparels",
    url: "",
    domain: "sutoloom.com.bd",
    image: "/work/sutoloom.jpg",
    full: "/work/sutoloom-full.jpg",
    category: "Corporate",
    industry: "Garments manufacturer & exporter (demo)",
    text: "A corporate website for a knit, denim and woven garment manufacturer and exporter in Gazipur.",
    challenge:
      "Overseas buyers judge a factory by its website before they ever visit. The company needed to show its capacity, compliance and track record clearly to win new brand accounts.",
    solution:
      "The site opens with key export numbers, then walks buyers through products, capacity, the production process, certifications and sustainability, and ends with a detailed RFQ form.",
    scope: ["Corporate homepage", "Product & capacity sections", "Production process steps", "Certifications & audits", "Sustainability & CSR", "Export markets map", "RFQ form"],
  },
  {
    slug: "bunon",
    name: "Bunon Sourcing",
    url: "",
    domain: "bunon.com.bd",
    image: "/work/bunon.jpg",
    full: "/work/bunon-full.jpg",
    category: "Corporate",
    industry: "Apparel buying house (demo)",
    text: "A corporate website for an independent apparel buying house in Banani, Dhaka.",
    challenge:
      "Foreign brands find it hard to tell one buying house from another. The company needed to explain its services, factory network and quality checks in a way buyers could trust.",
    solution:
      "The design sets out services as clear numbered rows and shows a six-step sourcing timeline, a factory cluster map, quality numbers and a short sourcing brief form.",
    scope: ["Corporate homepage", "Services overview", "Sourcing process timeline", "Factory network map", "Quality & compliance", "Leadership & clients", "Sourcing brief form"],
  },
  {
    slug: "nongor",
    name: "Nongor Logistics",
    url: "",
    domain: "nongor.com.bd",
    image: "/work/nongor.jpg",
    full: "/work/nongor-full.jpg",
    category: "Corporate",
    industry: "Freight & logistics (demo)",
    text: "A corporate website for a freight forwarding and warehousing company based in Chattogram.",
    challenge:
      "Exporters want to check routes, transit times and tracking quickly before they book. The company's services were spread across sea, air, road and warehousing with no single place to explain them.",
    solution:
      "The homepage puts shipment tracking in the hero, then shows each service, a weekly trade lane table, facilities, a global agent map and a freight quote form.",
    scope: ["Corporate homepage", "Shipment tracking widget", "Service cards", "Trade lane schedule table", "Facilities gallery", "Global network map", "Freight quote form"],
  },
  {
    slug: "bhitti",
    name: "Bhitti Engineering & Construction",
    url: "",
    domain: "bhitti.com.bd",
    image: "/work/bhitti.jpg",
    full: "/work/bhitti-full.jpg",
    category: "Corporate",
    industry: "Construction & engineering (demo)",
    text: "A corporate website for a civil engineering and construction contractor in Tejgaon, Dhaka.",
    challenge:
      "Large clients and public agencies shortlist contractors on proven projects, safety record and capacity. The company needed one place to show all three, plus tenders and jobs.",
    solution:
      "The design uses a blueprint style to show sectors, featured projects with key figures, the design-build process, safety numbers, equipment fleet, a district map and a project enquiry form.",
    scope: ["Corporate homepage", "Sectors & featured projects", "Design-build process", "Safety & certifications", "Sites & equipment fleet", "Project location map", "Tender news & enquiry form"],
  },
  {
    slug: "dheupahar",
    name: "Dheu Pahar Tours",
    url: "",
    domain: "dheupahar.com.bd",
    image: "/work/dheupahar.jpg",
    full: "/work/dheupahar-full.jpg",
    category: "Travel",
    industry: "Domestic tour operator (demo)",
    text: "A booking site for a Dhaka tour operator that runs small-group trips to Sajek, the Sundarbans, Cox's Bazar, Sreemangal and Saint Martin.",
    challenge:
      "The company sold most of its tours through Facebook posts and phone calls, so dates, prices and what was included were hard to find. Customers kept asking the same questions before they would pay an advance.",
    solution:
      "The design puts a tour search with tabs at the top, then fixed-date packages that show days, price and what is included. A day-by-day itinerary, season guide, EMI calculator and FAQ answer common questions before a customer calls.",
    scope: ["Tour search with tabs", "Fixed-date package cards", "Destination grid", "Day-by-day itinerary preview", "Sundarbans cruise cabin pricing", "Guide profiles and reviews", "EMI calculator and FAQ"],
  },
  {
    slug: "noorkafela",
    name: "Noor Kafela",
    url: "",
    domain: "noorkafela.com.bd",
    image: "/work/noorkafela.jpg",
    full: "/work/noorkafela-full.jpg",
    category: "Travel",
    industry: "Hajj & Umrah agency (demo)",
    text: "A calm, trustworthy website for a Motijheel Hajj and Umrah agency, with packages, group departure dates and pilgrim guidance.",
    challenge:
      "Pilgrims and their families want to see clear prices, hotel distance from the Haram and who will guide them before they trust an agency. The agency's old brochure gave this in pieces and was hard to compare.",
    solution:
      "The page compares three Hajj tiers side by side and lists Umrah packages with nights and hotel distance in Makkah and Madinah. It also shows a table of upcoming batches with seats left, plus the journey steps, scholars, document checklist and a monthly Hajj savings plan.",
    scope: ["Package finder with tabs", "Hajj tier comparison", "Umrah package cards", "Group departure table", "Journey steps and Ziyarah list", "Training seminar booking", "Savings plan and FAQ"],
  },
  {
    slug: "neelpakhi",
    name: "Neelpakhi Travels",
    url: "",
    domain: "neelpakhi.com.bd",
    image: "/work/neelpakhi.jpg",
    full: "/work/neelpakhi-full.jpg",
    category: "Travel",
    industry: "Air ticketing & visa agency (demo)",
    text: "A flight booking and visa processing site for a Banani travel agency, built around fast fare search and clear visa fees.",
    challenge:
      "Customers compared fares on several sites and then called the agency to ask about visas, so many sales were lost to slow replies. Visa fees and processing times were only shared over the phone.",
    solution:
      "A full flight search sits in the first screen, followed by boarding-pass style deals, a fare calendar and a live departure board. Visa cards show processing days and fees for each country, with a simple four-step process, airport services and 0% EMI.",
    scope: ["Flight search with trip and fare types", "Boarding-pass deal cards", "Fare calendar", "Departure board", "Visa service cards and steps", "Holiday packages abroad", "EMI, insurance and FAQ"],
  },
  {
    slug: "kuasha",
    name: "Kuasha Stays",
    url: "",
    domain: "kuasha.com.bd",
    image: "/work/kuasha.jpg",
    full: "/work/kuasha-full.jpg",
    category: "Travel",
    industry: "Resort booking platform (demo)",
    text: "A resort and cottage booking site for stays across Bangladesh, from Sajek hill cottages to Cox's Bazar sea-view rooms and day-long packages near Dhaka.",
    challenge:
      "Travellers struggle to find reliable resorts outside the big cities because photos are often old and booking means calling each property. Resort owners also need an easy way to reach guests without building their own websites.",
    solution:
      "The design pairs a simple booking widget with category chips and resort cards that show rating, price per night and free cancellation. It also covers day-long packages, a featured stay with room types, weekend offers, reviews and a sign-up section for resort owners.",
    scope: ["Booking widget with tabs", "Category and region filters", "Resort listing cards", "Day-long package list", "Featured stay with room types", "Offers with coupon codes", "Partner sign-up, EMI and FAQ"],
  },
  {
    slug: "alokpur",
    name: "Alokpur Homes",
    url: "",
    domain: "alokpur.com.bd",
    image: "/work/alokpur.jpg",
    full: "/work/alokpur-full.jpg",
    category: "Real Estate",
    industry: "Apartment developer (demo)",
    text: "A website for a Dhaka apartment developer selling ready and under-construction flats.",
    challenge:
      "Buyers want to compare flats by size, price and handover date before they visit a site. Many also live abroad and need to follow construction and payments from far away.",
    solution:
      "The site puts a flat search bar, clear project cards and readable floor plans up front. EMI estimates, monthly construction progress and an easy site-visit booking form back them up.",
    scope: ["Project search and filters", "Project listing cards", "Floor plan and unit price table", "EMI calculator layout", "Construction progress tracker", "Location map block", "Site visit booking form"],
  },
  {
    slug: "sobujmati",
    name: "Sobujmati Land Development",
    url: "",
    domain: "sobujmati.com.bd",
    image: "/work/sobujmati.jpg",
    full: "/work/sobujmati-full.jpg",
    category: "Real Estate",
    industry: "Land and plot developer (demo)",
    text: "A website for a land company selling residential plots on the edge of Dhaka.",
    challenge:
      "People are careful about buying land because of disputed titles and unclear prices. They want to see which plots are still free, what papers they will get and how much they pay each month.",
    solution:
      "The site shows a colour-coded plot map with live availability, a plain price list and the full list of legal papers. It also has an installment calculator and a free site-visit bus booking.",
    scope: ["Plot finder bar", "Interactive master plan layout", "Price list table", "Legal documents checklist", "Development progress cards", "Installment calculator layout", "Site visit seat booking"],
  },
  {
    slug: "velora",
    name: "Velora Residences",
    url: "",
    domain: "velora.com.bd",
    image: "/work/velora.jpg",
    full: "/work/velora-full.jpg",
    category: "Real Estate",
    industry: "Luxury residences (demo)",
    text: "A website for a luxury residence brand building a few full-floor homes in Gulshan and Baridhara.",
    challenge:
      "High-end buyers expect a calm, premium feel and do not want to be pushed by sales pages. They still need real facts like size, price, floor plan and handover timeline before booking a private viewing.",
    solution:
      "A dark, quiet design with large photos and serif type presents each residence like a collection. Floor plans, a construction journal, private financing figures and an appointment form are placed in a clear order.",
    scope: ["Residence collection cards", "Signature residence feature", "Floor plan with room sizes", "Interior gallery", "Neighbourhood map", "Construction timeline", "Private viewing request form"],
  },
  {
    slug: "bashakhuji",
    name: "BashaKhuji",
    url: "",
    domain: "bashakhuji.com.bd",
    image: "/work/bashakhuji.jpg",
    full: "/work/bashakhuji-full.jpg",
    category: "Real Estate",
    industry: "Rental listing portal (demo)",
    text: "A rental portal for finding family, bachelor and sublet flats in Dhaka without a broker.",
    challenge:
      "Tenants waste time on fake ads, hidden costs and brokers who charge a fee. Owners want to find a good tenant quickly without putting up To-Let signs for weeks.",
    solution:
      "The portal combines search filters, listing cards, a map view and a listing page that shows the full monthly cost. Verified badges, viewing booking and simple owner plans make it easy for both sides.",
    scope: ["Search with filters", "Listing grid and map view", "Listing detail with cost breakdown", "Rent affordability calculator", "Owner pricing plans", "Rent trends chart", "Viewing booking form"],
  },
  {
    slug: "chhayalok",
    name: "Chhayalok Studio",
    url: "",
    domain: "chhayalok.com.bd",
    image: "/work/chhayalok.jpg",
    full: "/work/chhayalok-full.jpg",
    category: "Personal Portfolio",
    industry: "Wedding & portrait photographer (demo)",
    text: "A calm, editorial portfolio site for a Dhaka wedding and portrait photographer, with clear packages and a date-check form.",
    challenge:
      "Couples choose a wedding photographer on trust, but most local studio pages are a long photo dump with no prices. People had to message on social media just to learn the cost and whether the date was free.",
    solution:
      "The site leads with a curated gallery and a real case study, then shows three packages in Taka, a five-step process and a booking form that asks for the event date first.",
    scope: ["Arched hero photo collage", "Filterable masonry portfolio grid", "Tea-garden wedding case study", "Package pricing in ৳ with add-ons", "Process steps and experience timeline", "Couple testimonials, journal and FAQ", "Date-first booking enquiry form"],
  },
  {
    slug: "rongrekha",
    name: "Rongrekha",
    url: "",
    domain: "rongrekha.com.bd",
    image: "/work/rongrekha.jpg",
    full: "/work/rongrekha-full.jpg",
    category: "Personal Portfolio",
    industry: "UI/UX designer (demo)",
    text: "A bold, playful portfolio for an independent UI/UX designer, with every project shown as a live-looking interface mockup.",
    challenge:
      "Startups hiring a freelance designer want proof of results, not just nice pictures. A plain image gallery did not show the designer's research, process or the impact of the work.",
    solution:
      "The page builds each project as a UI mockup in code, walks through a fintech sign-up redesign with before and after screens and numbers, and lists fixed-price packages in Taka.",
    scope: ["Hero with phone and dashboard mockups", "Skills and tools tiles with levels", "CSS-built project mockup cards", "Before/after case study with metrics", "Four pricing packages in ৳", "Process steps and work history", "Project enquiry form with budget chips"],
  },
  {
    slug: "jontrolipi",
    name: "Jontrolipi",
    url: "",
    domain: "jontrolipi.com.bd",
    image: "/work/jontrolipi.jpg",
    full: "/work/jontrolipi-full.jpg",
    category: "Personal Portfolio",
    industry: "Freelance software developer (demo)",
    text: "A dark, terminal-style portfolio for a full-stack developer in Dhaka that shows code, systems and real results.",
    challenge:
      "Non-technical clients struggle to judge a freelance developer, and many developer sites only list technologies. The developer needed to show reliability, clear pricing and a clear weekly way of working.",
    solution:
      "The design uses a code-editor hero, a stack and contribution overview, project cards with API and dashboard mockups, and a courier case study with an architecture diagram. Pricing, process and contact are laid out like familiar dev tools.",
    scope: ["Code-editor style hero", "Tech stack ratings and contribution heatmap", "Project cards with CSS UI mockups", "Case study with architecture diagram", "Fixed-scope pricing in ৳", "Git-log style process and experience", "Terminal-style contact form"],
  },
  {
    slug: "itkath",
    name: "Itkath Studio",
    url: "",
    domain: "itkath.com.bd",
    image: "/work/itkath.jpg",
    full: "/work/itkath-full.jpg",
    category: "Personal Portfolio",
    industry: "Architect & interior designer (demo)",
    text: "A Swiss-grid style portfolio for a Dhaka architect focused on climate-friendly brick and concrete buildings.",
    challenge:
      "Land owners often do not know what an architect does or what it costs, so they go straight to a contractor. The studio needed to explain its approach, fees and process clearly while still showing strong work.",
    solution:
      "The site pairs large project photos with a project index table, a passive-cooling case study with a simple plan drawing, per-square-foot fees in Taka and a six-step plot-to-keys process.",
    scope: ["Large typographic hero with featured project", "Key figures strip", "Selected projects grid and project index table", "Case study with plan diagram and results", "Fee table in ৳ per sq ft", "Six-stage process and practice timeline", "Plot enquiry form"],
  },
  {
    slug: "lohaghor",
    name: "Lohaghor Strength Club",
    url: "",
    domain: "lohaghor.com.bd",
    image: "/work/lohaghor.jpg",
    full: "/work/lohaghor-full.jpg",
    category: "Fitness & Beauty",
    industry: "Gym & CrossFit club (demo)",
    text: "A website for a strength, CrossFit and boxing gym in Mirpur DOHS.",
    challenge:
      "The gym had plans, class times and coaches spread across Facebook posts, so new visitors kept calling to ask the same questions. Many first-timers, especially women, were unsure whether the gym was right for them.",
    solution:
      "The site puts membership prices, a weekly timetable and the women-only hours up front. It adds a BMI check, progress stories shown as numbers and a free 3-day trial booking form.",
    scope: ["Bold dark brand layout", "Membership plans with ৳ pricing", "Weekly class timetable", "BMI calculator design", "Coach profiles", "Transformation stories as progress charts", "Free trial booking form and member app card"],
  },
  {
    slug: "prashanti",
    name: "Prashanti Yoga & Pilates",
    url: "",
    domain: "prashanti.com.bd",
    image: "/work/prashanti.jpg",
    full: "/work/prashanti-full.jpg",
    category: "Fitness & Beauty",
    industry: "Yoga & pilates studio (demo)",
    text: "A calm website for a yoga, mat and reformer pilates studio in Dhanmondi.",
    challenge:
      "Beginners did not know which class to start with, and the studio's packs and reformer pricing were confusing over phone and chat. Bookings came by WhatsApp and were hard to track.",
    solution:
      "The site explains each class with its level and length, shows a daily schedule with spots left and has a short class-finder that suggests a match. A calendar booking form and clear class packs make booking simple.",
    scope: ["Soft arch-style visual design", "Class styles with levels and durations", "Day-by-day schedule with spots left", "Class packs and memberships in ৳", "Class-finder quiz", "Retreats and workshop offers", "Calendar booking form and member card"],
  },
  {
    slug: "kajolrekha",
    name: "Kajolrekha Beauty Lounge",
    url: "",
    domain: "kajolrekha.com.bd",
    image: "/work/kajolrekha.jpg",
    full: "/work/kajolrekha-full.jpg",
    category: "Fitness & Beauty",
    industry: "Women's beauty salon & parlour (demo)",
    text: "A website for a women-only beauty salon in Banani with hair, skin, makeup, mehedi and bridal services.",
    challenge:
      "Clients kept messaging to ask about prices, and bridal enquiries were hard to handle without clear packages. The salon also wanted to show results without posting client faces.",
    solution:
      "The site lists every service with its price and time, adds a build-your-visit tool that shows the total and sets out bridal packages clearly. Before-and-after results are shown as colour swatches and charts instead of client photos.",
    scope: ["Playful pink and plum brand design", "Full service menu with prices and durations", "Service picker with live total", "Bridal packages", "Stylist profiles", "Privacy-friendly transformation cards", "Appointment booking with stylist and time slots"],
  },
  {
    slug: "khurdhar",
    name: "Khurdhar Grooming Co.",
    url: "",
    domain: "khurdhar.com.bd",
    image: "/work/khurdhar.jpg",
    full: "/work/khurdhar-full.jpg",
    category: "Fitness & Beauty",
    industry: "Men's barbershop & grooming (demo)",
    text: "A vintage-style website for a six-chair men's barbershop in Bashundhara R/A.",
    challenge:
      "Customers often waited a long time on busy evenings and Fridays without knowing when a chair would be free. The shop also wanted to sell more shaves, packages and groom bookings.",
    solution:
      "The site shows a live wait time and chair status next to a booking form, lists all services on a menu board and adds a style finder. Groom and father-and-son packages and a punch-card club encourage repeat visits.",
    scope: ["Vintage barbershop brand design", "Menu-board price list with durations", "Live wait time and chair status", "Style finder with cut illustrations", "Barber profiles", "Grooming packages and membership card", "Chair booking form with time slots"],
  },
  {
    slug: "rajhangsha",
    name: "Rajhangsha Grand Gulshan",
    url: "",
    domain: "rajhangsha.com.bd",
    image: "/work/rajhangsha.jpg",
    full: "/work/rajhangsha-full.jpg",
    category: "Hotel",
    industry: "Five-star city hotel (demo)",
    text: "A website for a five-star hotel in Gulshan 2, Dhaka, with rooms, dining, a rooftop pool and large event halls.",
    challenge:
      "The hotel serves business travellers, families and wedding parties, and each group looks for different things. Most guests booked through third-party sites, so the hotel paid commission and had no direct contact with them.",
    solution:
      "A deep-teal and brass design with a booking bar in the hero, six room cards with nightly prices, and separate sections for offers, dining, events and the Hangsha Circle loyalty programme, so each type of guest finds their part and books direct.",
    scope: ["Hero with booking bar", "Room & suite listings with prices", "Suite detail gallery", "Offers & packages", "Dining & spa sections", "Event venue capacity table", "Loyalty tiers, reviews & FAQ"],
  },
  {
    slug: "jhinukmala",
    name: "Jhinukmala Beach Resort",
    url: "",
    domain: "jhinukmala.com.bd",
    image: "/work/jhinukmala.jpg",
    full: "/work/jhinukmala-full.jpg",
    category: "Hotel",
    industry: "Beach resort (demo)",
    text: "A website for a low-rise beach resort on the Marine Drive at Inani, south of Cox's Bazar.",
    challenge:
      "Guests from Dhaka compare many Cox's Bazar hotels and can't easily tell which ones are actually on a quiet beach. The resort also needed to sell honeymoon and family packages and beach weddings, not just room nights.",
    solution:
      "A bright coral-and-ocean design with a pill-shaped booking bar, four villa types, a sunrise-to-night timeline of a day at the resort, ticket-style offer cards and a Marine Drive route map with nearby sights.",
    scope: ["Hero with pill booking bar", "Villa cards with amenities & prices", "Villa detail gallery", "Day-at-the-resort timeline", "Offers, seafood dining & pools", "Beach weddings & event halls", "Route map, reviews, Shell Club & FAQ"],
  },
  {
    slug: "patakuthi",
    name: "Patakuthi Tea Estate Lodge",
    url: "",
    domain: "patakuthi.com.bd",
    image: "/work/patakuthi.jpg",
    full: "/work/patakuthi-full.jpg",
    category: "Hotel",
    industry: "Tea-garden eco lodge (demo)",
    text: "A website for a small eco lodge with fourteen cottages inside a working tea estate in Sreemangal.",
    challenge:
      "The lodge is small, simple and off the main road, so guests need to know what to expect before they travel. It also wanted to sell slow activities, retreats and multi-night packages instead of one-night stays.",
    solution:
      "An editorial, magazine-style design in cream, olive and rust, with a ledger-style booking form, cottages listed like a menu, a printed dinner menu card, a map with travel times and a stamp-card loyalty programme.",
    scope: ["Editorial hero with booking form", "Cottage list with prices", "Cottage detail with specs table", "Estate experiences & packages", "Cha-ghor dining menu card", "Retreat hall, location map & travel info", "Reviews, stamp-card loyalty & FAQ"],
  },
  {
    slug: "nilambor",
    name: "Nilambor Haveli",
    url: "",
    domain: "nilambor.com.bd",
    image: "/work/nilambor.jpg",
    full: "/work/nilambor-full.jpg",
    category: "Hotel",
    industry: "Heritage boutique guesthouse (demo)",
    text: "A website for an eleven-room heritage guesthouse in a restored 1891 merchant's house in Old Dhaka.",
    challenge:
      "Many travellers think Old Dhaka is hard to stay in and don't know it has boutique options. The guesthouse needed to show its history and its rooms, each one different, and be clear about practical issues like cars not reaching the door.",
    solution:
      "A cobalt, ivory and brick-red design with arch-shaped photo frames and tile-pattern bands, a history timeline, six named rooms with prices, rooftop dining, guided Old Dhaka walks, and an honest FAQ.",
    scope: ["Hero with arched photo & booking bar", "History timeline", "Room cards with Bangla names & prices", "Suite detail gallery", "Offers, rooftop dining & food walks", "Event spaces table & facilities", "Neighbourhood map, reviews, loyalty & FAQ"],
  },
  {
    slug: "dokanbondhu",
    name: "Dokanbondhu",
    url: "",
    domain: "dokanbondhu.com.bd",
    image: "/work/dokanbondhu.jpg",
    full: "/work/dokanbondhu-full.jpg",
    category: "SaaS",
    industry: "POS & inventory software (demo)",
    text: "A landing site for a POS, inventory and baki khata app made for small Bangladeshi shops and pharmacies.",
    challenge:
      "Most small shops still run on a paper khata, a calculator and guesswork about stock. Owners need to see that the software is simple, works on a cheap Android phone and handles bKash, Nagad and credit sales.",
    solution:
      "A bright cobalt-and-yellow page that shows the real product: a counter billing screen, a stock table and a digital baki khata with Bangla SMS reminders, plus clear prices in ৳ per month.",
    scope: ["Hero with dashboard and phone mockups", "Feature grid and three product deep-dives", "Shopkeeper photo story section", "Integrations and owner mobile app", "Pricing with monthly/yearly toggle", "Comparison table and security section", "Customer stories, FAQ and free-trial form"],
  },
  {
    slug: "kormojog",
    name: "Kormojog",
    url: "",
    domain: "kormojog.com.bd",
    image: "/work/kormojog.jpg",
    full: "/work/kormojog-full.jpg",
    category: "SaaS",
    industry: "HR & payroll platform (demo)",
    text: "A landing site for an HR and payroll platform built around Bangladeshi labour law, factory shifts and salary through bank or bKash.",
    challenge:
      "HR teams in offices and garment factories lose about a week each month joining attendance, overtime and salary sheets by hand. Imported HR tools do not follow local leave rules, tax or mobile wallet payroll.",
    solution:
      "A Swiss-style page in paper, black and tomato red with numbered sections. It shows a payroll run, an attendance heatmap, a Bangla-ready payslip and an approvals board.",
    scope: ["Hero with full payroll dashboard mockup", "Bordered feature grid", "Attendance, payslip and approvals deep-dives", "Onboarding timeline and integrations list", "Employee mobile app screens", "Per-employee pricing with toggle and comparison table", "Security audit log, stories, FAQ and CTA"],
  },
  {
    slug: "ghonta",
    name: "Ghonta",
    url: "",
    domain: "ghonta.com.bd",
    image: "/work/ghonta.jpg",
    full: "/work/ghonta-full.jpg",
    category: "SaaS",
    industry: "School management software (demo)",
    text: "A landing site for school management software that covers attendance, fees, exams, routines and a parent app.",
    challenge:
      "Schools and madrasas still keep paper registers, collect fees in long office queues and spend nights calculating results. Principals want a tool that teachers and parents with basic phones can actually use.",
    solution:
      "A warm cream, teal and peach page with serif headings and classroom photos. It shows a roll-call screen, a GPA result sheet, fee collection and a clash-free timetable, plus separate views for principals, teachers, parents and students.",
    scope: ["Hero with dashboard over classroom photo", "Role cards and module grid", "Attendance, results, fees and routine mockups", "Step-by-step onboarding and integrations", "Parent app phone screens", "Per-student pricing with toggle and comparison table", "Data-access table, stories, FAQ and demo CTA"],
  },
  {
    slug: "hishabi",
    name: "Hishabi",
    url: "",
    domain: "hishabi.com.bd",
    image: "/work/hishabi.jpg",
    full: "/work/hishabi-full.jpg",
    category: "SaaS",
    industry: "Accounting & VAT software (demo)",
    text: "A landing site for accounting and VAT software that prepares Mushak invoices and monthly VAT returns for Bangladeshi SMEs.",
    challenge:
      "SMEs and importers depend on Excel, an old desktop ledger and a VAT consultant every month, and they often miss input VAT credit. Finance teams need software that follows local Mushak forms and matches bank and bKash settlements.",
    solution:
      "A dark, lime-accented page with monospace numbers. It shows an overview dashboard, a Mushak 6.3 invoice, a Mushak 9.1 return review and a bank reconciliation screen, with plain pricing for businesses and accountants.",
    scope: ["Hero with finance dashboard and VAT countdown", "Bento feature grid", "Invoice, VAT return and reconciliation deep-dives", "Accountant photo section and how-it-works steps", "Integrations grid and mobile app screens", "Pricing with toggle and comparison table", "Security status panel, stories, FAQ and trial form"],
  },
  {
    slug: "biyebari",
    name: "BiyeBari Weddings & Decor",
    url: "",
    domain: "biyebari.com.bd",
    image: "/work/biyebari.jpg",
    full: "/work/biyebari-full.jpg",
    category: "Event & Wedding",
    industry: "Wedding planning & decor (demo)",
    text: "A wedding planner site for holud, biye and bou-bhat, with clear packages, decor themes and an instant quote builder.",
    challenge:
      "Families planning a Bangladeshi wedding deal with separate decorators, caterers and venues, and rarely get a clear price up front. The planner needed a site that shows the full three-day offer and builds trust with parents as well as couples.",
    solution:
      "The design puts fixed-price packages, decor themes and a live availability calendar on one page. A step-by-step package builder gives families a rough total before they call.",
    scope: ["Event & package pages", "Decor theme gallery", "Partner venue list with capacity", "Availability calendar", "Package & quote builder", "Catering menus", "Enquiry form"],
  },
  {
    slug: "shamiana",
    name: "Shamiana Convention Centre",
    url: "",
    domain: "shamiana.com.bd",
    image: "/work/shamiana.jpg",
    full: "/work/shamiana-full.jpg",
    category: "Event & Wedding",
    industry: "Convention hall booking (demo)",
    text: "A booking site for a four-hall convention centre, with hall capacities, day and night shift availability, and per-guest packages.",
    challenge:
      "Convention halls in Dhaka get most enquiries by phone, so staff answer the same questions about capacity, free dates and food prices again and again. Families also want to see the halls and the payment terms before they visit.",
    solution:
      "Each hall gets its own card with capacity, size and rent, next to a three-month shift calendar and all-inclusive per-guest packages. A floor plan, facilities list and written payment steps answer common questions before the visit.",
    scope: ["Hall search & booking bar", "Hall pages with capacity", "Shift availability calendar", "Per-guest packages", "Catering menu", "Floor plan & facilities", "Booking request form"],
  },
  {
    slug: "mancho",
    name: "Mancho Live",
    url: "",
    domain: "mancho.com.bd",
    image: "/work/mancho.jpg",
    full: "/work/mancho-full.jpg",
    category: "Event & Wedding",
    industry: "Corporate events & concerts (demo)",
    text: "A bold site for an event and concert production company, covering corporate events, its own ticketed concert and an instant event estimate.",
    challenge:
      "The agency sells to two very different buyers: corporate teams who want reliability and concert fans who want tickets. It needed one site that wins company briefs and also sells show tickets.",
    solution:
      "A dark, high-contrast design with services, case studies with numbers, an owned-kit inventory and venue capacities for corporate buyers. A concert block with lineup, schedule and ticket tiers serves fans, and a quote builder prices an event in one screen.",
    scope: ["Services overview", "Concert lineup, schedule & ticket tiers", "Case studies", "Production inventory", "Venue partners with capacity", "Season availability planner", "Quote builder & brief form"],
  },
  {
    slug: "chitrokotha",
    name: "Chitrokotha",
    url: "",
    domain: "chitrokotha.com.bd",
    image: "/work/chitrokotha.jpg",
    full: "/work/chitrokotha-full.jpg",
    category: "Event & Wedding",
    industry: "Wedding photography & films (demo)",
    text: "An editorial-style portfolio site for a wedding photography and cinematography studio, with films, packages and date availability.",
    challenge:
      "Wedding studios mostly show their work on social media, where prices and free dates are hard to find. Couples compare many studios and want to see films, package contents and delivery times in one place.",
    solution:
      "A magazine-style layout lets the photos and films lead, followed by a side-by-side package table, a two-team availability calendar and a custom quote builder. A delivery timeline shows exactly when photos, films and albums arrive.",
    scope: ["Services list", "Package comparison table", "Featured films", "Photo gallery", "Availability calendar", "Custom quote builder", "Delivery timeline", "Booking enquiry form"],
  },
  {
    slug: "prodipon",
    name: "Prodipon Shishu Foundation",
    url: "",
    domain: "prodipon.com.bd",
    image: "/work/prodipon.jpg",
    full: "/work/prodipon-full.jpg",
    category: "NGO",
    industry: "Children's education charity (demo)",
    text: "A donation website for a children's education foundation that runs free learning centres and scholarships in Dhaka and the Kurigram chars.",
    challenge:
      "The foundation relied on Facebook posts and personal contacts, so donors could not see where their money went or set up monthly giving. Volunteers and sponsors had no simple way to sign up.",
    solution:
      "A bright, friendly site with clear donate buttons, program cards with funding progress bars, a monthly giving form with ৳ amount presets, and a public breakdown of spending.",
    scope: ["Donation form with ৳ presets and bKash/Nagad/card options", "Program cards with live funding bars", "Active campaigns with countdowns", "Stories from the field and centre map", "Volunteer tutor sign-up", "Annual reports and spending breakdown", "Events, blog and FAQ"],
  },
  {
    slug: "bonnyasathi",
    name: "Bonna Sathi Relief Network",
    url: "",
    domain: "bonnyasathi.com.bd",
    image: "/work/bonnyasathi.jpg",
    full: "/work/bonnyasathi-full.jpg",
    category: "NGO",
    industry: "Flood & disaster relief (demo)",
    text: "An emergency-ready website for a volunteer flood relief network that rescues families and delivers relief kits in Sylhet and the haor region.",
    challenge:
      "During floods, donors need to give in seconds and want to know the money reached the field. The network had no place to post daily situation updates or show what it spent.",
    solution:
      "A high-contrast, urgent design with a live alert bar, a quick-donate box in the hero, a daily district status table, relief kit costs in ৳, and a public spending ledger.",
    scope: ["Live alert bar and quick-donate hero", "Daily situation report table by district", "Cause cards with funding meters", "Relief kit breakdown and full donation form", "Rapid response volunteer sign-up", "Training events and field news", "Public spending ledger and annual reports"],
  },
  {
    slug: "uddipta",
    name: "Uddipta Women's Livelihood Trust",
    url: "",
    domain: "uddipta.com.bd",
    image: "/work/uddipta.jpg",
    full: "/work/uddipta-full.jpg",
    category: "NGO",
    industry: "Women's livelihood trust (demo)",
    text: "A website for a trust that trains women, gives them seed grants and helps them sell what they make, with a small members' market built in.",
    challenge:
      "Donors found it hard to understand the revolving seed-grant model, and members' handmade products had no online sales channel. The trust also wanted to recruit skilled mentors.",
    solution:
      "An editorial plum-and-gold design with arched photo frames that explains the train-fund-sell model step by step. It adds program progress bars, a members' market with ৳ prices and a mentor sign-up.",
    scope: ["Train, fund, sell model explainer", "Program cards with funding progress", "Members' market product grid", "Seed-grant donation form with ৳ presets", "Member stories with before/after income", "Mentor volunteer sign-up and events", "Transparency charts, reports and FAQ"],
  },
  {
    slug: "pothsathi",
    name: "Pothsathi Animal Rescue",
    url: "",
    domain: "pothsathi.com.bd",
    image: "/work/pothsathi.jpg",
    full: "/work/pothsathi-full.jpg",
    category: "NGO",
    industry: "Animal rescue charity (demo)",
    text: "A friendly website for a Dhaka street-animal rescue group that runs a free clinic, a rabies vaccination program and adoptions.",
    challenge:
      "The group got rescue calls through scattered Facebook messages and could not show donors what small gifts paid for. Adoptable animals and volunteer roles were hard to find.",
    solution:
      "A playful lime-and-forest-green design with a 24/7 rescue hotline in the header, a five-step rescue process, adoption cards and clear ৳ gift levels. It also has before-and-after rescue stories and a public spending breakdown.",
    scope: ["Rescue hotline and five-step rescue process", "Cause cards with funding progress", "Adoption listing cards", "Monthly donation form with ৳ presets and bKash/Nagad/card", "Active campaigns and before/after stories", "Volunteer roles, events and partners", "Spending breakdown, reports, blog and FAQ"],
  },
  {
    slug: "chakaghor",
    name: "Chakaghor Motors",
    url: "",
    domain: "chakaghor.com.bd",
    image: "/work/chakaghor.jpg",
    full: "/work/chakaghor-full.jpg",
    category: "Automobile",
    industry: "Reconditioned car showroom (demo)",
    text: "A website for a reconditioned and used car showroom with three branches in Dhaka and Chattogram.",
    challenge:
      "Buyers of reconditioned cars worry about edited auction sheets, wrong mileage and hidden charges. The showroom needed a site that shows each car's condition and full price before people visit.",
    solution:
      "The design puts a search by budget, body type and year up front, shows grade, mileage and EMI on every car card, and adds a readable inspection report, a loan calculator and a same-day trade-in form.",
    scope: ["Car search by budget, body type and year", "Inventory cards with grade, mileage, fuel and EMI", "Vehicle detail page with specs table", "152-point inspection report", "Car loan EMI calculator", "Sell / trade-in form", "Test-drive booking with date and time slots"],
  },
  {
    slug: "turongo",
    name: "Turongo Motors",
    url: "",
    domain: "turongo.com.bd",
    image: "/work/turongo.jpg",
    full: "/work/turongo-full.jpg",
    category: "Automobile",
    industry: "Motorcycle & scooter dealer (demo)",
    text: "A website for a motorcycle and scooter dealer selling new and certified used bikes, with its own service centre.",
    challenge:
      "Most bike buyers compare prices and monthly payments on their phones before they go to a showroom. The dealer also wanted more exchange deals and more paid services after the sale.",
    solution:
      "A bold, sporty design with a bike finder, new and used stock cards showing cc, mileage and EMI, a 0% card EMI calculator, an exchange form, and service packages that can be booked online.",
    scope: ["Bike finder by budget, type and engine size", "New and certified used inventory", "Bike-of-the-month spec sheet", "EMI calculator for card, bank and in-house kisti", "Old bike exchange form", "Service packages and slot booking", "Test ride booking and showroom list"],
  },
  {
    slug: "mistribari",
    name: "Mistribari Auto Care",
    url: "",
    domain: "mistribari.com.bd",
    image: "/work/mistribari.jpg",
    full: "/work/mistribari-full.jpg",
    category: "Automobile",
    industry: "Car service & repair workshop (demo)",
    text: "A website for a multi-brand car workshop with four branches, offering servicing, repairs, washing and hybrid care.",
    challenge:
      "Car owners often do not trust workshops because the final bill is higher than the first quote. The workshop wanted to show fixed prices and let customers approve each job item from their phone.",
    solution:
      "The site shows fixed-price service packages by engine size, a repair price list and a live job tracking card with photo-based approvals, next to a simple booking form and a pick-up option.",
    scope: ["Service catalogue with starting prices", "Fixed-price packages and engine-size price table", "Common repair price list", "Live job tracking and approval mock-up", "Service booking form with pick-up option", "Car wash, detailing and hybrid/EV care", "Branches, reviews and FAQ"],
  },
  {
    slug: "jatrik",
    name: "Jatrik Rent-a-Car",
    url: "",
    domain: "jatrik.com.bd",
    image: "/work/jatrik.jpg",
    full: "/work/jatrik-full.jpg",
    category: "Automobile",
    industry: "Car rental & driver hire (demo)",
    text: "A website for a car rental company offering cars and microbuses with drivers, airport transfers, tours and monthly rentals.",
    challenge:
      "Rental customers in Bangladesh often face unclear charges for fuel, driver food, night stays and extra hours. The company needed to show the full price for each type of trip before booking.",
    solution:
      "The design opens with a booking widget, then shows a fleet with daily rates, a full rate card, popular route prices, a list of drivers for hire and a booking form with an itemised quote.",
    scope: ["Booking widget with trip-type tabs", "Fleet cards with daily, per-km and extra-hour rates", "Rate card table by vehicle class", "Popular route prices from Dhaka", "Driver hire profiles", "Airport transfer and corporate monthly plans", "Booking form with itemised quote summary"],
  },
  {
    slug: "akashbari",
    name: "Akashbari Hosting",
    url: "",
    domain: "akashbari.com.bd",
    image: "/work/akashbari.jpg",
    full: "/work/akashbari-full.jpg",
    category: "Hosting",
    industry: "Web hosting (demo)",
    text: "A friendly shared and WordPress hosting site for small businesses in Bangladesh, with plans priced in taka and support in Bangla.",
    challenge:
      "Small shop owners find hosting sites full of jargon and are not sure what they are paying for at renewal. Many also want to pay with bKash and get help in Bangla.",
    solution:
      "A calm, warm design that starts with a domain search and clear plan cards, then shows the speed, the control panel and free migration in plain language.",
    scope: ["Domain search with TLD price chips", "Plan cards with monthly/yearly toggle", "One-click WordPress installer mockup", "Speed comparison chart", "Control panel dashboard mockup", "Free migration steps and add-ons", "Plan comparison table, support and FAQ"],
  },
  {
    slug: "bidyutnode",
    name: "BidyutNode",
    url: "",
    domain: "bidyutnode.com.bd",
    image: "/work/bidyutnode.jpg",
    full: "/work/bidyutnode-full.jpg",
    category: "Hosting",
    industry: "Cloud VPS & servers (demo)",
    text: "A dark, developer-focused site for a cloud VPS and dedicated server provider with data centres in Dhaka.",
    challenge:
      "Bangladeshi developers often host abroad because local providers look outdated and hide their prices. The provider needed to show low local latency, clear hourly pricing and real technical depth.",
    solution:
      "A terminal-style design with a live-looking server configurator, a plan table in taka, a latency map, a console mockup and a public uptime history.",
    scope: ["Hero with CLI terminal mockup", "Server configurator with sliders and price summary", "VPS plan table and dedicated server cards", "Network map and latency chart", "Console dashboard and API example", "90-day uptime status bars", "Data centre gallery, managed vs unmanaged table, FAQ"],
  },
  {
    slug: "thikana",
    name: "Thikana",
    url: "",
    domain: "thikana.com.bd",
    image: "/work/thikana.jpg",
    full: "/work/thikana-full.jpg",
    category: "Hosting",
    industry: "Domain registrar (demo)",
    text: "A bold domain registrar site for .com.bd and .bd domains, with business email and reseller hosting for agencies.",
    challenge:
      "Registering a .com.bd domain confuses many business owners because it needs documents and the renewal prices are unclear. The registrar also wanted to win web agencies as reseller customers.",
    solution:
      "A big domain search with sample results and a cart, a clear price table with renewal prices, a plain list of the documents a .bd domain needs, and separate sections for email and white-label reselling.",
    scope: ["Large domain search with TLD price chips", "Search results and cart mockup", "TLD price table with renew and transfer prices", ".bd document checklist", "Domain + hosting + email bundles", "Business email inbox mockup and reseller plans", "DNS manager mockup, transfer steps, FAQ"],
  },
];

export const process = [
  ["Discuss", "We talk about your goals, budget and timeline, then send a written proposal with a fixed price."],
  ["Design", "We design the key pages in Figma. Development starts only after you approve them."],
  ["Develop", "We build the project and share a preview link so you can follow progress."],
  ["Launch and support", "We launch, train your team and stay available for support."],
];

export const whyUs = [
  ["Fixed price, in writing", "You get a written proposal before we start. No surprise charges later."],
  ["You own everything", "The domain, the code and the design files are registered to you."],
  ["One point of contact", "One project manager who knows your project and answers your calls."],
  ["Preview as we build", "A live preview link, so you see the work before launch, not after."],
  ["Support after launch", "Free support period with every package, then optional maintenance."],
  ["Built for Bangladesh", "Local payment gateways, couriers, SMS and Bangla content handled properly."],
];

export const plans = [
  {
    name: "Starter",
    price: "15,000",
    note: "For small businesses and personal brands",
    features: ["Up to 5 pages", "Mobile friendly design", "Contact form and WhatsApp button", "Basic SEO setup", "Free .com domain for 1 year", "1 month support"],
  },
  {
    name: "Business",
    price: "35,000",
    note: "For companies that need to update content",
    featured: true,
    features: ["Up to 15 pages", "Custom design", "Admin panel", "Full SEO setup", "Domain and hosting for 1 year", "Business email", "3 months support"],
  },
  {
    name: "E-commerce",
    price: "60,000",
    note: "For selling products online",
    features: ["Unlimited products", "bKash, Nagad, SSLCommerz", "Order and stock management", "Courier integration", "Facebook Pixel and GA4", "6 months support"],
  },
];

// প্রাইসিং পেজের তুলনা টেবিল: [feature, starter, business, ecommerce]
export const compare = [
  ["Pages", "Up to 5", "Up to 15", "Unlimited"],
  ["Custom design", "Template based", "Yes", "Yes"],
  ["Admin panel", "No", "Yes", "Yes"],
  ["Domain (1 year)", "Yes", "Yes", "Yes"],
  ["Hosting (1 year)", "No", "Yes", "Yes"],
  ["Business email", "No", "Yes", "Yes"],
  ["Payment gateway", "No", "No", "Yes"],
  ["Courier integration", "No", "No", "Yes"],
  ["SEO setup", "Basic", "Full", "Full"],
  ["Delivery time", "7 days", "15 days", "25 days"],
  ["Free support", "1 month", "3 months", "6 months"],
];

export const faqs = [
  ["How long does a website take?", "A company website usually takes 7 to 14 working days. E-commerce and custom software take 3 to 8 weeks depending on features."],
  ["Do you provide domain and hosting?", "Yes. We register domains, host websites and set up SSL and business email."],
  ["Can I update the website myself?", "Yes. Business and E-commerce packages include an admin panel, and we train you to use it."],
  ["How does payment work?", "50% when we start and 50% after you approve the final work, before it goes live. We accept bank transfer, bKash and Nagad."],
  ["What happens after the support period?", "You can contact us for paid changes as needed, or choose a monthly maintenance plan."],
];

// লঞ্চের আগে যা সেটআপ করা হয়
export const launchChecklist = [
  ["Tracking", ["Google Analytics 4", "Google Search Console", "Facebook Pixel and Conversion API", "Contact form and WhatsApp click tracking"]],
  ["Quality", ["Speed test on mobile data", "Checked on Android, iPhone and desktop", "SSL certificate and security headers", "Daily backups switched on"]],
  ["Handover", ["Admin panel training for your team", "Short written guide", "Domain, hosting and code in your name", "Support contact and response times"]],
];

// মাসিক সাপোর্ট প্ল্যান (দাম নিজের মতো বদলান)
export const supportPlans = [
  {
    name: "Basic care",
    price: "2,000",
    note: "Keep a company website safe and up to date",
    features: ["Hosting and SSL monitoring", "Weekly backups", "Plugin and security updates", "Up to 1 hour of content changes"],
  },
  {
    name: "Business care",
    price: "5,000",
    note: "For sites that change often",
    featured: true,
    features: ["Everything in Basic care", "Daily backups", "Up to 4 hours of changes", "Monthly speed and SEO check", "Priority WhatsApp support"],
  },
  {
    name: "E-commerce care",
    price: "10,000",
    note: "For online shops with daily orders",
    features: ["Everything in Business care", "Product upload support", "Payment and courier issue handling", "Monthly sales and traffic report", "Same day response"],
  },
];

// কোম্পানির সংক্ষিপ্ত তথ্য (About পেজ)
export const overview = [
  ["Company name", "Codenixa IT Solutions"],
  ["Founded", "2021"],
  ["Location", "Agargaon, Dhaka, Bangladesh"],
  ["What we do", "Websites, e-commerce, custom software, mobile apps, hosting and digital marketing"],
  ["Who we work with", "Small and medium businesses, online shops and organisations"],
  ["Working hours", "Saturday to Thursday, 10am to 7pm"],
];
