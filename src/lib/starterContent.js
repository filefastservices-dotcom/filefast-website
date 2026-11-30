import { seoEditorialExpansion } from "@/lib/seoEditorialExpansion";
import { phaseTwoEditorialPosts } from "@/lib/phaseTwoEditorialPosts";
import { phaseThreeEditorialPosts } from "@/lib/phaseThreeEditorialPosts";
import { phaseFourEditorialPosts } from "@/lib/phaseFourEditorialPosts";
import { phaseFiveEditorialPosts } from "@/lib/phaseFiveEditorialPosts";
import { phaseSixEditorialPosts } from "@/lib/phaseSixEditorialPosts";
import { longFormEditorialPosts } from "@/lib/longFormEditorialPosts";
// Public fallback content. It keeps the website useful before MongoDB is configured
// or while the admin collection is empty. Database records take precedence.
const baseService = (data) => ({
  _id: `starter-${data.slug}`,
  isPublished: true,
  pricingInfo: "Contact FileFast for current pricing and a document checklist.",
  eligibility: ["Individuals, proprietors, partnerships and companies, as applicable"],
  requiredDocuments: ["PAN card", "Aadhaar card", "Address proof", "Bank details"],
  processFlow: [
    { title: "Share your documents", description: "Send the required documents securely by WhatsApp or email." },
    { title: "We prepare and file", description: "Our team verifies the information and completes the application or return." },
    { title: "Receive confirmation", description: "We share the acknowledgement and guide you on the next steps." }
  ],
  faqs: [{ question: "How do I get started?", answer: "Call or WhatsApp FileFast to receive the exact checklist for your case." }],
  ...data
});

