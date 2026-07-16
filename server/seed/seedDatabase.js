const path = require('path');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

// Load environment variables explicitly
dotenv.config({ path: path.join(__dirname, '../.env') });

const Admin = require('../models/Admin');
const Service = require('../models/Service');
const Testimonial = require('../models/Testimonial');
const FAQ = require('../models/FAQ');
const Blog = require('../models/Blog');
const ServiceRequest = require('../models/ServiceRequest');
const ContactMessage = require('../models/ContactMessage');

const seedData = async () => {
  try {
    console.log('Connecting to database for seeding...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Database connected. Starting seed operation...');

    // Clear existing collections
    console.log('Clearing old database records...');
    await Admin.deleteMany({});
    await Service.deleteMany({});
    await Testimonial.deleteMany({});
    await FAQ.deleteMany({});
    await Blog.deleteMany({});
    await ServiceRequest.deleteMany({});
    await ContactMessage.deleteMany({});

    // 1. Seed Admin
    console.log('Seeding default Admin...');
    const adminName = process.env.ADMIN_NAME || 'Admin PropertyEase';
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@propertyease.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'AdminSecurePassword123!';

    if (!adminEmail || !adminPassword) {
      throw new Error('Admin credentials are missing in environmental configurations (.env)');
    }

    const defaultAdmin = new Admin({
      name: adminName,
      email: adminEmail,
      password: adminPassword,
      role: 'admin'
    });
    await defaultAdmin.save();
    console.log(`Default admin created: ${adminEmail}`);

    // 2. Seed Services (12 entries across 5 categories)
    console.log('Seeding services catalog...');
    const services = [
      {
        name: 'Title Deed Verification Check',
        slug: 'title-deed-verification',
        shortDescription: 'Comprehensive check of the property title history to verify ownership validity and prevent legal disputes.',
        fullDescription: 'Our legal experts examine historical records up to 30 years to verify ownership status, authenticate power of attorney transactions, detect succession complications, and cross-reference records with regional property registry offices. Essential before making advance deposits on land or built properties.',
        originalPrice: 4999,
        discountedPrice: 3499,
        category: 'Verification Services',
        image: '/images/services/title-deed.jpg',
        features: [
          '30-Year ownership chain inspection',
          'Verification of succession certificates',
          'Evaluation of Power of Attorney validity',
          'Certified Lawyer verification report'
        ],
        requiredDocuments: [
          'Copy of Sale Deed or Parent Deeds',
          'Latest tax payment receipts',
          'Identity proofs of current sellers'
        ],
        estimatedProcessingTime: '4-6 Business Days',
        isPopular: true,
        isActive: true
      },
      {
        name: 'Encumbrance Certificate (EC) Search',
        slug: 'encumbrance-certificate-search',
        shortDescription: 'Online search and physical verification of mortgage or liability entries on the property registry.',
        fullDescription: 'We conduct rigorous digital database scans and physical checks at sub-registrar offices to retrieve transactions, active bank mortgages, civil litigation liabilities, or lease holds registered against the property.',
        originalPrice: 2499,
        discountedPrice: 1799,
        category: 'Verification Services',
        image: '/images/services/encumbrance.jpg',
        features: [
          'Certified search report',
          'Sub-Registrar office logs verification',
          'Alerts on hidden liabilities or claims',
          'Scanned copies of EC files'
        ],
        requiredDocuments: [
          'Sellers legal deed copy',
          'Exact property coordinates or plot boundaries',
          'Previous tax receipts'
        ],
        estimatedProcessingTime: '3-5 Business Days',
        isPopular: false,
        isActive: true
      },
      {
        name: 'Residential Sale Deed Drafting',
        slug: 'sale-deed-drafting',
        shortDescription: 'Professional drafting of sale deeds custom tailored to local state laws and property details.',
        fullDescription: 'A standard agreement draft can leave loopholes. Our specialized real estate attorneys write a robust, error-free residential sale deed highlighting payment structures, indemnification clauses, delivery dates, and liability clearances.',
        originalPrice: 7999,
        discountedPrice: 5999,
        category: 'Legal Services',
        image: '/images/services/deed-draft.jpg',
        features: [
          'Drafted by senior real estate advocates',
          'Includes custom protection clauses',
          'Multiple revisions allowed',
          'Stamping compliance support'
        ],
        requiredDocuments: [
          'Draft terms agreement or letter of intent',
          'Seller and buyer identification certificates',
          'Approved building plan blueprint'
        ],
        estimatedProcessingTime: '2-3 Business Days',
        isPopular: true,
        isActive: true
      },
      {
        name: 'Power of Attorney (POA) Registration',
        slug: 'power-of-attorney-registration',
        shortDescription: 'End-to-end guidance to draft and register general or special Power of Attorney for property administration.',
        fullDescription: 'If you reside far away or overseas, registering a Power of Attorney allows a trusted representative to buy, sell, or rent your properties. We prepare the legally compliant drafts and coordinate registrar booking slots.',
        originalPrice: 5999,
        discountedPrice: 4499,
        category: 'Registration Services',
        image: '/images/services/poa.jpg',
        features: [
          'Specialized NRI consultation',
          'Custom POA draft (General or Specific)',
          'Registrar appointment coordination',
          'Execution monitoring'
        ],
        requiredDocuments: [
          'Identity and address proofs of Principal and Attorney',
          'Property ownership certificate',
          'Passport-sized photographs'
        ],
        estimatedProcessingTime: '5-7 Business Days',
        isPopular: false,
        isActive: true
      },
      {
        name: 'Property Tax Assessment & Filing',
        slug: 'property-tax-assessment-filing',
        shortDescription: 'Assistance to calculate dues, apply for rebates, and file annual property taxes online.',
        fullDescription: 'Avoid penalties or wrong tax brackets. We calculate commercial and residential property tax assessments, update self-assessment details, and clear old municipal dues through secure regional platforms.',
        originalPrice: 1999,
        discountedPrice: 1299,
        category: 'Tax Services',
        image: '/images/services/tax.jpg',
        features: [
          'Property classification review',
          'Calculation of municipal rebates',
          'Filing and clearance certificates',
          'Future billing alerts configuration'
        ],
        requiredDocuments: [
          'Previous year tax assessment receipt',
          'Built-up area or floor blueprints',
          'Zone classification certificate'
        ],
        estimatedProcessingTime: '2-4 Business Days',
        isPopular: false,
        isActive: true
      },
      {
        name: 'Home Loan Legal Clearance Review',
        slug: 'home-loan-legal-clearance',
        shortDescription: 'Independent review of banking lease papers and vetting of mortgage terms for retail borrowers.',
        fullDescription: 'Don’t sign loan covenants blindly. Our team audits bank title checks, interest resetting clauses, foreclosure charges, and developer tripartite agreements to shield your equity.',
        originalPrice: 4499,
        discountedPrice: 2999,
        category: 'Legal Services',
        image: '/images/services/loan-vetting.jpg',
        features: [
          'Tripartite agreement evaluation',
          'Analysis of foreclosure terms',
          'Rate reset clause simplified',
          'Direct advisor phone consult'
        ],
        requiredDocuments: [
          'Proposed loan offer draft',
          'Allotment letter or developer agreement',
          'Insurance policy terms copy'
        ],
        estimatedProcessingTime: '3-4 Business Days',
        isPopular: false,
        isActive: true
      },
      {
        name: 'Property Possession Certification Audit',
        slug: 'property-possession-audit',
        shortDescription: 'Vetting of completion certificates, occupancy statuses, and possession handovers from developers.',
        fullDescription: 'Verify that structural deliveries align with local RERA guidelines. We inspect occupancy certificate permissions, review built area calculations, and check utility allocation sanctions.',
        originalPrice: 6999,
        discountedPrice: 4999,
        category: 'Property Documentation',
        image: '/images/services/possession.jpg',
        features: [
          'RERA compliance verification',
          'Utility connection checks',
          'Super built-up vs carpet area vetting',
          'Possession draft review'
        ],
        requiredDocuments: [
          'Completion Certificate (CC)',
          'Occupancy Certificate (OC)',
          'Original Booking form & receipts'
        ],
        estimatedProcessingTime: '5-7 Business Days',
        isPopular: false,
        isActive: true
      },
      {
        name: 'Rental Agreement Drafting & Registration',
        slug: 'rental-agreement-registration',
        shortDescription: 'Convenient online drafting, stamping, and registration of biometric rental leases.',
        fullDescription: 'Create legally compliant lease agreements online. We execute formatting, stamp duty validation, and biometric registrations directly from your home, ensuring full compliance with state tenant laws.',
        originalPrice: 2999,
        discountedPrice: 1999,
        category: 'Registration Services',
        image: '/images/services/rental.jpg',
        features: [
          'Compliant tenant clause template',
          'Online stamp duty computation',
          'Biometric appointment at your doorstep',
          'Digital download of registered deed'
        ],
        requiredDocuments: [
          'Landlord identity and property index card',
          'Tenant identity and job profile proof',
          'Two witness identity profiles'
        ],
        estimatedProcessingTime: '2-3 Business Days',
        isPopular: true,
        isActive: true
      },
      {
        name: 'Property Gift Deed Execution Support',
        slug: 'gift-deed-execution',
        shortDescription: 'Drafting and registration of gift deeds within immediate families to minimize transfer taxes.',
        fullDescription: 'Gifting property requires specific documentation formats to ensure validity under inheritance and gift laws. We structure legal drafts, calculate minimal state-stamps, and schedule sub-registrar registrations.',
        originalPrice: 8999,
        discountedPrice: 6499,
        category: 'Registration Services',
        image: '/images/services/gift-deed.jpg',
        features: [
          'Gift deed formatting with clear donor terms',
          'Stamp tax rebate calculation',
          'Registrar booking facilitation',
          'Execution monitoring support'
        ],
        requiredDocuments: [
          'Original property acquisition documents',
          'Donor and Donee relationship certificates',
          'Sellers tax payments record'
        ],
        estimatedProcessingTime: '4-6 Business Days',
        isPopular: false,
        isActive: true
      },
      {
        name: 'Boundary Survey & Layout Verification',
        slug: 'boundary-survey-verification',
        shortDescription: 'Vetting of zoning regulations, physical boundary demarcations, and layout maps against municipal files.',
        fullDescription: 'Avoid encroaching issues. We audit official survey records, review municipal boundaries, verify satellite master layouts, and double check coordinates to ensure absolute compliance.',
        originalPrice: 9999,
        discountedPrice: 7499,
        category: 'Verification Services',
        image: '/images/services/survey.jpg',
        features: [
          'Municipal master plan map search',
          'Survey record alignment confirmation',
          'Encroachment checking service',
          'Expert GIS survey review'
        ],
        requiredDocuments: [
          'Approved layout map copy',
          'Property cadastral sheet details',
          'Title deed blueprint'
        ],
        estimatedProcessingTime: '6-8 Business Days',
        isPopular: false,
        isActive: true
      },
      {
        name: 'Capital Gains Tax Computation',
        slug: 'capital-gains-tax-computation',
        shortDescription: 'Expert tax advisory to calculate capital gains, indexation benefits, and safe investment re-investment.',
        fullDescription: 'Maximize tax savings on property sales. Our tax experts calculate inflation adjustments, compile deductible development values, and prepare reinvestment plans under local tax codes.',
        originalPrice: 4999,
        discountedPrice: 3499,
        category: 'Tax Services',
        image: '/images/services/capital-gains.jpg',
        features: [
          'Indexed acquisition cost computation',
          'Re-investment tax shield guidance',
          'Deductions auditing',
          'Filing logs compilation'
        ],
        requiredDocuments: [
          'Original property acquisition deed (with date)',
          'Sale deed document copy (with date)',
          'Validated invoices for construction upgrades'
        ],
        estimatedProcessingTime: '3-4 Business Days',
        isPopular: true,
        isActive: true
      },
      {
        name: 'Legal Heir Certificate Documentation',
        slug: 'legal-heir-certificate-documentation',
        shortDescription: 'Complete documentation and filing guide to retrieve legal heir records for property transfers.',
        fullDescription: 'In inheritance scenarios, transfer of property requires an official Legal Heir Certificate. We guide you through drafting indemnity bonds, obtaining municipal signatures, and securing final records.',
        originalPrice: 7999,
        discountedPrice: 5499,
        category: 'Property Documentation',
        image: '/images/services/legal-heir.jpg',
        features: [
          'Affidavit template drafting',
          'Indemnity bond compilation',
          'Revenue office coordination',
          'Status tracking updates'
        ],
        requiredDocuments: [
          'Original death certificate of the deceased owner',
          'Identity certificates of all legal survivors',
          'Ration card or local residency records'
        ],
        estimatedProcessingTime: '8-12 Business Days',
        isPopular: true,
        isActive: true
      }
    ];

    await Service.insertMany(services);
    console.log('Seeded 12 database services.');

    // 3. Seed Testimonials (6 entries)
    console.log('Seeding testimonials...');
    const testimonials = [
      {
        name: 'Vikram Sethi',
        designation: 'Real Estate Developer',
        content: 'PropertyEase saved us weeks of lawyer visits. Their title deed verification check was thorough, and the digital EC reports were incredibly detailed and well-structured.',
        rating: 5,
        image: '/images/testimonials/user1.jpg',
        isActive: true
      },
      {
        name: 'Sneha Patel',
        designation: 'Software Architect & Homeowner',
        content: 'Drafting our residential sale deed was seamless. The attorneys took time to include crucial liability safety clauses that the bank broker completely ignored.',
        rating: 5,
        image: '/images/testimonials/user2.jpg',
        isActive: true
      },
      {
        name: 'Dr. Rohan Deshmukh',
        designation: 'Retired Medical Practitioner',
        content: 'I needed assistance registering a lease. The doorstep biometric support was prompt, professional, and took less than 20 minutes from start to finish.',
        rating: 5,
        image: '/images/testimonials/user3.jpg',
        isActive: true
      },
      {
        name: 'Rajesh K. Iyer',
        designation: 'NRI Consultant',
        content: 'Working from abroad makes property transactions stressful. The registered Special Power of Attorney service allowed my father to securely complete our land purchase.',
        rating: 4,
        image: '/images/testimonials/user4.jpg',
        isActive: true
      },
      {
        name: 'Ayesha Mehra',
        designation: 'Financial Planner',
        content: 'Their Capital Gains consultation saved me over 3 lakhs in taxes. Highly recommended for their professional approach and deep understanding of indexing regulations.',
        rating: 5,
        image: '/images/testimonials/user5.jpg',
        isActive: true
      },
      {
        name: 'George Abraham',
        designation: 'Business Owner',
        content: 'Prompt service and clear communication. The property tax assessment resolved a two-year calculation dispute with the municipal corporation.',
        rating: 4,
        image: '/images/testimonials/user6.jpg',
        isActive: true
      }
    ];

    await Testimonial.insertMany(testimonials);
    console.log('Seeded 6 customer testimonials.');

    // 4. Seed FAQs (10 entries)
    console.log('Seeding FAQs database...');
    const faqs = [
      {
        question: 'What is PropertyEase and how does it work?',
        answer: 'PropertyEase is a modern PropTech portal designed to simplify property documentation, verification, and registration services. You simply select a service, fill in the customer details, upload the required files, and our legal advisors guide you through execution online or at your doorstep.',
        category: 'General',
        order: 1,
        isActive: true
      },
      {
        question: 'Do I need to sign up to submit a service request?',
        answer: 'No. Visitor access is fully open. You can browse all services, read guides, and submit requests directly. Accounts are reserved exclusively for internal administrative operations.',
        category: 'General',
        order: 2,
        isActive: true
      },
      {
        question: 'What is an Encumbrance Certificate (EC)?',
        answer: 'An Encumbrance Certificate proves that the property is free from any legal liabilities, court attachment orders, or pending bank mortgages. Getting an EC search is a critical check prior to buying real estate.',
        category: 'Services',
        order: 3,
        isActive: true
      },
      {
        question: 'How do you handle doorstep biometric registrations?',
        answer: 'For services requiring biometric verification (such as rental agreements), we send an executive equipped with certified fingerprint scanner devices directly to your home at a pre-scheduled time. They complete the validation online, avoiding visits to public registrar offices.',
        category: 'Services',
        order: 4,
        isActive: true
      },
      {
        question: 'Are my uploaded documents secure?',
        answer: 'Absolutely. We apply high-grade server permissions, TLS file transmission, and databases configured with sanitization layers to guarantee your property records are accessed only by assigned legal auditors.',
        category: 'General',
        order: 5,
        isActive: true
      },
      {
        question: 'What is the typical turnaround time for title checks?',
        answer: 'A comprehensive 30-year ownership title deed verification normally takes between 4 to 6 business days. Express options are available for urgent transactions.',
        category: 'Services',
        order: 6,
        isActive: true
      },
      {
        question: 'How is the service pricing calculated?',
        answer: 'PropertyEase maintains transparent pricing. The fee listed on each card contains formatting, advisory, and document review costs. Local registrar stamping duties are additional and calculated based on regional guidelines.',
        category: 'Payments',
        order: 7,
        isActive: true
      },
      {
        question: 'What happens if a service request is cancelled?',
        answer: 'If we have not initiated the legal vetting draft, we refund the fee according to our cancel policies. Once drafts are compiled or registrar appointments locked, partial cancellation parameters apply.',
        category: 'Payments',
        order: 8,
        isActive: true
      },
      {
        question: 'How do I update the status of my requested documentation?',
        answer: 'Once you submit a request, you will receive confirmation via email or phone. Our support team will update you on progress. You can check details or request instant updates through our Contact form.',
        category: 'General',
        order: 9,
        isActive: true
      },
      {
        question: 'Can I request customized property services not listed in the catalog?',
        answer: 'Yes. If you have unique documentation requirements, submit a general inquiry through our Contact Us page, detailing the property layout and needs. Our legal consultants will call you with a tailored solution.',
        category: 'Services',
        order: 10,
        isActive: true
      }
    ];

    await FAQ.insertMany(faqs);
    console.log('Seeded 10 FAQs.');

    // 5. Seed Blogs (6 entries)
    console.log('Seeding blog database...');
    const blogs = [
      {
        title: 'Understanding Property Encumbrance Certificates: A Complete Guide',
        slug: 'understanding-encumbrance-certificates',
        excerpt: 'An encumbrance certificate holds keys to verify land safety. Learn what it includes and how to spot hidden mortgages.',
        content: 'Buying a property is a monumental investment, but hidden liabilities can turn the dream into a legal battleground. An Encumbrance Certificate (EC) tracks the history of financial and legal transactions registered against a property. In this comprehensive guide, we explain how to read registration records, why a "Nil Encumbrance Certificate" is vital, and the process of checking local registers. Always verify if developer assets are free from mortgage charges before executing booking agreements.',
        featuredImage: '/images/blogs/encumbrance-guide.jpg',
        author: 'Rohan Deshpukh',
        category: 'Guides',
        tags: ['Legal Checks', 'Encumbrance Certificate', 'Property Guide'],
        isPublished: true,
        publishedAt: new Date()
      },
      {
        title: 'Step-by-Step Guide to Registering Your Rental Agreement Online',
        slug: 'registering-rental-agreement-online',
        excerpt: 'Avoid registrar office queues. Read our blueprint to draft, stamp, and verify your tenancy leases online.',
        content: 'Gone are the days of spending hours sitting outside sub-registrar offices to validate rental leases. Digital biometric systems allow tenants and landlords to sign legally binding agreements from the comfort of their homes. This post breaks down stamp duty computations, necessary clauses regarding maintenance and deposit refunds, and how to book home verification appointments.',
        featuredImage: '/images/blogs/rental-guide.jpg',
        author: 'Ayesha Mehra',
        category: 'Tutorials',
        tags: ['Rental Lease', 'Online Registration', 'Tenant Advice'],
        isPublished: true,
        publishedAt: new Date()
      },
      {
        title: '5 Crucial Documents to Verify Before Buying Any Plot or Land',
        slug: 'crucial-documents-verify-land',
        excerpt: 'Reviewing deed chains, layout sanctions, and tax invoices ensures your investment is legally protected.',
        content: 'Land purchases carry higher risks of boundary disputes and ownership overlaps. Before signing contracts, buyers must verify five essential documents: 1) The Parent Deed showing ownership lineage, 2) The Patta/Khata certificate indicating land registration logs, 3) Verified layout authorizations from planning agencies, 4) Up-to-date Tax Paid Receipts, and 5) Comprehensive Encumbrance Certificates. Vetting these files keeps you safe from municipal penalties or structural demolition orders.',
        featuredImage: '/images/blogs/land-docs.jpg',
        author: 'Rohan Deshmukh',
        category: 'Legal Vetting',
        tags: ['Property Search', 'Buyer Checklist', 'Land Registration'],
        isPublished: true,
        publishedAt: new Date()
      },
      {
        title: 'How to Calculate Capital Gains Tax on Property Sales in 2026',
        slug: 'capital-gains-tax-property-sales',
        excerpt: 'Understand cost indexation updates, capital exemptions, and legal options to reinvest your profits.',
        content: 'Selling property generates long-term or short-term gains which carry tax obligations. Calculating capital tax requires adjusting your purchase prices using government indexation indicators. We detail how tax exemption options under section 54 can help you shield gains by reinvesting in residential houses or capital bonds. Simplify the math to secure maximum savings on your property transactions.',
        featuredImage: '/images/blogs/tax-calculation.jpg',
        author: 'Ayesha Mehra',
        category: 'Tax Advisory',
        tags: ['Property Tax', 'Capital Gains', 'Exemption Strategy'],
        isPublished: true,
        publishedAt: new Date()
      },
      {
        title: 'The Importance of Power of Attorney in Real Estate Transactions',
        slug: 'power-of-attorney-real-estate',
        excerpt: 'Discover how a General or Special POA allows agents to represent your property interests legally.',
        content: 'When managing properties across states or borders, a Power of Attorney (POA) serves as a vital legal proxy. This article details the distinctions between General Power of Attorney (GPA) and Special Power of Attorney (SPA). Learn how to draft precise powers to prevent exploitation, verify registration requirements at registrar desks, and correctly revoke POA statuses when agents complete transactions.',
        featuredImage: '/images/blogs/poa-importance.jpg',
        author: 'Vikram Sethi',
        category: 'Inheritance & GPA',
        tags: ['Power of Attorney', 'Asset Management', 'Legal Help'],
        isPublished: true,
        publishedAt: new Date()
      },
      {
        title: 'Common Mistakes to Avoid in Property Deed Registrations',
        slug: 'mistakes-avoid-deed-registrations',
        excerpt: 'Incorrect boundaries, spelling typos, or unpaid stamps can invalidate deeds. Learn how to draft deeds cleanly.',
        content: 'Minor clerical errors in property documents can lead to massive litigation issues later. Common slip-ups include wrong structural boundaries, typos in names matching identity logs, index mismatch values, and wrong stamp computations. Double check layouts, consult seasoned conveyancers, and run draft checks to ensure clean, valid title transfers.',
        featuredImage: '/images/blogs/registration-mistakes.jpg',
        author: 'Vikram Sethi',
        category: 'Legal Vetting',
        tags: ['Sale Deed', 'Mistakes Avoid', 'Draft Vetting'],
        isPublished: false, // Draft state, should not display on public site initially
        publishedAt: null
      }
    ];

    await Blog.insertMany(blogs);
    console.log('Seeded 6 blogs.');

    console.log('Database seeding operation completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding process failed with error:', error.message);
    process.exit(1);
  }
};

// Start seeding
seedData();