const starterServicesData = [
  baseService({
    name: "GST Registration",
    slug: "gst-registration",
    category: "GST Services",
    isFeatured: true,
    sortOrder: 1,
    shortDescription: "GST registration support for eligible businesses in Chennai and across India.",
    fullDescription: "GST registration gives eligible businesses a GST Identification Number (GSTIN) and supports compliance such as issuing GST tax invoices and reporting taxable supplies. FileFast helps you identify the appropriate registration route, prepare the application details, check supporting documents and respond to routine application requirements. Approval timelines and document requirements depend on the facts of the business and any GST department verification.",
    benefits: [
      "Understand whether GST registration applies to your business",
      "Prepare the application and supporting documents",
      "Get help with address proof and rented-premises documents",
      "Prepare for e-commerce seller and B2B compliance needs"
    ],
    eligibility: [
      "Businesses whose turnover or activity requires GST registration",
      "Certain e-commerce sellers and other persons required to register under GST law",
      "Businesses applying voluntarily after reviewing the implications"
    ],
    requiredDocuments: [
      "PAN details of the proprietor or business entity",
      "Aadhaar and contact details of the proprietor or authorised signatory, as applicable",
      "Business constitution proof, where applicable",
      "Principal place of business address proof",
      "Rent or lease agreement and owner consent/supporting proof, where applicable",
      "Bank account details or supporting proof when required",
      "Photograph and authorised signatory details, as applicable"
    ],
    processFlow: [
      { title: "Check eligibility and registration type", description: "Review the business activity, turnover, state and registration requirement." },
      { title: "Prepare the documents", description: "Check PAN, contact details, business address proof and entity documents." },
      { title: "Submit and track the application", description: "Prepare the portal application and assist with clarification or verification steps if requested." }
    ],
    pricingInfo: "Contact FileFast for the current professional fee and scope. Government fees, if applicable, and any separate statutory or third-party charges will be explained before work begins.",
    faqs: [
      { question: "What documents are required for GST registration?", answer: "Common documents include PAN, identity and contact details, business address proof, entity documents where applicable, and authorised signatory information. The exact list depends on the business type and premises." },
      { question: "What address proof is accepted for GST registration?", answer: "The appropriate proof depends on whether the premises are owned, rented, leased or used with consent. Keep the relevant ownership or occupancy document and supporting utility or property records available for review." },
      { question: "How long does GST registration take?", answer: "There is no guaranteed approval time. Processing depends on complete and consistent information, portal checks, verification and whether the department requests clarification." },
      { question: "Can an online seller apply for GST registration?", answer: "Some e-commerce and interstate business activities can trigger specific registration requirements. The correct position depends on the sales model, goods or services and applicable GST rules." },
      { question: "What documents are required for GST registration for a proprietorship?", answer: "Prepare the proprietor's PAN and identity/contact details, photograph as required, principal place of business proof, and any other fields requested by the current GST Portal checklist. A proprietorship does not use a partnership deed or company incorporation certificate." },
      { question: "What documents are required for a partnership firm?", answer: "Prepare the firm PAN, partnership deed, relevant partner and authorised signatory details, photographs and premises proof. The partnership deed is the constitution proof identified in CBIC Instruction No. 03/2025-GST." },
      { question: "What documents are required for an LLP or private limited company?", answer: "Prepare the entity PAN and incorporation/registration evidence, relevant LLP or company records, stakeholder details, authorised signatory appointment or resolution where applicable, photographs and premises proof. Check the portal's current upload fields for the entity type." },
      { question: "Can I use my parent's or spouse's property address?", answer: "A property owned by a relative is not automatically the applicant's own premises. The consent route may require a genuine consent letter, the owner's identity proof and an ownership-support document. The actual arrangement must be declared accurately." },
      { question: "Is a rent agreement compulsory for GST registration?", answer: "The evidence depends on the actual occupancy arrangement. For rented premises, a rent or lease agreement with ownership-support evidence is generally relevant. CBIC Instruction No. 03/2025-GST also describes specific evidence for certain cases where an agreement is unavailable. Review the instruction and current portal requirements." },
      { question: "Is Udyam or MSME registration mandatory for GST registration?", answer: "Udyam/MSME registration is not a substitute for the required proof of constitution or premises. CBIC Instruction No. 03/2025-GST says such certificates should not be sought as additional proof of constitution from a partnership applicant." },
      { question: "Where can I find a complete GST registration document checklist?", answer: "Review the GST Portal's document checklist and the applicant-specific fields in Form GST REG-01. FileFast also provides guides for the general checklist, address proof and constitution-specific documents." }
    ],
    relatedServiceSlugs: ["gstr-1-filing", "gstr-3b-filing"],
    metaTitle: "GST Registration Documents & Address Proof | Chennai & India",
    metaDescription: "GST registration support for proprietors, partnerships, LLPs and companies. Review PAN, constitution, authorised signatory and address-proof documents with FileFast.",
    seoKeywords: "GST registration documents required, GST registration address proof, GST documents proprietorship, partnership GST registration documents, LLP GST registration, company GST registration, GST registration Chennai"
  }),
  baseService({
    name: "GSTR-1 Filing",
    slug: "gstr-1-filing",
    category: "GST Services",
    sortOrder: 2,
    shortDescription: "GSTR-1 sales return preparation and filing for monthly and QRMP taxpayers.",
    fullDescription: "GSTR-1 reports outward supplies such as B2B and B2C sales, exports, credit notes and applicable amendments. FileFast helps organise sales data, review invoice classifications and prepare the return for the applicable monthly or quarterly filing period. Final entries depend on your records and GST portal validations.",
    benefits: [
      "Organise B2B, B2C and export sales data",
      "Review credit notes, debit notes and amendments",
      "Prepare applicable HSN and e-commerce reporting",
      "Reduce avoidable errors before submission"
    ],
    eligibility: ["Registered taxpayers required to report outward supplies, subject to the applicable return scheme and exemptions"],
    requiredDocuments: [
      "GSTIN and return period",
      "Sales register and tax invoices",
      "Credit notes, debit notes and amendment details",
      "HSN summary and applicable e-invoice data",
      "E-commerce marketplace reports, where applicable",
      "Previous GSTR-1 and reconciliation notes"
    ],
    processFlow: [
      { title: "Collect sales records", description: "Gather invoices, credit/debit notes and marketplace or export reports." },
      { title: "Reconcile and prepare", description: "Review customer GSTINs, tax rates, invoice values and applicable reporting tables." },
      { title: "Review and file", description: "Confirm the prepared summary with you before submission and share the acknowledgement." }
    ],
    pricingInfo: "Nil GSTR-1 filing starts at ₹199. Returns with transactions generally start at ₹499; the final fee depends on invoice volume, complexity and the filing period. Confirm the fee before work begins.",
    faqs: [
      { question: "What documents are required for GSTR-1 filing?", answer: "Usually the sales register, tax invoices, credit/debit notes, export and e-commerce reports where applicable, HSN summary and previous return details are needed." },
      { question: "What is the GSTR-1 due date?", answer: "Monthly filers generally have a due date on the 11th of the following month, while QRMP quarterly filers generally have a quarterly due date on the 13th. Extensions and special cases can apply, so check the current GST portal due date for your period." },
      { question: "Can GSTR-1 be filed with no sales?", answer: "A Nil return may be appropriate when there are no reportable outward supplies or other entries for the period. Check the full facts, including credit notes, amendments and other reportable transactions, before filing Nil." }
    ],
    relatedServiceSlugs: ["gst-registration", "gstr-3b-filing"],
    metaTitle: "GSTR-1 Filing Services for GST Returns",
    metaDescription: "Get GSTR-1 filing support for monthly or QRMP returns. Organise sales invoices, credit notes, HSN and marketplace data with FileFast Global.",
    seoKeywords: "GSTR-1 filing, GSTR-1 return filing, GST sales return, GSTR-1 documents required"
  }),
  baseService({
    name: "GSTR-3B Filing",
    slug: "gstr-3b-filing",
    category: "GST Services",
    sortOrder: 3,
    shortDescription: "GST liability, eligible input tax credit and GSTR-3B return filing support.",
    fullDescription: "GSTR-3B is the summary return used by applicable taxpayers to report GST liability, eligible input tax credit and the resulting payment or other adjustments. FileFast helps reconcile sales summaries, purchase records and GSTR-2B before preparing the return. Tax liability and credit claims must be checked against the underlying documents and current rules.",
    benefits: [
      "Review output tax liability and tax-period figures",
      "Reconcile purchase records with GSTR-2B",
      "Review eligible input tax credit before reporting",
      "Prepare return figures and payment summary for review"
    ],
    eligibility: ["GST-registered taxpayers required to file GSTR-3B for the relevant tax period, subject to applicable rules"],
    requiredDocuments: [
      "GSTIN and return period",
      "Sales register and output tax summary",
      "Purchase register and expense invoices relevant to ITC",
      "GSTR-2B and previous GSTR-3B",
      "Credit/debit notes and adjustment details",
      "GST portal liability, cash ledger and credit ledger details"
    ],
    processFlow: [
      { title: "Collect sales and purchase data", description: "Gather sales, purchase, credit-note and portal reconciliation reports." },
      { title: "Reconcile liability and ITC", description: "Check output tax and review input tax credit eligibility against available records." },
      { title: "Confirm figures and file", description: "Review the liability and payment summary with you before filing." }
    ],
    pricingInfo: "Nil GST return filing starts at ₹199. Returns with transactions generally start at ₹499; the final fee depends on transaction volume, reconciliation requirements and the filing period. Confirm the fee before work begins.",
    faqs: [
      { question: "What documents are needed for GSTR-3B?", answer: "Common records include the sales and purchase registers, GSTR-2B, relevant invoices and credit notes, the previous GSTR-3B, and GST portal liability and ledger details." },
      { question: "Can I claim all ITC shown in GSTR-2B?", answer: "No. GSTR-2B is an important reconciliation source, but eligibility, restrictions, business use and other applicable conditions still need to be checked before claiming credit." },
      { question: "Can GSTR-3B be filed as Nil?", answer: "Only use a Nil return when the facts and portal rules support it. Check output liability, inward supplies, ITC, adjustments and any other reportable amounts for the period first." }
    ],
    relatedServiceSlugs: ["gst-registration", "gstr-1-filing"],
    metaTitle: "GSTR-3B Filing & GST Return Support",
    metaDescription: "Get GSTR-3B filing support with GST liability review, GSTR-2B reconciliation and eligible input tax credit checks from FileFast Global.",
    seoKeywords: "GSTR-3B filing, GST return filing, GSTR-3B documents required, GST ITC reconciliation"
  }),
  baseService({
    name: "ITR Filing",
    slug: "itr-filing",
    category: "Income Tax Services",
    isFeatured: true,
    sortOrder: 4,
    shortDescription: "Online income-tax return filing support for salaried individuals, freelancers and eligible businesses.",
    fullDescription: "The correct income-tax return depends on your taxpayer category, income sources and applicable filing rules. FileFast helps organise income information, review tax statements and supporting documents, identify the relevant return preparation route and guide you through filing and verification. Complex business, capital-gains or international-income cases may need additional review.",
    benefits: [
      "Organise income and tax deduction records",
      "Review AIS, TIS and Form 26AS information",
      "Identify documents relevant to deductions and tax credits",
      "Keep the filed return and acknowledgement for your records"
    ],
    eligibility: ["Individuals and eligible taxpayers who need assistance preparing and filing an income-tax return"],
    requiredDocuments: [
      "PAN and Aadhaar details, as applicable",
      "Form 16 and salary details, where applicable",
      "Annual Information Statement (AIS), TIS and Form 26AS",
      "Bank interest and other income statements",
      "Capital gains, securities or property transaction statements, if applicable",
      "Proofs for eligible deductions and tax-saving claims",
      "Business or professional income records, where applicable"
    ],
    processFlow: [
      { title: "Understand your income sources", description: "Identify salary, interest, capital gains, business or other income." },
      { title: "Review documents and tax details", description: "Compare your records with AIS, TIS, Form 26AS and supporting statements." },
      { title: "Prepare, review and file", description: "Confirm the return details, complete filing and follow the applicable verification steps." }
    ],
    pricingInfo: "The professional fee depends on your income sources, return type and complexity. FileFast will confirm the scope and fee before starting.",
    faqs: [
      { question: "What documents are required for ITR filing?", answer: "The list depends on your income sources. Common records include PAN, Form 16 where applicable, AIS, TIS, Form 26AS, bank interest statements, capital-gains statements and proofs for eligible deductions." },
      { question: "Which ITR form should I use?", answer: "The appropriate form depends on your taxpayer status and income sources, including business or professional income, capital gains and other conditions. Review the current income-tax department instructions before selecting a form." },
      { question: "Do I need to verify my ITR after filing?", answer: "Yes, where verification is required, complete it within the applicable deadline and keep the acknowledgement for your records." }
    ],
    relatedServiceSlugs: ["tds-return-filing"],
    metaTitle: "Income Tax Return Filing in Chennai & India",
    metaDescription: "Get income-tax return filing support in Chennai and across India. Organise Form 16, AIS, Form 26AS, interest and deduction documents with FileFast Global.",
    seoKeywords: "ITR filing Chennai, income tax return filing, documents required for ITR filing, online ITR filing help"
  }),
  baseService({ name: "MSME Registration", slug: "msme-registration", category: "Business Registration", isFeatured: true, sortOrder: 5,
    shortDescription: "Udyam (MSME) registration document support for eligible micro, small and medium businesses in India.",
    fullDescription: "Udyam Registration is the Government of India's online recognition process for eligible micro, small and medium enterprises. The appropriate classification depends on the applicable investment and turnover criteria and information linked to the enterprise. FileFast helps applicants organise Aadhaar-linked details, PAN, business activity, bank and enterprise information, review application inputs and coordinate the registration workflow. Eligibility and final classification are determined under current MSME rules and portal validation.",
    benefits: ["Access relevant MSME schemes", "Support for business finance", "Recognition for your enterprise"], relatedServiceSlugs: ["gem-registration"],
    faqs: [
      { question: "Who can apply for Udyam Registration?", answer: "Eligible micro, small and medium enterprises may apply subject to current MSME classification and portal requirements." },
      { question: "Is Udyam the same as GST registration?", answer: "No. Udyam is MSME recognition; GST registration is a separate indirect-tax registration." },
      { question: "What information is generally needed?", answer: "Prepare Aadhaar-linked applicant details, PAN, business activity, address, bank and enterprise information. The live Udyam portal determines the required fields." },
      { question: "Does Udyam registration have a government fee?", answer: "The official Udyam portal provides registration without a government registration fee. Distinguish optional professional assistance fees from government charges." }
    ],
    metaTitle: "Udyam Registration for MSME Businesses in India | FileFast",
    metaDescription: "Get Udyam registration assistance for eligible MSMEs. Organise Aadhaar, PAN and business details with FileFast Global.",
    seoKeywords: "Udyam registration, MSME registration online, MSME certificate, Udyam documents, MSME registration Chennai"
  }),
  baseService({ name: "FSSAI Registration", slug: "fssai-registration", category: "Licenses", isFeatured: true, sortOrder: 6,
    shortDescription: "FSSAI registration and food-licence application support for eligible restaurants, cloud kitchens, retailers and food businesses.",
    fullDescription: "Food businesses in India must review the applicable FSSAI registration or licensing category for their actual activity, premises and scale. Restaurants, cloud kitchens, manufacturers, retailers, caterers and storage operators may have different application requirements. FileFast helps identify the relevant kind of business, organise applicant and premises records, prepare the document checklist and coordinate the FoSCoS application workflow. The correct category and approval depend on current FSSAI eligibility rules and authority review.",
    benefits: ["Meet food-safety registration requirements", "Build customer confidence", "Guidance on the right licence category"], relatedServiceSlugs: ["gst-registration"],
    faqs: [
      { question: "Who needs FSSAI registration or a licence?", answer: "Food business operators generally need the applicable FSSAI registration or licence. The category depends on activity, capacity, premises and current FoSCoS criteria." },
      { question: "Can a cloud kitchen apply?", answer: "A cloud kitchen is a food business activity and should check the appropriate FoSCoS category for its operations and premises." },
      { question: "What documents are usually needed?", answer: "Prepare applicant identity and entity details, premises address evidence, business activity and category information, plus records shown in the current FoSCoS checklist." },
      { question: "Does FSSAI replace a trade licence or GST registration?", answer: "No. Food-safety licensing, local permissions and GST are separate requirements and must be reviewed individually." }
    ],
    metaTitle: "FSSAI Food Licence & Registration Assistance | FileFast",
    metaDescription: "Prepare FSSAI registration or licence applications with activity, premises and document checks for eligible food businesses.",
    seoKeywords: "FSSAI registration, FSSAI licence, food business registration India, FoSCoS application, FSSAI documents, FSSAI Chennai"
  }),
  baseService({ name: "TDS Return Filing", slug: "tds-return-filing", category: "Compliance Services", sortOrder: 7,
    shortDescription: "TDS/TCS compliance, return preparation and correction support for businesses and employers.",
    fullDescription: "Tax deducted at source (TDS) returns report applicable deductions, deductee details, challan references and tax payments for the relevant quarter. FileFast helps deductors organise payroll or vendor-payment data, map applicable return information, review PAN and challan details, reconcile deposited tax with the statement and prepare the filing workflow for the relevant form. The correct form, deduction section, rate, due date and correction route depend on the payment type, deductor and tax period.",
    benefits: ["Timely compliance", "Clear deduction reporting", "Support with filing acknowledgements"], relatedServiceSlugs: ["itr-filing"],
    metaTitle: "TDS Return Filing & Quarterly Compliance Support | FileFast",
    metaDescription: "Prepare quarterly TDS returns with challan, PAN, deductee and payment reconciliation support for Indian deductors.",
    seoKeywords: "TDS return filing, quarterly TDS return, Form 24Q, Form 26Q, Form 27Q, TDS challan reconciliation"
  }),
  baseService({ name: "Import Export Code (IEC) Registration", slug: "iec-registration", category: "Licenses", sortOrder: 8,
    shortDescription: "DGFT Importer Exporter Code application support for eligible businesses planning imports or exports.",
    fullDescription: "The Importer Exporter Code (IEC) is issued through the Directorate General of Foreign Trade (DGFT) and is generally required for specified import and export activities, subject to applicable exemptions and rules. FileFast helps businesses organise PAN-linked entity details, address and bank information, authorised-person records and application inputs before coordinating the DGFT portal process. Applicants should verify their activity, existing IEC status and current DGFT requirements before applying or updating details.",
    benefits: ["Begin international trade formalities", "Guidance on documentation", "Online application support"], relatedServiceSlugs: ["gst-registration"],
    metaTitle: "Import Export Code (IEC) Registration Assistance | FileFast",
    metaDescription: "Prepare an IEC application with business, PAN, bank and address checks for eligible Indian importers and exporters.",
    seoKeywords: "IEC registration, Import Export Code, apply IEC online, DGFT IEC application, IEC documents, importer exporter code"
  }),
  baseService({ name: "GeM Registration", slug: "gem-registration", category: "Digital Business Services", sortOrder: 9,
    shortDescription: "Government e-Marketplace seller onboarding assistance for eligible manufacturers, service providers and business sellers.",
    fullDescription: "The Government e-Marketplace (GeM) is an online public procurement platform used by government buyers and registered sellers. Seller onboarding requires accurate entity, tax, bank, authorised-user and product or service information. FileFast helps businesses organise registration inputs, review profile consistency and prepare catalogue or service details for the onboarding workflow. Seller eligibility, category access, certifications, bid participation and order awards remain subject to GeM rules and buyer requirements.",
    benefits: ["Reach government buyers", "Assistance with seller registration", "Guidance through the onboarding process"], relatedServiceSlugs: ["msme-registration"],
    metaTitle: "GeM Seller Registration & Government Marketplace Support | FileFast",
    metaDescription: "Prepare a GeM seller profile with entity, PAN, bank and product or service details for eligible Indian businesses.",
    seoKeywords: "GeM seller registration, Government e Marketplace, GeM vendor registration, GeM documents, government seller"
  }),

  baseService({
    name: "UK VAT Registration & Returns Support",
    slug: "uk-vat-compliance",
    category: "Global Tax & VAT",
    sortOrder: 20,
    shortDescription: "UK VAT registration readiness, return preparation support and compliance coordination for businesses selling into the United Kingdom.",
    fullDescription: "UK VAT obligations depend on the business establishment, goods and services supplied, where goods are located, sales channels and customer type. FileFast Global helps organise transaction records, assess the questions to review, prepare a document pack and coordinate with an appropriately qualified UK VAT professional where registration, advice or filing requires local expertise. We do not promise that every business must register or that a particular threshold applies to every case.",
    benefits: ["Organise UK sales and marketplace records", "Prepare information for a VAT registration assessment", "Support VAT return data preparation and reconciliations", "Coordinate specialist review for UK-specific questions"],
    eligibility: ["Indian and international businesses selling goods or services connected with the UK", "E-commerce sellers who need to assess UK VAT obligations", "Businesses seeking help organising VAT records before speaking with a UK specialist"],
    requiredDocuments: ["Business incorporation and ownership details", "UK and overseas VAT numbers, if already registered", "Sales invoices and credit notes", "Marketplace statements and payment reports", "Goods location, import and fulfilment information", "Customer location and transaction summaries", "Prior VAT returns and HMRC correspondence, if applicable"],
    processFlow: [
      { title: "Map the business activity", description: "Identify establishment, customer locations, goods movement, marketplace use and current registrations." },
      { title: "Prepare the records", description: "Organise invoices, sales summaries, marketplace reports and import or fulfilment records." },
      { title: "Coordinate local review", description: "Confirm the appropriate registration or filing route with a qualified UK professional where required." }
    ],
    pricingInfo: "Fees depend on the country-specific scope, transaction volume and whether local professional representation or filing is required. Request a case-specific quote before work begins; government or adviser fees may be separate.",
    faqs: [
      { question: "Does a UK VAT threshold automatically apply to an Indian seller?", answer: "Do not assume the UK domestic registration threshold protects an overseas seller. A non-established business making taxable UK supplies may have to register from the first taxable sale. The treatment depends on the supply, where goods are located and whether a marketplace is involved. Check the current HMRC rules for your exact model." },
      { question: "What changes if I sell through a UK marketplace?", answer: "Marketplace rules can make the platform responsible for VAT on certain transactions, especially where goods are in the UK at the point of sale. Direct sales, business-customer sales and other transactions may have a different treatment. Keep marketplace and direct-sale records separate." },
      { question: "What is the difference between UK VAT registration and a UK company?", answer: "VAT registration is a tax registration based on taxable activities. Incorporating a UK company is a separate legal and corporate decision. One does not automatically require or create the other." },
      { question: "What should an Indian seller prepare for a UK VAT review?", answer: "Prepare the legal entity and ownership details, order-level sales, customer locations, stock and fulfilment locations, import records, marketplace statements, direct-sale invoices, refunds and existing VAT registrations." }
    ],
    relatedServiceSlugs: ["eu-vat-oss-ioss", "us-tax-sales-tax"],
    metaTitle: "UK VAT Registration & Returns Support",
    metaDescription: "UK VAT registration and return support for cross-border businesses. Prepare sales records and coordinate country-specific specialist review with FileFast Global.",
    seoKeywords: "UK VAT registration support, UK VAT returns, UK VAT for overseas sellers, UK e-commerce VAT compliance"
  }),
  baseService({
    name: "EU VAT, OSS & IOSS Compliance Support",
    slug: "eu-vat-oss-ioss",
    category: "Global Tax & VAT",
    sortOrder: 21,
    shortDescription: "EU VAT readiness and OSS/IOSS workflow coordination for cross-border and e-commerce sellers.",
    fullDescription: "European Union VAT treatment can vary by the seller's establishment, goods location, customer type, sales channel and route used to deliver goods. OSS and IOSS are specific schemes with eligibility and process requirements; they are not interchangeable with a general VAT registration. FileFast Global helps map the sales model, organise records and coordinate review with an appropriate EU-country tax professional where local advice, registration or filing is required.",
    benefits: ["Map cross-border sales and fulfilment flows", "Organise marketplace and order-level records", "Prepare information for OSS/IOSS eligibility review", "Coordinate country-specific VAT registration and reporting questions"],
    eligibility: ["Businesses selling to EU customers across borders", "Online sellers using marketplaces or fulfilment centres", "Businesses assessing whether an OSS or IOSS scheme may be relevant"],
    requiredDocuments: ["Business and ownership details", "Countries where goods are stored or dispatched", "Order-level sales and refund reports", "Customer country and VAT ID data where applicable", "Marketplace and payment processor statements", "Import and customs records where applicable", "Existing EU VAT registrations and prior returns"],
    processFlow: [
      { title: "Map the EU sales model", description: "Review where goods start and end, the customer type, sales channel and business establishment." },
      { title: "Prepare transaction evidence", description: "Organise country-level sales, refunds, marketplace reports and import records." },
      { title: "Confirm the right scheme", description: "Coordinate eligibility and registration questions with an appropriate local professional before filing." }
    ],
    pricingInfo: "Pricing depends on the number of countries, registrations, transaction volume, reporting frequency and local adviser involvement. Request a tailored quote after the business model is reviewed.",
    faqs: [
      { question: "Can a non-EU business use the OSS non-Union scheme?", answer: "The non-Union scheme is generally for taxable persons not established in the EU who supply qualifying services to non-taxable customers in the EU. It is not a universal scheme for every sale of goods. The Union and import schemes cover different transaction types." },
      { question: "When is IOSS relevant to an overseas seller?", answer: "IOSS is designed for qualifying distance sales of imported goods to EU consumers. The scheme and intermediary requirements depend on the seller's establishment and transaction flow. Check current EU guidance before choosing a registration route." },
      { question: "Does one OSS registration remove all EU VAT registrations?", answer: "No. OSS can simplify reporting for covered supplies, but it does not remove every local VAT registration obligation, such as obligations that may arise from holding stock or making other domestic transactions in a Member State." },
      { question: "Is the EU IOSS low-value consignment rule changing?", answer: "The EU has announced a future change to remove the EUR 150 IOSS threshold, with the new rules planned to apply from 1 July 2028 when the relevant customs data hub is operational. This is a future change, not the rule to apply automatically to transactions in 2026. Recheck official EU guidance before launch." },
      { question: "What records should an Indian e-commerce seller prepare?", answer: "Prepare order-level sales and refunds, customer country, dispatch and destination details, goods location, import and customs data, marketplace statements, payment processor reports and existing EU VAT registrations." }
    ],
    relatedServiceSlugs: ["uk-vat-compliance", "uae-vat-compliance"],
    metaTitle: "EU VAT, OSS & IOSS Compliance Support",
    metaDescription: "Prepare for EU VAT, OSS and IOSS compliance with sales-record checks and cross-border e-commerce support coordinated by FileFast Global and local specialists.",
    seoKeywords: "EU VAT compliance, OSS registration support, IOSS support, EU VAT for e-commerce sellers, cross-border VAT"
  }),
  baseService({
    name: "UAE VAT Registration & Returns Support",
    slug: "uae-vat-compliance",
    category: "Global Tax & VAT",
    sortOrder: 22,
    shortDescription: "UAE VAT registration readiness, records preparation and return coordination for eligible businesses.",
    fullDescription: "UAE VAT obligations depend on the business, taxable supplies, turnover, place of establishment and applicable Federal Tax Authority rules. FileFast Global helps organise sales and purchase records, identify information needed for an assessment and coordinate with an appropriately qualified UAE tax professional where local advice, registration or filing is required. Registration thresholds and deadlines should be confirmed against current rules and the facts of the business.",
    benefits: ["Organise sales, purchase and expense records", "Prepare information for a UAE VAT registration assessment", "Support return-data reconciliation", "Coordinate UAE-specific professional review where needed"],
    eligibility: ["Businesses operating in or supplying into the UAE", "E-commerce sellers reviewing UAE VAT exposure", "Businesses seeking a clear records checklist before local tax review"],
    requiredDocuments: ["Trade licence and entity documents", "Ownership and authorised signatory details", "Sales and purchase invoices", "Revenue summaries and bank records", "Import/export and customs documents, where applicable", "Existing TRN and prior VAT returns, if registered", "Business activity and customer/supplier details"],
    processFlow: [
      { title: "Review business facts", description: "Identify entity status, business activities, supplies and relevant turnover information." },
      { title: "Prepare documents and figures", description: "Organise invoices, sales summaries, purchases and import/export records." },
      { title: "Coordinate registration or filing", description: "Confirm the applicable route and any local adviser involvement before submission." }
    ],
    pricingInfo: "Fees depend on registration or return scope, record volume and local professional involvement. Request a tailored quote; any government charges or third-party adviser fees will be clarified separately.",
    faqs: [
      { question: "What is the UAE VAT mandatory registration threshold for a UAE-resident business?", answer: "The Federal Tax Authority states a mandatory threshold of AED 375,000 based on taxable supplies and imports over the previous 12 months or expected in the next 30 days. A voluntary threshold of AED 187,500 may apply to eligible resident businesses." },
      { question: "Does the AED 375,000 threshold apply to a non-resident business?", answer: "The FTA states that a non-resident business making taxable supplies in the UAE may have to register regardless of value where no other person is responsible for accounting for the VAT. Do not apply the resident threshold to an overseas business without reviewing its facts." },
      { question: "Can an Indian company register for UAE VAT without setting up a UAE company?", answer: "A foreign business may have UAE VAT obligations depending on the taxable supplies and whether another party accounts for the tax. VAT registration and forming a UAE legal entity are separate questions; obtain a fact-specific review." },
      { question: "What documents should I prepare for a UAE VAT assessment?", answer: "Prepare incorporation and ownership records, trade licence where applicable, authorised signatory details, sales and purchase invoices, contracts, import/export records, revenue summaries, bank records and any existing TRN or FTA correspondence." }
    ],
    relatedServiceSlugs: ["uk-vat-compliance", "eu-vat-oss-ioss"],
    metaTitle: "UAE VAT Registration & Returns Support",
    metaDescription: "Get UAE VAT registration and return coordination support. Organise business records and prepare for country-specific tax review with FileFast Global.",
    seoKeywords: "UAE VAT registration support, UAE VAT returns, UAE VAT compliance, VAT for overseas businesses UAE"
  }),
  baseService({
    name: "US Tax & Sales Tax Compliance Coordination",
    slug: "us-tax-sales-tax",
    category: "Global Tax & VAT",
    sortOrder: 23,
    shortDescription: "US tax and state sales-tax readiness support for international businesses and online sellers.",
    fullDescription: "The United States has federal, state and local tax rules, and sales-tax obligations can vary by state, nexus, product or service, marketplace activity and business structure. FileFast Global helps businesses organise transaction and entity information, map questions for review and coordinate with an appropriately qualified US tax professional where advice, registration or filing requires local expertise. This service is not a substitute for individual US tax advice.",
    benefits: ["Organise US marketplace and direct-sales records", "Prepare information for state sales-tax nexus review", "Collect entity and transaction data for adviser review", "Coordinate federal and state filing questions with local specialists"],
    eligibility: ["Non-US businesses selling to US customers", "E-commerce sellers using marketplaces or direct-to-consumer channels", "Founders assessing US business and tax compliance requirements"],
    requiredDocuments: ["Entity formation and ownership records", "US and non-US tax identification numbers, if any", "Sales by state and sales channel", "Marketplace facilitator reports and settlement statements", "Product/service descriptions and refund data", "Inventory or fulfilment locations", "Prior federal/state returns and tax notices, if applicable"],
    processFlow: [
      { title: "Map the US activity", description: "Review entity structure, sales channels, states served, inventory and marketplace involvement." },
      { title: "Organise state-level records", description: "Prepare sales, refunds, marketplace collections and other relevant transaction information." },
      { title: "Coordinate specialist assessment", description: "Refer federal, state and local tax questions for appropriate US professional review before any filing." }
    ],
    pricingInfo: "Pricing depends on entity structure, number of states, return types, transaction volume and the local professional scope. Request a tailored quote after an initial review; government and third-party fees may be separate.",
    faqs: [
      { question: "Is there one US sales-tax registration for all states?", answer: "No. Sales tax is administered at state and sometimes local level. Registration, economic nexus thresholds, taxable products and filing frequency vary by jurisdiction. A state-by-state review is needed." },
      { question: "What is economic nexus?", answer: "Economic nexus is a connection created by a seller's level of sales or transactions into a state, under that state's rules. Thresholds and measurement periods differ, so assess each state separately." },
      { question: "If a marketplace collects sales tax, do I have no other obligations?", answer: "Not necessarily. Marketplace facilitator rules may shift collection and remittance for covered transactions, but a seller may still have registration, reporting, income-tax or other obligations. Reconcile marketplace sales with direct sales and state notices." },
      { question: "What records should an Indian seller prepare for a US sales-tax review?", answer: "Prepare sales by state, product descriptions, order and refund data, marketplace facilitator reports, direct website sales, inventory and fulfilment locations, prior registrations, returns and state notices." }
    ],
    relatedServiceSlugs: ["uk-vat-compliance", "eu-vat-oss-ioss"],
    metaTitle: "US Tax & Sales Tax Compliance Support",
    metaDescription: "Prepare for US tax and sales-tax obligations with record organisation and e-commerce compliance coordination through FileFast Global and local specialists.",
    seoKeywords: "US sales tax support, sales tax for international sellers, US tax compliance coordination, e-commerce sales tax"
  })
,
  baseService({
  name: "Company Registration",
  slug: "company-registration",
  category: "Business Registration",
  sortOrder: 10,
  isFeatured: true,
  shortDescription: "Company and LLP registration guidance for founders and small businesses in India.",
  fullDescription: "Company registration in India starts with choosing a structure that fits the founders, ownership plan, funding needs and ongoing compliance capacity. FileFast Global helps founders prepare the information and documents needed for a company or LLP registration workflow and understand the next steps after incorporation. The appropriate route, forms and approvals depend on the entity type and current requirements of the Ministry of Corporate Affairs and other relevant authorities.\\n\\nOur support can include an initial requirements discussion, a document checklist, coordination of the application workflow and a practical overview of post-registration tasks such as PAN/TAN, bank-account preparation, accounting setup and recurring compliance. Professional and government charges are explained separately before work begins. Processing depends on complete information and authority review; approval dates cannot be guaranteed.",
  benefits: [
    "Compare common business structures before applying",
    "Prepare founder, director and registered-office information",
    "Coordinate registration documents and application steps",
    "Understand post-incorporation compliance tasks"
  ],
  eligibility: [
    "Founders planning a private limited company or LLP",
    "Small businesses formalising an existing operation",
    "Entrepreneurs needing a registration checklist"
  ],
  requiredDocuments: [
    "PAN and identity proof of proposed directors or partners",
    "Address proof and contact details",
    "Proposed business name and activity",
    "Registered-office proof and owner consent where applicable",
    "Ownership and capital/partner details"
  ],
  processFlow: [
    {
      title: "Choose the structure",
      description: "Discuss ownership, activity and compliance needs."
    },
    {
      title: "Prepare documents",
      description: "Compile identity, address, office and business details."
    },
    {
      title: "Coordinate filing",
      description: "Prepare the agreed application workflow and respond to document clarifications."
    },
    {
      title: "Plan next steps",
      description: "Review banking, accounting, tax registrations and recurring compliance."
    }
  ],
  pricingInfo: "Professional fees depend on entity type and scope. Government fees, stamp duty, digital signatures and third-party charges may be separate; these should be identified before starting.",
  faqs: [
    {
      question: "Should I register a private limited company or an LLP?",
      answer: "The right structure depends on ownership, fundraising plans, liability, tax and ongoing compliance. Discuss your business model before choosing."
    },
    {
      question: "What documents are commonly required?",
      answer: "Founder identity and address proof, proposed name and activity, contact details and registered-office documents are common starting points."
    },
    {
      question: "How long does company registration take?",
      answer: "Timing depends on document accuracy, application checks and government processing. A fixed approval date cannot be guaranteed."
    },
    {
      question: "Are government charges included in the professional fee?",
      answer: "Not necessarily. Government fees, stamp duty, digital signature and third-party charges should be identified separately."
    },
    {
      question: "What happens after incorporation?",
      answer: "You may need banking, accounting, tax registrations and ongoing statutory filings based on your entity and activities."
    }
  ],
  relatedServiceSlugs: [
    "gst-registration",
    "msme-registration",
    "tds-return-filing"
  ],
  metaTitle: "Company Registration in India | FileFast Global",
  metaDescription: "Plan company or LLP registration in India with a clear document checklist, application guidance and post-incorporation compliance support from FileFast Global.",
  seoKeywords: "company registration India, private limited company registration, LLP registration India, company registration Chennai, startup registration"
}),
  baseService({
  name: "Tax & Compliance Services",
  slug: "compliance-services",
  category: "Compliance Services",
  sortOrder: 11,
  isFeatured: true,
  shortDescription: "Recurring GST, income-tax, TDS and business compliance support for SMEs and growing teams.",
  fullDescription: "Keeping up with tax and business compliance can be difficult when invoices, purchase records, payroll information and filing deadlines are managed across different systems. FileFast Global helps small businesses organise recurring compliance work, prepare filing information and identify missing records before deadlines.\\n\\nDepending on the engagement, support may cover GST returns, TDS return preparation, income-tax return coordination, accounting records and reconciliation, and business registration or licence requirements. We start by understanding the legal entity, registrations, transaction volume, filing frequency and current backlog. We then agree a practical scope, document checklist and communication process.\\n\\nObligations differ by business type and activity, so not every service is required for every business. We confirm the applicable work and professional fee before starting and flag cases that need specialist review.",
  benefits: [
    "Map recurring filing responsibilities and deadlines",
    "Organise documents before each reporting period",
    "Coordinate GST, TDS and income-tax tasks",
    "Identify reconciliation gaps and missing information early"
  ],
  eligibility: [
    "SMEs needing recurring filing support",
    "Founders who want a compliance calendar",
    "Businesses with multiple registrations or pending returns"
  ],
  requiredDocuments: [
    "Business PAN and relevant GSTINs",
    "Sales and purchase registers",
    "Previous returns and filing acknowledgements",
    "Bank statements and accounting summaries",
    "TDS deduction and challan records where applicable",
    "Notices or portal communications requiring attention"
  ],
  processFlow: [
    {
      title: "Scope requirements",
      description: "Review entity type, registrations, filing periods and pending tasks."
    },
    {
      title: "Build the checklist",
      description: "Agree documents, owners and cut-off dates."
    },
    {
      title: "Prepare and reconcile",
      description: "Review records and identify missing data or mismatches."
    },
    {
      title: "File and track",
      description: "Complete agreed work and share acknowledgements or next steps."
    }
  ],
  pricingInfo: "Fees depend on registrations, return types, transaction volume and backlog. Request a monthly or per-filing quote with statutory charges clearly separated.",
  faqs: [
    {
      question: "What is included in compliance services?",
      answer: "The scope can include GST returns, TDS returns, ITR support, accounting and registration tasks. We confirm what your business needs before engagement."
    },
    {
      question: "Can you help with overdue returns?",
      answer: "We can review pending periods, records and portal status, then confirm the scope. Late fees and interest depend on the facts and applicable rules."
    },
    {
      question: "How should I send documents?",
      answer: "We provide a checklist and agree a suitable channel. Do not send passwords or OTPs."
    },
    {
      question: "Do you offer monthly support?",
      answer: "Recurring arrangements may be available depending on registrations, transaction volume and work required."
    },
    {
      question: "Can you guarantee no notices or penalties?",
      answer: "No provider can guarantee that. Accurate records and timely filing help manage risk, but outcomes depend on the facts and authority decisions."
    }
  ],
  relatedServiceSlugs: [
    "gstr-1-filing",
    "gstr-3b-filing",
    "itr-filing",
    "tds-return-filing"
  ],
  metaTitle: "Tax & Compliance Services for SMEs | FileFast Global",
  metaDescription: "Organise recurring GST, TDS, ITR and business compliance with document checklists, filing coordination and clear scope from FileFast Global.",
  seoKeywords: "tax compliance services India, GST compliance services, TDS return filing, compliance services for small businesses, outsourced tax compliance"
}),
  baseService({
  name: "Global Expansion Advisory",
  slug: "global-expansion-advisory",
  category: "Global Tax & VAT",
  sortOrder: 12,
  isFeatured: true,
  shortDescription: "Cross-border tax readiness and country-specific compliance coordination for Indian businesses expanding overseas.",
  fullDescription: "Expanding into another country can affect tax registration, indirect tax, invoicing, marketplace reporting, business structure and record-keeping. Requirements depend on where the business is established, where customers are located, whether goods cross borders, where inventory is stored and how sales are made.\\n\\nFileFast Global helps Indian founders prepare by mapping the proposed market, business model and transaction flows. We can organise company and ownership records, expected turnover, sample invoices, marketplace reports and current tax registrations, then coordinate next steps for India-side compliance and international VAT or tax workflows.\\n\\nCountry-specific tax advice, regulated filings or representation may require a qualified local professional. We clarify that boundary before engagement and do not present general information as a substitute for jurisdiction-specific advice.",
  benefits: [
    "Map target markets and cross-border transaction flows",
    "Prepare records for country-specific tax assessment",
    "Coordinate UK, EU, UAE and US tax/VAT workstreams",
    "Connect international planning with India-side compliance"
  ],
  eligibility: [
    "Indian businesses planning to sell goods or services overseas",
    "E-commerce sellers entering new markets",
    "Founders preparing for a local tax-adviser consultation"
  ],
  requiredDocuments: [
    "Company and ownership information",
    "Target countries and planned launch dates",
    "Product or service descriptions",
    "Expected sales, customer types and turnover",
    "Sample invoices, contracts and marketplace reports",
    "Current tax registrations"
  ],
  processFlow: [
    {
      title: "Define the expansion plan",
      description: "Identify target markets, products, sales channels and expected activity."
    },
    {
      title: "Map transaction flows",
      description: "Record customer location, inventory, fulfilment, payments and contracting entity."
    },
    {
      title: "Prepare a document pack",
      description: "Organise evidence for country-specific tax and legal review."
    },
    {
      title: "Coordinate next steps",
      description: "Agree India-side tasks and any local professional support."
    }
  ],
  pricingInfo: "Fees depend on countries involved, entities, transaction complexity and local adviser requirements. Scope and quote are agreed after an initial review.",
  faqs: [
      { question: "Which facts determine overseas tax and VAT obligations?", answer: "Key facts include the contracting entity, customer type and location, product or service, goods location, import route, inventory or fulfilment locations, sales channels and whether a marketplace is involved." },
      { question: "Can FileFast provide tax representation in every country?", answer: "No. FileFast can organise records and coordinate international workflows. Country-specific advice, regulated filings or representation may require an appropriately qualified local professional. The responsible adviser and scope are confirmed before engagement." },
      { question: "Should I form a foreign company before registering for VAT or sales tax?", answer: "Not automatically. Entity formation and indirect-tax registration are separate decisions. The correct sequence depends on the market, operating model, liability, banking, tax and legal considerations." },
      { question: "What should I send for an international compliance assessment?", answer: "Send the Indian entity details, target countries, planned launch date, product or service description, expected turnover, customer types, sample invoices, marketplace reports, fulfilment locations and existing registrations." }
    ],
  relatedServiceSlugs: [
    "uk-vat-compliance",
    "eu-vat-oss-ioss",
    "uae-vat-compliance",
    "us-tax-sales-tax",
    "gst-registration"
  ],
  metaTitle: "Global Expansion & International Tax Support",
  metaDescription: "Prepare for overseas growth with cross-border tax readiness, VAT coordination and a clear document plan for India-based businesses.",
  seoKeywords: "international tax advisory India, cross-border tax compliance, global tax services, overseas expansion tax, international business compliance"
}),
  baseService({
  name: "E-commerce Tax Compliance",
  slug: "ecommerce-tax-compliance",
  category: "Global Tax & VAT",
  sortOrder: 13,
  isFeatured: true,
  shortDescription: "GST and marketplace reconciliation support for online sellers across sales channels.",
  fullDescription: "E-commerce sellers often need to reconcile orders, cancellations, returns, marketplace fees, settlement reports, tax collected at source and GST return figures. Records may arrive in different formats from each platform, so a consistent reconciliation process is important before filing.\\n\\nFileFast Global helps sellers organise marketplace reports, sales registers, credit notes, returns and tax summaries. Depending on the engagement, work can include checking sales classifications, comparing platform settlements with books, preparing data for GSTR-1 and GSTR-3B, and identifying TCS or return adjustments that need to be matched against source records.\\n\\nThe correct treatment depends on the platform, transaction type, seller registrations and current GST rules. We review the available evidence and confirm scope before preparing filing entries. This service is designed for sellers who need a clearer record trail and repeatable month-end workflow.",
  benefits: [
    "Consolidate marketplace sales and settlement reports",
    "Reconcile cancellations, refunds and credit notes",
    "Review TCS and GST reporting data",
    "Prepare a repeatable month-end document workflow"
  ],
  eligibility: [
    "Sellers using marketplaces or direct e-commerce channels",
    "Businesses with multiple platforms or high invoice volumes",
    "Sellers reconciling GST returns with marketplace records"
  ],
  requiredDocuments: [
    "Platform sales and order reports",
    "Settlement and payment statements",
    "Returns, refunds and credit-note reports",
    "GSTIN and tax-period details",
    "TCS statements and portal records",
    "Sales and purchase registers",
    "Previous GSTR-1 and GSTR-3B"
  ],
  processFlow: [
    {
      title: "Collect platform reports",
      description: "Gather sales, settlement, returns and TCS reports."
    },
    {
      title: "Reconcile sales and adjustments",
      description: "Match orders, refunds, credit notes and settlements to records."
    },
    {
      title: "Prepare GST return data",
      description: "Organise reviewed figures for relevant return tables."
    },
    {
      title: "Share the review summary",
      description: "Document assumptions, missing evidence and next filing steps."
    }
  ],
  pricingInfo: "Pricing depends on platforms, order volume, tax periods and reconciliation complexity. Share sample reports for a scope and fee estimate.",
  faqs: [
    {
      question: "Can you help with Amazon, Flipkart and Meesho reports?",
      answer: "We can review supported marketplace reports and agree a workflow based on available files and your reporting needs."
    },
    {
      question: "Why can marketplace sales differ from bank settlements?",
      answer: "Settlements may reflect fees, refunds, reserves, adjustments and timing differences. Reconcile each component to platform reports and accounting records."
    },
    {
      question: "What is TCS in e-commerce GST reconciliation?",
      answer: "TCS is a tax-collection mechanism under applicable GST provisions. Reconcile it with relevant statements and portal records."
    },
    {
      question: "Can I file Nil if the marketplace had no payout?",
      answer: "A lack of payout does not prove there were no reportable transactions. Review orders, invoices, returns and adjustments first."
    },
    {
      question: "What files should I send for a quote?",
      answer: "Share tax period, platform names, approximate order count and sample sales, settlement, returns and TCS reports. Do not include passwords or OTPs."
    }
  ],
  relatedServiceSlugs: [
    "gst-registration",
    "gstr-1-filing",
    "gstr-3b-filing",
    "uk-vat-compliance",
    "eu-vat-oss-ioss"
  ],
  metaTitle: "E-commerce GST & Marketplace Tax Compliance",
  metaDescription: "Reconcile marketplace sales, refunds, settlements and TCS with GST return preparation support for Indian e-commerce sellers.",
  seoKeywords: "GST for e-commerce sellers, e-commerce GST compliance India, Amazon seller GST returns, Flipkart GST filing, Meesho TCS reconciliation"
}),
  baseService({
    name: "Accounting & Bookkeeping Services",
    slug: "accounting-bookkeeping",
    category: "Accounting Services",
    sortOrder: 30,
    shortDescription: "Affordable monthly bookkeeping, ledger maintenance and bank reconciliation for proprietors, freelancers, startups and small businesses.",
    fullDescription: "FileFast Global provides outsourced monthly bookkeeping with a clearly agreed transaction limit and deliverables. Depending on the selected scope, work can include sales, purchase and expense entries; ledger maintenance; bank and payment-gateway reconciliation; receivables and payables tracking; GST purchase-register matching support; and periodic profit and loss or cash-flow summaries. The introductory starter package is designed for low-volume businesses and is limited to up to 50 transactions and one bank account per month. GST/TDS return filing, payroll, inventory, backlog clean-up, statutory audit and certification are not included unless separately agreed. Final scope and fee are confirmed in writing before onboarding.",
    benefits: [
      "Keep sales, purchase and expense records organised",
      "Reconcile bank statements and payment-platform settlements within the agreed scope",
      "Maintain clearer ledgers and supporting schedules",
      "Prepare periodic management summaries where included in the engagement",
      "Make information easier to use for GST, TDS and income-tax compliance"
    ],
    eligibility: [
      "Small businesses and proprietors needing regular bookkeeping support",
      "Startups and service providers that want organised monthly records",
      "Online sellers needing marketplace settlement and payout reconciliation",
      "Businesses that need a backlog review before regular bookkeeping begins"
    ],
    requiredDocuments: [
      "Business constitution details and applicable PAN/GSTIN",
      "Sales invoices, sales register and credit notes",
      "Purchase invoices and expense records",
      "Business bank statements for the agreed period",
      "Payment gateway or marketplace settlement reports, where applicable",
      "Existing ledgers, trial balance and opening balances, if available",
      "Accounting software export or access arranged securely, if applicable"
    ],
    processFlow: [
      { title: "Understand your business and scope", description: "Confirm the accounting period, transaction volume, software, accounts and required reports." },
      { title: "Collect and organise records", description: "Use a document checklist to gather bank statements, invoices, expenses and platform reports." },
      { title: "Record and reconcile", description: "Complete the agreed bookkeeping and reconciliation work, then flag missing information or differences." },
      { title: "Review and deliver", description: "Share the agreed ledgers, reconciliation summary and management reports for your review." }
    ],
    pricingInfo: "Custom quotation based on monthly transaction volume, number of bank accounts, platforms, backlog, software and reporting requirements. FileFast will confirm the written scope and professional fee before work begins. Audit, certification, payroll and specialist services are not included unless separately agreed and appropriately provided.",
    faqs: [
      { question: "What is included in bookkeeping?", answer: "Depending on the agreed scope, it can include recording sales, purchases and expenses, maintaining ledgers, bank reconciliation and organising supporting records. The exact deliverables are confirmed in writing before work begins." },
      { question: "Can you reconcile Amazon, Flipkart or other marketplace settlements?", answer: "Marketplace settlement reconciliation can be discussed as part of the engagement. The required reports, platforms, periods and transaction volume will be reviewed before confirming scope and fees." },
      { question: "Will I receive profit and loss and balance sheet reports?", answer: "Periodic management reports may be included where specifically agreed. The reporting basis and information required will be confirmed before the engagement starts." },
      { question: "Do you provide statutory audit or certification?", answer: "This service page describes bookkeeping and accounting support only. Statutory audit, independent assurance and regulated certification are not included. Where required, those services must be undertaken by an appropriately authorised professional." },
      { question: "How much does bookkeeping cost?", answer: "Fees depend on transaction volume, bank accounts, platforms, backlog and reporting needs. Share a brief description of your business to receive a scope-based quotation." }
    ],
    relatedServiceSlugs: ["gst-registration", "gstr-1-filing", "gstr-3b-filing", "tds-return-filing", "itr-filing"],
    metaTitle: "Monthly Bookkeeping & Month-End Reporting Services | FileFast",
    metaDescription: "Outsource monthly bookkeeping, bank reconciliation, receivables, payables and month-end management reports for Indian small businesses with FileFast Global.",
    seoKeywords: "monthly bookkeeping services India, affordable bookkeeping services, outsourced accounting for small business, bookkeeping Chennai, bank reconciliation, monthly accounts maintenance, Tally bookkeeping"
  }),
  baseService({
    name: "Trademark Registration Support",
    slug: "trademark-registration",
    category: "Licenses",
    sortOrder: 31,
    shortDescription: "Trademark application preparation and filing coordination to help businesses protect their brand name, logo or identity in India.",
    fullDescription: "A trademark can help distinguish a business's goods or services from those of others. FileFast Global can help organise applicant details, identify the goods or services description to discuss, prepare an application document checklist and coordinate the filing process. A preliminary search can help identify potentially similar marks but cannot guarantee acceptance or registration. Examination, opposition, objections and final decisions are handled under the applicable Trade Marks law and by the Trade Marks Registry. Legal opinions and representation, where required, should be obtained from an appropriately qualified trademark professional or agent.",
    benefits: [
      "Understand the basic trademark application stages",
      "Organise applicant, brand and usage details",
      "Prepare a preliminary document checklist",
      "Coordinate application filing support and status follow-up",
      "Understand that objections or opposition may require separate professional work"
    ],
    eligibility: [
      "Individuals, proprietors, partnerships and companies seeking to protect a brand",
      "Businesses applying for a word mark, logo or other eligible mark",
      "Applicants who can identify the owner and the goods or services associated with the mark"
    ],
    requiredDocuments: [
      "Applicant name, address and legal constitution details",
      "Brand name and/or clear logo image",
      "Description of the goods or services associated with the brand",
      "Proposed trademark class, subject to confirmation",
      "Date of first use and supporting evidence, if claiming prior use",
      "Authorisation or power of attorney, where required",
      "Applicant identity and entity documents, as applicable"
    ],
    processFlow: [
      { title: "Share the brand details", description: "Provide the proposed word mark or logo, applicant details and goods or services." },
      { title: "Preliminary review", description: "Review the available details and identify search, classification and documentation questions. A search is not a guarantee of registration." },
      { title: "Prepare the application", description: "Compile the application information and supporting documents for applicant review." },
      { title: "Filing and status follow-up", description: "Coordinate the agreed filing steps and share available acknowledgements or status updates." },
      { title: "Handle further examination separately", description: "If an objection, opposition or hearing arises, explain the next steps and confirm any additional professional scope." }
    ],
    pricingInfo: "Professional fees depend on the number of marks, classes, applicant type and work required. Government fees are separate and depend on the applicable applicant category and filing details. A written quotation will be shared before proceeding. Objection replies, hearings and opposition matters are separately scoped.",
    faqs: [
      { question: "Can I register a business name as a trademark?", answer: "A business or brand name may be eligible for trademark protection, subject to distinctiveness, conflicts with earlier marks and other legal requirements. A preliminary search does not guarantee acceptance." },
      { question: "Can I register both a name and a logo?", answer: "A word mark and a logo/device mark are different forms of protection and may require separate applications. The suitable approach depends on the brand and intended protection." },
      { question: "How long does trademark registration take?", answer: "There is no guaranteed completion time. The process depends on examination, registry workload, objections, publication and any opposition or other proceedings." },
      { question: "Does filing mean my trademark is registered?", answer: "No. Filing creates an application record; it does not mean the mark has been accepted or registered. The application must proceed through the statutory process." },
      { question: "Are government fees included in the professional fee?", answer: "Government fees are separate and depend on applicant category and application details. The quotation will identify professional fees and applicable government charges separately." }
    ],
    relatedServiceSlugs: ["company-registration", "msme-registration", "fssai-registration"],
    metaTitle: "Trademark Registration Support in India | FileFast Global",
    metaDescription: "Get support preparing and coordinating trademark applications for brand names and logos in India. Understand documents, classes, fees and filing stages.",
    seoKeywords: "trademark registration India, trademark application support, brand name registration, logo trademark filing, trademark documents and fees"
  }),
  baseService({
      "name": "Virtual CFO & MIS Reporting",
      "slug": "virtual-cfo-mis-reporting",
      "category": "Accounting Services",
      "sortOrder": 40,
      "shortDescription": "Monthly management reporting, cash-flow visibility, budgeting and finance operations support for growing businesses.",
      "fullDescription": "Virtual CFO and MIS support helps founders and small businesses move beyond basic bookkeeping to understand profitability, liquidity and operating performance. FileFast Global can help organise management accounts, monthly reporting packs, cash-flow forecasts, budgets, receivable and payable ageing, and finance review routines. The exact engagement depends on the quality of source records, reporting frequency and decision-support requirements. Statutory audit, assurance, certification, investment advice and regulated professional opinions are not included unless separately provided by an appropriately qualified professional.",
      "benefits": [
          "Monthly profit and loss, balance-sheet and cash-flow reporting support",
          "Receivables, payables and working-capital visibility",
          "Budgeting, forecasting and variance analysis",
          "Business performance dashboards and review meetings",
          "Finance-process and month-end close improvements"
      ],
      "eligibility": [
          "Startups and growing businesses without a full-time finance head",
          "MSMEs needing regular MIS and cash-flow reporting",
          "E-commerce businesses managing multiple sales channels",
          "Businesses preparing management information for lenders or investors"
      ],
      "requiredDocuments": [
          "Latest trial balance and general ledger",
          "Bank statements and bank reconciliations",
          "Sales, purchase and expense registers",
          "Debtor and creditor ageing reports",
          "Inventory and payroll summaries, where applicable",
          "Existing budgets, targets and reporting formats"
      ],
      "processFlow": [
          {
              "title": "Understand your business",
              "description": "Review entity structure, transaction volume, systems, reporting needs and business objectives."
          },
          {
              "title": "Agree reporting scope",
              "description": "Define deliverables, monthly close dates, data owners and review frequency in writing."
          },
          {
              "title": "Prepare management reports",
              "description": "Organise financial data and prepare agreed MIS, cash-flow and variance schedules."
          },
          {
              "title": "Review and improve",
              "description": "Discuss trends, exceptions and follow-up actions with management."
          }
      ],
      "pricingInfo": "Custom monthly quotation based on transaction volume, number of entities, reporting complexity, systems and review frequency. A written scope and fee will be shared before engagement.",
      "faqs": [
          {
              "question": "Is a Virtual CFO the same as bookkeeping?",
              "answer": "No. Bookkeeping records transactions. Virtual CFO support adds management reporting, cash-flow planning, budgets and decision-support processes."
          },
          {
              "question": "Can you prepare monthly MIS reports?",
              "answer": "Yes, subject to receiving complete and timely accounting records and agreeing the reporting format and delivery calendar."
          },
          {
              "question": "Do you provide statutory audit or certification?",
              "answer": "Those services are not implied by this engagement. Where statutory audit, assurance or certification is required, it must be handled by an appropriately qualified and authorised professional."
          }
      ],
      "relatedServiceSlugs": [
          "accounting-bookkeeping",
          "payroll-compliance",
          "roc-annual-compliance"
      ],
      "metaTitle": "Virtual CFO & MIS Reporting Services for Indian SMEs | FileFast Global",
      "metaDescription": "Virtual CFO support for Indian startups and SMEs: monthly MIS, cash-flow forecasts, budgeting, variance analysis and finance operations coordination.",
      "seoKeywords": "virtual CFO services India, outsourced CFO for MSME, monthly MIS reporting, cash flow forecasting, startup financial reporting"
  }),
  baseService({
      "name": "EPF, ESI & Payroll Compliance Support",
      "slug": "epf-esi-payroll-compliance",
      "category": "Compliance Services",
      "sortOrder": 41,
      "shortDescription": "Payroll process support and EPF, ESI and related statutory compliance coordination for eligible employers.",
      "fullDescription": "Employers may have payroll, employee-record and social-security compliance obligations depending on establishment type, employee strength, wage levels and applicable law. FileFast Global helps businesses organise employee master data, payroll inputs, contribution workings, challan records and periodic compliance calendars. Applicability and final filings must be checked against current central and state rules and the employer's facts. Where a filing, representation or certification requires a licensed or specifically authorised professional, the engagement will be referred or coordinated accordingly.",
      "benefits": [
          "Employee master and payroll input organisation",
          "EPF and ESI applicability checklist support",
          "Monthly contribution and challan reconciliation schedules",
          "Payroll register and statutory record coordination",
          "Compliance calendar and exception tracking"
      ],
      "eligibility": [
          "Employers reviewing EPF or ESI registration requirements",
          "Small businesses outsourcing payroll administration",
          "Companies needing payroll and statutory record reconciliation",
          "Businesses onboarding employees across locations"
      ],
      "requiredDocuments": [
          "Entity PAN and incorporation or registration details",
          "Establishment address and business activity",
          "Employee list with joining dates and wage components",
          "Existing EPF and ESI establishment codes, if any",
          "Previous payroll registers and challans",
          "Attendance, leave and salary inputs"
      ],
      "processFlow": [
          {
              "title": "Review establishment details",
              "description": "Collect employee, wage and establishment information for an applicability assessment."
          },
          {
              "title": "Set up payroll records",
              "description": "Organise employee master data, salary components and monthly input templates."
          },
          {
              "title": "Prepare monthly workings",
              "description": "Reconcile payroll inputs and prepare agreed contribution and challan schedules."
          },
          {
              "title": "Track compliance",
              "description": "Maintain acknowledgements, payment evidence and a period-wise exception list."
          }
      ],
      "pricingInfo": "Custom quotation based on employee headcount, number of locations, payroll frequency and statutory filing scope. Government charges and specialist fees, if applicable, are separate.",
      "faqs": [
          {
              "question": "Does every business need EPF and ESI registration?",
              "answer": "Applicability depends on the establishment, employee strength, wages, notified coverage and current law. A fact-specific review is required."
          },
          {
              "question": "Can you process monthly payroll?",
              "answer": "Payroll processing and record coordination can be scoped based on employee count, salary structure, attendance inputs and required reports."
          },
          {
              "question": "Are statutory contributions included in your service fee?",
              "answer": "No. Employer and employee contributions, statutory payments and professional fees are separate. The quotation will distinguish them."
          }
      ],
      "relatedServiceSlugs": [
          "payroll-compliance",
          "tds-return-filing",
          "accounting-bookkeeping"
      ],
      "metaTitle": "EPF, ESI & Payroll Compliance Support in India | FileFast Global",
      "metaDescription": "Organise payroll, EPF and ESI compliance with employee records, contribution workings, challan reconciliation and monthly compliance tracking.",
      "seoKeywords": "EPF compliance services India, ESI compliance support, payroll compliance for employers, PF ESI payroll outsourcing"
  }),
  baseService({
      "name": "E-Invoicing & E-Way Bill Compliance",
      "slug": "einvoicing-eway-bill-compliance",
      "category": "GST Services",
      "sortOrder": 42,
      "shortDescription": "E-invoice readiness, invoice data checks and e-way bill documentation support for businesses covered by GST rules.",
      "fullDescription": "E-invoicing and e-way bill requirements can affect invoice workflows, dispatch operations and GST reconciliations. Applicability depends on the taxpayer's turnover history, transaction type, notified exemptions and current GST rules. FileFast Global helps businesses review process readiness, organise invoice data, identify common validation issues and reconcile relevant records. The business remains responsible for accurate source information and timely generation through the authorised GST systems or approved tools.",
      "benefits": [
          "Review e-invoice applicability and process readiness",
          "Check GSTIN, document type, invoice values and required fields",
          "Organise e-way bill dispatch data and supporting records",
          "Reconcile invoice data with GSTR-1 and books",
          "Create an exception checklist for failed or amended documents"
      ],
      "eligibility": [
          "GST-registered businesses subject to e-invoicing provisions",
          "Manufacturers, wholesalers and distributors moving goods",
          "Businesses with recurring inter-state or intra-state dispatches",
          "Accounts teams seeking better invoice-to-return reconciliation"
      ],
      "requiredDocuments": [
          "GSTIN and business constitution details",
          "Turnover information for relevant preceding financial years",
          "Sample tax invoices and credit/debit notes",
          "Product HSN and tax-rate master",
          "Dispatch, transporter and vehicle information where relevant",
          "Existing e-invoice and e-way bill error reports"
      ],
      "processFlow": [
          {
              "title": "Check applicability",
              "description": "Review turnover, transaction type, exemptions and current notifications."
          },
          {
              "title": "Review invoice master",
              "description": "Check GSTIN, HSN, document numbering and mandatory invoice data."
          },
          {
              "title": "Map dispatch workflow",
              "description": "Document the information needed for e-way bill generation and movement records."
          },
          {
              "title": "Reconcile and resolve exceptions",
              "description": "Compare invoice records with books and return data and track corrections."
          }
      ],
      "pricingInfo": "Custom quotation based on invoice and dispatch volume, number of GSTINs, integrations and monthly support requirements.",
      "faqs": [
          {
              "question": "Is e-invoicing mandatory for every GST taxpayer?",
              "answer": "No. Applicability depends on the prescribed turnover threshold, relevant periods, transaction type and notified exemptions. Verify current GST notifications before deciding."
          },
          {
              "question": "Is an e-way bill required for every goods movement?",
              "answer": "Not in every case. Requirements and exemptions depend on consignment value, movement, goods and applicable rules."
          },
          {
              "question": "Can you fix errors in our invoice data?",
              "answer": "We can review source data, identify common validation issues and guide corrections. The taxpayer must confirm the commercial facts and authorised portal actions."
          }
      ],
      "relatedServiceSlugs": [
          "gstr-1-filing",
          "gstr-3b-filing",
          "gst-input-tax-credit-reconciliation-guide"
      ],
      "metaTitle": "GST E-Invoicing & E-Way Bill Compliance Support | FileFast Global",
      "metaDescription": "E-invoice and e-way bill readiness, GST invoice data checks, dispatch documentation and reconciliation support for eligible Indian businesses.",
      "seoKeywords": "GST e-invoice compliance India, e-way bill support, e-invoice applicability, GST invoice reconciliation"
  }),
  baseService({
      "name": "Income Tax Notice & Response Support",
      "slug": "income-tax-notice-response",
      "category": "Income Tax Services",
      "sortOrder": 43,
      "shortDescription": "Understand income-tax notices, organise supporting records and coordinate a timely, fact-based response.",
      "fullDescription": "An income-tax notice should be read carefully before responding. The notice section, assessment year, DIN, response deadline, issue raised and documents requested determine the next steps. FileFast Global can help organise the notice, compare the issue with available return and tax records, prepare a document checklist and coordinate response preparation within the agreed scope. Complex assessments, appeals, legal opinions, representation or matters requiring a chartered accountant, advocate or other authorised professional must be handled by the appropriately qualified person.",
      "benefits": [
          "Notice type and deadline checklist",
          "Review of return, AIS, TIS and Form 26AS information supplied by the client",
          "Document and transaction reconciliation support",
          "Drafting coordination for factual explanations and evidence",
          "Response status and acknowledgement tracking"
      ],
      "eligibility": [
          "Individuals and businesses who have received an income-tax communication",
          "Taxpayers with AIS, TDS or reported-income mismatches",
          "Businesses seeking help organising assessment records",
          "Clients needing a coordinated document response"
      ],
      "requiredDocuments": [
          "Complete notice or communication PDF",
          "Assessment year and response deadline",
          "Filed ITR and computation",
          "Form 26AS, AIS and TIS downloads",
          "Relevant bank statements and transaction evidence",
          "Invoices, agreements and supporting explanations"
      ],
      "processFlow": [
          {
              "title": "Read and classify the notice",
              "description": "Identify the issuing authority, section, DIN, issue, assessment year and deadline."
          },
          {
              "title": "Collect supporting records",
              "description": "Prepare a document list linked to each point raised in the communication."
          },
          {
              "title": "Reconcile and prepare",
              "description": "Compare the notice with the filed return and records and prepare factual working papers."
          },
          {
              "title": "Review and submit through the proper channel",
              "description": "The taxpayer or authorised professional reviews and submits the response, then retains the acknowledgement."
          }
      ],
      "pricingInfo": "Custom quotation based on notice type, number of issues, assessment year, document volume, urgency and whether authorised professional representation is required.",
      "faqs": [
          {
              "question": "Can I ignore an income-tax notice if I have already filed my ITR?",
              "answer": "No. Read the communication and deadline carefully. Filing a return does not automatically resolve every notice or adjustment."
          },
          {
              "question": "What should I share first?",
              "answer": "Share the complete notice PDF, including DIN and annexures, along with the assessment year and response deadline. Do not share your portal password or OTP."
          },
          {
              "question": "Do you represent clients in appeals or hearings?",
              "answer": "Representation and legal or professional opinions are separately assessed and must be undertaken by a person legally qualified and authorised for the matter."
          }
      ],
      "relatedServiceSlugs": [
          "itr-filing",
          "tds-return-filing",
          "accounting-bookkeeping"
      ],
      "metaTitle": "Income Tax Notice Response Support in India | FileFast Global",
      "metaDescription": "Get help understanding income-tax notices, organising ITR and AIS records, preparing evidence checklists and coordinating timely responses.",
      "seoKeywords": "income tax notice response India, income tax notice help, AIS mismatch support, income tax assessment documents"
  }),
  baseService({
      "name": "GST Refund & Export Refund Documentation Support",
      "slug": "gst-refund-export-documentation",
      "category": "GST Services",
      "sortOrder": 44,
      "shortDescription": "Refund eligibility document checks and reconciliation support for eligible exporters and GST-registered businesses.",
      "fullDescription": "GST refund claims require a correct legal basis, accurate period-wise calculations and consistent supporting records. Exporters may need to reconcile invoices, shipping bills or export-of-service evidence, LUT details, bank realisation information, returns and input tax credit records. Other refund categories have their own conditions and documentary requirements. FileFast Global helps organise the records, prepare reconciliation schedules and coordinate the agreed application workflow. Refund eligibility and final claim amounts must be confirmed from the taxpayer's facts and current law; filing does not guarantee sanction.",
      "benefits": [
          "Identify the refund category and initial document checklist",
          "Reconcile export invoices with shipping or service evidence",
          "Organise LUT, return and bank realisation records where applicable",
          "Prepare ITC and turnover working schedules for review",
          "Track acknowledgements and clarification requirements"
      ],
      "eligibility": [
          "Eligible exporters of goods or services",
          "GST-registered businesses reviewing accumulated eligible ITC",
          "Businesses assessing refund of tax paid under an eligible category",
          "Taxpayers who can provide complete transaction and return records"
      ],
      "requiredDocuments": [
          "GST registration and relevant LUT acknowledgement",
          "GSTR-1 and GSTR-3B for relevant periods",
          "Purchase register and GSTR-2B downloads",
          "Export invoices and shipping bills or service contracts",
          "Bank realisation or payment evidence, as applicable",
          "Refund category details and previous application or notice records"
      ],
      "processFlow": [
          {
              "title": "Identify the refund route",
              "description": "Review the transaction type, tax period, applicable refund category and statutory conditions."
          },
          {
              "title": "Collect and reconcile records",
              "description": "Match invoices, returns, export evidence, ITC and bank records as relevant."
          },
          {
              "title": "Prepare working papers",
              "description": "Prepare the agreed calculation and supporting document index for client and professional review."
          },
          {
              "title": "Coordinate filing and follow-up",
              "description": "Support the agreed portal workflow and track any acknowledgement or clarification."
          }
      ],
      "pricingInfo": "Custom quotation based on refund category, number of tax periods, invoice volume, reconciliation complexity and clarification or follow-up scope. Government or specialist fees are separate.",
      "faqs": [
          {
              "question": "Does LUT automatically mean I will receive a GST refund?",
              "answer": "No. LUT is a route for eligible zero-rated supplies without payment of IGST; refund eligibility and calculation depend on the relevant statutory conditions and records."
          },
          {
              "question": "Can every purchase invoice be included in a refund claim?",
              "answer": "No. ITC eligibility, blocked credits, business use, apportionment and other conditions must be checked before inclusion."
          },
          {
              "question": "Is refund sanction guaranteed after filing?",
              "answer": "No. The proper officer reviews the claim and supporting records. Additional information, verification or rejection may arise depending on the facts and law."
          }
      ],
      "relatedServiceSlugs": [
          "lut-export-goods-services-gst-guide",
          "gstr-1-filing",
          "gstr-3b-filing",
          "gst-input-tax-credit-reconciliation-guide"
      ],
      "metaTitle": "GST Refund & Export Refund Support in India | FileFast Global",
      "metaDescription": "GST refund documentation and reconciliation support for eligible exporters and businesses, including LUT, invoices, returns, ITC and bank evidence.",
      "seoKeywords": "GST refund support India, export GST refund documentation, LUT refund process, accumulated ITC refund assistance"
  }),

  baseService({name:"GST Registration Amendment",slug:"gst-registration-amendment",category:"GST Services",sortOrder:32,shortDescription:"Assistance with eligible GST registration amendments, authorised signatory changes and business-detail updates.",fullDescription:"GST registration amendment support for businesses updating eligible registration particulars. FileFast reviews the proposed change, checks whether the field follows a core or non-core amendment route, organises supporting evidence and assists with the applicable portal workflow. Approval and processing depend on the nature of the change and department verification.",benefits:["Identify the correct amendment route","Prepare evidence for changed particulars","Review authorised signatory and place-of-business details","Track portal status and clarification requests"],eligibility:["Existing GST-registered taxpayers with a genuine change in registration particulars"],requiredDocuments:["GSTIN and legal name","Details of the field to be changed","Updated address or constitution proof, where relevant","Authorised signatory identity and authorisation","Supporting ownership or entity records, where applicable"],processFlow:[{title:"Review the proposed change",description:"Identify the field, effective date and supporting legal record."},{title:"Prepare the amendment",description:"Check documents and prepare the applicable portal submission."},{title:"Track the outcome",description:"Monitor approval or clarification requirements and share status."}],faqs:[{question:"Can every GST detail be changed online?",answer:"Different particulars follow different amendment and approval workflows. The correct route depends on the field and evidence."}],relatedServiceSlugs:["gst-registration","gstr-1-filing"],metaTitle:"GST Registration Amendment Support | FileFast",metaDescription:"Update eligible GST registration details with document review and portal assistance. Scope depends on the field and GST amendment process.",seoKeywords:"GST registration amendment, GST address change, authorised signatory GST update"}),
  baseService({name:"GST LUT Filing for Exporters",slug:"gst-lut-filing",category:"GST Services",sortOrder:33,shortDescription:"Letter of Undertaking filing assistance for eligible exporters making qualifying zero-rated supplies without payment of IGST.",fullDescription:"LUT filing support for eligible registered exporters intending to make qualifying zero-rated supplies without payment of integrated tax, subject to statutory conditions. FileFast helps review registration details, collect declarations, prepare the online submission and retain the acknowledgement. Export classification, place-of-supply and refund positions require transaction-specific review.",benefits:["Check basic LUT filing readiness","Prepare declaration details","Assist with portal submission and acknowledgement","Organise export documentation"],eligibility:["GST-registered exporters meeting applicable LUT conditions"],requiredDocuments:["GSTIN and authorised signatory details","Entity particulars","Previous LUT acknowledgement, if any","Export contracts, invoices or service descriptions","Authorisation and declaration information"],processFlow:[{title:"Assess export model",description:"Review goods or services, recipient location and intended tax treatment."},{title:"Prepare LUT details",description:"Collect declaration and authorised signatory information."},{title:"Submit and retain proof",description:"Assist with portal filing and save the acknowledgement."}],faqs:[{question:"Does LUT apply to every export?",answer:"LUT is relevant to eligible zero-rated supplies; the transaction must satisfy applicable statutory conditions."}],relatedServiceSlugs:["gstr-1-filing","gstr-3b-filing"],metaTitle:"GST LUT Filing for Exporters | FileFast",metaDescription:"Get assistance preparing and filing a GST Letter of Undertaking for eligible exporters. Review export facts and documents before filing.",seoKeywords:"GST LUT filing, Letter of Undertaking GST, LUT for exporters"}),
  baseService({name:"GST Reconciliation & ITC Review",slug:"gst-reconciliation-itc-review",category:"GST Services",sortOrder:34,shortDescription:"Sales, purchase, GSTR-1, GSTR-3B and GSTR-2B reconciliation with exception tracking and ITC review.",fullDescription:"Periodic GST reconciliation helps businesses understand differences between books, outward-supply returns, summary returns, supplier data and marketplace settlements. FileFast organises sales and purchase registers, compares GST portal reports, identifies mismatches and prepares an exception list. A match in GSTR-2B does not by itself establish ITC eligibility; underlying conditions and restrictions must still be checked.",benefits:["Compare books with filed GST returns","Identify invoice, tax-rate and period mismatches","Review ITC exceptions against GSTR-2B","Prepare an action tracker for missing invoices"],eligibility:["GST-registered businesses and online sellers seeking periodic reconciliation"],requiredDocuments:["Sales and purchase registers","GSTR-1, GSTR-3B and GSTR-2B downloads","Credit/debit notes","E-invoice and e-way bill data, where relevant","Marketplace settlement and TCS reports, where relevant"],processFlow:[{title:"Collect source reports",description:"Obtain books, portal downloads and marketplace statements."},{title:"Match and classify exceptions",description:"Compare invoice identifiers, GSTINs, taxable values, tax and periods."},{title:"Review and close items",description:"Prepare an exception tracker and discuss corrections or follow-up."}],faqs:[{question:"Does reconciliation guarantee ITC eligibility?",answer:"No. Reconciliation identifies differences; eligibility must be evaluated under applicable GST provisions and transaction evidence."}],relatedServiceSlugs:["gstr-1-filing","gstr-3b-filing","ecommerce-tax-compliance"],metaTitle:"GST Reconciliation and ITC Review | FileFast",metaDescription:"Reconcile GST returns, books, GSTR-2B and marketplace data. Identify mismatches and review ITC exceptions with FileFast Global.",seoKeywords:"GST reconciliation, GSTR-2B reconciliation, ITC review"}),
  baseService({name:"Trust, Society & Section 8 ITR Support",slug:"trust-itr-filing",category:"Income Tax Services",sortOrder:35,shortDescription:"Income-tax return preparation support for eligible trusts, societies and Section 8 organisations based on legal status and records.",fullDescription:"Tax return preparation for charitable or religious trusts, societies and Section 8 companies requires review of constitution, registrations, objects, income, application of funds, audit requirements and prior filings. FileFast helps organise books, donation and grant records, bank statements, audit reports and return disclosures for the applicable form. Exemption eligibility depends on registration status, activities and compliance with law; filing alone does not confer approval or exemption.",benefits:["Identify records for the relevant return form","Organise donation, grant and activity schedules","Coordinate financial statements and audit information","Review prior-year acknowledgements"],eligibility:["Trusts, societies and Section 8 companies seeking return-preparation support; form selection depends on entity facts"],requiredDocuments:["Trust deed, bylaws or incorporation documents","PAN and applicable registration orders","Financial statements and audit report, where applicable","Donation, grant and corpus schedules","Bank statements and ledgers","Prior-year ITR acknowledgements"],processFlow:[{title:"Review entity status",description:"Check constitution, objects, registrations and tax history."},{title:"Prepare financial schedules",description:"Organise receipts, application of income, investments and audit information."},{title:"Prepare and review return",description:"Map disclosures to the applicable form and obtain client confirmation."}],faqs:[{question:"Is ITR-7 applicable to every trust?",answer:"No. The correct form depends on legal form, income and applicable provisions."},{question:"Does ITR filing automatically provide CSR eligibility?",answer:"No. CSR implementing-agency eligibility and registration are separate legal requirements."}],relatedServiceSlugs:["itr-filing","accounting-bookkeeping"],metaTitle:"Trust and NGO ITR Filing Support | FileFast",metaDescription:"Organise trust, society and Section 8 company tax-return records, financial statements and supporting schedules with FileFast Global.",seoKeywords:"trust ITR filing, ITR-7 support, NGO income tax return"}),
  baseService({name:"TDS Return Correction & Reconciliation",slug:"tds-return-correction",category:"Compliance Services",sortOrder:36,shortDescription:"TDS statement review, challan and deductee reconciliation, correction-return preparation and mismatch follow-up.",fullDescription:"TDS correction support helps deductors review errors in filed statements, including PAN, challan allocation, deductee details, section codes and payment amounts. FileFast compares books, challans and filed statement data, prepares a correction checklist and assists with the applicable correction workflow. Corrections depend on evidence, portal validations and statutory timelines.",benefits:["Identify challan and deductee mismatches","Review PAN and section-code errors","Prepare correction data and schedules","Track processing and outstanding defaults"],eligibility:["Deductors who have filed a TDS statement and identified a correctable discrepancy"],requiredDocuments:["TAN and quarter details","Original statement acknowledgement or token number","Challan details and payment proof","Deductee PAN and payment ledger","Existing defaults or intimation, if any"],processFlow:[{title:"Locate the mismatch",description:"Compare books, challans, deductee records and filed statement."},{title:"Prepare correction data",description:"Validate proposed corrections against supporting documents."},{title:"Submit and verify",description:"Assist with the correction statement and review resulting status."}],faqs:[{question:"Does correction automatically remove every demand?",answer:"No. Processing status and outstanding demand must be checked separately."}],relatedServiceSlugs:["tds-return-filing","itr-filing"],metaTitle:"TDS Return Correction and Reconciliation | FileFast",metaDescription:"Review TDS challans, PAN details and deductee mismatches and prepare eligible correction statements with FileFast Global.",seoKeywords:"TDS return correction, TDS challan mismatch, TDS reconciliation"}),
  baseService({name:"TAN Application Assistance",slug:"tan-application-assistance",category:"Compliance Services",sortOrder:37,shortDescription:"TAN application and eligible detail-update assistance for entities required to deduct or collect tax at source.",fullDescription:"Tax Deduction and Collection Account Number (TAN) assistance for businesses and entities required to deduct or collect tax at source. FileFast helps confirm applicant particulars, prepare application data, review supporting details and guide the submission process. TAN requirements and application routes depend on the applicant and nature of the tax obligation.",benefits:["Review whether TAN is required","Prepare applicant and communication details","Check legal name and address consistency","Guide eligible update or correction requests"],eligibility:["Entities required to obtain TAN under applicable income-tax provisions"],requiredDocuments:["PAN and legal name","Entity constitution details","Communication and office address","Responsible person details","Authorisation documents, as applicable"],processFlow:[{title:"Check requirement",description:"Review the nature of payments and whether TAN is required."},{title:"Prepare application",description:"Check applicant details and supporting information."},{title:"Submit and track",description:"Guide the application and share acknowledgement or status."}],faqs:[{question:"Is TAN the same as PAN?",answer:"No. PAN identifies a taxpayer; TAN is used for specified tax deduction and collection compliance."}],relatedServiceSlugs:["tds-return-filing","tds-return-correction"],metaTitle:"TAN Application Assistance for Businesses | FileFast",metaDescription:"Get help checking TAN requirements and preparing eligible TAN applications or detail updates for tax deduction compliance.",seoKeywords:"TAN application, apply TAN online, TAN correction"}),
  baseService({name:"FSSAI Licence Renewal & Modification",slug:"fssai-renewal-modification",category:"Licenses",sortOrder:38,shortDescription:"Renewal and eligible modification assistance for food business operator registrations and licences.",fullDescription:"Food business operators should review FSSAI registration or licence validity and business particulars before expiry or when relevant details change. FileFast helps identify the existing licence category, organise supporting records and assist with eligible renewal or modification applications through the FoSCoS workflow. Licence type and documents depend on food activity, scale, premises and current rules.",benefits:["Review current licence details and validity","Prepare renewal or modification information","Organise premises and food-activity records","Track application status"],eligibility:["Food business operators holding an existing FSSAI registration or licence"],requiredDocuments:["Existing FSSAI registration or licence number","Business and proprietor/entity details","Premises proof and updated activity details","Food category and business activity information","Supporting declarations"],processFlow:[{title:"Review existing licence",description:"Check category, validity, address and activity particulars."},{title:"Prepare renewal or change",description:"Collect documents relevant to the requested update."},{title:"Submit and track",description:"Assist with the portal application and status requirements."}],faqs:[{question:"Can an expired licence continue to be used?",answer:"Do not assume so. Check licence status and applicable renewal rules before operating."}],relatedServiceSlugs:["fssai-registration","msme-registration"],metaTitle:"FSSAI Renewal and Modification Support | FileFast",metaDescription:"Get assistance with FSSAI licence renewal and eligible modifications. Check category, validity and documents with FileFast Global.",seoKeywords:"FSSAI renewal, FSSAI licence modification, FoSCoS renewal"}),
  baseService({name:"GST E-Invoice & E-Way Bill Assistance",slug:"gst-einvoice-ewaybill-assistance",category:"GST Services",sortOrder:39,shortDescription:"Process and data-readiness assistance for eligible GST e-invoice and e-way bill workflows.",fullDescription:"E-invoice and e-way bill compliance depends on eligibility, transaction type, prescribed thresholds, exemptions and current portal rules. FileFast helps businesses review basic applicability, organise invoice and transport data, check common field mismatches and document workflows for eligible transactions. This is process assistance; the taxpayer remains responsible for accurate invoices and timely generation.",benefits:["Review basic applicability and transaction data","Check GSTIN, document and transport fields","Prepare repeatable invoice-data checklists","Identify common validation issues"],eligibility:["Businesses whose turnover and transaction circumstances fall within applicable requirements"],requiredDocuments:["GSTIN and business details","Invoice and transaction data","Recipient GSTIN and place-of-supply details","HSN, quantity, tax and value information","Transporter and dispatch details, when relevant"],processFlow:[{title:"Review applicability",description:"Check current rules, thresholds and transaction exemptions."},{title:"Validate source data",description:"Review invoice and transport information for completeness."},{title:"Document workflow",description:"Provide process guidance and a checklist for business users."}],faqs:[{question:"Does every GST business need e-invoicing?",answer:"No. Applicability depends on prescribed turnover criteria, transaction type and notified exemptions."}],relatedServiceSlugs:["gstr-1-filing","gstr-3b-filing"],metaTitle:"GST E-Invoice and E-Way Bill Assistance | FileFast",metaDescription:"Review GST e-invoice and e-way bill data readiness, applicability and common validation issues with FileFast Global.",seoKeywords:"GST e-invoice assistance, e-way bill support, GST invoice validation"}),
  baseService({name:"Business Compliance Health Check",slug:"business-compliance-health-check",category:"Compliance Services",sortOrder:40,shortDescription:"A structured review of recurring GST, TDS, income-tax and entity compliance tasks with a practical action calendar.",fullDescription:"A compliance health check gives a business a consolidated view of recurring filings, records, open issues and upcoming statutory dates. FileFast reviews agreed registrations, recent filing acknowledgements, basic books and known notices to prepare an action list. This is a scoped compliance review, not a statutory audit, legal opinion or guarantee that no undiscovered liability exists.",benefits:["Map active registrations and recurring obligations","Identify missing return periods and document gaps","Create a filing and follow-up calendar","Prioritise notices and reconciliations"],eligibility:["Startups, proprietors, partnerships and companies seeking a consolidated compliance review"],requiredDocuments:["Entity PAN and constitution details","GSTIN, TAN and other registration details","Recent GST and TDS acknowledgements","Income-tax filing and payment records","Basic books and bank reconciliation","Notices and open correspondence"],processFlow:[{title:"Define review scope",description:"Confirm entities, registrations, periods and records."},{title:"Map compliance position",description:"Compare available records and filing acknowledgements."},{title:"Deliver action calendar",description:"Share priorities, missing documents and follow-up schedule."}],faqs:[{question:"Is this a statutory audit?",answer:"No. It is a limited compliance review based on agreed scope and records."}],relatedServiceSlugs:["compliance-services","accounting-bookkeeping"],metaTitle:"Tax Compliance Health Check for Businesses | FileFast",metaDescription:"Check GST, income-tax, TDS, registrations, pending returns and business compliance gaps with a scoped FileFast Global health check.",seoKeywords:"business compliance health check, tax compliance calendar, GST TDS review"}),

  baseService({
    name: "GST Invoice Management System (IMS) & ITC Reconciliation",
    slug: "gst-ims-itc-reconciliation",
    category: "GST Services",
    sortOrder: 41,
    shortDescription: "Invoice Management System review, supplier-invoice matching and GST input tax credit reconciliation for registered businesses.",
    fullDescription: "The GST Invoice Management System (IMS) adds an important review step to the recipient's invoice and input tax credit workflow. Businesses should compare purchase registers with supplier-reported records, review invoices and credit notes available for action, investigate missing or incorrect documents and maintain evidence for decisions. FileFast Global helps organise the source data, compare purchase registers with available GST portal statements, prepare exception lists and document the review process. The service is a data and compliance-support workflow; the taxpayer must make and approve the final statutory decisions based on current GST law and portal instructions.",
    benefits: ["Compare purchase register data with GSTR-2B and available IMS records", "Identify missing, duplicate, incorrect and amended supplier invoices", "Prepare supplier-wise exception and follow-up lists", "Document ITC review decisions and month-end reconciliation"],
    eligibility: ["GST-registered businesses reviewing purchase invoices and input tax credit", "Businesses with recurring supplier, credit-note or ITC mismatches", "Online sellers and multi-vendor businesses seeking a repeatable monthly review"],
    requiredDocuments: ["GSTIN and relevant tax periods", "Purchase register and expense ledger", "GSTR-2B downloads and available IMS records", "Supplier tax invoices, debit notes and credit notes", "Previous ITC reconciliation and unresolved exception list"],
    processFlow: [{title:"Collect and map records",description:"Gather purchase data, GST portal downloads and supporting invoices for the agreed periods."},{title:"Reconcile and classify exceptions",description:"Compare supplier records, document differences and prepare a supplier-wise action list."},{title:"Review and close the period",description:"Discuss exceptions, record approved treatment and retain the reconciliation working papers."}],
    pricingInfo: "Custom professional fee based on GSTIN count, invoice volume, periods and reconciliation complexity. Request a scope-based quotation before sharing records.",
    faqs: [{question:"Is an invoice appearing in GSTR-2B automatically eligible for ITC?",answer:"No. Portal visibility alone does not establish that every statutory condition and restriction for ITC is satisfied. Review the transaction, documents and current law."},{question:"Does IMS replace the purchase register reconciliation?",answer:"No. It is one part of the wider invoice and ITC review. Businesses should still reconcile books, supplier documents and portal records."},{question:"Can FileFast decide disputed ITC claims?",answer:"FileFast can help organise records and prepare reconciliation support. The taxpayer should approve the final tax position and obtain specialist advice for disputed or material matters."}],
    relatedServiceSlugs:["gst-reconciliation-itc-review","gstr-3b-filing","gstr-1-filing"],
    metaTitle:"GST IMS & ITC Reconciliation Services | FileFast Global",
    metaDescription:"Review GST IMS records, match purchase invoices with GSTR-2B and prepare supplier-wise ITC reconciliation and exception reports with FileFast Global.",
    seoKeywords:"GST IMS reconciliation, Invoice Management System GST, GSTR-2B reconciliation, ITC reconciliation services, purchase register GST"
  }),
  baseService({
    name: "GST Refund Documentation & Application Support",
    slug: "gst-refund-documentation-support",
    category: "GST Services",
    sortOrder: 42,
    shortDescription: "GST refund eligibility review, supporting-document collation and application-readiness assistance for eligible businesses and exporters.",
    fullDescription: "GST refund claims can involve export of goods or services, eligible accumulated input tax credit, inverted duty structure and other statutory grounds. The correct route, formula, limitation period and supporting evidence depend on the claim category and current law. FileFast Global helps businesses define the proposed claim period, organise invoices and ledgers, reconcile relevant returns and payment records, prepare an evidence checklist and support application data collation. Refund eligibility and sanction remain subject to statutory conditions, portal validation and tax-authority review; no refund outcome or timeline is guaranteed.",
    benefits: ["Identify the proposed refund category and period for professional review", "Organise invoices, shipping or export evidence and return records", "Reconcile tax and ITC figures to books and portal downloads", "Prepare a structured document index and application-readiness checklist"],
    eligibility: ["Registered businesses evaluating a refund under an applicable GST provision", "Exporters reviewing zero-rated supply documentation", "Businesses assessing eligible accumulated ITC or other permitted refund grounds"],
    requiredDocuments: ["GSTIN and refund period", "GSTR-1 and GSTR-3B acknowledgements", "Electronic credit, cash and liability ledger extracts", "Purchase and sales registers with tax invoices", "Shipping bills, export invoices, LUT and remittance evidence where relevant", "Bank details and declarations required for the claim category"],
    processFlow: [{title:"Review the claim basis",description:"Identify the proposed refund category, relevant periods and statutory conditions to verify."},{title:"Reconcile supporting records",description:"Compare returns, invoices, ledgers and export or other claim evidence."},{title:"Prepare the application file",description:"Organise the document index and application data for taxpayer review and submission."}],
    pricingInfo: "Custom quotation based on refund category, number of periods, transaction volume, reconciliation work and supporting evidence. Statutory and third-party charges, if any, are separate.",
    faqs: [{question:"Does every exporter automatically qualify for a GST refund?",answer:"No. The supply, documentation, statutory conditions, exclusions and claim procedure must be reviewed for the specific case."},{question:"Can a refund be guaranteed?",answer:"No. Refund claims are subject to the applicable law, portal checks and review by the tax authorities."},{question:"What records should exporters preserve?",answer:"Keep invoices, shipping or export documents where relevant, LUT records, bank or remittance evidence, return acknowledgements and reconciliations for the claim period."}],
    relatedServiceSlugs:["gst-lut-filing","gst-reconciliation-itc-review","gstr-1-filing","gstr-3b-filing"],
    metaTitle:"GST Refund Documentation & Application Support | FileFast",
    metaDescription:"Prepare GST refund records, export documentation, LUT evidence and ITC reconciliations with FileFast Global. Eligibility depends on the facts and GST rules.",
    seoKeywords:"GST refund application support, GST refund documents, export GST refund, LUT GST exporter, accumulated ITC refund"
  }),
  baseService({
    name: "E-commerce Marketplace Settlement & TCS Reconciliation",
    slug: "marketplace-settlement-tcs-reconciliation",
    category: "Digital Business Services",
    sortOrder: 43,
    shortDescription: "Reconcile marketplace orders, returns, fees, GST, TCS deductions, settlements and bank credits for online sellers.",
    fullDescription: "Marketplace payouts are not the same as gross sales. Platforms may adjust cancellations, customer returns, commission, fulfilment charges, advertising, shipping, TCS and other deductions before transferring a net settlement. FileFast Global helps online sellers build a transaction-level reconciliation between marketplace reports, sales invoices, GST return data, TCS statements, fee invoices and bank credits. The work helps identify unmatched settlements and reporting differences; final tax treatment depends on the seller's transaction facts and current law.",
    benefits: ["Bridge gross orders to net bank settlements", "Reconcile platform fees, refunds, returns and other deductions", "Compare TCS records with books and available GST portal credits", "Prepare monthly marketplace-wise exception reports"],
    eligibility: ["Sellers using marketplaces or quick-commerce platforms", "Businesses with multiple seller accounts, warehouses or sales channels", "Online merchants seeking monthly GST and bank reconciliation support"],
    requiredDocuments: ["Marketplace order and sales reports", "Returns, cancellations and refund reports", "Settlement and payout statements", "Platform fee and commission tax invoices", "TCS statements and GST portal records", "Sales register, GST returns and bank statements"],
    processFlow: [{title:"Collect platform exports",description:"Download order, return, fee, TCS and settlement files for the same reporting period."},{title:"Build the settlement bridge",description:"Match gross sales, adjustments, deductions and expected net payout to bank credits."},{title:"Resolve and report exceptions",description:"List unmatched orders, fees, TCS differences and timing items for review."}],
    pricingInfo: "Monthly or period-based quotation depending on platform count, order volume, number of GSTINs and reconciliation depth.",
    faqs: [{question:"Should marketplace bank payouts be treated as sales?",answer:"Not without reconciliation. Payouts may be net of refunds, platform fees, TCS and other adjustments. Reconcile gross transactions to the payout."},{question:"Can you reconcile multiple marketplaces?",answer:"Yes, the scope can cover multiple platforms when the seller supplies complete reports and account details for each platform."},{question:"Is TCS the same as marketplace commission?",answer:"No. TCS and platform service fees are different items and should be tracked separately with their supporting records."}],
    relatedServiceSlugs:["ecommerce-tax-compliance","gst-reconciliation-itc-review","accounting-bookkeeping"],
    metaTitle:"Marketplace GST, TCS & Settlement Reconciliation | FileFast",
    metaDescription:"Reconcile marketplace orders, refunds, platform fees, TCS deductions and bank payouts with FileFast Global's e-commerce compliance support.",
    seoKeywords:"marketplace settlement reconciliation, ecommerce GST reconciliation, marketplace TCS reconciliation, Amazon Flipkart GST support, online seller accounting"
  }),


  baseService({
    name: "UK Company Registration Readiness for Indian Founders",
    slug: "uk-company-registration-from-india",
    category: "Global Tax & VAT",
    sortOrder: 44,
    shortDescription: "Documentation, structure and India-side tax-readiness support for Indian founders exploring a UK private limited company.",
    fullDescription: "FileFast Global helps India-based founders organise the information needed to evaluate a UK private limited company and understand the India-side tax and compliance questions that should be addressed before incorporation. Support can include an initial business-activity and ownership information checklist, director and person-with-significant-control data collation, a review of the UK registered-office requirement, a coordination checklist for a UK-based registered-office or incorporation provider, and a discussion of India tax-residency, foreign asset, remittance and reporting questions that may need advice from appropriately qualified professionals. This is not a Companies House filing service, legal opinion, registered-office service or identity-verification service. UK incorporation, registered-office provision and any Companies House identity verification must be completed through the relevant official channel or an appropriately authorised UK provider. A UK company does not by itself create UK immigration or residence rights.",
    benefits: ["Understand the information and decisions needed before a UK company application", "Organise director, shareholder and PSC details for the chosen provider", "Identify UK registered-office and identity-verification requirements early", "Prepare an India-side tax and cross-border compliance question list"],
    eligibility: ["Indian residents and founders considering a UK private limited company", "Indian businesses evaluating a UK subsidiary or overseas operating structure", "Founders who need a coordinated document and compliance-readiness checklist"],
    requiredDocuments: ["Founder and proposed director identity details", "Proposed ownership and shareholding structure", "Business activity and proposed SIC code", "Proposed company name and business plan summary", "Details of any existing Indian entity and ownership", "Expected funding, remittances and business flows"],
    processFlow: [{title:"Understand the proposed structure",description:"Collect the business model, ownership, director and intended UK activity details."},{title:"Prepare the readiness checklist",description:"Identify information required by Companies House and a UK registered-office or incorporation provider."},{title:"Review India-side implications",description:"Prepare cross-border tax and reporting questions and identify matters requiring specialist UK or Indian advice."}],
    pricingInfo: "Fixed-scope consultation or documentation support quoted after reviewing the proposed structure. UK provider, registered-office, Companies House and legal/accounting fees are separate.",
    faqs: [{question:"Can an Indian resident be a director of a UK private limited company?",answer:"UK government guidance says directors do not have to live in the UK, but the company must have a registered office in the relevant UK jurisdiction. Other filing and identity-verification requirements apply."},{question:"Does FileFast provide a UK registered office or act as a Companies House agent?",answer:"No. Those services must be provided by an eligible UK provider. FileFast can help prepare information and coordinate the India-side compliance checklist."},{question:"Does registering a UK company give the founder a UK visa?",answer:"No. Company incorporation does not itself grant immigration, work or residence rights."}],
    relatedServiceSlugs:["uk-vat-compliance","global-expansion-advisory","accounting-bookkeeping"],
    metaTitle:"UK Company Registration from India | Founder Readiness Support",
    metaDescription:"Indian founders: organise UK company formation documents, director and PSC details, registered-office requirements and India-side tax readiness.",
    seoKeywords:"UK company registration from India, register UK company from India, UK limited company Indian resident, UK company setup India founder, Companies House identity verification"
  }),
  baseService({
    name: "TikTok Shop Settlement & Payout Reconciliation",
    slug: "tiktok-shop-settlement-reconciliation",
    category: "Digital Business Services",
    sortOrder: 45,
    shortDescription: "Order-to-payout reconciliation for TikTok Shop sellers, including net sales, refunds, fees, adjustments, reserves and bank receipts.",
    fullDescription: "TikTok Shop settlement statements are prepared around settlement cycles, not simply the date an order is placed. The settlement amount can include net sales, shipping, platform fees and adjustments, while payout records may also reflect reserve movements and timing differences. FileFast Global helps sellers and cross-border operators organise statement exports, order-level detail, refunds, fee records, adjustments, reserve movements and bank receipts into a repeatable reconciliation. The service is limited to the seller's available market, account and report formats. TikTok Shop availability, fees, payout rules, taxes and seller eligibility vary by country and can change; the seller must confirm local platform access and statutory obligations.",
    benefits: ["Reconcile order-level settlement data to statement totals", "Separate net sales, shipping, fees and adjustments", "Track reserve movements and differences between statement and payout", "Match payout IDs and bank credits with settlement periods", "Prepare monthly exception and profitability schedules"],
    eligibility: ["TikTok Shop sellers operating in markets where the service is available", "Agencies and finance teams managing seller settlement records", "Cross-border e-commerce businesses needing payout reconciliation"],
    requiredDocuments: ["TikTok Shop settlement statement exports", "Order detail and adjustment reports", "Payout and reserve records", "Platform fee invoices or fee schedules", "Refund, return and dispute reports", "Bank statements and accounting ledger"],
    processFlow: [{title:"Collect source exports",description:"Obtain settlement statements, order details, adjustments, payout and reserve data for the agreed period."},{title:"Reconcile settlement components",description:"Map net sales, shipping, fees and adjustments and explain timing or reserve differences."},{title:"Match cash and report exceptions",description:"Tie payout references to bank credits and prepare unresolved-item and monthly close schedules."}],
    pricingInfo: "Monthly quotation based on shop count, order volume, currencies, report formats and number of settlement periods.",
    faqs: [{question:"Why does a TikTok Shop payout differ from the settlement statement?",answer:"Platform guidance explains that reserves and timing can cause a difference. Reconcile statement totals, payout records and reserve movements rather than treating every difference as an error."},{question:"Is the settlement amount the same as daily sales?",answer:"No. Settlement reports are based on the settlement cycle and can include orders from different order dates, refunds, fees and adjustments."},{question:"Can FileFast support every TikTok Shop country?",answer:"The work depends on the seller's country, platform access, report availability and applicable local rules. Scope is confirmed before onboarding."}],
    relatedServiceSlugs:["marketplace-settlement-tcs-reconciliation","ecommerce-tax-compliance","accounting-bookkeeping"],
    metaTitle:"TikTok Shop Settlement Reconciliation | FileFast Global",
    metaDescription:"Reconcile TikTok Shop statements, net sales, fees, refunds, adjustments, reserves, payouts and bank receipts with FileFast Global.",
    seoKeywords:"TikTok Shop settlement report reconciliation, TikTok Shop payout reconciliation, TikTok Shop fees and refunds, TikTok Shop accounting"
  }),

];

// Public reviews transcribed from FileFast's Google Business Profile (August 2026).
// Keep attribution and wording intact; replace only with new verified reviews.
export const starterTestimonials = [
  { _id: "review-ayesha", clientName: "Ayesha Patel", clientRole: "Google reviewer", serviceUsed: "GST filing", rating: 5, quote: "Excellent service! My GST filing was completed accurately and on time. The entire process was smooth, and all my queries were answered clearly and professionally. I truly appreciate the support and highly recommend their services.", sourceUrl: "https://maps.app.goo.gl/So4DsfCgYrfANdD38" },
  { _id: "review-dhruv", clientName: "Dhruv Gupta", clientRole: "Google reviewer", serviceUsed: "GST filings", rating: 5, quote: "I have been getting my GST filings done through them, and the experience has been excellent. Their service is very prompt, accurate, and they handle everything professionally. Highly recommended for anyone looking for reliable tax services!", sourceUrl: "https://maps.app.goo.gl/So4DsfCgYrfANdD38" },
  { _id: "review-sivakumar", clientName: "89 SIVAKUMAR.I T/M", clientRole: "Google reviewer", serviceUsed: "GST registration", rating: 5, quote: "Very helpful team. They guided me through GST registration for my new business and made the whole process very simple. Good consultancy and affordable fees.", sourceUrl: "https://maps.app.goo.gl/So4DsfCgYrfANdD38" },
  { _id: "review-sagar", clientName: "Sagar Hagir", clientRole: "Google Local Guide", serviceUsed: "GST return filing", rating: 5, quote: "Advi helped me complete my pending GST returns without any hassle and clearly explained the late fees and penalties. Good service and totally recommended 5 stars!!", sourceUrl: "https://maps.app.goo.gl/So4DsfCgYrfANdD38" },
  { _id: "review-krishan", clientName: "Krishan Kumar Das", clientRole: "Google Local Guide", serviceUsed: "GST return filing", rating: 5, quote: "Excellent support for GST return filing. They helped me understand the process and ensured everything was filed correctly. Very fast service and professional communication.", sourceUrl: "https://maps.app.goo.gl/So4DsfCgYrfANdD38" }
];

const starterBlogPostsBase = [
  {
    "_id": "starter-blog-1",
    "slug": "gst-registration-documents-checklist",
    "category": "GST",
    "title": "GST Registration Documents Checklist for Businesses in India",
    "excerpt": "A detailed, practical GST registration checklist covering PAN, identity, business constitution, address proof, bank details and common application issues.",
    "metaTitle": "GST Registration Documents Checklist 2026: Proprietor, LLP & Company",
    "metaDescription": "Check the GST REG-01 document list for proprietors, firms, LLPs and companies, plus premises proof under CBIC Circular 257/03/2026-GST.",
    "content": "GST registration documents checklist 2026: latest CBIC guidance\n\nUpdated: November 2026\n\nCBIC Circular No. 257/03/2026-GST dated 26 October 2026 provides applicant-facing guidance for filing GST registration in FORM GST REG-01. It includes a constitution-wise checklist, premises-proof guidance and FAQs. This article summarises the preparation points; the circular, current REG-01 form and GST Portal instructions should be checked for the specific applicant.\n\nQuick checklist before starting\n- Confirm the applicant's legal constitution and the correct PAN/legal name.\n- Keep the required constitution and authorisation records ready.\n- Prepare recent photographs and details of the persons specified for the entity type.\n- Select the correct nature of possession for the principal place of business (PPoB).\n- Match the complete address entered in REG-01 with the premises evidence.\n- Check the bank-account particulars and the separate post-registration deadline under Rule 10A.\n- Review the current portal upload fields, formats and file-size limits before submitting.\n\n1. Proprietorship\nPrepare the proprietor's PAN details, photograph, bank-account details as applicable to the proprietor or proprietorship, and proof of the principal place of business under Annexure III of the circular.\n\n2. Partnership firm\nPrepare the firm's PAN, partnership deed or other proof of constitution, photographs and details of partners including the managing/authorised partners, prescribed signatory authorisation, bank-account details and PPoB proof. Check that the signatory authority is properly documented.\n\n3. Limited Liability Partnership (LLP)\nPrepare the LLP's PAN and certificate of incorporation/establishment, details and photographs of designated or authorised partners as applicable, prescribed authorisation, bank-account details and PPoB proof. Confirm who is required to digitally sign the application.\n\n4. Private limited company, public limited company and one-person company\nPrepare the company's PAN, certificate of incorporation/establishment, details and photographs of the relevant directors and managing/authorised signatory, prescribed authorisation, PAN/Aadhaar and photograph of the authorised signatory where required, bank-account details and PPoB proof. Keep the board or company authorisation aligned with the person named in REG-01.\n\n5. HUF, trust, society and other entities\nThe checklist differs by constitution. For an HUF, prepare the HUF PAN, Karta's photograph and details, bank details and PPoB proof. For a trust, society, association or other body, prepare its PAN, registration or constitution evidence, details and photographs of the persons specified in the circular, authorisation of the signatory, bank details and PPoB proof. Government departments, PSUs and statutory bodies have their own prescribed evidence and signatory requirements. Do not use a company checklist for every entity.\n\n6. Principal place of business: choose the correct premises category\nOwned premises: use the applicable ownership or premises record listed in Annexure III, such as the latest property-tax receipt, municipal khata/property identification record, or electricity/water bill, as applicable.\n\nRented or leased premises: prepare the valid rent/lease agreement and the supporting premises document prescribed for the lessor/property. Check the agreement's parties, validity and exact address.\n\nConsent or shared premises: prepare the prescribed consent letter and the supporting document for the person giving consent. Use the circular's format and supporting-document requirements for the actual arrangement.\n\nRent-free or other special arrangements: check whether the circular's prescribed undertaking and supporting utility document apply. Inherited premises and co-owned premises have specific treatment and should be checked against the relevant annexure and FAQ rather than treated as ordinary rented property.\n\nImportant: A property owned by a family member, partner or director is not automatically owned by the applicant entity. Select the possession category based on the legal applicant and actual arrangement.\n\n7. Additional places of business\nIf warehouses, branches or other additional places are to be declared, prepare the applicable address details and proof for each location. Marketplace fulfilment centres and stock locations need a fact-specific review to determine whether they must be declared for the relevant GST registration.\n\n8. Bank details: distinguish application from post-registration compliance\nDo not assume that every bank document must be uploaded at the initial application stage in every case. Check the current REG-01 fields and the circular. Rule 10A separately requires bank-account details to be furnished within the prescribed period after grant of registration or before furnishing the relevant outward-supply statement/Invoice Furnishing Facility, whichever is earlier, subject to the rule and applicable exceptions. Track this as a post-registration task.\n\n9. Avoid common registration errors\n- Entering a legal name that does not match PAN/MCA records.\n- Selecting Own when the premises legally belong to a different person or entity.\n- Giving an incomplete address or an address that differs from the proof.\n- Uploading blurred, cropped, expired or incomplete documents.\n- Providing an authorisation that does not identify the person signing.\n- Using a generic checklist without checking the entity's constitution and relevant annexure.\n- Treating bank details as a task that can be ignored after registration.\n\n10. If a clarification notice (REG-03) is issued\nRead the exact discrepancy and respond within the time stated in the notice and applicable rules. Circular 257/03/2026-GST explains the grounds on which clarification may be sought and the processing procedure. Assess the notice, the application facts and the circular carefully. Preserve the notice, response and uploaded evidence.\n\n11. Official sources to check\n- CBIC Circular No. 257/03/2026-GST dated 26 October 2026: consult the circular and Annexures I–VI for the applicant checklist, premises proof, FAQs and prescribed formats.\n- GST Portal registration manual: https://tutorial.gst.gov.in/userguide/registration/Apply_for_Registration_Normal_Taxpayer.htm\n- GST Portal: https://www.gst.gov.in/\n- CBIC GST registration rules: https://cbic-gst.gov.in/hindi/gst-registration-rules.html\n\nHow FileFast Global can help\nFileFast Global can review the applicant's constitution, premises category, supporting documents and REG-01 information before submission. We can also help organise replies to registration clarification notices within the agreed scope. Professional fees depend on entity type, number of locations and case complexity. Registration approval and processing time are determined by the tax authorities; no approval guarantee is made.\n\nDisclaimer: This is general educational information, not legal or tax advice for a specific applicant. Always verify the latest CBIC circulars, CGST Rules, annexures and live GST Portal requirements before filing. Where this summary differs from the official circular or portal, the official material prevails."
  },
  {
    "_id": "starter-blog-2",
    "slug": "itr-filing-guide",
    "category": "Income Tax",
    "title": "ITR Filing AY 2026-27: Documents, Tax Checks and Filing Deadlines",
    "excerpt": "A practical income-tax return guide for AY 2026-27, including documents, AIS and Form 26AS checks, ITR selection, belated filing and verification.",
    "metaTitle": "ITR Filing AY 2026-27: Documents & Filing Guide",
    "metaDescription": "Prepare your ITR for AY 2026-27 with a document checklist, AIS and Form 26AS reconciliation, return selection and current filing deadline guidance.",
    "content": "ITR filing for AY 2026-27: documents, checks and deadlines\n\nUpdated: 13 November 2026\n\nImportant deadline update for AY 2026-27\nThe applicable deadline depends on the taxpayer category and whether audit provisions apply. For many individuals who are not required to get accounts audited, the normal due date was 31 July 2026. For non-audit business cases and trusts covered by the statutory category, the due date was extended to 31 August 2026. For persons subject to tax audit covered by the CBDT extension, the return-filing due date is 21 November 2026. The audit-report deadline for the covered category was extended to 21 October 2026. These dates are specific to AY 2026-27 and the categories covered by the relevant provisions/orders; check the official portal and circulars for your case.\n\nIf the applicable original due date has passed, a belated return for AY 2026-27 may generally be furnished by 31 December 2026 or before completion of assessment, whichever is earlier, subject to the law and your case. Late filing can affect loss carry-forward, interest, fees and other consequences. Do not assume that every taxpayer has the same due date or that filing after the deadline is consequence-free.\n\nWhich year are you filing? Income earned from 1 April 2025 to 31 March 2026 is generally reported in the return for Assessment Year 2026-27. The Income-tax Act, 2025 applies from 1 April 2026, but returns relating to FY 2025-26/AY 2026-27 continue under the Income-tax Act, 1961 framework. Do not confuse AY 2026-27 with Tax Year 2026-27, which relates to income earned from 1 April 2026 to 31 March 2027 and is filed later.\n\nWho may need ITR filing assistance? Salaried employees, pensioners, freelancers, consultants, proprietors, partners, directors, investors, taxpayers with rental income and people with foreign income or assets may have different reporting requirements. Whether filing is mandatory depends on the statutory conditions and the taxpayer's facts, not only whether TDS has already been deducted.\n\n1. Identify every income source\nMake a list of salary, pension, interest, rent, business or professional receipts, capital gains, dividends, foreign income and any other applicable income. Not every taxpayer has all these categories, but missing a small bank interest amount or a securities transaction can create a mismatch. If you have freelance income, organise invoices, receipts, expense records and business-related bank entries.\n\n2. Collect common documents\nDepending on your situation, you may need PAN and identity details, Form 16, salary slips, bank interest certificates, annual bank statements, rent or housing-loan records, eligible deduction proofs, capital-gains statements, securities broker reports and records of tax already paid. Business and professional taxpayers may need books, turnover details, expense records and applicable financial statements. Keep documents for the full year, not only the last few months.\n\n3. Reconcile AIS, TIS and Form 26AS\nReview the Annual Information Statement (AIS), Taxpayer Information Summary (TIS) and Form 26AS where applicable. Compare the information with your own records. These statements are useful checks, but they should not replace your source documents or your responsibility to report income correctly. If an item appears unfamiliar, investigate it and follow the applicable process for feedback or correction where available. Do not ignore a mismatch simply because the amount is small.\n\n4. Select the appropriate ITR form\nThe correct form depends on factors such as taxpayer category, income sources, business or professional activity, capital gains and other conditions in the current instructions. Do not select a form solely because it was used last year. For AY 2026-27, use the notified ITR forms and instructions under the Income-tax Act, 1961. Review the current Income Tax Department guidance for the assessment year and seek professional review if you have multiple income types, foreign assets or income, complex capital gains, or business income.\n\n5. Review deductions, exemptions and tax regime choices\nClaim only deductions and benefits for which you qualify and can support with records. Check the applicable tax regime rules and the effect of your choices for the relevant year. Do not assume that a deduction is available merely because you made a payment; eligibility, limits and documentation matter. Keep proofs and calculations with your tax records.\n\n6. Check tax payments and credits\nCompare TDS, TCS, advance tax and self-assessment tax details with available statements and payment challans. Check the amount, taxpayer details and relevant financial year. If a credit is missing or differs, investigate before filing and follow the applicable correction route. Do not enter a tax credit without support.\n\n7. Review before submission\nBefore filing, confirm personal details, bank account information, income totals, deductions, tax regime, tax credits and tax payable or refund position. Check that the selected form is suitable and that schedules relevant to your income have been completed. Keep a copy of the final return and supporting calculations.\n\n8. Complete post-filing verification\nFiling and verification are separate steps where verification is required. Complete verification within the applicable time limit and save the acknowledgement and confirmation. Track any later communication or refund status through official channels. Do not share passwords, OTPs or full login credentials with an untrusted person.\n\nCommon ITR mistakes\n- Forgetting savings-account interest or other small income.\n- Reporting figures without reconciling AIS, TIS, Form 26AS and source records.\n- Choosing a form without reviewing the current eligibility rules.\n- Claiming unsupported deductions or missing required disclosures.\n- Entering incorrect bank details.\n- Forgetting verification after submission.\n- Waiting until the last minute to collect capital-gains or business records.\n- Confusing FY 2025-26/AY 2026-27 with Tax Year 2026-27.\n- Assuming a single due date applies to salaried, business and audit taxpayers.\n\nA simple workflow is to collect documents, classify income, reconcile tax statements, determine the applicable form, calculate the tax, review the return, submit it, verify it and archive the acknowledgement. Keep a record of the assumptions and supporting documents used.\n\nHow FileFast Global can help\nFileFast Global helps organise income and tax records, review common statement mismatches and prepare eligible taxpayers' returns based on the information provided. Fees depend on income sources and complexity and are confirmed before work starts. Cases involving complex foreign income, residency questions or specialised tax issues may need additional specialist advice.\n\nOfficial sources\n- Income Tax Department ITR FAQs: https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/income-tax-returns-faq\n- Income Tax Department e-Filing portal: https://www.incometax.gov.in/iec/foportal/\n- CBDT/PIB announcement of the AY 2026-27 audit-case extension: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2316050\n\nRelated service: ITR filing.\n\nDisclaimer: General information only, not individual tax advice. Due dates, forms and consequences depend on the taxpayer category, applicable law, notifications and facts. Verify the current portal status and official circulars before filing."
  },
  {
    "_id": "starter-blog-3",
    "slug": "fssai-registration-basics",
    "category": "Business Compliance",
    "title": "FSSAI Registration and Licence Guide for Food Businesses",
    "excerpt": "Understand how to prepare for FSSAI registration or licensing, which business details to collect and common application mistakes to avoid.",
    "metaTitle": "FSSAI Registration Guide for Food Businesses in India",
    "metaDescription": "A practical guide to FSSAI registration and licensing, business activity classification, documents, application preparation and renewal checks.",
    "content": "FSSAI registration and licence guide for food businesses\n\nFood businesses must identify the appropriate food-safety registration or licence for their activity. The correct route can depend on the kind of food business, scale of operations, location, turnover or capacity criteria and current Food Safety and Standards Authority of India (FSSAI) rules. Do not assume that every food business uses the same application category.\n\nWhich businesses should assess the requirement?\nExamples include food manufacturers, restaurants, caterers, cloud kitchens, retailers, distributors, storage operators, transporters, repackers, importers and certain home-based food businesses. The category and requirements depend on what the business actually does. A business that both manufactures and sells food may need a different assessment from a small retailer.\n\nInformation to collect before applying\nPrepare the legal name and constitution of the business, applicant and authorised-person details, contact information, operating address, nature of food activity and any information about manufacturing or storage capacity requested for the applicable category. Keep premises evidence and other supporting documents relevant to the business type available. The official application system may request additional information based on the activity and category.\n\nChoose the activity accurately\nDescribe the actual operation rather than selecting a category based only on the lowest fee or shortest form. For example, preparing food, repacking a product, storing food and distributing packaged products are not necessarily the same activity. If you operate more than one activity or location, assess each applicable requirement. Confirm the current classification and eligibility criteria before paying or submitting.\n\nApplication preparation workflow\n1. Map the business activities and operating locations.\n2. Identify the category using current official FSSAI guidance.\n3. Collect the identity, constitution, premises and activity-specific documents.\n4. Check that the business name and address are consistent across records.\n5. Complete the application carefully and review all declarations.\n6. Respond to any official clarification or inspection requirement.\n7. Save the registration or licence, note the validity and maintain a renewal reminder.\n\nCommon mistakes\n- Selecting a category that does not match the actual business activity.\n- Entering a different business address from the supporting records.\n- Omitting an activity or additional location.\n- Uploading incomplete, unclear or outdated documents.\n- Treating registration as a substitute for food-safety practices and record keeping.\n- Missing a renewal or failing to update information when circumstances change.\n\nWhat happens after approval?\nKeep the registration or licence accessible at the business premises as required, follow applicable food-safety and hygiene requirements, maintain relevant records, and monitor the validity and conditions of the approval. The licence does not remove other obligations that may apply, such as local trade permissions, tax registrations, labour requirements or fire and premises rules. These are separate questions and depend on the location and business model.\n\nHow FileFast Global can help\nFileFast Global can help organise application details, identify the documents to prepare and support the submission process based on the business information supplied. The applicable category and approval remain subject to current rules and authority review. We do not promise a guaranteed approval or timeline.\n\nBefore applying, verify the latest category criteria, fee and document requirements through official FSSAI resources. This article is general information, not legal advice."
  },
  {
    "_id": "starter-blog-4",
    "slug": "global-tax-readiness-indian-businesses",
    "category": "Global Business",
    "title": "Global Tax Readiness Checklist for Indian Businesses Expanding Overseas",
    "excerpt": "A cross-border planning checklist for Indian founders selling abroad, hiring overseas or opening a new international operation.",
    "metaTitle": "Global Tax Readiness Checklist for Indian Businesses",
    "metaDescription": "Plan cross-border growth with a checklist covering markets, indirect tax, invoicing, contracts, records, hiring and local professional advice.",
    "content": "Global tax readiness: a checklist for Indian businesses expanding overseas\n\nSelling internationally can create tax, registration, invoicing, customs, employment and record-keeping questions in both India and the destination market. The right answer depends on what you sell, where customers are located, how goods move, where people work and which legal entities sign the contracts. A checklist helps you identify questions early; it cannot replace country-specific advice.\n\n1. Map the business model\nWrite down the countries where you have customers, suppliers, inventory, staff, agents, contractors or offices. Identify whether you sell goods, digital products, software, consulting or other services. Note where the service is delivered, where goods are stored and dispatched, and which entity receives payment. These details may affect indirect tax, customs, income tax and reporting obligations.\n\n2. Understand indirect tax and registration triggers\nDo not assume that an Indian GST registration automatically covers foreign obligations. A destination market may have VAT, GST, sales tax or other registration rules based on sales, customer type, local inventory, marketplace arrangements or business presence. Thresholds, registration requirements and filing frequency differ by jurisdiction and can change. Ask a qualified local adviser to confirm the rules before trading at scale.\n\n3. Review export and import documentation\nFor goods, map invoices, shipping documents, customs declarations, product classification, origin and any licence or product-safety requirements. For services, preserve contracts, statements of work, invoices, evidence of delivery and payment records. Indian exporters should also check the applicable GST export treatment, documentation and any relevant LUT or refund process with a qualified adviser for their case.\n\n4. Design invoicing and accounting early\nSet up a consistent process for invoice numbering, currencies, exchange rates, tax treatment, credit notes, refunds and payment-provider fees. Reconcile gross sales to net settlements rather than treating the amount deposited by a marketplace as the full sales value. Keep separate records for taxes collected, refunds, chargebacks, platform fees and currency conversion. Confirm whether local invoice fields or retention periods apply.\n\n5. Check contracts, entity and permanent establishment questions\nDecide which entity contracts with the customer, owns intellectual property, hires staff and bears commercial risk. A local office, employee, dependent agent or other activity can raise tax or registration questions. Do not assume that having no incorporated subsidiary automatically means there are no local tax obligations. Get jurisdiction-specific advice before setting up a local presence or signing material contracts.\n\n6. Plan for employees and contractors\nHiring abroad can involve payroll withholding, social contributions, employment law, worker classification, benefits and registration. Contractor status is not determined by the label in a contract alone. Before hiring, ask local professionals to review the proposed arrangement and the responsibilities of the Indian and overseas entities.\n\n7. Prepare a document pack\nMaintain incorporation records, ownership and director details, PAN and GST information, bank details, contracts, sample invoices, marketplace agreements, projected sales by country, product or service descriptions, shipping flows and existing tax registrations. A structured pack helps advisers answer specific questions faster and reduces repeated document requests.\n\n8. Create a compliance calendar\nList registrations, periodic returns, payment dates, annual reports, renewal dates and record-retention requirements by jurisdiction. Assign an owner for each task and keep proof of filing and payment. Review the calendar when you enter a new market, change platforms, cross a threshold or begin holding stock overseas.\n\nA practical first-month action plan\nWeek one: map customers, products, goods movement, payment flows and people. Week two: gather contracts, invoices and company records. Week three: ask India-side and destination-country advisers to assess registration, invoicing and reporting. Week four: configure accounting codes, document storage and a compliance calendar before scaling marketing or inventory.\n\nHow FileFast Global supports cross-border readiness\nFileFast Global can help organise India-side tax and compliance records and coordinate questions that need country-specific specialists. The service scope should clearly state which jurisdiction and tasks are covered. International tax outcomes depend on facts and local law, so no universal checklist can determine every obligation.\n\nDisclaimer: General educational information, not country-specific tax or legal advice. Confirm requirements with qualified professionals in each relevant jurisdiction."
  },
  {
    "_id": "starter-blog-5",
    "slug": "documents-required-for-gst-return-filing",
    "category": "GST",
    "title": "Documents Required for GST Return Filing: GSTR-1 and GSTR-3B Checklist",
    "excerpt": "A detailed return-preparation checklist for sales, purchases, GSTR-2B, credit notes, exports, e-commerce settlements and reconciliation.",
    "metaTitle": "GST Return Filing Documents Checklist: GSTR-1 & 3B",
    "metaDescription": "Prepare sales registers, invoices, purchase records, GSTR-2B, credit notes, export documents and marketplace reports for GST return filing.",
    "content": "Documents required for GST return filing: a practical checklist\n\nThe documents needed for GST return filing depend on the taxpayer's business model, return period, transaction volume and applicable scheme. Collecting records before preparing the return helps identify differences early. Do not file a Nil return or claim input tax credit solely because a summary appears blank or an amount appears in a portal statement; review the underlying transactions and applicable rules.\n\nA. Core records to collect\n- GSTIN, return period and details of the filing scheme.\n- Sales register and tax invoices.\n- Purchase register and relevant expense invoices.\n- Credit notes, debit notes and amendment details.\n- Previous GSTR-1 and GSTR-3B, plus unresolved reconciliation items.\n- GST portal liability and ledger details relevant to the period.\n- HSN summary and e-invoice information where applicable.\n- E-way bill data, export records, LUT details or other supporting documents where relevant.\n\nB. For GSTR-1\nOrganise outward supplies by the applicable reporting category, including B2B invoices, B2C supplies, exports, credit/debit notes and amendments. Check customer GSTINs, invoice dates and numbers, taxable values, place-of-supply details, tax rates and tax amounts. Review HSN reporting and e-invoice details where applicable. E-commerce sellers should reconcile platform reports to their own sales records, including cancellations, returns and adjustments. Avoid uploading raw marketplace totals without understanding whether the report shows order value, shipped sales, returns or net settlement.\n\nC. For GSTR-3B\nPrepare a summary of outward tax liability, eligible input tax credit, reversals or other adjustments, and tax already paid or payable. Compare the sales summary with GSTR-1 and accounting records. Reconcile purchase data with GSTR-2B and inspect the underlying invoices. GSTR-2B is a useful source for reconciliation but does not by itself establish that every listed credit is eligible. Review business use, restrictions, documentation and other conditions that apply to the claim.\n\nD. E-commerce marketplace sellers\nFor platforms such as online marketplaces, gather order or sales reports, returns and cancellations, fee invoices, settlement statements, tax collected at source (where applicable), and payment gateway or bank reports. Keep sales and platform deductions separate. The net amount deposited into the bank is not necessarily the taxable sales value. Reconcile the gross transaction value, customer refunds, platform fees, taxes collected and settlement adjustments so each amount is classified correctly.\n\nE. Exports and zero-rated supplies\nKeep export invoices, shipping or service evidence, payment records and the documents relevant to the chosen export procedure. If a Letter of Undertaking or refund process applies, retain the related acknowledgement and working papers. The correct reporting depends on the transaction and current rules, so review each export category rather than treating all overseas receipts identically.\n\nF. Reconciliation before filing\n1. Match the sales register to invoices and the relevant marketplace or bank data.\n2. Check invoice classifications, GSTINs, tax rates and credit notes.\n3. Compare purchase records with GSTR-2B and identify missing or ineligible items.\n4. Reconcile GSTR-1 totals with the output liability working for GSTR-3B.\n5. Review cash and credit ledger balances and any earlier-period adjustments.\n6. Resolve material differences or document the reason and treatment.\n7. Confirm the final summary with the responsible person before submission.\n8. Save filed returns, acknowledgements and supporting calculations.\n\nWhen is a Nil return appropriate?\nA Nil return should be used only when the facts and applicable portal rules support it. Check for reportable outward supplies, credit notes, amendments, liability, eligible or reversed ITC and other relevant entries for the period. If the business had no sales but had other reportable transactions or tax obligations, the correct return may not be Nil. When uncertain, examine the records and current instructions before filing.\n\nCommon errors to avoid\n- Treating bank settlement as the sales value.\n- Ignoring credit notes, returns or amendments.\n- Claiming all credit in GSTR-2B without eligibility checks.\n- Using a previous period's tax rate or customer classification without review.\n- Reporting exports or marketplace transactions in the wrong category.\n- Filing Nil without checking all transactions and adjustments.\n- Failing to retain a copy of the filed return and working papers.\n\nRelated reading and services\nIf you are registering for the first time, read our GST registration documents checklist and GST registration address proof guide. For filing assistance, see our GSTR-1 filing and GSTR-3B filing services.\n\nFileFast Global can help organise records, reconcile marketplace data and prepare the return for review. The scope and fee depend on transaction volume and complexity and are confirmed before work begins.\n\nDisclaimer: General information only. GST law, portal functionality and filing instructions can change. Check current official guidance for the relevant period."
  },
  {
    "_id": "starter-blog-6",
    "slug": "gst-registration-address-proof",
    "category": "GST",
    "title": "GST Registration Address Proof: Owned, Rented, Shared and Coworking Premises",
    "excerpt": "Understand how to prepare address evidence for different premises arrangements and reduce avoidable inconsistencies in a GST application.",
    "metaTitle": "GST Registration Address Proof: Documents & Checklist",
    "metaDescription": "See GST address proof documents for owned, rented, leased and consent premises, based on the GST Portal checklist. Prepare your application accurately.",
    "content": "GST registration address proof: documents and checklist by premises type\n\nThe GST registration application requires evidence for the principal place of business. The supporting document depends on how the applicant occupies the premises. The GST Portal's current registration guidance identifies different evidence for owned, rented or leased, and consent-based premises. Use the checklist below alongside the latest portal instructions; the proper document set depends on the facts and the application.\n\nQuick GST address proof checklist\n- Owned premises: a document supporting ownership, such as the latest property-tax receipt, municipal khata copy or electricity bill copy.\n- Rented or leased premises: a valid rent or lease agreement, together with a supporting document relating to the lessor's ownership of the premises, such as a latest property-tax receipt, municipal khata copy or electricity bill copy.\n- Premises used with consent: a consent letter, together with supporting premises/ownership proof relating to the person giving consent, such as a municipal khata copy or electricity bill copy.\n- Shared premises: the GST Portal guidance says the consent-based document approach may also be used for shared properties; ensure the actual arrangement and consent are genuine and documented.\n- Additional place of business: prepare the corresponding proof for each additional location that needs to be declared.\n\n1. Owned premises\nIf the business operates from property owned by the applicant or relevant business, keep suitable ownership-related records available. Depending on the case, these may include property-tax or municipal records, utility records or other supporting evidence accepted for the application. A utility bill may help support the address but should not be assumed to establish every ownership or occupancy fact on its own.\n\n2. Rented or leased premises\nPrepare the rent or lease agreement and supporting premises or owner records relevant to the case. Check that the agreement identifies the parties and property clearly and is current for the period of use. If the address appears differently across documents, determine the correct form and gather appropriate supporting evidence rather than editing documents. Do not submit an agreement for premises the business is not authorised to use.\n\n3. Premises used with consent\nWhere the applicant uses premises with the owner's permission rather than under a conventional rent agreement, a consent letter and supporting proof relating to the owner or premises may be relevant. The letter should accurately describe the arrangement and the location. Confirm what the current portal instructions require for the particular case.\n\n4. Shared offices and coworking spaces\nCoworking arrangements can involve dedicated offices, shared desks, virtual-office services or other contractual structures. These are not identical. Review the actual agreement, the rights it grants, the documents available from the provider and whether the arrangement supports the business address declaration under current rules. Do not assume that buying a virtual-office package automatically guarantees GST registration approval.\n\n5. Additional places of business\nIf the business operates from more than one location, assess whether other places need to be declared and what records support them. Warehouses, branches or other locations may have separate implications depending on the facts. Keep a list of addresses and the business activity carried on at each.\n\nAddress consistency checklist\n- Use the complete and accurate address, including unit or door number, street, locality, city, state and PIN code.\n- Check spelling and formatting across the application and supporting documents.\n- Make sure the applicant's name and the relevant owner, tenant or entity details are understandable.\n- Use clear, complete scans and include all relevant pages.\n- Confirm the document supports the actual occupancy or consent arrangement.\n- Keep contact details available in case clarification or verification is requested.\n- Never alter, fabricate or misrepresent a document.\n\nIf a clarification notice is received\nRead the notice carefully and identify the exact point that needs clarification. Check the application, submitted documents and actual premises arrangement. Prepare a concise response supported by genuine evidence and submit it through the correct portal workflow within the applicable deadline. If the notice is unclear or the facts are complicated, obtain professional help promptly. A response should address the question asked, not simply upload unrelated papers.\n\nOther documents may still be needed\nAddress proof is only one part of the application. Depending on the entity, the applicant may also need PAN, identity and contact details, constitution documents, authorised-signatory details and other supporting records. Review the full GST registration documents checklist before applying.\n\nHow FileFast Global can help\nFileFast Global can review the premises arrangement, help organise the available documents and identify obvious consistency issues before the application is prepared. Approval and processing time depend on the facts and the tax authority's review; no outcome or timeline can be guaranteed.\n\nDisclaimer: General information only. Confirm the current GST portal instructions and applicable law for your circumstances."
  },
  {
    "_id": "starter-blog-7",
    "slug": "gst-registration-for-ecommerce-sellers",
    "category": "GST",
    "title": "GST for E-commerce Sellers in India: Registration, Marketplace Reports and Returns",
    "excerpt": "A practical GST preparation guide for online sellers, covering business model checks, marketplace statements, returns, TCS reconciliation and filing records.",
    "metaTitle": "GST for E-commerce Sellers: Registration and Return Checklist",
    "metaDescription": "Understand GST preparation for e-commerce sellers, including registration questions, marketplace sales, returns, TCS statements and GSTR-1/GSTR-3B records.",
    "content": "GST for e-commerce sellers in India: what to organise before selling online\n\nSelling through an online marketplace adds reporting and reconciliation work to ordinary bookkeeping. The exact GST treatment depends on what you sell, whether you sell goods or services, the platform arrangement, where your customers are located and the current law. Registration exceptions and marketplace rules can be specific, so do not rely on a generic statement that every seller must register or that every seller is exempt.\n\n1. Review the registration position first\nBefore listing products, map your business constitution, product or service category, turnover, states involved and the marketplace model. Certain activities and seller categories can have specific registration rules or conditions. Confirm the current position with official GST guidance or a qualified adviser for your facts. Do not select an approach based only on advice intended for a different product category or platform.\n\n2. Separate sales from settlements\nMarketplace payouts commonly reflect several items: customer transactions, cancellations, refunds, platform fees, shipping or fulfilment charges, taxes collected or withheld, reserves and settlement adjustments. The amount deposited into the bank is therefore not necessarily the sales value to report. Keep the gross sales report, returns report, fee invoices and settlement statement separately.\n\n3. Build a monthly or quarterly source pack\nCollect the marketplace sales report for the relevant period, order and return details, credit notes, fee invoices, settlement statements, TCS information where applicable, bank or payment gateway records and your own sales register. Preserve the report date range and export version. If several platforms are used, reconcile each separately before combining the figures for the return.\n\n4. Reconcile GSTR-1\nClassify transactions according to the applicable reporting tables and facts. Review B2B customer details, B2C sales, credit notes, amendments, exports and other relevant categories. Check invoice values, dates, tax rates and place-of-supply details. Do not assume a marketplace report's internal labels map directly to GST return tables without checking the meaning of each field.\n\n5. Reconcile GSTR-3B and input tax credit\nPrepare output liability from the underlying sales records and compare it with the return working. For purchases and platform expenses, keep tax invoices and compare relevant data with GSTR-2B. Check whether each credit is eligible and properly documented before claiming it. A fee invoice or portal entry should not be treated as automatically eligible without considering the applicable conditions.\n\n6. Understand TCS and settlement adjustments\nWhere tax collected at source under GST applies, reconcile the relevant marketplace statement with the portal records and your books. TCS is not the same as sales revenue and should not simply be deducted from taxable sales. Track gross sales, refunds, fees, tax collections and settlement amounts in separate columns so that each item can be mapped correctly.\n\n7. Handle cancellations and returns carefully\nIdentify whether an order was cancelled before supply, a completed sale was returned, a credit note was issued or a marketplace adjusted a later settlement. These events may have different accounting and reporting effects. Match adjustments to the original transaction and retain supporting records. Avoid subtracting the same return twice because it appears in both an order report and a settlement report.\n\nA simple reconciliation table\nFor each platform and tax period, maintain: gross transaction amount, cancellations, customer returns, credit notes, taxable value, tax amount, platform fees, GST on fees, TCS where applicable, other adjustments and net settlement. Add source-file names and notes for differences. This creates an audit trail and makes it easier to explain why the bank deposit differs from reported sales.\n\nCommon online seller mistakes\n- Reporting net payout as gross sales.\n- Mixing platform fees with sales returns.\n- Treating TCS as a reduction of taxable turnover.\n- Missing credit notes or duplicated returns.\n- Claiming input tax credit without checking invoice details and eligibility.\n- Combining multiple marketplaces without a platform-wise reconciliation.\n- Filing Nil because there were no payouts, even though transactions or adjustments exist.\n- Failing to save source reports used to prepare the return.\n\nRecommended workflow\nDownload reports for the exact period, save original copies, reconcile each platform, investigate differences, classify sales and adjustments, review GST liability and eligible ITC, confirm the summary and file the applicable returns. Keep acknowledgements and working papers with the books.\n\nHow FileFast Global can help\nFileFast Global supports GST return preparation and marketplace-data reconciliation based on the reports provided. Fees depend on platform count, invoice volume and reconciliation complexity. We confirm the scope before starting.\n\nDisclaimer: General information only. Marketplace arrangements and GST requirements differ; verify the current rules that apply to your business."
  },
  {
    "_id": "starter-blog-8",
    "slug": "gstr-1-vs-gstr-3b",
    "category": "GST",
    "title": "GSTR-1 vs GSTR-3B: Differences, Reconciliation and Common Errors",
    "excerpt": "Learn what each GST return reports, how the figures should be reconciled and what to check before filing.",
    "metaTitle": "GSTR-1 vs GSTR-3B: Key Differences and Reconciliation",
    "metaDescription": "Understand GSTR-1 and GSTR-3B, compare outward-supply reporting with summary tax liability, and follow a practical reconciliation checklist.",
    "content": "GSTR-1 vs GSTR-3B: how the returns differ and why reconciliation matters\n\nGSTR-1 and GSTR-3B serve different purposes. GSTR-1 reports details of outward supplies in the applicable tables, while GSTR-3B is a summary return used to report tax liability, eligible input tax credit and related amounts. The figures should be consistent where they relate to the same period and transactions, but the returns are not interchangeable.\n\nWhat does GSTR-1 generally cover?\nGSTR-1 contains outward-supply details such as applicable B2B invoices, B2C supplies, exports, credit notes, debit notes and amendments. The exact tables and reporting requirements depend on the taxpayer and transaction. Correct customer GSTINs, invoice values, tax rates, dates and classification are important because errors can affect the recipient's records and later reconciliations.\n\nWhat does GSTR-3B generally cover?\nGSTR-3B summarises output tax liability, eligible input tax credit, reversals or adjustments and the resulting payment position. It is not a substitute for maintaining invoice-level records. Before preparing it, review the sales summary, purchase records, GSTR-2B and portal ledgers as relevant. Input tax credit should be claimed only after checking eligibility and applicable restrictions.\n\nWhy can figures differ?\nDifferences can arise from credit notes, amendments, timing, classification errors, missing invoices, prior-period adjustments, export or marketplace reporting, rounding, or incorrect source data. A difference is a signal to investigate, not an instruction to force one return to match by changing a genuine transaction. Record the reason and treatment for every material variance.\n\nA practical reconciliation workflow\n1. Freeze the source data for the tax period and keep original exports.\n2. Reconcile sales register totals to invoice records and the applicable GSTR-1 working.\n3. Check B2B GSTINs, B2C classification, export treatment, credit notes and amendments.\n4. Compare the outward tax liability working with the GSTR-3B summary.\n5. Reconcile purchase records to GSTR-2B and inspect supporting invoices.\n6. Review ITC eligibility, reversals and other adjustments under current rules.\n7. Check portal liability, cash ledger and credit ledger details.\n8. Resolve differences or document a supportable explanation before filing.\n9. Review the final summary and preserve acknowledgements and working papers.\n\nExample: marketplace seller\nSuppose a marketplace report shows gross customer transactions, then lists refunds, platform fees, tax on fees, TCS and a net payout. The net payout is not automatically the sales figure for GSTR-1. Reconcile gross transactions and returns to the sales register, treat fees and taxes on fees according to their own records, and reconcile TCS separately where applicable. Use the correct reporting and credit treatment for each item rather than subtracting everything from sales.\n\nWhat if there were no sales?\nNo sales do not automatically answer every question about the return. Review inward supplies, input tax credit, reversals, credit notes, adjustments and other reportable amounts. File Nil only if the facts and current portal rules support it. If there is tax liability or another relevant entry, the return may require reporting even when sales were zero.\n\nCommon mistakes\n- Treating GSTR-1 as a tax-payment return or GSTR-3B as invoice-level sales reporting.\n- Changing invoice dates or values to force the returns to match.\n- Ignoring credit notes, amendments or prior-period adjustments.\n- Claiming all credit in GSTR-2B without eligibility review.\n- Using net marketplace settlements as taxable turnover.\n- Filing Nil without checking all entries.\n- Failing to save reconciliation workings.\n\nRelated services: GSTR-1 filing and GSTR-3B filing. For new registrations, see the GST registration documents checklist.\n\nFileFast Global can help prepare return data, reconcile sales and purchase records, and explain differences before filing. The actual treatment depends on the records and applicable GST rules.\n\nDisclaimer: General information only, not advice for a specific transaction. Confirm the current portal instructions and applicable law for the relevant period."
  },
  {
    "_id": "starter-blog-9",
    "slug": "gst-input-tax-credit-checklist",
    "category": "GST",
    "title": "GST Input Tax Credit Checklist: How to Review ITC Before GSTR-3B",
    "excerpt": "A practical review process for purchase invoices, GSTR-2B, business use, restricted credits and documentation before claiming ITC.",
    "metaTitle": "GST Input Tax Credit Checklist Before GSTR-3B Filing",
    "metaDescription": "Use this GST ITC checklist to reconcile purchase invoices with GSTR-2B, review eligibility and restrictions, and document credit decisions.",
    "content": "GST input tax credit checklist: review before claiming ITC\n\nInput tax credit (ITC) can reduce the net GST payable when a registered taxpayer meets the applicable conditions. But a purchase invoice or an entry in GSTR-2B does not automatically mean that the full tax amount can be claimed. Eligibility, business use, supporting documents, restrictions and current rules must be reviewed.\n\n1. Collect the purchase records\nPrepare the purchase register, tax invoices, debit notes, credit notes, import documents where relevant, expense invoices and previous-period ITC workings. Keep the supplier GSTIN, invoice number, date, taxable value and tax amount visible. Separate business purchases from personal or non-business expenditure.\n\n2. Reconcile against GSTR-2B\nCompare invoice-level records with GSTR-2B for the relevant period. Identify missing invoices, differences in values, duplicate entries, credit notes and invoices appearing in a different period. Follow up with suppliers when appropriate and document unresolved differences. GSTR-2B is an important reconciliation tool, not a blanket approval of every credit shown.\n\n3. Check basic eligibility and restrictions\nReview the conditions and restrictions that apply to the particular purchase and taxpayer. Consider whether the goods or services are used for business, whether the document is valid, whether the credit is restricted or blocked, and whether reversals or other adjustments apply. Some categories of expenditure have special limitations; do not apply a universal percentage or rule without checking the current law and facts.\n\n4. Check invoice and supplier details\nVerify that the invoice belongs to the business, the supplier details are credible, tax has been charged appropriately and the invoice has not been duplicated. Check credit notes and amendments that reduce or change the original claim. Keep evidence of the transaction and business purpose.\n\n5. Review timing and reversals\nITC treatment can depend on the tax period, payment and other conditions under current law. If a credit is deferred, reversed or reclaimed, keep a clear working showing the original amount, reason, period and later treatment. Do not carry forward an unexplained difference from one month to another.\n\n6. Reconcile before GSTR-3B\nPrepare a schedule with invoice value, tax amount, GSTR-2B status, eligibility conclusion, credit claimed, credit deferred or reversed and supporting notes. Reconcile the final eligible amount to the GSTR-3B working. Review output liability and other adjustments separately so that ITC decisions are not mixed with sales reporting.\n\nCommon ITC errors\n- Claiming every amount appearing in GSTR-2B without review.\n- Claiming an invoice twice.\n- Ignoring supplier credit notes.\n- Treating personal expenses as business inputs without analysing eligibility.\n- Missing restrictions or required reversals.\n- Failing to keep supporting invoices and payment records.\n- Carrying forward differences without a documented explanation.\n\nWhat to retain\nKeep invoices, purchase-register exports, GSTR-2B copies, supplier communications, eligibility workings and the filed return acknowledgement. A consistent paper trail helps answer later questions and makes future-period reconciliation easier.\n\nHow FileFast Global can help\nFileFast Global can help compare purchase records with GSTR-2B, organise the ITC working and identify differences that need review. Final credit treatment depends on the documents, facts and applicable law.\n\nDisclaimer: General information only. ITC rules can be detailed and change over time; confirm the rules applicable to the relevant transaction and period."
  },
  {
    "_id": "starter-blog-10",
    "slug": "gst-return-filing-calendar-and-preparation",
    "category": "GST",
    "title": "GST Return Filing Calendar: How to Prepare Each Tax Period",
    "excerpt": "Build a repeatable GST compliance routine for data collection, reconciliation, return review, payment checks and record retention.",
    "metaTitle": "GST Return Filing Due Dates & Monthly Checklist (2026)",
    "metaDescription": "Understand monthly GST returns, QRMP quarterly filing, GSTR-1, GSTR-3B, IFF and payment checkpoints. Use this practical GST compliance calendar.",
    "content": "GST return filing calendar: monthly, quarterly and QRMP compliance checklist\n\nGST return due dates depend on the taxpayer's registration type, filing frequency, turnover, scheme, tax period and any government extension. A calendar is a planning tool, not a substitute for checking the due date displayed on the GST Portal for the relevant GSTIN and period. The steps below help businesses organise their records and avoid last-minute filing errors.\n\nQuick reference: which return routine applies?\n- Monthly filers: generally prepare and file GSTR-1 and GSTR-3B every month. The commonly applicable statutory due dates are the 11th of the following month for GSTR-1 and the 20th for GSTR-3B, subject to applicable rules, notifications and extensions.\n- QRMP taxpayers: eligible taxpayers may file GSTR-1 and GSTR-3B quarterly while paying tax monthly. Quarterly GSTR-1 is generally due on the 13th of the month following the quarter. Quarterly GSTR-3B is generally due on the 22nd or 24th of that month depending on the State/UT group.\n- QRMP monthly payments: for the first two months of a quarter, tax is generally paid through Form PMT-06 by the 25th of the following month, using the applicable fixed-sum or self-assessment method.\n- IFF: QRMP taxpayers may optionally furnish eligible B2B invoices, debit notes and credit notes for the first two months of a quarter. The usual IFF cut-off is the 13th of the following month. IFF is optional and is not a replacement for the quarterly GSTR-1.\n\nImportant: These are general due-date patterns, not a guarantee for every tax period. Government notifications can change dates. Always confirm the live due date on the GST Portal's Returns Dashboard for the relevant GSTIN.\n\nStep 1: Confirm the tax period and return scheme\nAt the start of each period, confirm the GSTIN, registration type, filing frequency and applicable returns. Check whether the taxpayer is monthly or has opted for QRMP. QRMP is generally available to eligible taxpayers with aggregate annual turnover up to ₹5 crore, subject to portal conditions and the latest rules. Do not assume eligibility from turnover alone; check the taxpayer's portal profile and return-filing status.\n\nStep 2: Set a document cut-off\nRequest sales registers, purchase registers, tax invoices, credit and debit notes, marketplace reports, export records, e-invoice or e-way bill summaries where relevant, and prior-period reconciliation notes. Keep original source files and record when each report was downloaded. Flag missing information before preparing returns.\n\nStep 3: Reconcile sales and purchases\nMatch sales records to invoices and marketplace settlement reports. Compare purchase records with GSTR-2B and inspect supporting invoices. Review customer GSTINs, place of supply, tax rates, credit notes, amendments and other adjustments. For e-commerce sellers, separately reconcile gross sales, cancellations, refunds, platform fees, TCS and net bank settlements. Do not treat net settlement as taxable turnover without reconciliation.\n\nStep 4: Prepare GSTR-1 and review outward supplies\nClassify B2B, B2C, export, credit/debit note and other outward-supply details correctly. Check GSTINs, invoice numbers, dates, taxable values, tax rates, place of supply and HSN details. Review amendments and ensure that the return reflects genuine transactions for the correct period. Generate and review the summary before filing.\n\nStep 5: Reconcile GSTR-2B and prepare GSTR-3B\nReview eligible and ineligible input tax credit against GSTR-2B, invoices, receipt of goods or services and the applicable ITC conditions. Identify missing supplier invoices, duplicate entries, credit notes, reversals and blocked credits. Prepare the GSTR-3B liability and ITC working from verified records; investigate differences instead of forcing figures to match.\n\nStep 6: Review payment and portal ledgers\nCheck the tax payable, available electronic credit ledger, cash ledger, challans, interest and late fee. For QRMP taxpayers, track monthly PMT-06 payments for the first two months and reconcile those payments when filing the quarterly GSTR-3B. Keep challan and payment evidence.\n\nStep 7: File and archive\nComplete the applicable portal steps, verify filing status and download the filed return and acknowledgement. Save returns, source reports, reconciliation workings, challans and approvals in folders labelled by GSTIN and tax period. Restrict access to sensitive data and never share passwords or OTPs through unsecured channels.\n\nA practical internal monthly workflow\n- Days 1–5: collect sales, purchase, marketplace and bank/settlement records.\n- Days 6–9: reconcile outward supplies, GSTR-2B, ITC and tax adjustments.\n- Before the portal due date: review return summaries, obtain approval, arrange tax payment and file.\n- After filing: download acknowledgements, update the compliance tracker and record unresolved issues for the next period.\n\nFor QRMP taxpayers, add a separate reminder for the monthly PMT-06 payment and optional IFF in the first two months, followed by quarterly GSTR-1 and GSTR-3B filing in the third month.\n\nCommon process failures\n- Assuming every GSTIN has the same filing frequency.\n- Using a due date from an old calendar without checking extensions.\n- Receiving incomplete reports from marketplaces or accounting systems.\n- Mixing GSTINs or tax periods in one workbook.\n- Using net bank deposits as sales.\n- Ignoring GSTR-2B differences or blocked-credit rules.\n- Forgetting QRMP monthly payments because the returns are quarterly.\n- Filing without a documented review or preserving proof of filing.\n\nFor multi-GSTIN businesses, maintain separate workpapers for each GSTIN and tax period, then use a consolidated tracker for management visibility. Assign an owner to each task and track documents received, reconciliation completed, return prepared, approval, payment, filing and acknowledgement.\n\nOfficial resources to check\n- GST Portal Returns Dashboard: https://www.gst.gov.in/\n- QRMP scheme and IFF guidance: https://tutorial.gst.gov.in/userguide/returns/FAQs_change_profile.htm\n- GSTR-3B filing guide: https://tutorial.gst.gov.in/userguide/returns/Create_and_Submit_GSTR3B.htm\n- GSTR-1 filing guide: https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm\n\nFileFast Global can help businesses organise GST records, reconcile sales and purchase data, and prepare GSTR-1 and GSTR-3B based on the information provided. Scope and fees depend on GSTIN count, transaction volume and complexity.\n\nDisclaimer: General information only, not tax or legal advice for a specific case. Confirm the current due date, eligibility and filing instructions on the GST Portal and applicable notifications for your GSTIN and tax period.\nAt the start of each period, confirm the GSTIN, filing frequency, applicable returns and any scheme or special condition. Check whether the taxpayer is monthly or quarterly under the applicable arrangement and whether a special notification or extension affects the period.\n\nStep 2: Set a document cut-off\nAsk for sales registers, purchase registers, invoices, credit and debit notes, marketplace reports, export records, e-invoice or e-way bill summaries where relevant, and prior-period reconciliation notes. Keep the original source files and record when each report was downloaded. If information is missing, flag it before preparing the return.\n\nStep 3: Reconcile sales and purchases\nMatch sales records to invoices and settlement reports. Compare purchase records with GSTR-2B and inspect supporting invoices. Review customer GSTINs, tax rates, credit notes, returns, amendments and other adjustments. For e-commerce sellers, separate gross sales, refunds, platform fees, taxes collected and net settlement.\n\nStep 4: Prepare the returns\nPrepare GSTR-1 using the applicable outward-supply classifications. Prepare the GSTR-3B working from the reviewed tax liability, eligible ITC and other adjustments. Check that related figures are consistent and investigate differences. Never change a genuine invoice date or transaction value simply to bypass a portal validation or monthly restriction.\n\nStep 5: Review payment and portal ledgers\nCheck the tax payable, available credit and cash ledger, challans and any earlier-period balance or liability. Ensure the responsible person understands the payment amount and filing status. Keep proof of payment and the filed return acknowledgement.\n\nStep 6: File and archive\nComplete the applicable portal steps and verify the filing status. Save the filed returns, acknowledgements, source reports and reconciliation workings in a folder labelled with the GSTIN and tax period. Restrict access to sensitive data and avoid sending passwords or OTPs through unsecured channels.\n\nA simple internal timeline\n- Early in the period: request records and confirm filing requirements.\n- After receiving data: reconcile sales, purchases and platform statements.\n- Before submission: review variances, tax liability, ITC and payment.\n- After filing: save acknowledgements, update the compliance tracker and record open issues for the next period.\n\nCommon process failures\n- Starting after the due date is close.\n- Receiving incomplete reports from different platforms.\n- Mixing periods or GSTINs in the same workbook.\n- Using net bank deposits as sales.\n- Ignoring unresolved GSTR-2B differences.\n- Filing without a documented review.\n- Failing to preserve proof of filing.\n\nFor multi-GSTIN businesses, maintain separate workpapers for each GSTIN and period, then use a consolidated tracker only for management visibility. Assign an owner to each task and keep a status field for documents received, reconciliation complete, return prepared, approved, filed and acknowledgement saved.\n\nFileFast Global can help businesses organise GST records and prepare GSTR-1 and GSTR-3B based on the information provided. Scope and fees depend on transaction volume and complexity.\n\nDisclaimer: General information only. Always verify the current due date and filing instructions for your GSTIN and period through official GST resources."
  },
  {
    "_id":"starter-blog-2026-tax-transition",
    "slug":"income-tax-act-2025-ay-2026-27-tax-year-transition-guide",
    "category":"Income Tax",
    "title":"Income Tax Act 2025: AY 2026-27 vs Tax Year 2026-27 Explained",
    "excerpt":"A practical guide to the Indian income-tax transition, including which Act applies to FY 2025-26 and FY 2026-27.",
    "metaTitle":"Income Tax Act 2025: AY 2026-27 vs Tax Year 2026-27",
    "metaDescription":"Understand the transition from assessment year to tax year and how to organise records for FY 2025-26 and FY 2026-27.",
    "content":"## The key distinction\nIncome earned from 1 April 2025 to 31 March 2026 is reported for AY 2026-27 under the Income-tax Act, 1961. Income earned from 1 April 2026 to 31 March 2027 falls under the Income-tax Act, 2025 and is described as Tax Year 2026-27. The date you file a return does not, by itself, determine which Act applies.\n\n## Quick comparison\n- FY 2025-26 income: AY 2026-27, old Act and applicable old-Act forms.\n- FY 2026-27 income: Tax Year 2026-27, new Act and forms notified for that tax year.\n- Earlier-year proceedings generally continue under the applicable earlier law, subject to transitional provisions.\n\n## Records to keep separate\n1. Maintain separate folders and ledgers for each financial/tax year.\n2. Reconcile salary, business receipts, interest, capital gains and other income to source documents.\n3. Keep TDS/TCS certificates, challans and bank records with the correct period.\n4. Review AIS, TIS and Form 26AS where applicable.\n5. Confirm the correct AY or Tax Year and current return form on the official portal before filing.\n\n## Common mistakes\nDo not select Tax Year 2026-27 for FY 2025-26 income. Do not assume that filing after 1 April 2026 moves earlier income into the new Act. Do not mix tax payments or records from different periods.\n\n## How FileFast can help\nFileFast Global can help organise income records, reconcile tax statements and prepare a filing checklist. Scope and fees depend on income sources and complexity.\n\n## Official sources\nIncome Tax Department FAQs: https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/%20income%20tax%20returns-faq\nNew Act FAQs: https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/objective-and-scope-new-act-faq\n\nGeneral information only. Check current official forms, notifications and instructions for the relevant year."
  },
  {
    "_id":"starter-blog-2026-gstr2b-checklist",
    "slug":"gstr-2b-itc-reconciliation-monthly-checklist",
    "category":"GST",
    "title":"GSTR-2B and ITC Reconciliation: A Monthly Checklist for Businesses",
    "excerpt":"A practical monthly workflow to compare purchase registers with GSTR-2B, investigate differences and review ITC eligibility.",
    "metaTitle":"GSTR-2B ITC Reconciliation: Monthly GST Checklist",
    "metaDescription":"Learn how to reconcile purchase invoices with GSTR-2B, investigate mismatches and review eligible ITC before GSTR-3B.",
    "content":"## Why reconciliation matters\nGSTR-2B is an important input-tax-credit reconciliation source, but an invoice appearing in the statement does not automatically make the credit eligible. Review the statutory conditions, documents, receipt of goods or services, business use and restrictions.\n\n## Monthly process\n1. Export the purchase register with supplier GSTIN, invoice number/date, taxable value, tax and ledger.\n2. Download the relevant GSTR-2B and preserve the original file.\n3. Match supplier GSTIN, invoice number, date and tax amounts.\n4. Identify invoices in books but missing in GSTR-2B, entries not in books, duplicates, amendments, credit notes and tax/value mismatches.\n5. Follow up with suppliers where corrections may be needed. Do not alter genuine source records simply to force a match.\n6. Test eligibility separately, including section 16 conditions, section 17(5) restrictions, business use and applicable reversals.\n7. Reconcile the eligible amount to the relevant GSTR-3B tables and retain a working paper.\n\n## Example\nIf a purchase invoice is recorded in the books but does not appear in the period's GSTR-2B, verify the invoice, receipt and supplier details, contact the supplier and assess the legal conditions and timing. Do not assume the credit is either automatically available or permanently lost without reviewing the facts.\n\n## Monthly checklist\n- Purchase register complete.\n- GSTR-2B downloaded and archived.\n- Missing and duplicate documents investigated.\n- Goods/services receipt checked.\n- Blocked and ineligible ITC reviewed.\n- Reversals and permitted reclaims documented.\n- GSTR-3B figures tied to the approved reconciliation.\n\n## Official sources\nCGST Act: https://cbic-gst.gov.in/hindi/CGST-bill-e.html\nCBIC Circular 170/02/2022-GST: https://cbic-gst.gov.in/pdf/Circular-170-02-2022-GST.pdf\nCBIC ITC Rules: https://cbic-gst.gov.in/input-tax-credit-rules.html\n\nFileFast Global can assist with purchase-register and GSTR-2B reconciliation based on the records supplied. General information only; check current law and portal instructions before filing."
  },
  {
    "_id":"starter-blog-2026-travel-food-itc",
    "slug":"gst-itc-on-travel-hotel-food-and-client-meetings",
    "category":"GST",
    "title":"Can a Business Claim GST ITC on Travel, Hotel and Food Expenses?",
    "excerpt":"Understand the ITC review for business travel, hotel accommodation, restaurant meals and client meetings under sections 16 and 17(5).",
    "metaTitle":"GST ITC on Travel, Hotel and Food Expenses",
    "metaDescription":"A practical guide to GST input tax credit on travel, hotel and food expenses, including blocked-credit rules and statutory exceptions.",
    "content":"## Business purpose alone is not enough\nAn expense incurred during a business trip does not automatically qualify for input tax credit. The recipient must satisfy section 16 conditions and review restrictions under section 17(5) of the CGST Act.\n\n## Travel and transport\nIdentify the exact transport service, invoice, recipient, business purpose and applicable restriction. Passenger travel and other transport categories may have specific treatment. Do not assume every ticket or travel charge carries eligible ITC.\n\n## Hotel accommodation\nAccommodation for a genuine business trip may be considered under the general ITC conditions. Check the invoice, recipient GSTIN, place of supply, business use and receipt of service. Keep the itinerary, approval and meeting or consultation purpose with the invoice. A bill carrying another person's GSTIN should not automatically be claimed by the business.\n\n## Restaurant meals and food\nSection 17(5)(b) generally blocks ITC on food and beverages, outdoor catering and specified related supplies, subject to statutory exceptions. These include certain cases where the inward supply is used to make an outward taxable supply of the same category or as an element of a taxable composite or mixed supply. A further exception concerns specified supplies that an employer is legally required to provide under applicable law. Review the exact statutory wording and facts.\n\nA client meeting or business discussion does not, by itself, remove the blocked-credit restriction on a restaurant meal. Calling it business promotion or client entertainment does not change the nature of the supply.\n\n## Documents to retain\n- Tax invoice and supplier GSTIN.\n- Correct recipient details and GSTIN.\n- Travel approval, itinerary and business-purpose note.\n- Proof the service was received.\n- ITC eligibility decision and reversal working, where relevant.\n\n## Before claiming, ask\nIs the supply used for business? Is the prescribed document available? Has the service been received? Are applicable invoice and statement conditions met? Is the credit blocked by section 17(5)? Does a specific statutory exception apply? Are place-of-supply and recipient details correct? Record the reasoning.\n\n## Official source\nCGST Act, sections 16 and 17: https://cbic-gst.gov.in/hindi/CGST-bill-e.html\nCBIC ITC Rules: https://cbic-gst.gov.in/input-tax-credit-rules.html\n\nFileFast Global can review expense invoices and prepare an ITC classification note. This article is general information, not a blanket approval to claim credit; obtain a transaction-specific review."
  },
  {
    "_id":"starter-blog-2026-payroll-compliance",
    "slug":"payroll-processing-epf-esi-pt-compliance-india",
    "category":"Payroll & Labour Compliance",
    "title":"Payroll Processing in India: EPF, ESI, Professional Tax and TDS Checklist for Employers",
    "excerpt":"A practical employer guide to monthly payroll, salary calculations, payslips, EPF, ESI, Professional Tax, salary TDS and employee exit records.",
    "metaTitle":"Payroll Compliance India: EPF, ESI, PT & TDS Checklist",
    "metaDescription":"Understand monthly payroll processing in India, employee records, EPF, ESI, Professional Tax, salary TDS, payslips and employer compliance checks.",
    "content":"## Payroll processing in India: a monthly employer checklist\nPayroll is more than transferring salaries. Employers need a reliable monthly process for collecting attendance, approving salary inputs, calculating gross-to-net pay, preparing payslips, recording payroll entries and reviewing applicable statutory deductions. Exact obligations depend on the establishment, employee category, state, wage structure and current law.\n\n## 1. Maintain an accurate employee master\nMaintain each employee's legal name, date of joining, PAN, bank details, work location, employment category, salary structure and approved changes. Record UAN and ESI insurance details where applicable. Restrict access to personal data and use role-based permissions. Do not send Aadhaar, bank details or other sensitive employee records through unsecured public channels.\n\n## 2. Collect and approve monthly payroll inputs\nBefore each payroll cut-off, collect attendance, paid and unpaid leave, overtime, shift allowances, incentives, commissions, reimbursements, loans, advances, new joiners, exits and salary revisions. Ask an authorised manager to approve changes. Keep a dated audit trail of inputs and approvals so corrections can be traced.\n\n## 3. Calculate gross-to-net salary\nApply the approved salary structure and calculate earnings, taxable components, reimbursements and deductions. Check unpaid leave, arrears, bonus, incentives and recoveries. Review the applicable tax treatment of salary components and employee declarations. The employer should approve the final payroll register before salary disbursement.\n\n## 4. EPF: review coverage and contributions\nThe Government announced that the EPF wage ceiling for mandatory coverage increased from ₹15,000 to ₹25,000 per month with effect from 17 September 2026. Employers should review employee coverage and payroll configuration in light of the applicable notification and EPFO implementation instructions. The commonly stated contribution structure is 12% employee and 12% employer, subject to the applicable scheme, wage definition, statutory limits and special cases. Do not automatically apply a ceiling or contribution base without checking the employee's membership history, establishment coverage and current official instructions.\n\n## 5. ESI: check coverage and contribution rules\nReview establishment applicability, employee eligibility, wage definition and contribution period before calculating ESI. The Social Security (Central) Rules, 2026 prescribe contribution rates of 3.25% for the employer and 0.75% for the employee. Confirm the operative wage ceiling, coverage rules and implementation notifications for the relevant period before deciding whether an employee is covered. Keep the contribution calculation and payment evidence with payroll records.\n\n## 6. Professional Tax is state-specific\nProfessional Tax rules, slabs, exemptions, enrolment and payment dates differ by state and sometimes by local authority. For employees working in Tamil Nadu, employers should verify the current applicable state/local-body schedule and relevant payment process for the establishment's location. Employers with staff in multiple states must not apply one state's slab to every employee.\n\n## 7. Salary TDS and income-tax declarations\nCollect employee tax-regime declarations and supporting information through a controlled process. Calculate salary TDS using rules applicable to the tax year, consider previous-employer salary where declared, and reconcile deductions with deposits and quarterly statements. Issue salary TDS certificates within prescribed timelines. Changes to income-tax forms and reporting formats should be checked against the relevant tax period; do not use a form solely because it was used last year.\n\n## 8. Payslips, payroll registers and accounting entries\nProvide employees with clear payslips showing earnings, deductions and net pay. Maintain a payroll register, bank payment reconciliation and accounting journal summary. Reconcile payroll liabilities with challans and statutory records. Investigate differences between payroll calculations, bank transfers and ledger postings before closing the month.\n\n## 9. New joiners, exits and full-and-final settlement\nUpdate the employee master promptly for joiners and exits. Check notice pay, unpaid salary, leave encashment, incentives, recoveries, loans, statutory deductions and return of company property. Full-and-final calculations should follow applicable law, employment terms and current rules. Keep approvals and settlement workings.\n\n## 10. Monthly employer payroll checklist\n- Approve attendance, leave and overtime.\n- Confirm new joiners, exits and salary revisions.\n- Validate employee bank, PAN, UAN and ESI details where applicable.\n- Review gross-to-net salary calculations.\n- Check EPF and ESI coverage and contribution workings.\n- Apply correct state-wise Professional Tax rules.\n- Calculate salary TDS and reconcile tax deposits.\n- Generate payslips and payroll registers.\n- Reconcile salary payments and payroll ledgers.\n- Save statutory challans, returns and approval records.\n\n## 11. What does outsourced payroll cost?\nPayroll providers use per-employee monthly or fixed-package pricing. Publicly advertised Indian examples include ₹2,999 per month for a limited payroll package and ₹4,999 for a starter package for up to 25 employees. These packages are not directly comparable: check whether statutory filings, TDS returns, employee helpdesk, full-and-final settlements and government charges are included. FileFast Global's introductory payroll-processing scope starts at ₹1,499 per month for up to five employees, covering one monthly payroll run and payslip preparation. Statutory compliance and additional work are separately quoted.\n\n## How FileFast Global can help\nFileFast Global supports small businesses and growing employers with monthly payroll preparation, salary calculations, payslips, payroll registers and coordination of applicable EPF, ESI, Professional Tax and salary TDS work. We review headcount, work locations, salary structure, registrations and the existing process, then provide a written scope, document checklist, monthly cut-off calendar and fee quotation. Statutory filings and payments are included only when expressly agreed and properly authorised.\n\n## Frequently asked questions\n### Does payroll processing automatically include PF and ESI filing?\nNo. Basic salary processing and statutory calculations or filings are distinct deliverables. Confirm the exact scope in writing.\n\n### Can a company outsource payroll for five employees?\nYes. A small employer can outsource monthly salary calculations and payslips, subject to secure data handling and agreed approvals.\n\n### Is Professional Tax the same across India?\nNo. Professional Tax is state-specific. The applicable schedule depends on the employee's work location and relevant state/local rules.\n\n### Does payroll service include salary disbursement?\nNot automatically. Payroll calculation, bank-file preparation and actual payment authorisation are separate activities. The employer should retain control of bank approvals and fund transfers.\n\n### Are statutory government payments included in the service fee?\nNo. Government contributions, taxes, penalties and other statutory amounts are separate from the professional service fee.\n\n## Official references\n- Ministry of Labour & Employment: https://labour.gov.in/\n- EPFO: https://www.epfindia.gov.in/\n- ESIC: https://www.esic.gov.in/\n- Income Tax Department: https://www.incometax.gov.in/\n- Tamil Nadu Commercial Taxes Department: https://ctd.tn.gov.in/\n\nThis article is general information, not legal, tax, labour-law or payroll advice. Contribution rates, wage definitions, coverage thresholds, forms and deadlines may change. Verify the latest Gazette notifications and official portal instructions for the relevant payroll period before processing."
  },
  {
    "_id":"starter-blog-2026-monthly-bookkeeping",
    "slug":"monthly-bookkeeping-checklist-small-business-india",
    "category":"Accounting & Bookkeeping",
    "title":"Monthly Bookkeeping Checklist for Small Businesses in India",
    "excerpt":"A practical month-end accounting checklist covering sales, purchases, expenses, bank reconciliation, GST data, receivables, payables and management reports.",
    "metaTitle":"Monthly Bookkeeping Checklist for Small Businesses in India",
    "metaDescription":"Use this monthly bookkeeping checklist to organise sales, expenses, bank reconciliation, GST records, receivables, payables and business accounts in India.",
    "content":"## Monthly bookkeeping checklist for small businesses in India\nBookkeeping is the regular recording and organisation of business transactions. It helps business owners understand cash movement, monitor customer and supplier balances, prepare reliable tax information and identify missing records before month-end. A good monthly process is not simply entering invoices: it also checks whether the books agree with bank records and supporting documents.\n\n## 1. Collect all records for the month\nKeep sales invoices, credit notes, purchase invoices, expense bills, receipts, payment proofs, bank statements, cash records, loan statements and payment-gateway or marketplace settlement reports together. Ask staff to submit missing bills promptly. Keep personal and business transactions separate and identify any owner drawings, capital introduced or reimbursements correctly.\n\n## 2. Record sales and other income\nEnter sales invoices and credit notes with the correct date, customer, taxable value, tax breakup, invoice number and payment terms. Record other operating income, interest and refunds in the appropriate ledger. Compare the sales register with invoices issued and available GST records. For online sellers, reconcile gross orders, cancellations, returns, platform fees, settlements and TCS rather than treating the net bank payout as sales.\n\n## 3. Record purchases and business expenses\nCapture supplier details, invoice dates, invoice numbers, expense category, amount and payment status. Keep evidence for business expenses and classify personal, capital and revenue items correctly. For GST-registered businesses, review supplier GSTIN and invoice details and maintain a separate process to assess ITC eligibility. An accounting entry alone does not establish that input tax credit is legally available.\n\n## 4. Reconcile every bank and payment account\nMatch book entries with bank statements for each account and identify deposits, transfers, bank charges, interest, cheque payments, UPI collections, card settlements and unexplained differences. Prepare a bank reconciliation statement and follow up on old outstanding items. Reconcile payment gateways and marketplace settlements separately where the business uses them.\n\n## 5. Review GST records and purchase matching\nFor applicable GST registrations, compare the sales register with outward-supply data and review purchase records against the relevant GSTR-2B information. Identify missing invoices, credit notes, duplicate entries, supplier differences and ineligible or restricted credits for review. Keep the books, GST workings and filed returns consistent, while recognising that GST eligibility and reporting follow their own statutory rules.\n\n## 6. Review receivables and payables\nPrepare a customer-wise list of unpaid invoices and supplier-wise list of bills due. Check old balances, advances, credit notes and disputed items. Follow up on overdue customer amounts and confirm supplier balances where needed. Ageing reports help the owner see where cash may be delayed or obligations are approaching.\n\n## 7. Record payroll, TDS and statutory liabilities where applicable\nPost salary and reimbursement entries from approved payroll records. Reconcile statutory deductions, TDS/TCS, PF, ESI and other applicable liabilities with challans and supporting registers. Confirm applicability, deduction timing and payment dates separately; bookkeeping does not replace the required statutory filings or payments.\n\n## 8. Check loans, assets and stock\nRecord loan instalments by separating principal and interest using lender statements. Update purchases and disposals of fixed assets and maintain supporting schedules. Businesses holding inventory should reconcile stock records and investigate shortages, damaged goods, returns and valuation differences. These tasks may require additional information or a separate scope for complex businesses.\n\n## 9. Prepare a month-end review\nAfter entries and reconciliations, review the trial balance and unusual ledger balances. Depending on the agreed engagement, prepare a monthly profit and loss summary, balance sheet, cash-flow summary and receivable/payable ageing. Compare results with the previous month and budget where reliable comparative data exists. Explain material variances instead of relying only on totals.\n\n## 10. Keep a repeatable document and approval process\nUse a monthly folder structure and a fixed submission date. Assign one person to approve expenses and clarify unclear transactions. Preserve invoices, bank statements, reconciliation files and reports securely. Give accounting-system access only through appropriate user permissions; never share passwords or OTPs in ordinary email or chat.\n\n## How much does monthly bookkeeping cost?\nFees generally depend on transaction volume, number of bank accounts, inventory, branches, marketplace settlements, backlog and the reports required. Published Indian service-provider packages reviewed for this guide commonly start around ₹1,999–₹2,999 per month for limited-volume plans, with higher fees for more transactions and broader reporting. FileFast Global's introductory starter offer is ₹1,499 per month for up to 50 transactions and one bank account reconciliation, subject to the stated scope. GST, TDS, payroll, inventory and backlog work are not included unless separately agreed. Confirm the transaction definition and written deliverables before comparing prices.\n\n## When should a business outsource bookkeeping?\nConsider outsourced support if entries are regularly delayed, bank balances do not match books, GST records are difficult to reconcile, customer or supplier balances are unclear, or the owner cannot get a dependable monthly view of profit and cash. Before appointing a provider, agree the software, transaction cap, document handover process, review responsibility, report frequency, data access and exit process.\n\n## How FileFast Global can help\nFileFast Global offers monthly bookkeeping support for proprietors, freelancers, startups and small businesses. The starter scope covers up to 50 agreed transactions and one bank account reconciliation per month. Additional accounts, higher volumes, marketplace reconciliation, GST/TDS return filing, payroll, inventory, prior-period clean-up and advanced MIS are scoped and quoted separately. We confirm the deliverables and professional fee before work begins.\n\n## Frequently asked questions\n### Does bookkeeping include GST return filing?\nNot automatically. GST return preparation and filing are separate compliance services unless specifically included in a written package.\n\n### Can you maintain books in Tally or Zoho Books?\nThe software and access method are agreed during onboarding based on the business's existing records, workflow and reporting needs.\n\n### What is counted as a transaction?\nThe engagement should define this in writing. Sales invoices, purchase bills, expense vouchers, receipts, payments and journal entries may each count depending on the agreed method. Bank-feed lines should not be double-counted where already represented by an invoice or voucher.\n\n### Can you update old or pending accounts?\nBacklog and prior-period clean-up are separate projects. The period, record condition and transaction volume are reviewed before a quotation is issued.\n\n### Does bookkeeping include audit or certification?\nNo. Statutory audit, independent assurance and regulated certification are not part of ordinary bookkeeping and must be provided by appropriately authorised professionals.\n\n## Official references and further reading\n- GST Portal: https://www.gst.gov.in/\n- Income Tax Department: https://www.incometax.gov.in/\n- Ministry of Corporate Affairs: https://www.mca.gov.in/\n- ICAI: https://www.icai.org/\n\nThis article is general educational information, not legal, tax or audit advice. Requirements differ by business structure, applicable law and facts. Obtain a transaction-specific review where necessary."
  },
  {
    "_id":"starter-blog-2026-tds-quarterly",
    "slug":"tds-return-filing-quarterly-checklist-form-24q-26q-27q",
    "category":"TDS",
    "title":"TDS Return Filing in India: New Forms for Tax Year 2026-27",
    "excerpt":"Understand TDS return filing for FY 2025-26 and the new Tax Year 2026-27 forms, quarterly statements, challan reconciliation and correction support.",
    "metaTitle":"TDS Return Filing India: Forms 24Q, 26Q & New TY 2026-27 Forms",
    "metaDescription":"TDS return filing for businesses and employers. Understand old FY 2025-26 forms, new TY 2026-27 Forms 138, 140 and 144, due dates and reconciliation.",
    "content":"## TDS return filing in India: important form changes from 1 April 2026\nTax deduction at source (TDS) requires accurate deduction, timely deposit, reporting and certificate issuance. India's transition to the Income-tax Act, 2025 and Income-tax Rules, 2026 changes the form numbers for deductions and statements relating to Tax Year (TY) 2026-27 onwards. Businesses filing returns in November 2026 may still have to use the old forms for FY 2025-26 periods and the new forms for TY 2026-27 periods. Always select the form based on the date and tax period of the transaction, not simply the date on which you prepare the return.\n\n## 1. Old forms and new forms: quick comparison\nFor deductions relating to FY 2025-26 and earlier, the familiar forms continue to apply to the relevant periods: Form 24Q for salary TDS, Form 26Q for specified resident non-salary payments, Form 27Q for specified non-resident payments and Form 27EQ for TCS statements.\n\nFor Tax Year 2026-27 onwards, the corresponding regular statement forms include Form 138 for salary TDS, Form 140 for non-salary TDS on resident payments, Form 144 for TDS on specified payments to non-residents and Form 143 for TCS. Check exact applicability and reporting fields in the current Income Tax Department/Protean utilities.\n\n## 2. Quarterly filing due dates\nThe standard quarterly statement schedule is generally: quarter ending 30 June – 31 July; 30 September – 31 October; 31 December – 31 January; and 31 March – 31 May of the following financial year. Specific extensions, transition provisions or form-specific rules may apply. For TCS, verify the applicable statement and due date separately. Check the current portal rather than relying on an old calendar.\n\n## 3. TDS deposit deadlines\nFor many non-government deductors, tax deducted during April to February is generally deposited by the 7th of the following month, while deductions made in March are generally deposited by 30 April. Government deductors and specified transactions can follow different procedures. Certain property, rent, contractor/professional and other specified transactions use challan-cum-statement mechanisms rather than the ordinary quarterly statement. Check the current rules and correct form for the transaction date.\n\n## 4. Special challan-cum-statement transactions\nUnder the old regime, Forms 26QB, 26QC, 26QD and 26QE applied to specified transactions such as purchase of immovable property, rent payments by specified individuals/HUFs, certain contractor or professional payments and specified virtual digital asset transactions. For transactions on or after 1 April 2026, the Income Tax Department's transition guidance states that new common Form 141 is used for the corresponding challan-cum-TDS statement categories under the new regime. Confirm exact applicability before filing.\n\n## 5. Documents and data to collect\n- General ledger and expense ledgers for the reporting period.\n- Payroll register and employee tax working for salary deductions.\n- Vendor, contractor and professional payment registers.\n- Deductee name, PAN and residential status.\n- Nature of payment, applicable provision, threshold and rate analysis.\n- Date of credit/payment and actual deduction date.\n- Lower or nil deduction certificates, where applicable.\n- Challan details, BSR code, deposit date, serial number and amount.\n- Prior-quarter statements, acknowledgements and correction history.\n\n## 6. Reconcile TDS with books and challans\nCompare each deduction with the underlying invoice, payroll or ledger entry. Verify the correct deduction trigger, recipient status, nature of payment, rate and timing under the law applicable to that period. Match tax deposited to challan particulars and confirm that the challan is allocated correctly in the statement. Investigate short deductions, excess deductions, unmatched challans and duplicate entries before filing.\n\n## 7. Validate PAN and deductee details\nCheck PAN validity/status, names, deductee category, payment amounts, dates, nature of payment and applicable code fields. Incorrect PAN or recipient details can lead to processing defaults or tax-credit mismatches. Use the current prescribed utility and validate the return file before upload. Keep a copy of the validation report and final submitted file.\n\n## 8. Filing, certificates and post-filing review\nSubmit the statement through the prescribed Income Tax Department/Protean channel and retain the acknowledgement or token number. Monitor processing status and review defaults, short-deduction or interest computations and correction requirements. Issue the applicable TDS certificate within the prescribed time. If a correction statement is needed, use the relevant period's form and current correction utility; do not assume old and new form formats are interchangeable.\n\n## 9. Common TDS compliance mistakes\n- Using Form 24Q/26Q/27Q for a period governed by the new Tax Year 2026-27 forms.\n- Applying new forms to an old FY 2025-26 period without checking transition guidance.\n- Selecting the wrong statement for salary, resident non-salary, non-resident or TCS transactions.\n- Missing the monthly TDS deposit deadline.\n- Mismatch between books, challans and statement totals.\n- Incorrect PAN, deductee status, payment date or nature-of-payment code.\n- Failing to issue certificates or review processing defaults.\n- Using an outdated utility or file format.\n\n## 10. How FileFast Global can help\nFileFast Global supports businesses and employers with TDS data review, deduction and challan reconciliation, quarterly statement preparation, correction support and compliance tracking. We first identify the relevant tax period and applicable form regime, then review the records and prepare the statement based on the information and authorisations provided. Fees depend on deductee volume, number of statements, correction complexity and nature of payments.\n\n## Official references\n- Income Tax Department – Tax Deductor Guide: https://www.incometaxindia.gov.in/en/tax-deductor\n- Income Tax Department – TDS Compliance and transition FAQs: https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/tds-compliance\n- Protean – TDS/TCS return preparation utilities and forms: https://tinpan.proteantech.in/downloads/e-tds/eTDS-download-regular.html\n- Income Tax Department e-Filing portal: https://www.incometax.gov.in/\n\nThis article is general information, not tax advice. The applicable form, due date, rate and procedure depend on transaction date, deductor/deductee category and law applicable to the period. Verify current official portal guidance and utility before filing."
  },
  {
    "_id":"starter-blog-2026-udyam-msme",
    "slug":"udyam-msme-registration-documents-benefits-and-process",
    "category":"Business Registration",
    "title":"Udyam MSME Registration: Eligibility, Documents, Benefits and Process",
    "excerpt":"Understand who can register as an MSME, what information is needed for Udyam registration and what to check after receiving the certificate.",
    "metaTitle":"Udyam MSME Registration: Eligibility, Documents & Process",
    "metaDescription":"A practical guide to Udyam registration in India, including eligibility, Aadhaar and PAN details, investment and turnover classification and post-registration checks.",
    "content":"## What is Udyam registration?\nUdyam is the Government of India's online registration framework for eligible micro, small and medium enterprises. Registration is based on the information and identifiers prescribed by the portal. It is not a substitute for GST registration, a trade licence, FSSAI approval or other activity-specific permissions.\n\n## Who may register?\nEligible enterprises carrying on manufacturing, services or both may apply, subject to the current MSME classification rules. The classification uses investment in plant and machinery or equipment and annual turnover criteria. Check the current thresholds and aggregation rules on the official portal before deciding the category.\n\n## Information to keep ready\n- Aadhaar details of the proprietor or the relevant authorised person, as required by the portal.\n- PAN of the enterprise or applicant, as applicable.\n- GSTIN where applicable under the current rules.\n- Business name, address, commencement details and activity information.\n- Bank account details and IFSC.\n- NIC activity classification and employee information, where requested.\n\nThe portal may retrieve or validate some information from government databases. Enter details consistently and do not share OTPs or credentials with an unauthorised person.\n\n## Registration process\n1. Open the official Udyam portal.\n2. Select the appropriate new-registration workflow.\n3. Complete Aadhaar verification as required.\n4. Enter PAN and enterprise information.\n5. Review the activity, address, bank and contact details.\n6. Submit the application and retain the generated registration number and certificate.\n7. Check that the certificate reflects the correct enterprise details and activity.\n\n## What Udyam does not replace\nUdyam registration does not itself authorise every business activity. Depending on the business, separate GST, FSSAI, local trade, Shops and Establishments, factory, professional or sector-specific approvals may still be required. It also does not guarantee a loan, subsidy, tender award or payment recovery. Benefits depend on the relevant scheme and its conditions.\n\n## After registration\nKeep enterprise details current, monitor classification changes, ensure PAN/GST information remains consistent and review the eligibility conditions of any scheme before applying. Preserve the certificate and the supporting records.\n\n## How FileFast Global can help\nFileFast Global can help assess the information required, prepare the application details and review the certificate after registration. Any scheme or benefit should be assessed separately against its current eligibility rules.\n\n## Official source\nGovernment of India Udyam portal: https://udyamregistration.gov.in/\n\nThis guide is general information. Use only the official portal and check current notifications and eligibility conditions."
  },
  {
    "_id":"starter-blog-2026-lut-exports",
    "slug":"gst-lut-export-without-payment-of-igst-guide",
    "category":"GST & Exports",
    "title":"GST LUT for Exporters: How to Export Without Payment of IGST",
    "excerpt":"A practical overview of Letter of Undertaking under GST, who may use it, records to maintain and how to monitor export proceeds and compliance.",
    "metaTitle":"GST LUT for Exporters: Export Without Payment of IGST",
    "metaDescription":"Understand GST LUT filing for exports without payment of IGST, eligibility, supporting records, export evidence and compliance checks.",
    "content":"## What is an LUT under GST?\nA registered person making eligible zero-rated supplies may furnish a Letter of Undertaking (LUT) to export goods or services without payment of integrated tax, subject to the conditions in the IGST Act, CGST Rules and current notifications. An LUT is not a general exemption from GST compliance; the supplier must still report the supplies correctly and satisfy the applicable conditions.\n\n## Who can furnish an LUT?\nThe facility is available to eligible registered exporters who meet the prescribed conditions. Certain persons or circumstances may be excluded under the rules or notifications. Check the current eligibility requirements and portal validations before filing.\n\n## Before filing\nKeep the GSTIN, authorised signatory details, previous LUT reference where relevant, witness details if requested by the portal and the declarations required by the current online form. Ensure the authorised signatory is validly mapped and can complete portal verification.\n\n## After filing: maintain export evidence\nFor goods, preserve the export invoice, shipping bill, bill of export where applicable, customs/export documentation, transport evidence and relevant realisation records. For services, retain the agreement or purchase order, invoice, proof of service delivery, recipient and place-of-supply analysis, foreign inward remittance or other permitted realisation evidence, and correspondence supporting the export transaction. The exact evidence depends on the nature of supply and applicable rules.\n\n## Return reporting and reconciliation\nReconcile export invoices with the GST return tables, shipping bill data where relevant, books, foreign currency receipts and bank realisation evidence. Check invoice numbers, dates, taxable values, currency conversion, recipient details and tax treatment. Investigate amendments and credit notes. An LUT does not remove the requirement to report zero-rated supplies accurately.\n\n## Common mistakes\n- Assuming an LUT automatically proves that a transaction qualifies as export.\n- Using an incorrect place-of-supply or recipient analysis for services.\n- Failing to reconcile export invoices with returns and customs/bank records.\n- Not monitoring the prescribed realisation period and extension or tax-payment consequences where applicable.\n- Treating every overseas customer payment as proof of an export of services.\n\n## How FileFast Global can help\nFileFast Global can assist with LUT filing support, export invoice review, GST return reporting and reconciliation of export records. The zero-rated status and documentation must be assessed against the actual contract, recipient, place of supply and applicable statutory conditions.\n\n## Official resources\nCBIC, IGST Act and GST rules: https://cbic-gst.gov.in/\nGST Portal: https://www.gst.gov.in/\n\nThis article is general information. Confirm current law, notifications, realisation timelines and portal instructions before relying on an LUT."
  },
  {
    "_id":"starter-blog-2026-marketplace-gst",
    "slug":"gst-compliance-amazon-flipkart-meesho-sellers-india",
    "category":"E-commerce GST",
    "title":"GST Compliance for Amazon, Flipkart and Meesho Sellers in India",
    "excerpt":"A practical guide to marketplace seller GST registration, order reports, returns, TCS reconciliation, credit notes and monthly records.",
    "metaTitle":"GST for Amazon, Flipkart & Meesho Sellers: Compliance Guide",
    "metaDescription":"Understand GST registration, marketplace TCS, GSTR-1, GSTR-3B and settlement reconciliation for Amazon, Flipkart and Meesho sellers.",
    "content":"## Why marketplace GST needs a separate monthly review\nSelling through an e-commerce operator creates multiple data streams: customer orders, cancellations, returns, marketplace fees, settlements, tax collected at source and the seller's own books. The marketplace settlement amount is not the same as taxable turnover. Sellers should reconcile source reports before preparing GST returns.\n\n## 1. Confirm the registration position\nReview the nature of goods or services, turnover, states from which supplies are made, marketplace model and current statutory provisions. Special rules and notifications may apply to certain small suppliers making specified supplies through e-commerce operators. Do not assume that every seller has identical registration requirements; verify the current conditions and the operator's onboarding requirements.\n\n## 2. Build a monthly source-data pack\nDownload order-level sales, returns, cancellations, invoices, credit notes, fee invoices, settlement statements and TCS reports from each marketplace. Preserve the original exports and note the report period and download date. Keep each platform separate before combining the final reconciliation.\n\n## 3. Reconcile sales and returns\nMatch order IDs and invoice references to the seller's books. Separate taxable value, GST rate, tax amount, shipping or other charges where relevant, cancelled orders and customer returns. Ensure credit notes and amendments are reflected in the correct period and reported consistently.\n\n## 4. Reconcile marketplace TCS\nCompare the operator's TCS statement with the electronic cash ledger and books. Identify differences in GSTIN, tax period, taxable net supplies and adjustments for returns. TCS is a tax credit mechanism; it is not a substitute for reporting the underlying outward supplies correctly.\n\n## 5. Review marketplace fees and ITC\nCollect fee and service invoices issued by each platform. Match the supplier GSTIN, invoice details and tax amounts to the purchase register and GSTR-2B. Check section 16 conditions and section 17(5) restrictions before claiming credit. Do not treat every deduction from a settlement as an eligible ITC item.\n\n## 6. Prepare GSTR-1 and GSTR-3B working papers\nMap invoice-level sales to the correct GSTR-1 tables and reconcile taxable value and tax by rate and place of supply. Tie the outward tax liability and eligible ITC to the GSTR-3B working paper. Investigate differences before filing rather than forcing totals to match.\n\n## Example reconciliation structure\nMaintain columns for platform, order ID, invoice number, invoice date, taxable value, tax rate, tax amount, return/credit-note value, TCS, platform fee, settlement amount and reconciliation status. This allows the business to trace a return figure back to source documents.\n\n## Monthly checklist\n- Download sales, returns, credit notes and settlement reports from every platform.\n- Reconcile gross sales and adjustments to invoices and books.\n- Verify tax rates and place-of-supply treatment.\n- Match marketplace TCS to portal ledgers and statements.\n- Review fee invoices and ITC eligibility.\n- Tie GSTR-1 and GSTR-3B to approved working papers.\n- Archive reports, invoices and filing acknowledgements.\n\n## How FileFast Global can help\nFileFast Global supports marketplace sellers with GST return preparation, sales and TCS reconciliation, purchase/ITC review and monthly compliance records. The correct treatment depends on the product, supply model, state registrations and current GST rules.\n\n## Official references\nGST Portal: https://www.gst.gov.in/\nCBIC GST law and rules: https://cbic-gst.gov.in/\n\nThis guide is general information, not transaction-specific tax advice. Confirm current law, notifications and marketplace reports before filing."
  },
  {
    "_id":"starter-blog-2026-export-services",
    "slug":"export-of-services-from-india-gst-lut-firc-remittance",
    "category":"International Tax & GST",
    "title":"Export of Services from India: GST, LUT and Foreign Remittance Guide",
    "excerpt":"Learn the core GST conditions for export of services, LUT documentation, place-of-supply review and foreign payment evidence.",
    "metaTitle":"Export of Services from India: GST, LUT & Remittance Guide",
    "metaDescription":"A practical Indian GST guide to export of services, zero-rated supply conditions, LUT, place of supply and foreign remittance documentation.",
    "content":"## When is a service treated as an export?\nA service is not an export merely because the customer is located outside India or payment arrives in foreign currency. The statutory definition requires the supplier to be located in India, the recipient to be located outside India, the place of supply to be outside India, permitted receipt of payment and supplier-recipient not to be merely establishments of a distinct person under the law. Review every condition against the contract and actual delivery.\n\n## Step 1: Review the contract and customer\nKeep the signed agreement, purchase order, scope of work, recipient's legal name and address, tax identification details where available, and evidence of where the recipient is established. Identify whether the customer is the actual recipient or an intermediary/related establishment.\n\n## Step 2: Determine place of supply\nApply the general place-of-supply rule and test whether a specific exception applies to the service category. Services such as intermediary services, performance-based services and certain property-related services can require careful analysis. Do not use the customer's billing address as the only test.\n\n## Step 3: Understand zero-rated supply and LUT\nEligible exports are zero-rated supplies under the IGST Act. An eligible registered supplier may furnish an LUT to make qualifying exports without payment of IGST, subject to the statutory conditions and current rules. LUT does not by itself prove that the supply meets the export definition.\n\n## Step 4: Keep payment and delivery evidence\nRetain invoices, agreements, work descriptions, deliverables, project correspondence, bank advice, inward remittance certificates or other permitted evidence of receipt. Match the payment to the invoice and record exchange-rate methodology and any bank charges consistently. Review the prescribed realisation period and applicable extensions or consequences under current law.\n\n## Step 5: Report and reconcile\nReconcile export invoices to GSTR-1, GSTR-3B, books, LUT records and bank receipts. Track invoices unpaid or partly paid, credit notes, amendments and any change in the recipient or scope. Ensure the tax treatment is consistent across records.\n\n## Common risks\n- Treating every overseas customer as an export recipient without place-of-supply analysis.\n- Assuming foreign currency receipt alone proves export status.\n- Misclassifying an intermediary arrangement.\n- Missing evidence linking service deliverables and receipts to invoices.\n- Forgetting to monitor realisation timelines and return reporting.\n\n## Export-services document checklist\nAgreement or purchase order; invoice; recipient details; service description and deliverables; place-of-supply analysis; LUT acknowledgement where used; bank/remittance evidence; GST return working papers; and correspondence supporting the transaction.\n\n## How FileFast Global can help\nFileFast Global can help organise export-service records, review GST documentation, support LUT-related compliance and reconcile invoices with returns and remittance records. Cross-border contracts and classification questions may require specialist legal or tax advice.\n\n## Official references\nIGST Act and CBIC resources: https://cbic-gst.gov.in/\nGST Portal: https://www.gst.gov.in/\n\nGeneral information only. Review the current IGST Act, rules, notifications and facts of the contract before treating a supply as an export."
  },
  {
    "_id":"starter-blog-2026-uk-vat",
    "slug":"uk-vat-registration-indian-businesses-threshold-nonresident",
    "category":"Global Tax Compliance",
    "title":"UK VAT for Indian Businesses: When Registration and Compliance May Apply",
    "excerpt":"An introductory guide for Indian businesses selling into the UK, covering non-established taxable persons, registration triggers, records and VAT returns.",
    "metaTitle":"UK VAT for Indian Businesses: Registration & Returns Guide",
    "metaDescription":"Learn when an Indian business selling into the UK may need VAT registration, what records to keep and how UK VAT returns work.",
    "content":"## Why UK VAT needs early attention\nAn Indian business selling goods or services to UK customers should assess UK VAT before launching a sales channel. The treatment depends on what is supplied, where goods are located, who imports them, the customer type, the sales channel and whether a marketplace is involved. A single turnover rule should not be applied to every overseas seller.\n\n## Registration is fact-specific\nA business not established in the UK may be required to register when it makes taxable supplies in the UK, and the normal domestic registration threshold may not protect a non-established taxable person in the same way it protects a UK-established business. However, the place and nature of the supply must first be established. Goods located outside the UK, goods stored in the UK, imports, marketplace deemed-supplier rules and B2B/B2C services can produce different outcomes.\n\n## Goods and services are not the same\nFor goods, review the location of goods at the time of sale, import arrangements, Incoterms, importer of record, fulfilment warehouse and marketplace role. For services, determine the service category, customer status and place-of-supply rule. Digital services, consulting and electronically supplied services may have different VAT analysis.\n\n## Records to prepare\nKeep customer invoices, contracts, product/service descriptions, customer VAT numbers where relevant, order and dispatch records, import declarations, marketplace statements, shipping evidence, credit notes and accounting ledgers. Maintain a clear audit trail between sales channels and VAT return figures.\n\n## VAT returns and ongoing controls\nIf registered, follow the HMRC filing and payment schedule assigned to the business. Reconcile output VAT, input VAT, credit notes, imports and marketplace transactions. Retain records in the format and for the period required by HMRC, including digital records where Making Tax Digital applies. Do not assume Indian GST returns satisfy UK VAT obligations.\n\n## Questions to answer before selling\n1. Are goods stored in the UK before sale?\n2. Who is importer of record?\n3. Is the sale through an online marketplace, and does a deemed-supplier rule apply?\n4. Is the customer a consumer or a VAT-registered business?\n5. Is the supply goods, consulting, digital or another service?\n6. Is the Indian business established or has it created a fixed establishment in the UK?\n\n## How FileFast Global can help\nFileFast Global can help Indian founders identify UK VAT questions, organise sales and import records and coordinate compliance support. UK VAT registration and filing should be confirmed with an appropriately qualified UK VAT professional based on the exact business model.\n\n## Official references\nHMRC VAT registration guidance: https://www.gov.uk/vat-registration\nHMRC VAT for overseas businesses: https://www.gov.uk/guidance/vat-registration-for-non-established-taxable-persons-non-ets\nMaking Tax Digital for VAT: https://www.gov.uk/guidance/sign-up-for-making-tax-digital-for-vat\n\nThis article is general information, not UK tax advice. Check current HMRC guidance and obtain professional advice before making a registration decision."
  },
  {
    "_id":"starter-blog-2026-gst-cancellation",
    "slug":"gst-registration-cancellation-gstr-10-final-return-guide",
    "category":"GST Services",
    "title":"GST Registration Cancellation: Process, Documents and GSTR-10 Final Return",
    "excerpt":"A practical checklist for businesses closing or discontinuing GST registration, including cancellation grounds, pending returns, stock liability and final return checks.",
    "metaTitle":"GST Cancellation & GSTR-10 Final Return: Complete Checklist",
    "metaDescription":"Understand GST registration cancellation, REG-16 application, pending return checks, stock liability and GSTR-10 final return requirements in India.",
    "content":"## When might GST registration be cancelled?\nA registered person may need to apply for cancellation when the business is discontinued, transferred, no longer liable to register or otherwise meets a ground permitted under GST law. The proper officer may also initiate cancellation in specified circumstances. The correct route depends on the facts and the applicable CGST Rules.\n\n## Check these items before applying\n- Identify the reason and effective date for cancellation.\n- Review all pending GSTR-1, GSTR-3B and other applicable returns.\n- Reconcile output tax, input tax credit and electronic ledgers.\n- Review stock, inputs, capital goods and any tax liability arising on cancellation.\n- Collect registration details, authorised signatory information and supporting evidence.\n- Check whether the business has multiple GST registrations or state-specific obligations.\n\n## Application and department communication\nThe cancellation application is generally made electronically in the prescribed form and workflow. Keep the acknowledgement and monitor portal notices. If the department issues a notice or asks for clarification, respond within the stated period with evidence and a consistent explanation. A cancellation application does not automatically remove liabilities already due.\n\n## What is GSTR-10?\nWhere applicable, the final return is furnished by a taxpayer whose registration has been cancelled or surrendered, subject to statutory exceptions. The due date and applicability should be checked against the cancellation order and current rules. Do not assume that filing the cancellation application itself completes the final return obligation.\n\n## Common mistakes\n- Applying without checking pending returns and tax dues.\n- Ignoring stock or capital-goods tax implications.\n- Missing notices or clarification deadlines.\n- Assuming cancellation is effective from the date the business stopped trading without confirming the legally relevant date.\n- Forgetting the final return and post-cancellation records.\n\n## How FileFast Global can help\nFileFast Global can review the GST registration profile, organise supporting documents, assist with the cancellation application and help identify pending return and final-return requirements. The final tax treatment depends on the taxpayer's records and applicable law.\n\n## Official references\nGST Portal: https://www.gst.gov.in/\nCBIC GST law and rules: https://cbic-gst.gov.in/\n\nThis guide is general information, not legal or tax advice. Verify the current statutory forms, exceptions, deadlines and portal instructions before applying."
  },
  {
    "_id":"starter-blog-2026-fssai",
    "slug":"fssai-registration-basic-state-central-food-business-guide",
    "category":"Business Registration",
    "title":"FSSAI Registration in India: Basic, State or Central Licence?",
    "excerpt":"Understand which FSSAI authorisation may apply to a food business, the information to prepare and the key checks before applying or renewing.",
    "metaTitle":"FSSAI Registration: Basic, State & Central Licence Guide",
    "metaDescription":"A practical FSSAI guide for food businesses in India. Learn about Basic Registration, State and Central licences, documents and application checks.",
    "content":"## Why food businesses need the correct FSSAI authorisation\nFood businesses must assess the registration or licence required for their activity under the Food Safety and Standards framework. The correct category is not chosen only by business size: activity type, capacity, turnover, premises and other eligibility criteria can matter. Confirm the current FoSCoS eligibility criteria before applying.\n\n## Basic Registration, State Licence or Central Licence?\nBasic Registration is intended for eligible petty food businesses under the prescribed criteria. State and Central licences apply to different categories of food business operators and activities. Manufacturing, import, multi-state operations, transport, storage, catering and other activities may have specific rules. Do not select a category based only on a competitor's package or a turnover assumption.\n\n## Information to prepare\n- Legal name and constitution of the business.\n- Address and details of each food premises.\n- Nature of food business activity and product categories.\n- Capacity, turnover or other eligibility details required by the portal.\n- Identity and contact details of the proprietor or authorised signatory.\n- Premises and supporting business documents requested for the licence category.\n- Any additional technical or product information applicable to the activity.\n\n## Application checklist\n1. Identify every activity carried out by the food business.\n2. Check the correct licence category and eligibility on FoSCoS.\n3. Match the premises address and entity details across supporting records.\n4. Prepare product and activity details accurately.\n5. Submit through the official FoSCoS portal and monitor application status.\n6. Display and use the licence details as required after approval.\n7. Track renewal and modification requirements.\n\n## Common mistakes\n- Selecting Basic Registration when a State or Central licence is required.\n- Omitting a food activity or additional premises.\n- Providing inconsistent address or entity details.\n- Treating the professional service fee as the government licence fee.\n- Forgetting licence conditions, renewal and ongoing food-safety obligations.\n\n## How FileFast Global can help\nFileFast Global can help identify the information needed, organise application documents and support the online application process. Government fees depend on the licence category and validity period and are separate from professional assistance fees. Approval is subject to the competent authority.\n\n## Official source\nFood Safety Compliance System (FoSCoS): https://foscos.fssai.gov.in/\nFSSAI: https://www.fssai.gov.in/\n\nThis article is general information. Check the current FoSCoS eligibility criteria, fee schedule and licence conditions before applying."
  },
  {
    "_id":"starter-blog-2026-itr-capital-gains",
    "slug":"itr-filing-capital-gains-mutual-funds-stocks-documents-checklist",
    "category":"Income Tax",
    "title":"ITR Filing for Stock and Mutual Fund Capital Gains: Documents Checklist",
    "excerpt":"A practical guide to organising broker statements, capital-gains reports, dividends, bank interest and tax records before filing an individual income-tax return.",
    "metaTitle":"ITR for Stocks & Mutual Funds: Capital Gains Documents Checklist",
    "metaDescription":"Prepare your Indian ITR for stocks and mutual funds with a checklist for broker P&L, capital gains, dividends, bank interest and tax records.",
    "content":"## Why investment records matter when filing an ITR\nAn investor's tax return may include salary or business income, interest, dividends and gains or losses from listed shares, mutual funds and other assets. A broker's profit-and-loss report is useful, but it may not by itself contain every item needed for the tax computation or return schedules.\n\n## Documents to collect\n- Annual tax P&L or capital-gains statement from each broker/platform.\n- Contract notes or transaction-level reports where needed for verification.\n- Mutual fund capital-gains statement, including switches and redemptions.\n- Dividend statements and bank interest certificates.\n- Form 16, Form 16A and Form 26AS/AIS/TIS information, as applicable.\n- Details of brought-forward losses and previously filed returns.\n- Purchase cost and supporting records for off-market or corporate-action transactions.\n- Details of foreign assets, foreign income or overseas investments, where applicable.\n\n## Reconcile before computing tax\nCompare broker reports with AIS and other available tax information. Review corporate actions, bonus/split adjustments, delisted securities, intraday trades, derivatives, mutual-fund switches and transactions across multiple platforms. Classify transactions under the applicable tax provisions rather than assuming every broker-reported profit has the same tax treatment.\n\n## Select the correct return and schedules\nThe appropriate ITR form depends on the taxpayer's residential status, income sources, business or professional activity and other eligibility conditions for that assessment year. Capital gains, trading activity and foreign income can affect the form and schedules. Confirm the current notified form and instructions before filing.\n\n## Common mistakes\n- Reporting only net broker profit without reviewing transaction classification.\n- Missing dividends or bank interest.\n- Ignoring AIS differences or incorrectly assuming AIS is always complete.\n- Failing to adjust cost for corporate actions.\n- Omitting brought-forward losses or foreign asset disclosures where required.\n- Selecting an ITR form without checking all income sources and residential status.\n\n## How FileFast Global can help\nFileFast Global can help organise investment statements, reconcile available tax information and prepare an ITR filing checklist. Tax treatment depends on transaction dates, asset type, taxpayer status and the law applicable to the relevant year.\n\n## Official resources\nIncome Tax e-Filing portal: https://www.incometax.gov.in/\nAnnual Information Statement (AIS): available through the Income Tax e-Filing portal.\n\nThis guide is general information, not individual tax advice. Verify the current Finance Act, notified ITR forms and instructions for the relevant assessment year."
  },
  baseService({
    name: "GST Registration Cancellation",
    slug: "gst-registration-cancellation",
    category: "GST Services",
    sortOrder: 20,
    shortDescription: "Support for eligible GST registration cancellation, pending compliance review and final-return planning.",
    fullDescription: "GST registration cancellation requires a review of the reason for closure, pending return obligations, tax dues, stock or capital-goods implications and the correct portal process. FileFast helps organise closure facts, check available return and ledger records, prepare supporting documents and coordinate the application workflow. Where a final return is required, GSTR-10 applicability and the statutory due date should be assessed separately. Stopping business activity alone does not cancel a GST registration; the portal order and remaining obligations must be checked.",
    benefits: ["Review cancellation eligibility and grounds", "Identify pending returns and ledger issues", "Organise supporting documents", "Plan applicable final-return compliance"],
    requiredDocuments: ["GSTIN and registration certificate", "Reason and proposed effective date", "Latest returns and electronic ledger details", "Stock and capital-goods information where relevant", "Business closure or transfer evidence where applicable"],
    pricingInfo: "Professional assistance fee from ₹799. Final scope depends on pending returns, liabilities and department notices.",
    metaTitle: "GST Registration Cancellation & GSTR-10 Support | FileFast",
    metaDescription: "Review GST cancellation documents, pending return status, tax liabilities and GSTR-10 requirements before coordinating a cancellation application.",
    seoKeywords: "GST registration cancellation, GSTIN surrender, GSTR-10 final return, GST cancellation documents"
  }),
  baseService({
    name: "GST Notice Reply & REG-17 Response",
    slug: "gst-notice-reply",
    category: "GST Services",
    sortOrder: 21,
    shortDescription: "Document-led assistance for GST notices, REG-17 cancellation notices and portal clarification replies.",
    fullDescription: "A GST notice should be reviewed by its reference number, legal provision, issue date, response deadline and the exact information requested. FileFast helps clients organise the notice, registration profile, return acknowledgements, invoices, payment records and supporting evidence into a response file. The response should address each query with accurate facts and relevant documents. Complex disputes, hearings, appeals or legal interpretation may require an appropriately qualified GST professional or advocate; no outcome or restoration is guaranteed.",
    benefits: ["Understand the notice and response deadline", "Prepare a document checklist", "Organise supporting reconciliations", "Draft a factual response for approval"],
    requiredDocuments: ["Complete notice and annexures", "GST registration and return copies", "Relevant invoices and ledgers", "Previous replies and acknowledgements", "Supporting evidence for the facts stated"],
    pricingInfo: "Custom quotation after reviewing the notice, deadline, tax period and complexity.",
    metaTitle: "GST Notice Reply & REG-17 Response Assistance | FileFast",
    metaDescription: "Organise GST notices, portal communications, return history and supporting evidence for a structured response review with FileFast Global.",
    seoKeywords: "GST notice reply, REG-17 response, GST department notice, registration suspension reply, GST clarification"
  }),
  baseService({
    name: "QRMP Scheme & GST Return Support",
    slug: "qrmp-scheme-support",
    category: "GST Services",
    sortOrder: 22,
    shortDescription: "Check QRMP eligibility, switch from monthly to quarterly GSTR-1 and GSTR-3B where permitted, and plan monthly tax payments.",
    fullDescription: "The Quarterly Return Monthly Payment (QRMP) scheme allows eligible registered taxpayers to furnish specified GST returns quarterly while making tax payments monthly. Before opting in, review aggregate turnover eligibility, GSTIN status, return-filing history, portal availability and the relevant tax period. FileFast helps organise eligibility information, review the monthly payment workflow, identify when the Invoice Furnishing Facility (IFF) may be useful and coordinate the quarterly GSTR-1 and GSTR-3B process. Current portal rules and notifications determine eligibility and available options.",
    benefits: ["Review scheme eligibility", "Understand monthly payment options", "Plan quarterly GSTR-1 and GSTR-3B", "Organise invoice furnishing and records"],
    requiredDocuments: ["GSTIN", "Recent turnover and return details", "Sales and purchase records", "Existing scheme status"],
    pricingInfo: "Professional assistance from ₹299; return filing is charged separately where applicable.",
    metaTitle: "GST QRMP Scheme Eligibility & Quarterly Return Support | FileFast",
    metaDescription: "Review QRMP eligibility, monthly tax payment options, IFF requirements and quarterly GSTR-1 and GSTR-3B workflows with FileFast.",
    seoKeywords: "GST QRMP scheme, quarterly GST return, QRMP eligibility, IFF filing, monthly GST payment"
  }),
  baseService({
    name: "CMP-08 & Composition Scheme Returns",
    slug: "cmp-08-composition-return",
    category: "GST Services",
    sortOrder: 23,
    shortDescription: "CMP-08 statement preparation and composition-scheme compliance support.",
    fullDescription: "Form CMP-08 is used by eligible composition taxpayers to declare self-assessed tax payable for the relevant quarter. Preparation requires a review of turnover, outward supplies, applicable tax computation, inward supplies liable to reverse charge where relevant and payment records. FileFast helps organise quarterly sales and purchase information, review the working and coordinate the portal filing workflow. Eligibility for the composition scheme, restrictions and applicable rates must be checked against current GST law and the taxpayer's business facts.",
    benefits: ["Organise quarterly turnover", "Review applicable tax calculation", "Check composition scheme records", "Prepare filing working papers"],
    requiredDocuments: ["GSTIN and composition status", "Sales register", "Purchase records", "Previous CMP-08 and annual return"],
    pricingInfo: "Professional fee from ₹299 per statement for basic records; additional work quoted separately.",
    metaTitle: "CMP-08 Filing & GST Composition Scheme Return Support | FileFast",
    metaDescription: "Prepare CMP-08 quarterly statements with turnover, tax and payment records for eligible GST composition taxpayers.",
    seoKeywords: "CMP-08 filing, CMP 08 return, GST composition scheme, composition tax payment, quarterly statement"
  }),
  baseService({
    name: "GSTR-4 Annual Return",
    slug: "gstr-4-annual-return",
    category: "GST Services",
    sortOrder: 24,
    shortDescription: "Annual GSTR-4 preparation and filing assistance for eligible composition taxpayers.",
    fullDescription: "GSTR-4 is the annual return applicable to eligible taxpayers under the GST composition scheme, subject to rules for the relevant financial year. Preparation should reconcile quarterly CMP-08 statements with annual turnover, tax paid, inward-supply details and other required disclosures. FileFast helps organise books, quarterly acknowledgements, tax-payment records and supporting schedules before coordinating the annual-return workflow. Applicability, due dates and required tables must be verified for the relevant year.",
    benefits: ["Compile annual composition records", "Reconcile CMP-08 statements", "Review tax and inward supply details", "Prepare filing checklist"],
    requiredDocuments: ["GSTIN and financial year", "Sales and purchase summaries", "CMP-08 acknowledgements", "Books and tax payment details"],
    pricingInfo: "Professional fee from ₹499 for basic records; complex reconciliation is quoted separately.",
    metaTitle: "GSTR-4 Annual Return Filing for GST Composition Taxpayers | FileFast",
    metaDescription: "Prepare the GSTR-4 annual return with CMP-08, turnover, tax-payment and supporting-record reconciliation for eligible composition taxpayers.",
    seoKeywords: "GSTR-4 annual return, GSTR 4 filing, composition taxpayer return, CMP-08 reconciliation"
  }),
  baseService({
    name: "GSTR-10 Final Return",
    slug: "gstr-10-final-return",
    category: "GST Services",
    sortOrder: 25,
    shortDescription: "GSTR-10 final return assistance after GST cancellation, including due-date review, closing stock, capital-goods and liability reconciliation.",
    fullDescription: "GSTR-10 is the final return that may be required after cancellation or surrender of GST registration, subject to statutory exclusions. Preparation involves checking the effective cancellation date, cancellation order, last filed returns, closing stock of inputs and capital goods, applicable tax or credit reversal computation and electronic ledger balances. FileFast helps assemble the records and coordinate the final-return workflow. The filing deadline is generally linked to the cancellation date or cancellation order, so the exact statutory due date must be verified for the case.",
    benefits: ["Review cancellation order and date", "Check pending returns and liability", "Organise stock and capital-goods records", "Prepare final-return working papers"],
    requiredDocuments: ["GST cancellation order", "GSTIN and last filed returns", "Stock and capital-goods statement", "Tax payment and ledger details"],
    pricingInfo: "Professional fee from ₹999 for basic records; additional reconciliation and notice work is separate.",
    metaTitle: "GSTR-10 Final Return After GST Cancellation | FileFast",
    metaDescription: "Prepare GSTR-10 after GST registration cancellation with closing-stock, capital-goods, ledger and cancellation-order record checks.",
    seoKeywords: "GSTR-10 filing, GST final return, GSTR 10 after cancellation, closing stock details"
  }),
  baseService({
    name: "GST Annual Return GSTR-9",
    slug: "gstr-9-annual-return",
    category: "GST Services",
    sortOrder: 26,
    shortDescription: "Annual GST return preparation and reconciliation support for eligible registered taxpayers.",
    fullDescription: "GSTR-9 is an annual GST return for taxpayers to whom the form applies for the relevant financial year. A reliable preparation process compares annual books with GSTR-1, GSTR-3B, input-tax-credit records, amendments, credit notes, tax payments and other required disclosures. FileFast helps organise year-wise ledgers and return data, identify differences for review and prepare a reconciliation working before filing. Applicability, exemptions, optional fields and due dates can change by financial year and should be confirmed against current notifications and portal instructions.",
    benefits: ["Compare annual books and GST returns", "Review outward supply and ITC summaries", "Identify differences for client review", "Prepare annual return working papers"],
    requiredDocuments: ["GSTR-1 and GSTR-3B for the year", "Audited or final books where available", "GSTR-2B and purchase register", "Credit/debit notes and adjustments"],
    pricingInfo: "Professional fee from ₹1,499 for basic scope; reconciliation complexity and turnover affect the final quote.",
    metaTitle: "GSTR-9 Annual GST Return Filing & Reconciliation | FileFast",
    metaDescription: "Review annual turnover, outward supplies, input tax credit and tax payments for GSTR-9 preparation and reconciliation with FileFast Global.",
    seoKeywords: "GSTR-9 annual return, GSTR 9 filing, annual GST return reconciliation, turnover reconciliation"
  }),
  baseService({
    name: "TCS Return Filing & Reconciliation",
    slug: "tcs-return-filing",
    category: "Income Tax Services",
    sortOrder: 27,
    shortDescription: "Quarterly TCS statement preparation and reconciliation support for eligible collectors.",
    fullDescription: "Tax collected at source (TCS) obligations depend on the nature of the transaction, seller or collector and applicable provisions of the Income-tax Act for the relevant period. FileFast helps organise buyer-wise collection data, PAN details, challan references, payment dates and prior statements for the applicable TCS return workflow. The correct section, rate, threshold, form and due date must be confirmed for the transaction and tax period. Marketplace TCS under GST is a separate mechanism and should not be confused with income-tax TCS.",
    benefits: ["Review TCS applicability", "Reconcile collections and challans", "Validate buyer and PAN details", "Prepare quarterly statement records"],
    requiredDocuments: ["TAN and collector details", "Collection ledger and invoices", "Challan details", "Buyer PAN and transaction information", "Prior statements and correction history"],
    pricingInfo: "Professional fee from ₹999 per basic quarterly statement; deductee volume and correction work affect the quote.",
    metaTitle: "TCS Return Filing & Quarterly Reconciliation Support | FileFast",
    metaDescription: "Organise TCS collection, challan and buyer-level records for quarterly statement preparation and reconciliation with FileFast Global.",
    seoKeywords: "TCS return filing, Form 27EQ, TCS challan reconciliation, tax collected at source, TCS return India"
  }),
  baseService({
    name: "Trade Licence Assistance",
    slug: "trade-licence-assistance",
    category: "Licenses",
    sortOrder: 28,
    shortDescription: "Application support for applicable municipal trade licences and local business permissions.",
    fullDescription: "A trade licence or local business permission may be required depending on the activity, premises and jurisdiction. Requirements can differ between the Greater Chennai Corporation and other municipal or local authorities in Tamil Nadu. FileFast helps businesses identify the relevant local-body application route, organise occupancy and address records, describe the business activity and prepare the supporting document set. The authority decides eligibility, fees, inspection requirements, conditions and approval; an FSSAI or GST registration does not automatically replace a local trade licence.",
    benefits: ["Identify local licence requirements", "Prepare business and premises details", "Organise supporting documents", "Track application status where available"],
    requiredDocuments: ["Business constitution and PAN", "Premises address proof", "Owner consent or lease where relevant", "Business activity and premises details", "Local authority forms and declarations"],
    pricingInfo: "Professional assistance from ₹1,499; municipal/statutory charges are additional and depend on location and activity.",
    metaTitle: "Trade Licence Application Assistance in Chennai | FileFast",
    metaDescription: "Prepare trade licence application records with business activity, premises and local-body document checks for eligible Chennai businesses.",
    seoKeywords: "trade licence Chennai, trade license application, Chennai corporation trade licence, local body licence Tamil Nadu"
  }),
  baseService({
    name: "Payroll & Salary Compliance",
    slug: "payroll-compliance",
    category: "Accounting Services",
    sortOrder: 29,
    shortDescription: "Outsource monthly payroll, payslips and salary registers with coordinated EPF, ESI, TDS and Professional Tax compliance support.",
    fullDescription: "FileFast Global supports employers with monthly payroll preparation based on approved attendance, leave, salary structures, incentives and reimbursements. Depending on the agreed scope, services include gross-to-net salary calculations, payslip generation, payroll registers, joiner and exit updates, full-and-final calculation support, payroll journal summaries and coordination of applicable EPF, ESI, Professional Tax and salary TDS workflows. Statutory registrations, challan payments, returns, employee helpdesk, multi-state payroll and historical corrections are separately scoped. We confirm the employee count, states, registrations, cut-off dates, approvals and deliverables in writing before onboarding. Employers remain responsible for approving payroll inputs and funding statutory payments; statutory filings are undertaken only where specifically included and authorised.",
    benefits: ["Monthly salary calculations and payslip preparation", "Employee master, joiner and exit updates", "Payroll register and accounting summary", "Coordinate applicable EPF, ESI, Professional Tax and salary TDS", "Full-and-final and arrears support within agreed scope"],
    requiredDocuments: ["Employee master with PAN, bank details and UAN/ESI number where applicable", "Approved salary structure and CTC breakup", "Attendance, leave, overtime and shift inputs", "Incentive, reimbursement, loan and advance details", "Joiner, exit and salary revision approvals", "Prior payroll registers and statutory challans/returns", "Establishment registrations and state-wise work locations"],
    pricingInfo: "Introductory payroll processing from ₹1,499 per month for up to 5 employees, limited to one monthly payroll run and payslip preparation. EPF/ESI/PT/TDS calculations and statutory filing, additional employees, multi-state payroll, onboarding, full-and-final, arrears and corrections are quoted separately.",
    metaTitle: "Payroll Processing Services India from ₹1,499 | FileFast Global",
    metaDescription: "Outsource payroll processing from ₹1,499/month for up to 5 employees. Salary calculations, payslips and optional EPF, ESI, TDS and Professional Tax compliance support.",
    seoKeywords: "payroll processing services India, payroll outsourcing, salary processing Chennai, payslip generation, payroll compliance, EPF ESI PT TDS"
  }),
  baseService({
    name: "ROC Annual Compliance Support",
    slug: "roc-annual-compliance",
    category: "Compliance Services",
    sortOrder: 30,
    shortDescription: "Annual ROC filing coordination and document preparation support for eligible companies and LLPs.",
    fullDescription: "Companies and LLPs have annual and event-based filing obligations under the Companies Act, LLP Act and MCA rules. Required forms, financial statements, annual returns, auditor information, statutory registers and due dates depend on entity type, financial year and corporate events. FileFast helps organise the compliance calendar, collect records and coordinate the agreed filing workflow with the appropriate professional where certification or regulated practice is required. Filing responsibility and statutory deadlines remain with the entity and its authorised officers.",
    benefits: ["Annual compliance checklist", "Collect financial and board records", "Identify applicable MCA forms", "Coordinate filing and acknowledgement records"],
    requiredDocuments: ["Company/LLP master data", "Financial statements and audit reports", "Board and shareholder/partner records", "Director/partner KYC", "Prior MCA filing acknowledgements"],
    pricingInfo: "Professional assistance from ₹4,999 for basic annual scope; government fees, additional forms and overdue work are extra.",
    metaTitle: "ROC Annual Filing & MCA Compliance Support for Companies | FileFast",
    metaDescription: "Organise company and LLP annual filing records, financial statements, statutory registers and MCA form information with FileFast Global.",
    seoKeywords: "ROC annual filing, MCA annual compliance, company annual return, AOC-4, MGT-7, LLP annual filing"
  }),
  baseService({
    name: "Quick Commerce & Marketplace Seller Onboarding",
    slug: "quick-commerce-seller-onboarding",
    category: "Digital Business Services",
    sortOrder: 31,
    shortDescription: "Document and catalogue preparation support for eligible sellers onboarding to online marketplaces and quick-commerce platforms.",
    fullDescription: "Quick-commerce and online marketplace onboarding usually requires a consistent business profile, product catalogue, tax and bank information, brand or authorisation records and category-specific compliance documents. FileFast helps sellers organise the application pack, prepare product and catalogue information and coordinate the agreed onboarding workflow for platforms such as Blinkit, Swiggy Instamart and other marketplaces. Platform eligibility, commercial terms, serviceability, listing approval and activation are controlled by each platform and cannot be guaranteed.",
    benefits: ["Seller document checklist", "GST and bank detail review", "Product and catalogue data organisation", "Application follow-up support within agreed scope"],
    requiredDocuments: ["PAN and business constitution", "GSTIN where applicable", "Bank proof and cancelled cheque", "Brand authorisation where applicable", "Product catalogue, images and category details"],
    pricingInfo: "Custom quote based on platform, product count, catalogue readiness and onboarding scope.",
    metaTitle: "Quick Commerce Seller Onboarding Support | FileFast",
    metaDescription: "Prepare seller onboarding documents, catalogue information and compliance records for eligible quick-commerce and online marketplace applications.",
    seoKeywords: "quick commerce seller onboarding, Blinkit seller registration, Swiggy Instamart onboarding, Zepto seller onboarding, marketplace listing"
  }),
  {
    _id: "starter-blog-gst-input-tax-credit-reconciliation-guide",
    slug: "gst-input-tax-credit-reconciliation-guide",
    category: "GST & Input Tax Credit",
    title: "GST Input Tax Credit Reconciliation: A Practical Guide for Businesses",
    excerpt: "A practical workflow to compare purchase registers with GSTR-2B, identify mismatches, review eligibility and maintain evidence before claiming ITC.",
    metaTitle: "GST ITC Reconciliation Guide: Purchase Register vs GSTR-2B",
    metaDescription: "Learn how to reconcile purchase invoices with GSTR-2B, investigate missing credits, check blocked credits and document GST input tax credit decisions.",
    content: "GST Input Tax Credit (ITC) can reduce the net GST payable by an eligible registered business, but a credit should never be claimed merely because an invoice is available. The business must check the applicable GST conditions, the nature of the inward supply, supplier reporting and the records supporting the claim. This guide gives a practical monthly reconciliation workflow.\n\n1. Prepare a complete purchase register\nExport purchase data from the accounting system for the relevant tax period. Include supplier GSTIN, invoice number and date, taxable value, tax amounts, place of supply, expense or asset category, credit/debit notes and whether the purchase relates to taxable, exempt or non-business activity. Remove duplicate imports before matching.\n\n2. Download and review GSTR-2B\nUse the relevant period's GSTR-2B from the GST portal. Keep the original downloaded file as evidence. Do not assume that every line appearing in GSTR-2B is automatically eligible. It is a key reconciliation source, not a substitute for checking the underlying transaction and statutory conditions.\n\n3. Match invoices systematically\nMatch supplier GSTIN, document number, document date and tax amounts. Normalise avoidable differences such as spaces, punctuation and leading zeros without changing the original record. Classify each difference as matched, missing in books, missing in GSTR-2B, value/tax mismatch, duplicate, credit note issue or potentially ineligible.\n\n4. Investigate missing invoices\nFor an invoice in the books but not reflected in the relevant statement, contact the supplier and ask them to verify the return period and document details. Track follow-up and the period in which the document appears. Do not silently move or alter an invoice to force a match. Apply the current statutory time limits and conditions for the relevant financial year.\n\n5. Review eligibility and blocked credits\nCheck whether the inward supply is used or intended for business and whether the applicable conditions are met. Review restrictions under Section 17, including blocked-credit categories under Section 17(5), personal consumption, exempt supplies and other apportionment requirements. Food and beverages, motor vehicles and related services, works-contract or construction-related expenses and gifts/free samples can require specific analysis. Do not treat all travel, hotel or employee expenses as automatically eligible or automatically blocked; examine the exact facts and statutory exceptions.\n\n6. Check reversals and reclaims\nIdentify credits requiring reversal, common-credit apportionment, supplier-payment related review, credit notes and any other adjustment required under the current rules. Maintain a reason, calculation, period and supporting document for each adjustment. A later reclaim should be traceable to the original reversal and the condition that has subsequently been satisfied.\n\n7. Create an audit-ready reconciliation file\nKeep the purchase register, GSTR-2B download, matching output, supplier follow-up, invoice copies, eligibility notes and return-period summary together. Record who reviewed the exceptions and when they were resolved. This is more useful than keeping only a single net ITC figure.\n\nCommon mistakes include claiming every GSTR-2B line without eligibility review, ignoring credit notes, duplicating invoices, overlooking personal-use restrictions, and failing to reconcile books to the return actually filed.\n\nHow FileFast Global can help: We can organise purchase data, compare it with GST statements, prepare an exception list and support the review of ITC eligibility based on the documents and facts supplied. The final tax position should be confirmed against current law and the specific transaction.\n\nRelated service: GST return filing and GST reconciliation. This article is general information, not a case-specific tax opinion. Verify current GST law, notifications and portal instructions before filing.",
    isPublished: true
  },
  {
    _id: "starter-blog-lut-export-goods-services-gst-guide",
    slug: "lut-export-goods-services-gst-guide",
    category: "GST & Export Compliance",
    title: "Exporting Goods or Services Under LUT: GST Compliance Checklist",
    excerpt: "Understand the purpose of a Letter of Undertaking, invoice checks, export evidence, refund records and common reconciliation gaps for zero-rated supplies.",
    metaTitle: "Export Under LUT: GST Compliance Checklist for Indian Exporters",
    metaDescription: "A practical GST LUT checklist for exporters covering invoices, shipping bills or export-of-service evidence, GSTR-1, GSTR-3B and refund documentation.",
    content: "Indian businesses making eligible exports may use a Letter of Undertaking (LUT) to supply goods or services without payment of integrated tax, subject to the applicable GST provisions and conditions. LUT is not a substitute for export documentation or return reporting. The records should tell one consistent story from invoice to export evidence and GST return.\n\n1. Confirm that the transaction qualifies as an export\nFor goods, review the export of goods requirements and supporting customs/shipping documentation. For services, carefully test the statutory conditions, including supplier location, recipient location, place of supply, permitted payment receipt and whether supplier and recipient are merely establishments of the same person. A foreign customer or foreign-currency invoice alone does not establish export-of-service status.\n\n2. Keep the LUT and validity details\nRetain the filed LUT acknowledgement and verify the period for which it applies. Check renewal requirements for the relevant financial year and make sure the LUT is available before making supplies under that route. Keep the acknowledgement with the compliance file.\n\n3. Prepare accurate export invoices\nCheck the recipient's legal name and address, country, description of goods or services, currency, value, invoice date and the prescribed export endorsement. Invoice details should reconcile with accounting records, shipping documents or service-contract evidence and GST return data. Do not copy a generic invoice template without checking the transaction type.\n\n4. Maintain evidence for goods exports\nKeep the commercial invoice, packing list, shipping bill, bill of export where relevant, transport and customs evidence, export general manifest or equivalent status information and bank realisation records as applicable. Match invoice references, values, quantities and dates. Resolve short shipments, amendments, cancellations and shipping-bill mismatches.\n\n5. Maintain evidence for export of services\nKeep the contract or statement of work, customer details, invoice, deliverables or timesheets where relevant, correspondence, proof of receipt of payment in permitted form and foreign inward remittance or bank evidence. Document the place-of-supply analysis and the recipient relationship. If an intermediary or related-party question exists, obtain a transaction-specific review.\n\n6. Reconcile GSTR-1 and GSTR-3B\nCheck export invoice reporting, relevant return tables, zero-rated supply values and the corresponding tax-period totals. Reconcile amendments and credit notes in the correct periods. A mismatch between invoices, shipping bill data, return values and books can delay a refund or trigger a clarification.\n\n7. Review input tax credit and refund route separately\nZero-rated supplies can have refund implications, but the availability and calculation depend on the chosen route, eligibility, accumulated credit, documentation and current restrictions. Do not assume that every expense invoice automatically qualifies for ITC. Check blocked credits, business use and other conditions before including them in the refund computation.\n\nCommon gaps: expired or missing LUT, incorrect export endorsement, incomplete recipient details, inconsistent invoice references, missing bank realisation evidence, and values that do not reconcile between books, returns and customs records.\n\nHow FileFast Global can help: We support exporters with LUT-related documentation checks, export invoice review, GST return preparation and reconciliation of records for the applicable refund process. Customs, foreign exchange and specialised legal questions may require the relevant licensed professional.\n\nRelated services: LUT support, GSTR-1 filing, GSTR-3B filing and GST reconciliation. General information only; verify current GST and customs requirements for your transaction.",
    isPublished: true
  },
  {
    _id: "starter-blog-ecommerce-marketplace-gst-tcs-reconciliation",
    slug: "ecommerce-marketplace-gst-tcs-reconciliation",
    category: "E-commerce Tax Compliance",
    title: "Amazon, Flipkart and Meesho Sellers: GST and TCS Reconciliation Checklist",
    excerpt: "A month-end workflow to reconcile marketplace orders, returns, commission fees, GST TCS credits, settlements and GST return reporting.",
    metaTitle: "E-commerce GST Reconciliation for Amazon, Flipkart & Meesho Sellers",
    metaDescription: "Reconcile marketplace sales, returns, fees, GST TCS, settlement reports and GST returns with a practical checklist for Indian online sellers.",
    content: "Selling through Amazon, Flipkart, Meesho or another marketplace creates several data streams. The order report, sales report, returns report, fee invoices, settlement statement, TCS details and GST portal records may show different dates and values because they serve different purposes. A seller should reconcile them rather than copy one marketplace total directly into a GST return.\n\n1. Download all reports for the same period\nCollect order or sales reports, cancellations, customer returns, credit notes, fee invoices, settlement statements, GST TCS reports and relevant payment or bank entries. Record the report generation date and the period covered. Marketplace settlement date is not necessarily the same as the invoice or supply date.\n\n2. Build invoice-level sales data\nIdentify taxable value, GST rate, tax amount, place of supply, B2B/B2C classification, invoice number and document date. Separate cancelled orders from completed supplies. Map returns and credit notes to the original invoice wherever possible and check the period in which the adjustment must be reported.\n\n3. Reconcile marketplace gross sales to books\nStart with the sales value in the marketplace report and explain each difference: cancellations, refunds, returns, discounts, shipping, platform adjustments, rounding and timing. Do not treat the net bank settlement as the taxable turnover. Marketplace deductions are not a substitute for invoice-level sales reporting.\n\n4. Reconcile fees and input tax credit separately\nDownload platform commission, fulfilment, advertising, logistics and other service invoices. Check the supplier GSTIN, invoice details, place of supply and business use. Review eligibility and blocked-credit restrictions before claiming ITC. Keep marketplace fee ITC separate from output GST on sales.\n\n5. Check GST TCS credits\nCompare the marketplace's TCS statement with the relevant GST portal credit records and your own reconciliation. Verify the legal entity, GSTIN, period and amounts. TCS is not the same as income-tax TDS and should not be treated as an expense or as output GST. Investigate missing or incorrect credits with the operator and follow the applicable correction process.\n\n6. Prepare the GST return reconciliation\nMap outward supplies and amendments to GSTR-1 and reconcile tax liability with GSTR-3B. Compare eligible ITC with GSTR-2B and purchase records. Retain a bridge from marketplace gross sales to reported taxable turnover and from marketplace deductions to the bank settlement.\n\n7. Close the month with a control sheet\nUse columns for report source, document number, taxable value, tax, return period, settlement amount, TCS, fee ITC, difference, reason and resolution status. Carry unresolved items into a follow-up list rather than forcing them into a return total.\n\nFrequent mistakes include reporting only net settlement, mixing TCS and TDS, overlooking returns, claiming platform fees without invoice review, and failing to reconcile GST TCS credits.\n\nHow FileFast Global can help: We help marketplace sellers organise reports, reconcile sales and returns, review fee invoices, prepare GST return data and track TCS differences. The exact process depends on the platform and the seller's accounting setup.\n\nRelated services: E-commerce GST compliance, GSTR-1, GSTR-3B and TCS reconciliation. General information only; confirm current GST reporting rules and marketplace statements for the relevant tax period.",
    isPublished: true
  },
  {
    _id: "starter-blog-tds-freelancers-contractors-business-checklist",
    slug: "tds-freelancers-contractors-business-checklist",
    category: "TDS & Business Compliance",
    title: "TDS on Freelancer and Contractor Payments: Business Checklist",
    excerpt: "A practical process for businesses to review service-provider payments, invoices, PAN, applicable TDS section, timing, deposit and return records.",
    metaTitle: "TDS on Freelancer & Contractor Payments: Business Checklist",
    metaDescription: "Learn how businesses can review TDS on freelancer and contractor payments, verify PAN, document deductions and reconcile challans and returns.",
    content: "Businesses often pay freelancers, consultants, designers, software developers, contractors and other service providers. Whether tax must be deducted at source depends on the nature of the payment, the payer, the payee, applicable thresholds and the law for the relevant financial year. Do not select a TDS section only from the vendor's job title.\n\n1. Identify the real nature of the contract\nRead the agreement, purchase order, invoice and work description. Determine whether the payment is for professional services, technical services, contractual work, commission, rent, salary or another category. A single vendor may provide different types of services, so classify the actual payment rather than relying only on the vendor name.\n\n2. Check the payer and payee status\nRecord whether the payer is an individual, HUF, firm, company or another entity and whether the relevant statutory conditions apply. Verify the payee's legal name, PAN and residential or entity status where relevant. Non-resident payments may involve separate withholding provisions and should receive specialist review.\n\n3. Apply the correct section, threshold and rate\nCheck the current Income-tax Act provisions and the rules applicable to the payment date and financial year. Thresholds and rates can change, and different sections may apply to professional fees, contractual payments, commission or other categories. Where the facts are unclear, document the analysis and obtain professional advice before deduction.\n\n4. Determine the deduction point\nThe timing of deduction is governed by the applicable provision and may depend on credit or payment, whichever occurs first, subject to the specific section. Accounts teams should capture both invoice booking and payment dates so that the deduction is not missed when a vendor is paid before the invoice is processed.\n\n5. Deposit TDS and file the correct statement\nUse the appropriate challan and return process for the category of deduction and period. Verify the TAN, assessment year or financial year fields as applicable, section code, deductee PAN, amount and challan details. Retain the challan counterfoil and acknowledgement. Due dates and forms should be checked against current official instructions for the relevant quarter.\n\n6. Issue certificates and reconcile\nReconcile the TDS ledger, challans, quarterly statements and certificates. Check for short deduction, wrong PAN, unmatched challan, duplicate deductee entries and correction statements. Respond to defaults or notices within the applicable time and keep evidence of correction.\n\n7. Maintain a vendor TDS register\nTrack vendor name, PAN, service category, contract value, invoice date, booking date, payment date, section considered, threshold monitoring, deduction, challan reference, return quarter and certificate status. A register helps identify threshold crossings and repeated payments during the year.\n\nCommon errors include choosing a section by habit, ignoring threshold aggregation, deducting late, entering an incorrect PAN, confusing TDS with GST TCS and failing to reconcile the quarterly statement.\n\nHow FileFast Global can help: We assist businesses with TDS data organisation, quarterly statement preparation, challan reconciliation and compliance tracking. The final section and tax treatment must be determined from the actual contract, payment and current law.\n\nRelated services: TDS return filing, accounting and bookkeeping. This article is general information, not a substitute for advice on a specific payment.",
    isPublished: true
  },
  {
    "_id": "starter-blog-small-business-month-end-accounting-checklist-india",
    "slug": "small-business-month-end-accounting-checklist-india",
    "category": "Accounting & Bookkeeping",
    "title": "Month-End Reporting for Small Businesses: Monthly Accounting Close Checklist",
    "excerpt": "A repeatable month-end close covering bank reconciliation, sales, purchases, receivables, payables, GST, TDS, payroll and management reports.",
    "metaTitle": "Month-End Reporting & Accounting Close Checklist | FileFast",
    "metaDescription": "Learn month-end reporting for small businesses: close sales and expenses, reconcile bank accounts, GST, TDS, receivables, payables and management reports.",
    "content": "A monthly accounting close helps a business understand its cash position, outstanding customer balances, supplier dues, tax exposure and operating performance. It also makes GST and income-tax preparation easier because records are reviewed throughout the year rather than reconstructed at filing time.\n\n1. Close the sales records\nCollect sales invoices, credit notes, debit notes, receipts and marketplace reports. Check invoice numbering, customer details, taxable value and collections. Separate advances, refunds and cancelled transactions where the accounting treatment requires it.\n\n2. Verify purchases and expenses\nRecord supplier invoices and expense bills with dates, supplier details, business purpose, tax amounts and payment status. Separate capital assets from routine expenses. Keep supporting evidence for material expenses and flag personal or mixed-use items for review.\n\n3. Reconcile every bank and payment account\nMatch bank statement entries to the cash book or accounting ledger. Identify bank charges, interest, failed payments, customer receipts, refunds and transfers between own accounts. Do not classify every bank credit as sales or every debit as an expense. Maintain a list of unresolved entries with an owner and due date.\n\n4. Review receivables and payables\nPrepare an ageing report for customer invoices and supplier balances. Follow up overdue receivables, confirm disputed balances and review advances. Identify old balances that need investigation rather than writing them off without approval.\n\n5. Reconcile GST data\nCompare outward supplies in the books with GSTR-1 and the tax liability with GSTR-3B. Reconcile purchase records with GSTR-2B and review ITC eligibility, blocked credits and reversals. Track e-commerce TCS and other adjustments separately where applicable. Keep filed-return acknowledgements.\n\n6. Review TDS and payroll obligations\nCheck payments that may attract TDS, monitor thresholds and confirm deductions and deposits under the applicable rules. For employers, reconcile salary, deductions, statutory contributions and payroll liabilities. The exact obligations depend on entity type, employee count and current law.\n\n7. Review inventory and fixed assets\nFor businesses holding stock, compare physical or platform inventory records with accounting balances. Investigate damaged, returned, lost or obsolete stock. Update the fixed-asset register for additions, disposals and depreciation inputs.\n\n8. Prepare a simple management pack\nAt minimum, review the profit and loss statement, balance sheet, cash and bank position, receivables ageing, payables ageing, tax payable summary and major variances against the previous month. Explain unusual movements in plain language.\n\n9. Lock and archive the period\nSave bank statements, invoices, reconciliations, filed returns, challans and management reports in a structured folder. Restrict changes to closed periods and record any later adjustment with an explanation and approval.\n\nA useful monthly close calendar assigns an owner and target date to each task. The business should not wait until a GST or income-tax deadline to discover missing invoices or unreconciled bank entries.\n\nHow FileFast Global can help: We support bookkeeping, monthly reconciliations, GST/TDS data preparation and compliance calendars for eligible small businesses. Scope depends on transaction volume, number of accounts, payroll and reporting requirements.\n\n10. Set a month-end reporting timetable\nChoose a consistent close date and assign responsibility for each ledger. For example, sales and purchase documents can be collected first, bank and payment gateway reconciliations completed next, followed by GST and TDS review, balance-sheet schedules and management reporting. The exact timetable depends on transaction volume and how quickly source documents arrive. A close checklist should show the task, owner, due date, completion status and reviewer.\n\n11. Explain the numbers, not just export reports\nA useful month-end report should explain why revenue, gross margin, operating costs, cash, receivables and payables changed. Compare actual results with the previous month and, where a budget exists, with budget. Flag one-off transactions, delayed customer payments, unusual supplier balances and tax liabilities that could affect cash flow. Management should be able to see which figures are final, which are estimates and which require follow-up.\n\n12. Define the reporting scope before outsourcing\nAgree the number of transactions, bank accounts, payment gateways, marketplaces, entities and reporting schedules. Confirm whether the engagement includes bookkeeping only or also management accounts, cash-flow summaries, receivables ageing, inventory and payroll. Set a cut-off for receiving invoices and approvals. A clear scope prevents an inexpensive bookkeeping package from being mistaken for a full finance-controller or statutory-audit service.\n\nRelated services: Accounting and bookkeeping, GST filing and TDS return filing. General information only; confirm the applicable statutory requirements for your entity and period.",
    "isPublished": true
  },
  {
    "_id": "starter-blog-gst-frequency-2026",
    "slug": "gst-return-filing-frequency-monthly-quarterly-qrmp",
    "category": "GST",
    "title": "How to Change GST Return Filing Frequency: Monthly to Quarterly and Back",
    "excerpt": "Understand monthly GST filing, QRMP eligibility, portal steps, switching windows and checks before changing your return frequency.",
    "metaTitle": "How to Change GST Filing Frequency: Monthly vs QRMP",
    "metaDescription": "Learn how eligible GST taxpayers can switch between monthly and quarterly filing under QRMP, check eligibility and change frequency on the GST portal.",
    "content": "How to change GST return filing frequency: monthly vs quarterly under QRMP\n\nGST return filing frequency affects how often a taxpayer reports outward supplies and files applicable returns. Eligible taxpayers may be able to use the Quarterly Returns with Monthly Payment (QRMP) scheme. Before changing frequency, confirm eligibility, filing status, business needs and the option window available on the GST Portal. Always check current portal instructions for the relevant quarter.\n\n1. Monthly filing vs quarterly filing\nUnder the regular monthly arrangement, applicable returns such as GSTR-1 and GSTR-3B are generally filed every month, subject to the taxpayer's registration type and applicable rules. Under QRMP, eligible taxpayers file GSTR-1 and GSTR-3B quarterly while paying tax dues monthly through the prescribed mechanism. QRMP does not mean tax is paid only once every quarter.\n\n2. Who can opt for QRMP?\nThe GST Portal's QRMP guidance describes eligibility for registered taxpayers with aggregate annual turnover up to ₹5 crore in the current and preceding financial year, subject to filing the last due GSTR-3B and other scheme conditions. Check eligibility for the relevant GSTIN and PAN-level turnover position. The portal may not permit the option if required returns are pending or other conditions are not met.\n\n3. How to change filing frequency on the GST Portal\n- Log in to gst.gov.in.\n- Open Services > Returns > Opt-in for Quarterly Return.\n- Select the relevant financial year and quarter.\n- Review the available frequency option and choose to opt in to QRMP or continue monthly filing, as applicable.\n- Submit the selection and retain the confirmation shown by the portal.\n- Recheck the Returns Dashboard to confirm the frequency applied to the GSTIN and period.\n\nThe exact labels and availability can change. If the option is unavailable, review pending returns, turnover eligibility, the selection window and portal advisories before taking further action.\n\n4. When can you switch?\nQRMP opt-in or opt-out is subject to quarter-wise selection windows notified and displayed by the GST Portal. Do not rely on an old calendar screenshot or assume that the option remains open throughout the year. Check the current quarter's selection dates inside the portal. Once opted in, the scheme generally continues unless the taxpayer exits or becomes ineligible, subject to applicable rules.\n\n5. What is IFF?\nThe Invoice Furnishing Facility (IFF) is an optional facility for QRMP taxpayers to furnish specified B2B invoice details for the first two months of a quarter, within applicable limits and timelines. It can help recipients receive invoice details earlier. It does not remove the need to review all transactions and obligations for the quarter.\n\n6. What should you check before switching?\n- Whether aggregate turnover and other QRMP eligibility conditions are satisfied.\n- Whether the last due GSTR-3B and other required returns have been filed.\n- Whether customers need B2B invoice details earlier through IFF.\n- Whether transaction volume, marketplace sales or frequent amendments need closer monthly monitoring.\n- Whether monthly tax payments and cash-flow planning can be maintained.\n- Whether the frequency shown on the GST Portal matches the intended GSTIN and quarter.\n\n7. Common reasons the portal may not allow a change\nA pending GSTR-3B, turnover above the scheme threshold, an expired selection window, a GSTIN-level eligibility issue or portal-side validation can prevent the option. Check the exact message shown on the portal. Do not change return periods artificially, skip a required return or delay reporting transactions to force a frequency change.\n\n8. Which frequency is better for your business?\nMonthly filing may suit businesses that need frequent reporting, have substantial B2B transactions or prefer a monthly compliance cycle. QRMP may reduce the frequency of return filing for eligible smaller taxpayers, but monthly tax payment and sound bookkeeping remain important. The right choice depends on turnover, customer requirements, transaction volume, working capital and record-keeping discipline.\n\nHow FileFast Global can help\nFileFast Global can review the GSTIN's filing history, turnover indicators, pending returns and business transaction pattern, then explain available frequency options and assist with the portal process where eligible. We confirm scope and professional fee before starting. The final option remains subject to GST Portal eligibility and applicable law.\n\nRelated services: GST return filing and GST compliance support.\n\nOfficial references\n- GST Portal QRMP Advisory: https://tutorial.gst.gov.in/offlineutilities/returns/QRMP_Advisory.pdf\n- GST Portal GSTR-1 filing manual: https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm\n\n9. How to switch from quarterly back to monthly\nThe reverse change is an opt-out from QRMP for a future quarter, not a retrospective change to a return already filed. Use Services > Returns > Opt-in for Quarterly Return, select the financial year and quarter, review the frequency options enabled for that GSTIN, select Monthly where the portal permits it, save and retain the confirmation. The selection window is quarter-specific. If the Monthly option is unavailable, check the current window, pending returns and portal eligibility rather than repeatedly submitting the same request.\n\n10. What if the portal says filing frequency is not selected?\nConfirm the GSTIN and financial year/quarter in the message. Open the QRMP preference page and complete the selection for the relevant quarter if it is available. If the quarter is not open, check the portal advisory and applicable timeline. Save the confirmation and revisit the Returns Dashboard. Do not assume the warning means the taxpayer has been moved to a different scheme; verify the frequency shown for the exact GSTIN and tax period.\n\n## Frequently asked questions\n### Can I change GST returns from monthly to quarterly?\nEligible taxpayers may opt into QRMP for an available quarter, subject to turnover, return-filing and other conditions shown in current GST Portal guidance.\n\n### Can I change from quarterly to monthly in the GST portal?\nEligible taxpayers can opt out of QRMP for a future quarter when the selection window and portal options permit. Check the selected quarter and save the preference confirmation.\n\n### Does QRMP mean I pay GST only once every three months?\nNo. QRMP combines quarterly GSTR-1 and GSTR-3B filing with monthly tax payments through the prescribed mechanism.\n\n### Why is the filing frequency option unavailable?\nPossible reasons include a closed selection window, pending returns, turnover eligibility or portal validation. Check the exact GSTIN, quarter and portal message.\n\n### Can a GST practitioner select QRMP for a taxpayer?\nThe GST Portal FAQ says the taxpayer must exercise the opt-in/opt-out choice; a GST practitioner may view details but cannot make the choice on the taxpayer's behalf.\n\nDisclaimer: General information only, not tax or legal advice for a specific GSTIN. Eligibility, dates, return requirements and portal workflows can change. Confirm the current position on the GST Portal before acting."
  }
];

// Publish the curated starter library and both editorial expansions together.
// The combined catalogue is deduplicated by slug before it is exposed to the site.
const combinedEditorialPosts = [...starterBlogPostsBase, ...seoEditorialExpansion, ...phaseTwoEditorialPosts, ...phaseThreeEditorialPosts, ...phaseFourEditorialPosts, ...phaseFiveEditorialPosts, ...phaseSixEditorialPosts, ...longFormEditorialPosts];
export const starterBlogPosts = Array.from(new Map(combinedEditorialPosts.map((post) => [post.slug, post])).values());


// Transparent competitive professional-fee guide. Introductory prices have defined scope;
// the site does not use artificial expiry dates or false urgency.

starterBlogPosts.push(...seoEditorialExpansion);

const starterPricing = {
  "gst-registration": {
    "regularPrice": "499",
    "offerPrice": "299",
    "pricingUnit": "per application",
    "offerLabel": "New-client price",
    "pricingNote": "Professional assistance fee. GST registration application on the government portal has no government fee. Clarification replies, complex premises cases and statutory or third-party costs, if any, are quoted separately."
  },
  "gstr-1-filing": {
    "regularPrice": "499",
    "offerPrice": "99",
    "pricingUnit": "per return",
    "offerLabel": "Introductory price",
    "pricingNote": "Introductory fee applies to one basic eligible return; the ₹49 nil-return starter offer is limited to one eligible nil GSTR-1 or GSTR-3B form. Transaction volume, amendments and marketplace data may change the quote."
  },
  "gstr-3b-filing": {
    "regularPrice": "499",
    "offerPrice": "99",
    "pricingUnit": "per return",
    "offerLabel": "Introductory price",
    "pricingNote": "Basic return preparation. ITC reconciliation, multiple registrations and complex adjustments are quoted based on records."
  },
  "itr-filing": {
    "regularPrice": "999",
    "offerPrice": "399",
    "pricingUnit": "simple individual return",
    "offerLabel": "Individual ITR offer",
    "pricingNote": "For eligible straightforward individual cases. Capital gains, F&O, foreign income, business books, notices and audit cases are quoted separately."
  },
  "msme-registration": {
    "regularPrice": "499",
    "offerPrice": "199",
    "pricingUnit": "per application",
    "offerLabel": "New-client price",
    "pricingNote": "Udyam government registration is free on the official portal. This is a professional assistance fee; no government benefit or approval is guaranteed."
  },
  "fssai-registration": {
    "regularPrice": "1499",
    "offerPrice": "999",
    "pricingUnit": "basic application assistance",
    "offerLabel": "Introductory price",
    "pricingNote": "Government licence fee depends on licence type and tenure and is additional. State/Central licences and manufacturing cases require a separate quote."
  },
  "tds-return-filing": {
    "regularPrice": "1499",
    "offerPrice": "999",
    "pricingUnit": "per quarter / basic statement",
    "offerLabel": "Introductory price",
    "pricingNote": "For a basic statement within an agreed deductee volume. Multiple forms, corrections, salary certificates and high-volume data are quoted separately."
  },
  "iec-registration": {
    "regularPrice": "1999",
    "offerPrice": "999",
    "pricingUnit": "per application",
    "offerLabel": "New-client price",
    "pricingNote": "Professional assistance fee. DGFT requirements, DSC, bank validation and additional documentation may affect the final scope."
  },
  "gem-registration": {
    "regularPrice": "1499",
    "offerPrice": "999",
    "pricingUnit": "seller onboarding support",
    "offerLabel": "Introductory price",
    "pricingNote": "Basic seller profile assistance only. Product catalogue, category approvals, OEM authorisation and ongoing bid support are separate."
  },
  "uk-vat-compliance": {
    "regularPrice": "9999",
    "offerPrice": "7999",
    "pricingUnit": "per registration-readiness engagement",
    "offerLabel": "International launch price",
    "pricingNote": "Includes business-model and document review plus coordination with a UK VAT specialist. UK local-agent fees, HMRC representation, registration submissions, VAT return preparation/filing, software and disbursements are quoted separately and paid at cost. UK VAT registration for overseas businesses can require specialist local representation; scope is confirmed before engagement."
  },
  "eu-vat-oss-ioss": {
    "regularPrice": "9999",
    "offerPrice": "6999",
    "pricingUnit": "per scheme/country assessment",
    "offerLabel": "International launch price",
    "pricingNote": "Starting professional fee for one-country or one-scheme eligibility and records assessment. OSS/IOSS registration, quarterly/monthly return preparation, EU fiscal representation, IOSS intermediary, local agents and country registrations are separate and quoted after reviewing countries and sales flows. Published providers list OSS at about €400/year and IOSS at about €500/year, before any additional representation or local costs."
  },
  "uae-vat-compliance": {
    "regularPrice": "6999",
    "offerPrice": "4999",
    "pricingUnit": "per registration-readiness engagement",
    "offerLabel": "International launch price",
    "pricingNote": "Includes document and transaction review plus coordination with a UAE VAT specialist. UAE local-agent fees, FTA submissions, return preparation/filing, accounting clean-up and disbursements are separate where applicable. Standalone UAE providers publish VAT registration prices around AED 350–750 and quarterly returns from AED 350–750; final scope is confirmed in writing."
  },
  "us-tax-sales-tax": {
    "regularPrice": "12999",
    "offerPrice": "7999",
    "pricingUnit": "per initial nexus review",
    "offerLabel": "International launch price",
    "pricingNote": "Starting fee for an initial US state-by-state sales-tax nexus and records review. State registrations, federal/state income-tax returns, ongoing sales-tax returns, notices and US-licensed preparer/agent fees are separate. Ongoing state filing scope is quoted by state and frequency; no US tax return or representation is included in this assessment."
  },
  "company-registration": {
    "regularPrice": "4999",
    "offerPrice": "2999",
    "pricingUnit": "basic professional assistance",
    "offerLabel": "Startup offer",
    "pricingNote": "Government/MCA fees, stamp duty, DSC, name reservation and other statutory or third-party costs are additional. Final fee depends on entity type and authorised capital."
  },
  "compliance-services": {
    "regularPrice": "4999",
    "offerPrice": "2999",
    "pricingUnit": "per month, basic compliance coordination",
    "offerLabel": "Starter monthly package",
    "pricingNote": "For a small business with one agreed entity and limited routine compliance tasks. GST/TDS/ITR filings, transaction volume, bookkeeping, notices, payroll, statutory fees and specialist work depend on the final written scope; not an all-inclusive unlimited package."
  },
  "global-expansion-advisory": {
    "regularPrice": "14999",
    "offerPrice": "7999",
    "pricingUnit": "per market-entry planning engagement",
    "offerLabel": "International launch price",
    "pricingNote": "Includes an initial discovery session and a scoped market-entry tax/compliance action checklist for one target market. Legal opinions, transfer pricing, entity formation, local registrations, licensed advice and third-party specialist fees are separate. Multi-country or implementation projects receive a written proposal."
  },
  "ecommerce-tax-compliance": {
    "regularPrice": "1499",
    "offerPrice": "999",
    "pricingUnit": "per month, basic seller package",
    "offerLabel": "Introductory monthly package",
    "pricingNote": "Subject to marketplace count, order volume, states, return frequency and reconciliation scope. TCS, accounting and complex reconciliations may be additional."
  },
  "accounting-bookkeeping": {
    "regularPrice": "2499",
    "offerPrice": "1499",
    "pricingUnit": "per month, starter volume",
    "offerLabel": "Starter monthly offer",
    "pricingNote": "Introductory starter scope: up to 50 sales, purchase, expense and other agreed accounting transactions per month and one bank account reconciliation. GST/TDS return filing, payroll, inventory, backlog clean-up, additional accounts and management reports beyond the agreed basic summary are separate. Final scope confirmed in writing before onboarding."
  },
  "gst-registration-cancellation": { "regularPrice":"999", "offerPrice":"799", "pricingUnit":"per application", "offerLabel":"Introductory price", "pricingNote":"Professional fee only. Pending returns, stock liability, notices and statutory issues may change the scope." },
  "gst-notice-reply": { "regularPrice":"", "offerPrice":"", "pricingUnit":"", "offerLabel":"", "pricingNote":"Custom quotation after reviewing notice type, tax period, deadline and evidence. Hearing or litigation support is separate." },
  "qrmp-scheme-support": { "regularPrice":"499", "offerPrice":"299", "pricingUnit":"scheme election assistance", "offerLabel":"Introductory price", "pricingNote":"Professional fee for eligibility review and portal assistance; return filing is charged separately." },
  "cmp-08-composition-return": { "regularPrice":"499", "offerPrice":"299", "pricingUnit":"per statement", "offerLabel":"Introductory price", "pricingNote":"Basic records only. Reconciliation and corrections are separately quoted." },
  "gstr-4-annual-return": { "regularPrice":"999", "offerPrice":"499", "pricingUnit":"per annual return", "offerLabel":"Introductory price", "pricingNote":"Basic composition records. Reconciliation and corrections are separately quoted." },
  "gstr-10-final-return": { "regularPrice":"1499", "offerPrice":"999", "pricingUnit":"per final return", "offerLabel":"Introductory price", "pricingNote":"Basic case only. Stock liability, pending returns and notice work may require a separate quote." },
  "gstr-9-annual-return": { "regularPrice":"2499", "offerPrice":"1499", "pricingUnit":"basic annual return", "offerLabel":"Introductory price", "pricingNote":"Final fee depends on turnover, books, ITC reconciliation and statutory applicability." },
  "tcs-return-filing": { "regularPrice":"1499", "offerPrice":"999", "pricingUnit":"per basic quarterly statement", "offerLabel":"Introductory price", "pricingNote":"Deductee/collector volume, corrections and certificate generation may be additional." },
  "trade-licence-assistance": { "regularPrice":"1999", "offerPrice":"1499", "pricingUnit":"basic application assistance", "offerLabel":"Introductory price", "pricingNote":"Municipal fees and local requirements vary by location and activity and are additional." },
  "payroll-compliance": { "regularPrice":"2499", "offerPrice":"1499", "pricingUnit":"per month, starter scope", "offerLabel":"Starter monthly price", "pricingNote":"Employee count, PF/ESI/PT/TDS filings and payroll complexity affect the final fee." },
  "roc-annual-compliance": { "regularPrice":"5999", "offerPrice":"4999", "pricingUnit":"basic annual compliance scope", "offerLabel":"Introductory price", "pricingNote":"MCA fees, additional forms, audit and overdue filings are separate." },
  "quick-commerce-seller-onboarding": { "regularPrice":"", "offerPrice":"", "pricingUnit":"", "offerLabel":"", "pricingNote":"Custom quote based on platform, product count, category and catalogue readiness." },
  "trademark-registration": {
    "regularPrice": "2499",
    "offerPrice": "799",
    "pricingUnit": "professional filing assistance / one class",
    "offerLabel": "New-client price",
    "pricingNote": "Government trademark filing fee is additional and varies by applicant category and filing mode. Search, objections, hearings and additional classes are separate."
  }
};

function buildExpandedServiceDescription(service) {
  const current = (service.fullDescription || "").trim();
  if (current.length >= 900) return current;
  const list = (field) => (service[field] || []).slice(0, 6).join("; ");
  const steps = (service.processFlow || []).map((step, i) => `${i + 1}. ${step.title}: ${step.description}`).join(" ");
  const categoryContext = {
    "GST Services": "The review should be aligned to the taxpayer's GST registration, transaction records, tax period and current portal requirements.",
    "Income Tax Services": "The correct return, schedules and tax treatment depend on taxpayer status, income sources, records and applicable assessment-year rules.",
    "Business Registration": "The correct registration route depends on entity constitution, activity, applicant details and current government portal requirements.",
    "Licenses": "The applicable licence and supporting documents depend on activity, scale, premises, location and authority requirements.",
    "Compliance Services": "The scope depends on registrations, transaction volume, statutory period and records available for verification.",
    "Accounting Services": "The accounting scope should be agreed by transaction volume, ledgers, bank accounts, reporting frequency and required management information.",
    "Digital Business Services": "Platform onboarding requirements vary by marketplace, product category, seller profile and platform verification.",
    "Global Tax & VAT": "Cross-border tax treatment is jurisdiction-specific; local registrations, filings and regulated advice may require an appropriately authorised local professional."
  }[service.category] || "The final scope depends on the facts, supporting records and current requirements.";
  return [current, `FileFast Global's support is organised around the specific requirements of ${service.name.toLowerCase()}. ${categoryContext}`, list("benefits") ? `The engagement can include: ${list("benefits")}.` : "", list("eligibility") ? `Typical situations reviewed include: ${list("eligibility")}.` : "", list("requiredDocuments") ? `Useful records to keep ready include: ${list("requiredDocuments")}.` : "", steps ? `A typical workflow is: ${steps}` : "", list("faqs") ? `The exact route and outcome depend on the transaction facts, documents and authority or portal requirements.` : "", "Before work begins, FileFast confirms the agreed period, deliverables, professional fee, statutory or third-party charges and exclusions. The client remains responsible for complete source records and declarations that legally require taxpayer confirmation. Government processing times and outcomes are determined by the relevant authority; no approval, refund or tax result is guaranteed."].filter(Boolean).join("\\n\\n");
}
export const starterServices = starterServicesData.map((service) => {
  const expanded = { ...service, fullDescription: buildExpandedServiceDescription(service) };
  const price = starterPricing[service.slug];
  if (!price) return expanded;
  const pricingInfo = price.offerPrice
    ? `Introductory professional fee: ₹${price.offerPrice} ${price.pricingUnit}. ${price.pricingNote}`
    : `Professional fee: custom quotation. ${price.pricingNote}`;
  return { ...expanded, ...price, pricingInfo };
});
