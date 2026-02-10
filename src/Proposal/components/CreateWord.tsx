// @ts-nocheck
import React, { useEffect, useRef, useState } from "react";
import { S3BaseUrl, UploadFiles } from "../../network/AwsUploader";

function CreateWord({ selectedCategory, activeMode }) {
  const [currentProject, setCurrentProject] = useState(null);

  
  // pages array: cover(0), toc(1), intro(2), project-appreciation(3), selected-projects(4),
  // details-consultancy(5), lighting-design-process(6), quality-assurance(7), execution-strategy(8), construction-stages(9), text(10+)
  const [pages, setPages] = useState([
    { type: "cover" },
    {
      type: "toc",
      rows: [
        { title: "Contents", pageNumber: "2" },
        { title: "Introduction", pageNumber: "3" },
        { title: "Project Appreciation", pageNumber: "4" },
        { title: "Selected Projects", pageNumber: "5" },
        { title: "Details of Consultancy", pageNumber: "6" },
        { title: "Lighting Design Process", pageNumber: "7" },
        { title: "Quality Assurance Process", pageNumber: "8" },
        { title: "Execution Strategy", pageNumber: "9-10" },
        { title: "Construction Stages", pageNumber: "10-11" },
        { title: "Logistics", pageNumber: "11-13" },
        { title: "Professional Indemnity Insurance", pageNumber: "14" },
        { title: "Core Team", pageNumber: "15" },
        { title: "Declaration of No Conflict Of Interest", pageNumber: "16" },
        { title: "Conclusion", pageNumber: "17" },
        { title: "Contract Page", pageNumber: "18" },
        { title: "Design Methodology", pageNumber: "19-22" },
        { title: "Personal Profiles", pageNumber: "23-30" },
      ],
    },
    {
      type: "intro",
      site: "",
      contact: "Ms Ruchika Ahluwalia",
      introParagraph:
        "This document defines the scope and the structure of the proposed Lighting Design and Consultancy Services for the under-noted project:",
      team: [
        { role: "Director Design", name: "Harmeet Singh" },
        { role: "Creative Designer", name: "Nivedita Sehrawat" },
        { role: "Senior Lighting Designer", name: "Ajay Sharma" },
        { role: "Project & Design Manager", name: "Dinesh Kumar" },
      ],
    },
    {
      type: "project-appreciation",
      title: "3. PROJECT APPRECIATION",
      content: `MATERIAL FROM PROJECT APPRECIATION TEMPLATE`,
    },
    // Page 5: Selected Projects (fixed)
    {
      type: "selected-projects",
      title: "4. SELECTED PROJECTS",
      descriptions: {}, // { imageId: "some description" }
    },
    // Page 6: Details of Consultancy
    {
      type: "details-consultancy",
      title: "5. DETAILS OF CONSULTANCY",
      content: `5.1.5 SCOPE OF WORK

Contribute with the architects, clients' representatives, project managers, and other consultants and leading contractors to ensure that the lighting requirements are fully identified, specified, and delivered will be able to cover itself in fully understood.
This includes all details, illustrative instructions, energy usage, and operational lighting-related checks and the costs relating to these.

The service offered in this proposal is for lighting design and installation for the architectural lighting on building facilities as well as that of the interior and exterior spaces of SunCool Hilda Temple, Shenleybuk, and its numerous floors.

SHTC PROJECT ENSCRIPTION:
SHTC AREA: CED SHOT (1.52 ACHO)
SHAT DATE: 2016–2020

The New Temple contains people built outside of a private, the extensive library, and the timber, which are still available within the timber & brick vaults.
3. Supported furniture: 1200 sqm
4. Restoration area: 273 sqm
5. Landscape area consisting of buildings, windows, water bottles etc.

Scope Installation:
- New Tertiary Faces (Lights)
- Landing and lighting (design & construction via LEDPIN)

Scope Evaluation:
- All right plan
- Use of the new set installed in the scope draw
- Audit and video overview and design

---

Certificate Notice Date
Certificate Notice Period`,
    },
    // Page 7: Lighting Design Process (uses fixed /flowchart.png no uploader)
    {
      type: "lighting-design-process",
      title: "6. LIGHTING DESIGN PROCESS",
      paragraph: `Every lighting design project is as different as the individuals who design them to serve, and the client’s objectives must be defined at the start of the project. There are no prescribed answers.
To arrive at a reasonable solution, it is essential that the client and Design Matrix work together. Only then can the unique characteristics that distinguish the client’s requirements be identified.

The basic steps in this process are as follows:`,
      flowchartCaption: "Lighting Design Process Flowchart",
    },

    // Page 8: Quality Assurance (new)
    {
      type: "quality-assurance",
      title: "7. Quality Assurance Process",
      para: "The following diagram illustrates our QA process for each stage of design...",
      certificationTitle: "CERTIFICATION",
      certificationPara: "Design Matrix is ISO 2001:2015 certified by DNV for its quality management system standards since 2010.",
      developImage: "/develop.png",
      certificateImage: "/certification.png",
    },

    /* ---------- PAGE 9: Execution Strategy ---------- */
    {
      type: "execution-strategy",
      title: "8. EXECUTION STRATEGY",
      subtitle: "A. DESIGN STAGES:",
      content: `STAGE I – CLIENT BRIEF & CONCEPT DESIGN

• Brief from the client and lead design team.
• Establish design parameters.
• Establish initial lighting principles verbally with the design team.
• Consider the capital expenditure.
• Consider energy efficiency and running costs.
• Consider the maintainability of the lighting equipment.
• Establish an initial lighting control strategy.
• Prepare image boards to illustrate the lighting moods and present them to the client.

Deliverables:
Lighting master plan concept, philosophy, and design report…

STAGE II – SCHEMATIC DESIGN / PRELIMINARY DESIGN

• Obtain feedback from conceptual design.
• Prepare sketch details…
• Formulate lighting layouts on AutoCAD…

Deliverables:
Lighting layouts, looping and control strategy…

STAGE III – DESIGN AND DEVELOPMENT

• Proposals for specialist consultants…
• Prepare final lighting control schedules…
• Prepare detailed luminaire and lamp schedules…

Deliverables:
Detailed drawing design set…`
    },

    /* ---------- PAGE 10: Construction Stages ---------- */
    {
      type: "construction-stages",
      title: "B. CONSTRUCTION STAGES",
      content: `STAGE IV TENDER RETURN AND CONSTRUCTION DOCUMENTATION REVIEW

• Review of the drawings for the specialist vendor if any.
• Review of final electrical drawings from other consultants to ensure lighting design integrity and provisions in the electrical drawings.
• Review of details in the civil and joinery details to ensure the lighting design integrity.
• Review and evaluations of Tender returns and equivalent specifications proposed in tender returns.
• Evaluation of samples and equivalents proposed by vendors, contractors, and project management team.
• Suggest changes as per site conditions and details during the construction.
• Review and guide the controls supplier on the lighting controls proposal for the project and guide the client on the same.

Deliverables:
Review of specifications provided as tender return of up to 2 Suppliers.
Review and comments on the final GFC/Shop drawings for implementation with reference to lighting.

STAGE V SETTING UP AND COMMISSIONING

• Review the O&M manuals by the contractors on lighting.
• Supervise the training for the client's operations team for first-level maintenance, troubleshooting, and controls strategy.
• Present the final scheme to the leadership team.`
    },
    /* ---------- PAGE 11: Logistics ---------- */
    {
      type: "logistics",
      title: "9. LOGISTICS",
      feeAmount: "₹ 11,00,000/-",
      currencyLabel: "Rupees",
      amountInWords: "Eleven Lakhs Only (excluding GST)",
      feeBreakup: [
        { stage: "RETIMATE (one spring of work axis)", percentage: 20 },
        { stage: "Since 1 COVENT season", percentage: 20 },
        { stage: "Since 2 COVENT season", percentage: 20 },
        { stage: "Since 3 IT SEEM AND DEVELOPMENT", percentage: 20 },
        { stage: "STAGE TV — EFFECTS BETWEEN ADD CONSTRUCTING LOCALMENTATION REGION", percentage: 10 },
        { stage: "STAGE V — COMPRESSORING STAGE", percentage: 10 }
      ]
    },
     // Update the terms-conditions page content in your pages array
{
  type: "terms-conditions",
  title: "9.2 TERMS AND CONDITIONS:",
  content: `1. Payment and Due Date
   Payment for each work stage is due upon completion, and invoices must be paid within 7 days.
2. Delayed Payment
   In the event of a delay in payment, Design Matrix reserves the right to halt work. Any completed work up to that point will become due and payable.
3. Project Meetings outside the Office
   Throughout the project, we have set aside time for a maximum of 5 meetings held outside the office for discussions.
3.1 For these project meetings held outside the city, we expect the client to make the necessary arrangements and cover the following expenses:
    - Business class round-trip air tickets, airport transfers, and local transportation.
    - Accommodation in a 5-star hotel, including meals, laundry service, and internet access.
3.2 Alternatively, Design Matrix will provide invoices for each trip, which will include receipts, along with a 7% handling fee plus applicable taxes.
3.3 In the event of any additional work not specified in this proposal or if Design Matrix needs to make extra visits beyond the allocated number mentioned above, the following fees structure will also apply, in addition to the aforementioned (point 3.1.) travel arrangements:
    - Project Director: ₹60,000 per visit
    - Project Designer: ₹40,000 per visit
    - Project Design Coordinator: ₹30,000 per visit
4. Safety Equipment Responsibility
   The client is responsible for providing the necessary safety equipment to our employees during site visits.
5. Additional Fee for Design Changes
   The proposed design fee is based on the project requirements outlined earlier. If there are changes in the design requirements or if areas need to be redesigned for a different function, resulting in additional work. Design Matrix reserves the right to charge an extra fee beyond what is stated in this proposal.
6. Documentation Language Assumption.
   The proposed fee assumes that all documentation provided to Design Matrix and issued from
   its office(s) will be in English.
7. Ownership and License of Design Documentation`
},
{
  type: "visual-materials",
  title: "",
  content: `Design Matrix retains ownership of the design documentation and intellectual property until
full payment of fees and expenses is received. The client is granted a license to use the
design solely for extending or modifying the project mentioned in this proposal, but not for
any other projects.

8. Exclusion of Local Government Taxes.
The proposed fee does not include any local government taxes, including GST.
9. Invoicing for Terminated, Phased, or On-Hold Projects.
If the project mentioned in this proposal is terminated, divided into phases, or put on hold,
Design Matrix has the right to invoice for all work completed up to that date. If the project
is paused, rescheduled, or delayed between work phases, Design Matrix will assess and
negotiate with the client to determine the extent of work completed up to that date, in order
to submit a pro-rata invoice.
10. Revision Charges.
The fee stated includes a maximum of 1 design revision. Any further revisions will incur a
charge of 35% of the respective stage fee.
11. Project Duration.
The design stage is assumed to have a total duration of 6 months, and the construction stage
is assumed to have a duration of 12 months from the date of signing the contract.
12. Additional Fee for Prolonged Project Duration.
If either the design stage exceeds 8 months or the total project duration exceeds 24 months,
an additional fee of ₹75,000 per month will be charged, in both cases, in addition to the
quoted fee.
13. Permission for Visual Materials.
The client grants permission to Design Matrix to take photographs or videos at the project
site, showcasing both completed work and work in progress. These visual materials may be
used for various purposes, including publication in newspapers, magazines, online platforms,
marketing materials, education, training, and other uses by Design Matrix. However, the
client's identity, project address, and other private details will not be disclosed without the
client's express written consent.`
},
{
  type: "insurance-page",
  title: "10. ERROR & OMISSION LIABILITY INSURANCE",
  image: "/insurance.png",
  table: [
    ["Policy Issuing office Address", "Future Generali India Insurance Co Ltd, 303-310, 3rd floor, Kailash Building, K.G.Marg, Connaught Place, Delhi, Pincode – 110001"],
    ["FGI GST Number", "07AAFCB0791R1ZB"],
    ["Broker Name and Code", "6010833 / MAHLEEN KAUR WADHWA"],
    ["Policy Number", "2024-10279932-FLE"],
    ["Insured", "Design Matrix"],
    ["Communication Address", "3rd floor, 5 Local Shopping Centre, Bhanot Apartment, Pushp Vihar New Delhi-110062"],
    ["Client’s GST Number", "07AAEFD9856E1ZA"],
    ["Policy Period", "From 00:00 08/12/2024 To midnight of 07/12/2025"],
    ["Limits of Liability", "Any One Accident (AOA): 20,00,000 / Any One Year (AOY): 20,00,000"],
    ["Deductible/Excess", "INR 200,000 for each and every claim."],
    ["Professional Services", "Lighting Design, Post-design Review & Analysis, Economic Feasibility Studies, Product Design & Engineering, Designing for Immersive Environments, Lighting For Performative Arts, Visual Studies for Product Staging in Retail (Designing consultancy)"],
    ["Retroactive Date", "08/12/2022"],
    ["Policy Form", "Claims Made"],
    ["Territory", "India"],
    ["Jurisdiction", "India"],
    ["Turnover/Revenue", "INR 2 Crore"],
    ["Co-Insurance Details", "Future Generali India Insurance Company Limited-100%"],
  ]
},
{
  type: "core-page",
  title: "15. CORE IMAGE",
  image: "/core.png"
},
{
  type: "declaration-page",
  title: "12. DECLARATION OF NO CONFLICT OF INTEREST",
  stamp: "/stamp.png",
  signerName: "Harmeet Singh",
  signerDesignation: "Design Director",
  content: `In recognition of certain practices in India, and elsewhere, Design Matrix declares the following:
Design Matrix, as Lighting Consultant, undertakes to declare to the Client any interests, financial or otherwise, which could be considered to be in real, or apparent, conflict with the duties or obligations which are to be provided under the consultancy services agreement or contract of engagement.
In particular, Design Matrix shall immediately inform the Client, in writing, if it, any of its partners and/or staff, or any of its sub-consultants, have a conflict of interest in administering tenders and contracts from any proposed lighting equipment supply tenderers, sub-contracts and any other direct supply contracts for which such tenderers may be being considered for in relation to the project to which this proposal refers.
Specifically, Design Matrix agrees to be remunerated for its services solely by the agreed fee and not to enter into any arrangement to supplement the fee through the acceptance of commission payments or inducements, hidden or otherwise, from lighting equipment suppliers, contractors and/or any other person or organization associated with the project to which this proposal refers.
For and on Behalf of:
Design Matrix`
},
{
  type: "conclusion-page",
  title: "13. CONCLUSION",
  content: `We hope the above is sufficient for your immediate requirements and would be happy to provide further information if needed.

We look forward to hearing from you in due course.

Yours Sincerely,`,
  stamp: "/stamp.png",
  signerName: "Harmeet Singh",
  signerDesignation: "Design Director"
},
{
  type: "contract-page",
  title: "14. CONTRACT PAGE",
  stamp: "/stamp.png"
},
{
  type: "design-methodology",
  title: "15. DESIGN METHODOLOGY",
  content: `Design Matrix issues deliverables in the form of 
• lighting layouts,
• control schematics,
• load schedules,
• control schedules,
• bill of quantities and 
• specifications...`,
  logicalImage: "/logical.png",
  singleImage: "/single.png"
},

{
  type: "empirical-control-page",
  empiricalImage: "/empirical.png",
  controlImage: "/control.png"
},
{
  type: "boq-spec-page",
  billImage: "/bill.png",
  sheetImage: "/sheet.png"
},
{
  type: "lighting-zoning-page",
  lightingImage: "/lighting.png"
},
{
  type: "personal-profile-page",
  pageNumber: 23,
  name: "Sanjeev Nangia",
  designation: "Founding Partner & Principal Director",
  dateOfBirth: "30/11/1959",
  nationality: "Indian",
  education: "Directorate of Marine Engineering, Bachelor of Marine Engineering, 1982",
  memberships: "Member of Illuminating Engineering Society of North America\nAwarded Member status from Institute of Engineers, India, 1995",
  countries: "India, Kenya, Zambia, Congo, Bahrain, United Arab Emirates.",
  languages: "English: Fluent; Hindi: Fluent",
  employment: `2006 – Present: Design Matrix, New Delhi, Mumbai, Bengaluru, Sydney – Founding Partner & Principal Director
2016 – Present: Design Objects, New Delhi – Founding Partner
2014 – Present: Despoke, New Delhi – Founding Partner
2017 – Present: King Network, New Delhi – Founding Partner
2007 – Present: mCultural Infrastructure Consulting Pvt. Ltd – Managing Director
2008 – 2009: IAD India Pvt. Ltd, New Delhi – Principal
2009 – Present: China Engineering Pvt. Ltd, New Delhi – Managing Director
1982 – 1992: Orient Slip Management, Hong Kong – Chief Engineer`,
  currentTasks: `2006 – Present, Design Matrix, Founding Partner & Principal Director`,
  templeTask: `During the team in the design of the temple as a service and offering the staff of Dejan, conducted CSR training, Sanjeev's design overlooked the design, coordinated its well as execution of the project. During the year, while approach for the lighting proposal and ensuring an aesthetic and context sensitive solution through selection and installation of products is reflective of his design, understanding and understanding of how to work with at site to personally enhance seamless integration of services with the lighting design and a smooth-access integration between the various stakeholders – both of which are key to the success of the project. His personal research and study of Buddha and his philosophy and the religion comes together in the design of a bespoke and top lantern for the project.`,
  palaceTask: `Sanjeev's content service approach is the driver behind the lighting design concept for the project. His vast knowledge repository and experience of electrical at site, helped ensure a minimally invasive installation in his heritage structure. Under his direction, Dejgan Marks not only put together the lighting and electrical design for this project in the absence of any architectural or services drawing, but also closely coordinated the provisioning and installation of the (friends) lighting for the complex. While consultant shortlisting process was long and drawn out access to finish, the whole project took less than a year from start to finish.`,
  watm1Task: `Ankadakha has been one of the very through a bespoke site of several companies that take part through offering a different installation along a tree-faced backyard offering a wide space. It offers perspective from each other point, designed visualizations and art direction. This way in developing the concept here is a two people care over some the same work done. Developed by the "Light First" event at the Italian Consulate in New Delhi, the installation received much appreciation and media attention. Based on Daniel Katherenberg a popular notion of "What You See Is All There Is" – it symbolizes the cognitive bias-as and heuristics that color our perceptions.`,
  profileImage: "/nangia.png"
},
{
  type: "sanjeev-page-2",
  title: "Sanjeev Nangia - Page 2",
  sections: {
    experience: [
      {
        period: "2007 – Present",
        company: "mCritical Infrastructure Consulting Pvt. Ltd.",
        role: "Managing Director",
        description: "MEP Services Design, Energy Efficiency, Security & Threat Analysis, Power Reliability Studies & Computational Analysis."
      },
      {
        period: "1992 – Present",
        company: "Janus Engineering Pvt Ltd. New Delhi",
        role: "Managing Director",
        description: "Established Electrical Consulting and Facilities Management Company – Janus Engineering Pvt Ltd. which has since successfully completed over 150 projects in Hospitality, IT, Retail, Ports, Residential and Industrial segments for clients including Microsoft, Fujitsu, Star TV, Hyatt Hotels, Cargill, HP, IOL, Citibank, Honeywell"
      },
      {
        period: "1982 – 1992",
        company: "Orient Ship Management",
        role: "Chief Engineer",
        description: "Worked as a Marine Engineer with Orient Ship Management, a Hong Kong based operator of OBO ships. Joined OSM in 1982 as an 5th Engineer to become Chief Engineer. Certified for 'Fire Fighting on Tankers' from Southampton Marine College, England"
      }
    ],
    awards: [
      "Best Lighting for Intersekt by Marmo, New Delhi VM&RD Awards, India 2018",
      "Best Interior Lighting Design – Asia Pacific Region for Antara Senior Living, Dehradun International Property Awards, UK 2018",
      "Best Light Art Scheme - shortlisted for Anant, Le Meridien, New Delhi DARC Awards, UK 2017",
      "Winner, Light Art Project – Professional for Anant, Le Meridien, New Delhi LIT Lighting Design Awards, UK 2017",
      "Winner, Heritage Lighting – Professional for City Palace, Jaipur LIT Lighting Design Awards, UK 2017",
      "Excellence in Electrical Design for City Palace, Jaipur ELCA GreatWhite Award, India 2015",
      "Best Lighting for Looks Unisex Salon, Gurugram VM&RD Awards, India 2012",
      "Best Lighting for PVR Director's Cut, New Delhi Archi Design Awards for Excellence in Architecture & Infrastructure, India 2011"
    ],
    publications: [
      "Project / Great Eastern The Telegraph, 2019",
      "Interview – Sanjeev Nangia Realtymonks, 2019",
      "Showcase Lighting Surface Reporter, 2019",
      "Antara – A Beautiful New Beginning / The Lalit, Mangar JetVings, 2017",
      "Project / Dewan Residence/ Gurgaon - Tree of Light Mondo Arc India, 2017",
      "Trick by trick iGuzzini News, 2017",
      "Art & Design / IALD India Light Workshops Mondo Arc India, 2017",
      "Project Focus Quality Edge, 2016",
      "Snapshot Mondo Arc India, 2015",
      "Mondo Arc (International), 2015"
    ]
  }
},
// Add this to your pages array after the sanjeev-page-2 page:
{
  type: "harmeet-page",
  name: "Harmeet Singh Issar",
  designation: "Founding Partner and Design Director",
  dateOfBirth: "17/12/2023",
  nationality: "Indian",
  education: "Gurv Ngaral Dev Engineering Culture, Delhi\nD.E. in Electronic & Communication, 2020",
  memberships: "Vice President Lghtang Dengyang Association of India (LDA)\nInternational Association of Lighting Designers (MET) (IBA)",
  countries: "Chile Kumar, Zandan, Gangu, Raham, United Arab Emirates",
  languages: "English: French; French; French; English: French",
  employment: `2006 – Present: Design Matrix, New Delhi, Marina, Bengaluru, Senegal – Founding Partner & Design Director
2014 – Present: Despoke, New Delhi – Founding Partner
2015 – Present: Design Objects, New Delhi – Founding Partner
2008 – 2009: IAD India Pvt. Ltd., New Delhi – Principal
2009 – Present: China Engineering Pvt. Ltd., New Delhi – Managing Director
1982 – 1992: Orient Ship Management, Hong Kong – Chief Engineer`,
  currentTasks: "2006 – Present, Design Matrix, Founding Partner & Design Director",
  jcbTask: `Supporting the service has extensive expertise. Moreover this issue has been important in developing media and abroad. This was an industry-wide organisation that has a wide range of stakeholders to develop the new 'Skin's all JCB village experience programme.`,
  heritageTask: `A project has set strategic conditions for our associates, serving the central many fields of support. It is crucial to encourage local residents to access information from their community. The main focus of this area is to provide services to the communities and communities they are working with. In addition, it is essential to ensure that the community is working with and to help them improve their lives.`,
  airportTask: `The first two largest international flights are equipped with a five-degree development of the municipality located starting north by the city. Overall full Airport, Establishing unmanaging performance criteria for its mission based on the current number of flights were applied. To create a low flight range, we will see all the "local" planned areas in respect of the day-to-day travel restrictions. These targets encompassed the following areas: the northern and southern parts of the town, the south and west of the city, and the east of the city.`,
  greaterTask: `Greece over 25 years, highways and general sectors for the construction of the region have already been built. The site is also provided by the government and other staff who are not able to maintain operational resources. Delegin has also been actively involved in a recent lighting design for the public sector. Following recently the invitation of the local people who interviewed and work there, to attend the municipal gymnasium reports, local staff have become obliged to meet needs and the physical environment of the municipalities, providing safe guidance.`,
  sriTask: "Sri Kali Khan Templet, Delhi",
  profileImage: "/harmeet.png"
},
// Add this after the "harmeet-page" object in your pages array
{
  type: "page-26",
  sections: {
    hotelSankara: {
      title: "Hotel Sankara, Nairobi, Kenya",
      content: "Directing the lighting design for this 5 star property in the Westlands suburb, Harmeet was closely involved in the final approval and selection of light fixtures sourced from the far east, as well as the final aiming and commissioning of the lighting system."
    },
    philips: {
      title: "2006 – 2007, Philips Electronics India Limited. (Lighting Division), Solid State Lighting Systems Specialist",
      content: "Design and technical support on Solid State Lighting to central and regional lighting design teams for Philips India and its application in various fields."
    },
    lightSound: {
      title: "2002 – 2007, Light Sound Images System Private Limited, Engineering & Design Manager",
      relationship: "Giving presentations & demonstrations to prospective and current clients; overseeing teams for various techno-commercial functions for securing lighting projects; ensuring customer satisfaction through effective delivery management & after-sales support for intelligent lighting and lighting control systems",
      project: "Monitoring projects with respect to cost -resource deployment, time over-runs and quality compliance to ensure execution of projects within the time & cost parameters.",
      systems: "Requirement analysis and finalizing; establishing specifications; design validation and prototype development, including programming & coding using proprietary software; testing & inspection / quality assurance; commissioning of lighting management system and high-end audio & video control systems."
    },
    awards: [
      "Best Lighting",
      "for Intersekt by Marmo, New Delhi VMARD",
      "Awards, India 2018",
      "Best Interior Lighting Design – Asia Pacific Region",
      "for Antera Senior Living, Dehradun",
      "International Property Awards, UK 2018",
      "Best Light Art Scheme - shortlisted",
      "for Anant, Le Meridien, New Delhi",
      "DARC Awards, UK 2017",
      "Winner, Light Art Project – Professional",
      "for Anant, Le Meridien, New Delhi",
      "LIT Lighting Design Awards, UK 2017",
      "Winner, Heritage Lighting – Professional",
      "for City Palace, Jaipur",
      "LIT Lighting Design Awards, UK 2017",
      "Excellence in Electrical Design",
      "for City Palace, Jaipur",
      "ELCA GreatWhite Award, India 2015",
      "Best Lighting",
      "for Looks Unsex Salon, Gurugram",
      "VMARD Awards, India 2012",
      "Best Lighting",
      "for PVR Director's Cut, New Delhi",
      "Archi Design Awards for Excellence in Architecture &",
      "Infrastructure, India 2011"
    ],
    publications: [
      "Project / Great Eastern",
      "The Telegraph, 2019",
      "Interview – Sanjeev Nangia",
      "Realtymonks, 2019",
      "Showcase Lighting",
      "Surface Reporter, 2019",
      "Antera – A Beautiful New Beginning / The Laiti, Mangar",
      "JetVlings, 2017",
      "Project / Dewan Residence/ Gurgaon - Tree of Light",
      "Mondo Arc India, 2017",
      "Nick by trick",
      "¡Guzzini News, 2017",
      "Art & Design / IALD India Light Workshops",
      "Mondo Arc India, 2017",
      "Project Focus",
      "Quality Edge, 2016",
      "Snapshot",
      "Mondo Arc India, 2015",
      "Mondo Arc (International), 2015"
    ]
  }
},
// Add this to your pages array after the "page-26" object
{
  type: "nivedita-page",
  name: "Nivedita Sehrawat",
  designation: "Partner & Creative Director",
  dateOfBirth: "15/06/1983",
  nationality: "Indian",
  education: "School of Planning and Architecture, Bachelor of Architecture, 2006\nIndian Institute of Technology, Delhi, 2021\nMaster's in Business Administration (Exec)",
  memberships: "Council of Architecture, India\nRegional Co-Ordinated for India (2021 – 2023)\nInternational Association of Lighting Designers (IALD), USA\nAssociate Member, Lighting Designers' Association of India (LIDAI)\nMember, Indian Institute of Interior Designers, Delhi Chapter",
  countries: "India, Kenya, Zambia, Congo, Bahrain, United Arab Emirates.",
  languages: "English: Fluent; Hindi: Fluent",
  employment: `2013 – Present: Design Matrix, New Delhi, Mumbai, Bengaluru, Sydney – Partner & Creative Director
2015 – Present: Design Objects, New Delhi – Founding Partner
2014 – Present: Beepoke, New Delhi – Founding Partner
2008 – 2013: Design Matrix, New Delhi – Lighting Designer
2007 – 2008: Kaarn, New Delhi – Associate Architect`,
  currentTasks: `Previous Assigned Tasks  
2013 – Present; Design Matrix, Partner & Creative Director`,
  trumpTowersTask: `Trump Towers, Gurugram & Kolkata
Nivedita is fore fronting the design of the façade, interior and landscape lighting for the luxury branded residences. Lighting has been conceived as integral to the façade Design Matrix cameo on board in 2017, and it is closely involved in the design vs value proposition of the development as construction of shell is on-going at site`,
  templeTask: `Stree Cutch Swaminarayan Temple, Nairobi,
One of the first temples for the sect in the African continent, the façade lighting is designed to transform from a subtle, elegant enhancement of the fire detailing and craftsman up in stone to more celebratory expression of devotion and religious fervor.`,
  hotelIbisTask: `Hotel Ibis, Pune, Jaipur, Nasik, New Delhi, Chennai, Mumbai, Hyderabad, Bengaluru
He this chain of hotels in India feature dynamic and vibrant interiors wherein lighting plays an important role increasing a young, energetic ambience and the overall guest experience. With minimal landscape opportunities afforded an opportunity to be uniquely memorable to every property and every city.`,
  brookTask: `the brook, Bengaluru
Inspired by Lord Alfred Temyson's poem by the same name, "brook" is a custom-designed, dynamic installation. Floating above the dining space of a large corporate headquarters it makes for an arresting view from the façade and an engaging experience when indoor. The installation is composed of nearly 800 light fixtures, weighing 17 tons, spread over 1500 sq. ft., suspended mid-air at 17" above floor. From creating structural integrity, to the inter-wearving of building services: from logistic planning, to the coming together of architectural thought, training, intent, product design, structural engineering & electrical trades, "the brook" represents life & an ecosystem in itself`,
  profileImage: "/nivedita.png"
},
{
  type: "nivedita-page-2",
  title: "Nivedita Sehrawat - Page 2",
  sections: {
    heritageMuseum: {
      title: "The Heritage Transport Museum, Bilaspur",
      content: "The lighting design for the museum takes a inspiration from what is increasingly becoming an effective and widely accepted management technique the world over – Jugaad innovation. The lighting does what needs to be done with a complete disregard to what is conventionally applied in this type of situation. The design of the light fixture developed for the project, using locally and readily available material and skill, makes no fuss and has no pretensions. Yet it conceals contemporary lighting technology which replaces the energy inefficient, short-life tungsten halogen lamp and reduces operational and maintenance costs for the museum. The so called Jugaad automotive is one of the highlights and symbolises the best of fungi engineering in India when considering the evolution of local, particularly rural, means of transportation in India. Nivedita spearheaded the conceptualization of design of both the space and the product deployed across the three floors."
    },
    janarrHotel: {
      title: "Janarr, Le Meridien, New Delhi",
      content: "Conceived to draw focus towards the bar-entrance in a busy hotel atrium, this light-air installation drew on the idea of infinity and multiplicity. Nivedita conceived and directed the design, engineering and prototyping of this instal and directed the team in the production, installation and commissioning. It features a transparent semi-circular honeycombed structure created out of stacking 300 mirrors, acrylic cubes with programmed lights placed against the existing black glass façade of the atrium, the semicircular form reflects in the mirror and completes the entire circle, keeping true to its name. The negative of a doorway lintel was carved out of the structure, creating a sense of architectural wonder."
    },
    awards: [
      "40 under 40 awards Global Lighting Awards UK 2022",
      "Best Lighting for Intersekt by Marmo, New Delhi VMARD Awards, India 2018",
      "Best Interior Lighting Design – Asia Pacific Region for Antaa Senior Living, Dehradun International Property Awards, UK 2018",
      "Best Light Art Scheme - shortlisted for Anant, Le Meridien, New Delhi DARC Awards, UK 2017",
      "Winner, Light Art Project – Professional for Anant, Le Meridien, New Delhi LIT Lighting Design Awards, UK 2017",
      "Winner, Heritage Lighting – Professional for City Palace, Jaipur LIT Lighting Design Awards, UK 2017",
      "Excellence in Electrical Design for City Palace, Jaipur ELCA GreatWhite Award, India 2015",
      "Best Lighting for Looks Unsex Salon, Gurugram VMARD Awards, India 2012",
      "Best Lighting for PVR Director's Cut, New Delhi Arch Design Awards for Excellence in Architecture & Infrastructure, India 2011"
    ],
    publications: [
      "The Changing Face of Hospitality Lighting LED World, 2019",
      "Inspirational Story Lighting India, 2019",
      "Cover Focus Plus - Nivedita Malik Sehrawat The Ideal Home & Garden, 2017",
      "Project / Dewan Residence/ Gurgaon - Tree of Light Mondo Arc India, 2017",
      "Trick by trick Guzzini News, 2017",
      "Art & Design / IALD India Light Workshops Mondo Arc India, 2017",
      "Expert Opinion - Major Components for Designing Light Surface Reporter, 2016",
      "Office Lighting Mega Green Structures, 2016",
      "Light On, Women Mondo Arc India 2016",
      "Snapshot Mondo Arc India, 2015",
      "Mondo Arc (International), 2015"
    ]
  }
},
// Add this to your pages array after the "nivedita-page-2" page
{
  type: "paul-page",
  pageNumber: 29,
  name: "Andre Paul Tammes",
  designation: "Development Director",
  dateOfBirth: "6/12/1943",
  nationality: "Australian",
  memberships: "International Association of Lighting Designers (IALD) President 2002-2009, Corporate Memoirs, Past Voice President & Member and author, Commission Internationale de l'Eclairage (CIE) Technical Committee 5.21 responsible for clarifying 'A Guide to Urban Lighting Master Planning Vice President, Commission' in accordance with the 'Eclairage (CIE) Australia National Committee 2014–2015 Member of steering group responsible for founding the Lighting Centre of Excellence in Australian Society of Light & Lighting (UK); member Society of Theatre Consultants (UK); member",
  countries: "Dubai, United Kingdom, Australia, Malaysia, South Korea, Dubai, New Zealand, Taiwan",
  languages: "English: Fluent",
  employment: `2014 – Present: Delegated by: Melbourne
2015 – 2016: Independent Manager – Lighting Editor
1998 – 2014: University of Sydney – Occasional Lighting Teacher
1984 – 2000: Battist School of the Bull Environment, University College London – Visiting Professor, Lighting
1984: Founded Lighting Design Partnerships
1984 – 2012: Managing and Founding Director in UK, Australia and Singapore
1971 – 1986: Northern Light – A Major Entertainment and Arts Industry Services Company, Edinburgh, Scotland – Founder and Managing Director
1970 – 1984: Advising on Design and Specification of Technical Installations for New and Refurbished Theatre Projects – Theatre Consultants
1985 – 1982: Royal Lyceum Theatre Company, Edinburgh, Scotland – Resident Production Lighting Designer`,
  
  // Project sections
  urbanProjects: [
    "City of Putrajaya, Malaysia,Songdo City, South Korea,Paint Dean, Dubai (preliminary reportCity Audelade, Australia,City of Auckland, New Zealand,Wallet Bay, Sydney, Australia,City of Canberra, Australia,City of Edinburgh, Scotland*,City of Chesler, England*,St Andrew, Scotland *,Tralagian Square, London, England*,Cheonggycheon River Project, Seoul, Korea (co-ordinating role),4 Rivers Restoration Project, 16 Weirs, Korea Master review role at invitation from President Leo",
  ],
  
  artsProjects: [
    "Australian Music Vault, Melbourne",
    "Road to Zero; Hamer Hall South Bank Centre, refurbishment programme; Melbourne, Australia",
    "Sydney Opera House re-lighting programme, Sydney, Australia",
    "from Gandhi National Centre to the Arts, Delhi, India *",
    "Federation Square & Ian Potter Centre, Melbourne, Australia",
    "Great Bridgewater Concert Hall, Manchester, England*"
  ],

  profileImage: "/paul.png"
},
{
  type: "page-30",
  leftContent: `Royal Concert Hall, Glasgow, Scotland*
Prince Edward Theatre - refurbishment and re- modelling, London, England*
Scottish National Gallery of Modern Art, Edinburgh, Scotland*
Dulwich Picture Gallery - refurbishment of galleries, London, England*
Imperial War Museum, Phase 2 London, England* National Museum of Natural Sciences, Taichung,
Taiwan*
"Health Matters' permanent exhibition, Science Museum, London, England*
Bank of England Museum, London, England*
Saudi Arabian and Puerto Rican Pavilions, World Expo, Seville, Spain 1992*
'Enterprising Scot' exhibition, Edinburgh International Festival, Scotland 1986*
'Early People' permanent exhibition, National Museum of Scotland, Edinburgh*

---

### Ecclesiastic & Heritage

---

Durham Cathedral, England – interior*
Xinglong Buddhist Culture Park, Yanzhou, Shandong, China – interior and exterior lighting planning and design for all buildings and structures
Golden Temple, Amritsar, India – lighting survey and concepts as part of World Heritage listing submission
Buddha Tooth Relic Temple, Singapore – lighting throughout new temple complex
Nirankari Monument, Delhi, India – lighting for monument to formlessness
Dome of the Rock, Jerusalem, Israel – lighting concept design for UNESCO*
St Andrew's Cathedral, Sydney, Australia – external lighting
St Mark's Church, Darling Point, Sydney, Australia – partial interior lighting
Bondi Central Synagogue, Sydney, Australia
Kirkwall Cathedral, Orkney Islands, Scotland – exterior* Queen's House, National Maritime Museum, London, England*
Royal Palace, Oslo, Norway – interior* Private 12th century priory, Devon, England*

---

### Hospitality & Convention

---

Ritz Carlton Hotel, Jakarta, Indonesia
Hyatt Regency Hotel, Coolum Queensland, Australia - exterior planning*
Lanesborough Hotel, London, England* Sheraton Hotel, Oslo, Norway*
Lake Palace Hotel, Udaipur, India - exterior
Adelaide Convention Centre extension, Adelaide, Australia
Adelaide Entertainment Centre – new entrance forecourt – 'The Orb', Adelaide, Australia
Sydney Convention & Exhibition Centre refurbishment programme, Sydney, Australia`,
  
  rightContent: `Convention Centre, Putrajaya, Malaysia

---

### Transport

---

Waterloo International Terminal (rail), London, England* Terminal 3 Changi Airport, Singapore - airside
National and International Airport, Gardermoen, Oslo, Norway*
International Airport Terminal, Brisbane, Australia (Phases 1 & 2)*
Ansett Airlines Terminal, Sydney, Australia
International Airport Terminal development, Sydney, Australia
Heathrow Airport domestic/international transfer centre, London, England*
Domestic Airport Terminal elevated road link, Sydney, Australia

---

### Corporate, Institutional & Retail

---

ABN Amro HQ, Aurora Place, Sydney, Australia
Citicorp trading floor, London, England - conversion of Billingsgate Market*
Standard Life management center, Tanfield, Edinburgh, Scotland*
6 Battery Road, Singapore - public spaces and exterior development
Xansa, offices in Delhi and Chennai, India. GlaxoSmithKline, research center Shanghai
Timothy Oulton retail outlet St Francis Street, Hong Kong**
Timothy Oulton factory retail show room, Gaoming, China**
Marketown, Newcastle, Australia Westfield, Hornsby, Australia
Westfield, Burwood, Australia World Square Sydney, Australia
Azizia Mall, Riyadh, Saudi Arabia
Alamanda retail center, Putrajaya, Malaysia Boutik Mall, Al Reem Island, Abu Dhabi Olympia Mall, Kuwait
Princes Square retail center, Glasgow Scotland* Cameron Toll retail center, Edinburgh, Scotland*

---

### Residential

---

Condominium at Cairnhill Road, Singapore
Condominium at Evelyn Road, Singapore
Condominium at Kuala Lumpur City Centre, Malaysia
Private residence at 2, Wilby Road, Singapore
Private residence for Sir Cameron Macintosh, Somerset, England*
Private residence for art collector at Balmoral, Sydney, Australia**
Private residence, Lavender Bay, Sydney, Australia**
Private residence, Covent Garden, London**`,
  
  // Separate field for the footer notes
  footerNotes: `*These projects were undertaken when Andre Tammes was the managing director of Lighting Design Partnership Ltd. In the UK.

** These projects have been undertaken since Andre Tammes became an independent consultant in January 2013.`
},
{
  type: "bharti-page",
  pageNumber: 31,
  name: "Bharti Chhabra",
  designation: "Executive Director",
  dateOfBirth: "15/09/1967",
  nationality: "Indian",
  education: `Indian Institute of Technology, Roorkee, Bachelor of Architecture, 1981
Indian Institute of Management, Kolkata, 2015
Master of Business Administration (SMP)
Indian Institute of Management, Kozhukode, 2021
Advanced Operations Management and Analytics
Harvard Business School Online, 2022
Strategic Execution`,
  memberships: `Council of Architecture, India
Affiliate of the International Association of Lighting Designers
Member – Project Management Institute PMI`,
  countries: "India",
  languages: "English: Fluent; Hindi: Fluent",
  employment: `2023 - Phoenix Design Matrix, New Delhi, Bengaluru, Sydney, Dubai – Executive Director
2008 - 2022: Debate Group, Executive Director – India
2003 - 2006: Light Sound Images System Private Limited – Manager, Lighting Solutions
2000 - 2003: Module 3 Architects - Director
1997 - 2000: Thorn Lighting India - Manager
1991 - 1993: P.G. Patik & Associates, Architect`,
  hospitalityProjects: `Ritz Carlton Hotel, Bengaluru
Oberoi Sukh Vilas, Chandigarh
Intercontinental Resorts, Chennai
Grand Hyatt, Goa
WV Marriott, New Delhi
Pullman, New Delhi
Park, Kolkata
Weston, Raitkash
Shangri-La, Bengaluru
Four Seasons, Bengaluru
Taj Vivaran, Gurgaon
Crowne Plaza, Nokia
Hole Sahara Site, Mumbai
The Triton, Gurgaon
Westin, Gurgaon
Pro Lelli- Great Eastern, Kolkata
Courtyard Marriott, Faridabad
Jaypeg Palace Hotel, Agra
Hole Sahara Site, Mumbai
Isla Hyatt, Hyderabad
Oualia Restaurant, Mumbai
Treatin, Gubu
Oberoi Udaivilas, Udaipur`,
  residentialProjects: `Embassy Boulevard, Bengaluru
Lodha World One, Mumbai
Atmosphere IP Forum, Kolkata
Prestige White Meadows, Bengaluru
DLT Magnolias, New Delhi
DLP Cannibals, New Delhi
Conscient House, Goa
Lodha Baltimore, Mumbai
Island City Centre, Mumbai
Embassy Lake Terracos, Bengaluru
Prestige Penminkehare, Bangaluru
Grande Windsor, Mumbai
Lodha Belisterno, Mumbai
United Cities, Gurgaon
Goebel Summit, Gurgaon
Sobhu developers' private residence, Bengaluru
Karma Laketlands, Gurgaon
Embassy Grove, Bengaluru
Wallace Fortuna, Mumbai
Lodha Supremus, Mumbai
Lakesher Development, Bengaluru
Lodha Belemonop, Pune
Paramount Villas, Nokia
Adarsh Developer's private residence, Bengaluru`,
  profileImage: "/bharti.png"
},
{
  type: "page-32",
  leftContent: `Religious, Culture & Heritage

National War Memorial, New Delhi
Faradi Seon Dograi Simini Sihai, Varanasl
Rajiv Gandhi Mermaali, Sriperumhokur
Ambedkar Simasak, Lucknow
Mahamaya Samyukta Park, Noida
City Palace, Jaipur
Baidin Vihar, Lucknow
Parliament Library, New Delhi
Sant Wanabat Sarovar, New Delhi
Sant Curu Gobhat Singh Museum, Nanded
Vadapalan Murugan Temple, Chennai

Healthcare & Wellness Centre

Fortis Hospitals & Healthcare Facility, Gurgaon
Sts Semes Spa, Noida
Spa de The Delhi, New Delhi
Westminster Healthcare Chennai

Embassies

Singapore High Commission, New Delhi
British High Commission, New Delhi
High Commission of India, Islamabad, Pakistan

Exhibition & Convention Centres

Dumbhai Ambani International Exhibition and Convention Centre, Mumbai
Jaipur Exposition and Exhibition Centre, Jaipur
India Exposition Centre & Mark, Noida
IRRI Auditorium, New Delhi

Sports

Budh International Circuit, Noida
Adyar Tennis Club - Chennai
Dr. S.P. Mukherjee Swimming Stadium, New Delhi
DLF Golf Course, Gurgaon

Retail & Entertainment

Chanel Store, Imperial Hotel, New Delhi
DLF Clanway, Mall, New Delhi
Handa Showroom, Dubai
ET& Star Showroom, Chennai
Intersubt by Marino, New Delhi
PVR Gold Cinemas, New Delhi
DLF Cyberbite, New Delhi
Kapoor Watches, New Delhi
Weirdmans, New Delhi & Gurgaon
World Trade Centre, Bengaluru
Isobe Mall, Ahmedabad
United-, Israel India Place, Noida
Vega Mall, New Delhi
Nippon Town Showroom, Cochin
Miami Mall, Bengaluru
Pavilion Mall, Lothiana
Jindal Lifestyle stores, New Delhi & Gurgaon`,
  
  rightContent: `Workplace and Business Centres

Microsoft, Bengaluru
Cisco Campus, Bengaluru
Bharil Aireli Headquarters Gurgaon
Godrigi Oils, Mumbai
Nirton IT Park, Mumbai
Buschina State Corporate Headquarters, New Delhi
Martie Centre International Headquarters, Bengaluru
Goldman Sachs Campus, Bengaluru
HKS Architects Office, Gurgaon
Adobe, Gurgaon
JAPL Corporate Office, Gurgaon
JSW Steel, Gurgaon
Emil & Young, Gurgaon
Jubilant Foodworks Corporate Office Noida
Mumbai Pharmacy Corporate Headquarters, New Delhi
Max Corporate Headquarters, New Delhi
IRSI India Office, New Delhi
Oxygen Business Park, Noida
Ascorbas Office, Gurgaon
AMEX office, Gurgaon
EMAXE Capital Tower, Gurgaon
Balmer Lawrie House, Chennai
Prestige Trade Centre, Bengaluru
Embassy Techvillage, Bengaluru
Kohinoor Business Towers, Mumbai
BBC Studio, New Delhi
Hero Corporate Services, New Delhi
Tradi Park, Chennai
Quatorum India, Chennai
DLF Horizon Centre, Gurgaon

Industrial

Hyundai Motors, Sriperumbudur
ETA Engineering Factory, Sriperumbudur
Martie Centre International Warehouse, Bengaluru

Museums & Experience Centres

JCB Experience Centre, Pantabad.
Villa Lifestyle, ITC, New Delhi
Martie Centre International Experience Centre, Bengaluru
Bhart Mortney, Pana
Albert Hall Museum, Jaipur
Kiran Madar Museum of Art, New Delhi

Educational

Indian Institute of Science, Bengaluru
Vasant Valley School, New Delhi
Gautam Buddha University, Noida
Gyan Bharti School, New Delhi
American Embassy School, New Delhi
PSG University, Colmastore

Masterplanning + Infrastructure

New Delhi International Airport TS, Delhi, India
Chhatrapati Sihvaji International Airport, Mumbai, India
Embassy Springs- Integrated Township, Bengaluru`
},
{
  type: "page-33",
  content: `info@designmatrix.in

company/designmatrix
studio_designmatrix

Delhi
3rd floor, bhanot apartment.
5, lsc, madangir , newd elhi 110 062
Landline No: +91 11 4182 7115

Bangalore:
Plot No 74E, Electronic City
Phase 1, Near Wipro Gate 4
Bengaluru 560100

Dubai:
Maktabi,
18 Sheikh Rashid Tower
Dubai World Trade Centre, United Arab Emirates

Sydney offices:
Unit 24
26 Raglan Street
Mosman NSW 2088
Australia`
},
  ]);

  const [selectedImageCategory, setSelectedImageCategory] = useState("");
  const [categoryImages, setCategoryImages] = useState({
    heritage: [],
    commercial: [],
    retail: [],
  });

  const textareaRef = useRef();

  /* ---------- load project + previous state ---------- */
  const loadProject = () => {
    const cur = JSON.parse(localStorage.getItem("currentProject") || "null");
    if (cur) {
      const enriched = {
        ...cur,
        subtitle: cur.subtitle || "Lighting Design & Consultancy Services",
        preparedFor:
          cur.preparedFor ||
          "Prepared For:\nName\nCompany\nPhone\nEmail",
        footerLeft: cur.footerLeft || cur.name,
        footerRight:
          cur.footerRight ||
          `${cur.date || ""}\nDocument Number: ${cur.documentNumber || ""}`,
      };
      setCurrentProject(enriched);
      const savedImages = localStorage.getItem(
  "projectImages_" + cur.documentNumber
);

if (savedImages) {
  setCategoryImages(JSON.parse(savedImages));
}


      const live = JSON.parse(localStorage.getItem("wordDocumentLive") || "{}");
      if (live.pages && Array.isArray(live.pages)) {
        // If pages saved, merge descriptions into pages where needed
        setPages((prevPages) => {
          // prefer live.pages but ensure selected-projects exists
          const livePages = live.pages;
          // if livePages doesn't have selected-projects, patch with current default
          const hasSel = (livePages || []).some((p) => p.type === "selected-projects");
          if (!hasSel) {
            // append default selected-projects after project-appreciation if possible
            const idx = (livePages || []).findIndex((p) => p.type === "project-appreciation");
            const copy = [...(livePages || [])];
            const selPg = { type: "selected-projects", title: "4. SELECTED PROJECTS", descriptions: {} };
            if (idx >= 0) {
              copy.splice(idx + 1, 0, selPg);
            } else {
              copy.push(selPg);
            }
            return copy;
          }
          return livePages;
        });
      }
      if (live.images) {
        setCategoryImages(live.images);
      }
    }
  };

  useEffect(() => {
    loadProject();
  }, []);

  useEffect(() => {
    const onProjectChanged = () => loadProject();
    window.addEventListener("project-changed", onProjectChanged);
    return () => window.removeEventListener("project-changed", onProjectChanged);
  }, []);

  /* -----------------------------------------
      AUTO-SET CATEGORY SENT FROM WordView
  ----------------------------------------- */
  useEffect(() => {
    if (selectedCategory) setSelectedImageCategory(selectedCategory.toLowerCase());
  }, [selectedCategory]);

  /* -----------------------------------------
      LIVE SYNC TO PDF
  ----------------------------------------- */
  useEffect(() => {
  const data = {
    pages,
    project: currentProject,
    images: categoryImages,   // ✅ include images again
    selectedCategory: selectedImageCategory,
  };

  // ✅ store in memory instead of localStorage
  window.wordDocumentLive = data;

  window.dispatchEvent(new Event("word-update"));
}, [pages, categoryImages, currentProject, selectedImageCategory]);


  /* -----------------------------------------
      helper to update cover/project fields
  ----------------------------------------- */
  const updateProjectField = (field, value) => {
    setCurrentProject((prev) => {
      const updated = { ...prev, [field]: value };
      localStorage.setItem("currentProject", JSON.stringify(updated));
      return updated;
    });
  };

  /* -----------------------------------------
      update intro page fields helpers
  ----------------------------------------- */
  const updateIntroField = (field, value) => {
    setPages((p) => p.map((pg, i) => (pg.type === "intro" ? { ...pg, [field]: value } : pg)));
  };

  const updateIntroTeam = (idx, key, value) => {
    setPages((p) =>
      p.map((pg) => {
        if (pg.type !== "intro") return pg;
        const nextTeam = pg.team.map((t, i) => (i === idx ? { ...t, [key]: value } : t));
        return { ...pg, team: nextTeam };
      })
    );
  };

  const addIntroTeamRow = () => {
    setPages((p) =>
      p.map((pg) => (pg.type === "intro" ? { ...pg, team: [...pg.team, { role: "Role", name: "Name" }] } : pg))
    );
  };

  const removeIntroTeamRow = (idx) => {
    setPages((p) =>
      p.map((pg) => (pg.type === "intro" ? { ...pg, team: pg.team.filter((_, i) => i !== idx) } : pg))
    );
  };

  /* -----------------------------------------
      Update project appreciation content
  ----------------------------------------- */
  const updateProjectAppreciation = (field, value) => {
    setPages((p) =>
      p.map((pg) =>
        pg.type === "project-appreciation" ? { ...pg, [field]: value } : pg
      )
    );
  };

  /* -----------------------------------------
      Update details-consultancy content
  ----------------------------------------- */
  const updateDetailsConsultancy = (field, value) => {
    setPages((p) =>
      p.map((pg) =>
        pg.type === "details-consultancy" ? { ...pg, [field]: value } : pg
      )
    );
  };

  /* -----------------------------------------
      generic page update helper
  ----------------------------------------- */
  const updatePage = (idx, newData) => {
    setPages((p) => p.map((pg, i) => (i === idx ? newData : pg)));
  };

  /* -----------------------------------------
      TOC helpers
  ----------------------------------------- */
  const updateTocRow = (tocIndex, rowIndex, field, value) => {
    setPages((p) =>
      p.map((pg, i) => {
        if (pg.type === "toc" && i === tocIndex) {
          const rows = pg.rows.map((r, ri) => (ri === rowIndex ? { ...r, [field]: value } : r));
          return { ...pg, rows };
        }
        return pg;
      })
    );
  };

  const addTocRow = (tocIndex) => {
    setPages((p) =>
      p.map((pg, i) => {
        if (pg.type === "toc" && i === tocIndex) {
          return { ...pg, rows: [...pg.rows, { title: "New item", pageNumber: "" }] };
        }
        return pg;
      })
    );
  };

  const removeTocRow = (tocIndex, rowIndex) => {
    setPages((p) =>
      p.map((pg, i) => {
        if (pg.type === "toc" && i === tocIndex) {
          const rows = pg.rows.filter((_, ri) => ri !== rowIndex);
          return { ...pg, rows };
        }
        return pg;
      })
    );
  };

  const updateTextPageContent = (idx, val) => {
    const next = [...pages];
    next[idx] = { ...next[idx], content: val };
    setPages(next);
  };

  /* -----------------------------------------
      image handlers (only selected category)
  ----------------------------------------- */
 const handleFiles = async (fileList) => {
  if (!currentProject?.documentNumber) {
    alert("Please select a project first");
    return;
  }

  const category = selectedImageCategory?.toLowerCase();

  if (!category) {
    alert("Please select category first");
    return;
  }

  for (let file of Array.from(fileList)) {
    try {
      const key = `${currentProject.documentNumber}/${category}/${file.name}`;

      const uploadedName = await UploadFiles(key, file);

      const imageUrl = S3BaseUrl + uploadedName;

      const newImage = {
        id: uploadedName,
        url: imageUrl,
        fileName: file.name
      };

      setCategoryImages((prev) => {
        const updated = {
          ...prev,
          [category]: [...(prev[category] || []), newImage]
        };

        // ✅ SAVE URLS ONLY (not base64)
        localStorage.setItem(
          "projectImages_" + currentProject.documentNumber,
          JSON.stringify(updated)
        );

        return updated;
      });

    } catch (error) {
      console.error("Upload failed:", error);
      alert("Upload failed");
    }
  }
};




  const handleDrop = (e) => {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
  };
  const handleDragOver = (e) => e.preventDefault();

  useEffect(() => {
  const handlePaste = (e) => {
    if (!selectedImageCategory) return;

    const items = e.clipboardData?.items;
    if (!items) return;

    const files = [];

    for (let i = 0; i < items.length; i++) {
      if (items[i].kind === "file") {
        const f = items[i].getAsFile();
        if (f) files.push(f);
      }
    }

    if (files.length) handleFiles(files);
  };

  window.addEventListener("paste", handlePaste);
  return () => window.removeEventListener("paste", handlePaste);
}, [selectedImageCategory]);


  /* -----------------------------------------
      logo chooser: first page logo.png, others dmlogo.png
  ----------------------------------------- */
  const getPageLogo = (pageIndex) => (pageIndex === 0 ? "/logo.png" : "/dmlogo.png");

  /* -----------------------------------------
      DOCUMENT NUMBER FUNCTION (ADD HERE)
      shows only for pages index !== 0
  ----------------------------------------- */
  const renderDocNumber = (index) => {
    if (index === 0) return null; // No document number on cover
    // if documentNumber isn't present, nothing will show
    if (!currentProject?.documentNumber) return null;

    return (
      <div style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase" }}>
        DOCUMENT NUMBER : {currentProject.documentNumber}
      </div>
    );
  };

  /* -----------------------------------------
      Add a new text page
  ----------------------------------------- */
  const addNewPage = () => setPages((p) => [...p, { type: "text", content: "" }]);

  /* -----------------------------------------
      Remove image + also remove description entries referencing it
  ----------------------------------------- */
  const removeImage = (category, id) =>
    setCategoryImages((prev) => {
      const nextImgs = { ...prev, [category]: prev[category].filter((im) => im.id !== id) };
      // also remove description entries in selected-projects page
      setPages((p) =>
        p.map((pg) =>
          pg.type === "selected-projects"
            ? {
                ...pg,
                descriptions: Object.fromEntries(
                  Object.entries(pg.descriptions || {}).filter(([k]) => k !== id)
                ),
              }
            : pg
        )
      );
      return nextImgs;
    });

  /* -----------------------------------------
      render
  ----------------------------------------- */
  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
        <button onClick={addNewPage} style={{ padding: "10px 16px", background: "#1a1a1a", color: "#fff", borderRadius: 6 }}>
          + Add Page
        </button>

        <div style={{ marginLeft: "auto" }}>
          <strong style={{ marginRight: 8 }}>Selected Category:</strong>
          <span style={{ color: "green" }}>{selectedImageCategory?.toUpperCase() || "-"}</span>
        </div>
      </div>

      <div style={{ display: "flex", gap: 30, justifyContent: "center" }}>
        <div>
          {pages.map((pg, index) => (
            <div
              key={index}
              style={{
                width: 794,
                minHeight: 1123,
                background: "#fff",
                padding: 40,
                position: "relative",
                marginBottom: 30,
                boxShadow: "0 0 10px rgba(0,0,0,0.15)",
                fontFamily: "Arial, sans-serif",
                color: "#000"
              }}
            >
              <img src={getPageLogo(index)} style={{ width: index === 0 ? 260 : 140, position: "absolute", top: 20, left: 20 }} />

              {/* TOP-RIGHT: date (if any) and DOCUMENT NUMBER (if any) */}
              <div style={{ position: "absolute", top: 20, right: 40, textAlign: "right", color: "#000" }}>
                {currentProject?.date && <div style={{ fontWeight: 700 }}>{currentProject.date}</div>}
                {renderDocNumber(index)}
              </div>

              {/* cover */}
              {pg.type === "cover" && currentProject && (
                <>
                  <textarea value={currentProject.name || ""} onChange={(e) => updateProjectField("name", e.target.value)}
                    style={{ width: "100%", marginTop: 200, fontSize: 30, fontWeight: "bold", border: "none", background: "transparent", color: "#000" }} />
                  <div style={{ height: 10 }} />
                  <div style={{ height: 2, background: "black", marginBottom: 12 }} />
                  <textarea value={currentProject.subtitle || ""} onChange={(e) => updateProjectField("subtitle", e.target.value)}
                    style={{ width: "100%", fontSize: 18, border: "none", background: "transparent", color: "#000" }} />
                  <textarea value={currentProject.preparedFor || ""} onChange={(e) => updateProjectField("preparedFor", e.target.value)}
                    style={{ position: "absolute", bottom: 140, right: 60, width: 260, height: 120, textAlign: "right", fontSize: 12, border: "none", background: "transparent", color: "#000" }} />
                  <textarea value={currentProject.footerLeft || ""} onChange={(e) => updateProjectField("footerLeft", e.target.value)}
                    style={{ position: "absolute", bottom: 30, left: 40, width: 300, fontSize: 20, border: "none", background: "transparent", color: "#000" }} />
                  <textarea value={currentProject.footerRight || ""} onChange={(e) => updateProjectField("footerRight", e.target.value)}
                    style={{ position: "absolute", bottom: 30, right: 40, width: 250, textAlign: "right", fontSize: 15, border: "none", background: "transparent", color: "#000" }} />
                </>
              )}

              {/* toc */}
              {pg.type === "toc" && (
                <>
                  <h2 style={{ marginTop: 120, marginBottom: 18, color: "#000" }}>1. CONTENTS</h2>
                  <div style={{ marginTop: 8 }}>
                    {pg.rows.map((row, rIdx) => (
                      <div key={rIdx} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8, height: 28 }}>
                        <div style={{ width: 28, fontWeight: 700, color: "#000" }}>{rIdx + 1}.</div>
                        <input value={row.title} onChange={(e) => updateTocRow(index, rIdx, "title", e.target.value)}
                          style={{ width: 420, border: "none", borderBottom: "1px dotted #ccc", background: "transparent", color: "#000" }} />
                        <div style={{ flex: 1, height: 1, borderBottom: "1px dotted #bbb" }} />
                        <input value={row.pageNumber} onChange={(e) => updateTocRow(index, rIdx, "pageNumber", e.target.value)}
                          style={{ width: 60, textAlign: "right", border: "none", borderBottom: "1px dotted #ccc", background: "transparent", color: "#000" }} />
                        <button onClick={() => removeTocRow(index, rIdx)} style={{ marginLeft: 8, background: "transparent", border: "1px solid #ddd", borderRadius: 4 }}>×</button>
                      </div>
                    ))}
                    <button onClick={() => addTocRow(index)} style={{ marginTop: 10, padding: "6px 10px", borderRadius: 6, border: "1px solid #ddd" }}>+ Add Row</button>
                  </div>

                  <div style={{ position: "absolute", bottom: 30, left: 40, color: "#000" }}>{currentProject?.name}</div>
                  <div style={{ position: "absolute", bottom: 30, right: 40, textAlign: "right", color: "#000" }}>Lighting Design Service Proposal</div>
                </>
              )}

              {/* intro page */}
              {pg.type === "intro" && (
                <>
                  <h2 style={{ marginTop: 60, marginBottom: 8, color: "#000" }}>2. INTRODUCTION</h2>

                  <h3 style={{ marginTop: 8, marginBottom: 6, color: "#000" }}>2.1 PROJECT INFORMATION</h3>

                  <textarea value={pg.introParagraph} onChange={(e) => updateIntroField("introParagraph", e.target.value)}
                    style={{ width: "100%", border: "none", background: "transparent", fontSize: 14, whiteSpace: "pre-wrap", marginBottom: 8, color: "#000" }} />

                  <div style={{ marginTop: 8, marginBottom: 10 }}>
                    <div style={{ fontWeight: 700, color: "#000" }}>Project:</div>
                    <input 
                      value={currentProject?.name || ""} 
                      onChange={(e) => updateProjectField("name", e.target.value)}
                      style={{ width: "100%", border: "none", borderBottom: "1px solid #ccc", padding: "6px 4px", background: "transparent", color: "#000" }} 
                    />
                  </div>

                  <div style={{ marginTop: 8, marginBottom: 12 }}>
                    <div style={{ fontWeight: 700, color: "#000" }}>Contact:</div>
                    <input value={pg.contact} onChange={(e) => updateIntroField("contact", e.target.value)}
                      style={{ width: "100%", border: "none", borderBottom: "1px solid #ccc", padding: "6px 4px", background: "transparent", color: "#000" }} />
                  </div>

                  <div style={{ marginTop: 12 }}>
                    <div style={{ fontWeight: 700, marginBottom: 6, color: "#000" }}>The proposed Team for this project will be as follows:</div>

                    <div style={{ borderLeft: "2px solid #ddd", paddingLeft: 12 }}>
                      {pg.team.map((t, ti) => (
                        <div key={ti} style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 8 }}>
                          <input value={t.role} onChange={(e) => updateIntroTeam(ti, "role", e.target.value)}
                            style={{ flex: 1, border: "none", borderBottom: "1px dotted #ccc", padding: "4px", background: "transparent", color: "#000" }} />
                          <span style={{ width: 8, textAlign: "center", color: "#000" }}>:</span>
                          <input value={t.name} onChange={(e) => updateIntroTeam(ti, "name", e.target.value)}
                            style={{ width: 220, border: "none", borderBottom: "1px dotted #ccc", padding: "4px", background: "transparent", color: "#000" }} />
                          <button onClick={() => removeIntroTeamRow(ti)} style={{ marginLeft: 8 }}>×</button>
                        </div>
                      ))}
                      <button onClick={addIntroTeamRow} style={{ marginTop: 6, padding: "6px 10px" }}>+ Add team row</button>
                    </div>
                  </div>

                  {/* CONTACT INFORMATION SECTION */}
                  <div style={{ marginTop: 30 }}>
                    <h3 style={{ marginBottom: 6, color: "#000" }}>2.2 CONTACT INFORMATION</h3>
                    <div style={{ marginBottom: 8 }}>
                      <div style={{ fontWeight: 700, marginBottom: 4, color: "#000" }}>For all communication relating to this proposal, please contact:</div>
                    </div>

                    <div style={{ marginBottom: 8 }}>
                      <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4, color: "#000" }}>Design Matrix</div>
                    </div>

                    <div style={{ display: 'flex', gap: 40, marginBottom: 12 }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, marginBottom: 2, color: "#000" }}>Corporate Address</div>
                        <div style={{ fontSize: 14, lineHeight: 1.4, color: "#000" }}>
                          3# Floor, Bharat Appt, 5, Local Shopping Centre, Ngdaogju, New Delhi-110062<br />
                          Tel: +911141827115<br />
                          Fax: +911141649339
                        </div>
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, marginBottom: 2, color: "#000" }}>Regd. Address</div>
                        <div style={{ fontSize: 14, lineHeight: 1.4, color: "#000" }}>
                          5-441, Greater Kailash – II<br />
                          Email: info@desiqnmatrix.in<br />
                          Web: http://www.designmatrix.in
                        </div>
                      </div>
                    </div>

                    <div style={{ marginTop: 12 }}>
                      <div style={{ fontWeight: 700, marginBottom: 4, color: "#000" }}>Contact Person:</div>
                      <div style={{ fontSize: 14, lineHeight: 1.4, color: "#000" }}>
                        <div style={{ fontWeight: 700 }}>Mr. Harmeet Singh</div>
                        <div>Director Design</div>
                        <div>+919910234935</div>
                        <div>Email: harmeet@desiqnmatrix.in</div>
                      </div>
                    </div>
                  </div>

                  {/* footer area */}
                  <div style={{ position: "absolute", bottom: 30, left: 40, color: "#000" }}>{currentProject?.name}</div>
                  <div style={{ position: "absolute", bottom: 30, right: 40, textAlign: "right", color: "#000" }}>Lighting Design Service Proposal</div>
                </>
              )}

              {/* Project Appreciation Page (Page 4) */}
              {pg.type === "project-appreciation" && (
                <>
                  {/* Main Content */}
                  <div style={{ marginTop: 100 }}>
                    <textarea
                      value={pg.title}
                      onChange={(e) => updateProjectAppreciation("title", e.target.value)}
                      style={{
                        width: "100%",
                        fontSize: 24,
                        fontWeight: "bold",
                        border: "none",
                        background: "transparent",
                        marginBottom: 20,
                        color: "#000"
                      }}
                    />

                    <textarea
                      value={pg.content}
                      onChange={(e) => updateProjectAppreciation("content", e.target.value)}
                      style={{
                        width: "100%",
                        minHeight: "700px",
                        fontSize: 16,
                        lineHeight: 1.6,
                        border: "none",
                        background: "transparent",
                        whiteSpace: "pre-wrap",
                        color: "#000"
                      }}
                    />
                  </div>

                  {/* Footer Area */}
                  <div style={{ position: "absolute", bottom: 30, left: 40 }}>
                    <textarea
                      value={currentProject?.name || ""}
                      onChange={(e) => updateProjectField("name", e.target.value)}
                      style={{
                        width: "300px",
                        fontSize: 14,
                        border: "none",
                        background: "transparent",
                        color: "#000"
                      }}
                    />
                  </div>

                  <div style={{ position: "absolute", bottom: 30, right: 40, textAlign: "right", color: "#000" }}>
                    Lighting Design Service Proposal
                  </div>
                </>
              )}

             {/* Selected Projects Page (Page 5) */}
{pg.type === "selected-projects" && (
  <>
    <h2 style={{ marginTop: 60, marginBottom: 6, color: "#000" }}>
      {pg.title}
    </h2>

    <div style={{ marginTop: 20 }}>

      {Object.entries(categoryImages).map(([category, images]) =>
        images.length > 0 ? (
          <div key={category} style={{ marginBottom: 40 }}>

            {/* CATEGORY TITLE */}
            <h3 style={{ color: "#0a66c2", marginBottom: 15 }}>
              {category.toUpperCase()}
            </h3>

            {/* ROW LAYOUT */}
           <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",  // 2 per row
    gap: 20,
  }}
>

              {images.map((img) => (
                <div
                  key={img.id}
                  style={{
                   // width: "calc(50% - 10px)", // 2 per row
                    background: "#fafafa",
                    padding: 10,
                    borderRadius: 8,
                    border: "1px solid #ddd",
                  }}
                >
                  <img
                    src={img.url}
                    style={{
                      width: "100%",
                      height: 250,
                      objectFit: "cover",
                      borderRadius: 6,
                    }}
                  />

                  <textarea
                    placeholder="Write image description..."
                    value={
                      pg.descriptions?.[category]?.[img.id] || ""
                    }
                    onChange={(e) => {
                      const txt = e.target.value;

                      setPages((p) =>
                        p.map((pg2) =>
                          pg2.type === "selected-projects"
                            ? {
                                ...pg2,
                                descriptions: {
                                  ...pg2.descriptions,
                                  [category]: {
                                    ...(pg2.descriptions?.[category] || {}),
                                    [img.id]: txt,
                                  },
                                },
                              }
                            : pg2
                        )
                      );
                    }}
                    style={{
                      marginTop: 8,
                      width: "100%",
                      minHeight: 60,
                      border: "1px solid #ccc",
                      borderRadius: 6,
                      padding: 8,
                      resize: "none",
                      color: "#000",
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        ) : null
      )}

      {/* IF NO IMAGES AT ALL */}
      {Object.values(categoryImages).flat().length === 0 && (
        <div style={{ color: "#777", marginTop: 20 }}>
          No images added yet. Select a category and paste or drag images.
        </div>
      )}
    </div>

    {/* FOOTER */}
    <div
      style={{
        position: "absolute",
        bottom: 30,
        left: 40,
        color: "#000",
      }}
    >
      {currentProject?.name}
    </div>

    <div
      style={{
        position: "absolute",
        bottom: 30,
        right: 40,
        textAlign: "right",
        color: "#000",
      }}
    >
      Lighting Design Service Proposal
    </div>
  </>
)}


              {/* Details of Consultancy Page (Page 6) */}
              {pg.type === "details-consultancy" && (
                <>
                  {/* Title */}
                  <textarea
                    value={pg.title}
                    onChange={(e) => updateDetailsConsultancy("title", e.target.value)}
                    style={{
                      width: "100%",
                      fontSize: 20,
                      fontWeight: "bold",
                      border: "none",
                      background: "transparent",
                      marginTop: 60,
                      marginBottom: 20,
                      color: "#000"
                    }}
                  />

                  {/* Content */}
                  <textarea
                    value={pg.content}
                    onChange={(e) => updateDetailsConsultancy("content", e.target.value)}
                    style={{
                      width: "100%",
                      minHeight: "800px",
                      fontSize: 12,
                      lineHeight: 1.5,
                      border: "none",
                      background: "transparent",
                      whiteSpace: "pre-wrap",
                      color: "#000"
                    }}
                  />

                  {/* Footer Area */}
                  <div style={{ position: "absolute", bottom: 30, left: 40 }}>
                    <textarea
                      value={currentProject?.name || ""}
                      onChange={(e) => updateProjectField("name", e.target.value)}
                      style={{
                        width: "300px",
                        fontSize: 14,
                        border: "none",
                        background: "transparent",
                        color: "#000"
                      }}
                    />
                  </div>

                  <div style={{ 
                    position: "absolute", 
                    bottom: 30, 
                    right: 40, 
                    textAlign: "right",
                    color: "#000"
                  }}>
                    Lighting Design Service Proposal
                  </div>
                </>
              )}

              {/* Lighting Design Process Page (Page 7) */}
              {pg.type === "lighting-design-process" && (
                <>
                  {/* TITLE */}
                  <textarea
                    value={pg.title}
                    onChange={(e) => updatePage(index, { ...pg, title: e.target.value })}
                    style={{
                      width: "100%",
                      fontSize: 22,
                      fontWeight: "bold",
                      border: "none",
                      background: "transparent",
                      marginTop: 60,
                      marginBottom: 20,
                      color: "#000"
                    }}
                  />

                  {/* PARAGRAPH */}
                  <textarea
                    value={pg.paragraph}
                    onChange={(e) => updatePage(index, { ...pg, paragraph: e.target.value })}
                    style={{
                      width: "100%",
                      minHeight: 200,
                      fontSize: 14,
                      lineHeight: 1.6,
                      border: "none",
                      background: "transparent",
                      whiteSpace: "pre-wrap",
                      color: "#000"
                    }}
                  />

                  {/* FIXED FLOWCHART IMAGE (NO UPLOAD) */}
                  <div style={{ marginTop: 30, textAlign: "center" }}>
                    <img
                      src="/flowchart.png"
                      alt="Lighting Design Process Flowchart"
                      style={{
                        maxWidth: "90%",
                        maxHeight: 500,
                        borderRadius: 6,
                        border: "1px solid #ccc"
                      }}
                    />
                  </div>

                  {/* FLOWCHART CAPTION */}
                  <textarea
                    value={pg.flowchartCaption}
                    onChange={(e) => updatePage(index, { ...pg, flowchartCaption: e.target.value })}
                    style={{
                      width: "100%",
                      textAlign: "center",
                      marginTop: 10,
                      fontSize: 14,
                      fontWeight: 600,
                      border: "none",
                      background: "transparent",
                      color: "#000"
                    }}
                  />

                  {/* FOOTER */}
                  <div style={{ position: "absolute", bottom: 30, left: 40, color: "#000" }}>
                    <textarea
                      value={currentProject?.name || ""}
                      onChange={(e) => updateProjectField("name", e.target.value)}
                      style={{
                        width: "300px",
                        fontSize: 14,
                        border: "none",
                        background: "transparent",
                        color: "#000"
                      }}
                    />
                  </div>
                  <div style={{ position: "absolute", bottom: 30, right: 40, textAlign: "right", color: "#000" }}>
                    Lighting Design Service Proposal
                  </div>
                </>
              )}

              {/* Quality Assurance Page (Page 8) */}
{pg.type === "quality-assurance" && (
  <>
    {/* MAIN TITLE */}
    <h2
      contentEditable
      suppressContentEditableWarning
      onBlur={(e) =>
        updatePage(index, { ...pg, title: e.target.innerText })
      }
      style={{
        marginTop: 80,
        fontSize: 24,
        fontWeight: "700",
        color: "#000",
      }}
    >
      {pg.title}
    </h2>

    {/* MAIN PARAGRAPH */}
    <textarea
      value={pg.para}
      onChange={(e) =>
        updatePage(index, { ...pg, para: e.target.value })
      }
      style={{
        width: "100%",
        minHeight: 120,
        fontSize: 14,
        lineHeight: 1.6,
        border: "none",
        background: "transparent",
        color: "#000",
        marginBottom: 20,
      }}
    />

    {/* DEVELOP IMAGE */}
    <div style={{ textAlign: "center", marginTop: 10, marginBottom: 40 }}>
      <img
        src={pg.developImage}
        style={{
          width: "85%",
          border: "1px solid #ccc",
          borderRadius: 6,
        }}
      />
    </div>

    {/* CERTIFICATION TITLE */}
    <h3
      contentEditable
      suppressContentEditableWarning
      onBlur={(e) =>
        updatePage(index, { ...pg, certificationTitle: e.target.innerText })
      }
      style={{
        fontSize: 20,
        fontWeight: "700",
        color: "#000",
        marginBottom: 10,
      }}
    >
      {pg.certificationTitle || "CERTIFICATION"}
    </h3>

    {/* CERTIFICATION PARAGRAPH */}
    <textarea
      value={pg.certificationPara || "Design Matrix is ISO 2001:2015 certified by DNV for its quality management system standards since 2010."}
      onChange={(e) =>
        updatePage(index, { ...pg, certificationPara: e.target.value })
      }
      style={{
        width: "100%",
        minHeight: 50,
        fontSize: 14,
        lineHeight: 1.6,
        border: "none",
        background: "transparent",
        color: "#000",
        marginBottom: 20,
      }}
    />

    {/* CERTIFICATION IMAGE */}
    <div style={{ textAlign: "center", marginBottom: 40 }}>
      <img
        src={pg.certificateImage}
        style={{
          width: "60%",
          border: "1px solid #ccc",
          borderRadius: 6,
        }}
      />
    </div>

    {/* FOOTER */}
    <div style={{ position: "absolute", bottom: 30, left: 40 }}>
      <textarea
        value={currentProject?.name || ""}
        onChange={(e) => updateProjectField("name", e.target.value)}
        style={{
          width: 300,
          fontSize: 14,
          border: "none",
          background: "transparent",
          color: "#000",
        }}
      />
    </div>
    <div
      style={{
        position: "absolute",
        bottom: 30,
        right: 40,
        textAlign: "right",
        color: "#000",
      }}
    >
      Lighting Design Service Proposal
    </div>
  </>
)}


              {/* Execution Strategy Page (Page 9) */}
              {pg.type === "execution-strategy" && (
                <>
                  {/* TITLE */}
                  <textarea
                    value={pg.title}
                    onChange={(e) => updatePage(index, { ...pg, title: e.target.value })}
                    style={{
                      width: "100%",
                      fontSize: 24,
                      fontWeight: "700",
                      border: "none",
                      background: "transparent",
                      marginTop: 80,
                      marginBottom: 10,
                      color: "#000"
                    }}
                  />

                  {/* SUBTITLE */}
                  <textarea
                    value={pg.subtitle}
                    onChange={(e) => updatePage(index, { ...pg, subtitle: e.target.value })}
                    style={{
                      width: "100%",
                      fontSize: 18,
                      fontWeight: "700",
                      border: "none",
                      background: "transparent",
                      marginBottom: 20,
                      color: "#000"
                    }}
                  />

                  {/* CONTENT */}
                  <textarea
                    value={pg.content}
                    onChange={(e) => updatePage(index, { ...pg, content: e.target.value })}
                    style={{
                      width: "100%",
                      minHeight: 850,
                      fontSize: 14,
                      lineHeight: 1.6,
                      border: "none",
                      background: "transparent",
                      whiteSpace: "pre-wrap",
                      color: "#000"
                    }}
                  />

                  {/* FOOTER */}
                  <div style={{ position: "absolute", bottom: 30, left: 40 }}>
                    <textarea
                      value={currentProject?.name || ""}
                      onChange={(e) => updateProjectField("name", e.target.value)}
                      style={{
                        width: 300,
                        fontSize: 14,
                        border: "none",
                        background: "transparent",
                        color: "#000"
                      }}
                    />
                  </div>

                  <div style={{
                    position: "absolute",
                    bottom: 30,
                    right: 40,
                    textAlign: "right",
                    color: "#000"
                  }}>
                    Lighting Design Service Proposal
                  </div>
                </>
              )}

              {/* Construction Stages Page (Page 10) */}
              {pg.type === "construction-stages" && (
                <>
                  {/* TITLE */}
                  <textarea
                    value={pg.title}
                    onChange={(e) => updatePage(index, { ...pg, title: e.target.value })}
                    style={{
                      width: "100%",
                      fontSize: 22,
                      fontWeight: "700",
                      border: "none",
                      background: "transparent",
                      marginTop: 70,
                      marginBottom: 20,
                      color: "#000",
                    }}
                  />

                  {/* CONTENT */}
                  <textarea
                    value={pg.content}
                    onChange={(e) => updatePage(index, { ...pg, content: e.target.value })}
                    style={{
                      width: "100%",
                      minHeight: 850,
                      fontSize: 14,
                      lineHeight: 1.6,
                      border: "none",
                      background: "transparent",
                      whiteSpace: "pre-wrap",
                      color: "#000",
                    }}
                  />

                  {/* FOOTER */}
                  <div style={{ position: "absolute", bottom: 30, left: 40, color: "#000" }}>
                    <textarea
                      value={currentProject?.name || ""}
                      onChange={(e) => updateProjectField("name", e.target.value)}
                      style={{
                        width: 300,
                        fontSize: 14,
                        border: "none",
                        background: "transparent",
                        color: "#000",
                      }}
                    />
                  </div>

                  <div
                    style={{
                      position: "absolute",
                      bottom: 30,
                      right: 40,
                      textAlign: "right",
                      color: "#000",
                    }}
                  >
                    Lighting Design Service Proposal
                  </div>
                </>
              )}
              {/* Logistics Page (Page 11) */}
{pg.type === "logistics" && (
  <>
    {/* Header with logo, date and document number */}
    <div style={{ position: "absolute", top: 20, left: 20 }}>
      <img src="/dmlogo.png" style={{ width: 140 }} />
    </div>
    
    <div style={{ position: "absolute", top: 20, right: 40, textAlign: "right", color: "#000" }}>
      {currentProject?.date && <div style={{ fontWeight: 700 }}>{currentProject.date}</div>}
      {renderDocNumber(index)}
    </div>

    {/* Main Content */}
    <div style={{ marginTop: 100 }}>
      {/* Title */}
      <div style={{ 
        fontSize: 24, 
        fontWeight: "bold", 
        marginBottom: 30,
        color: "#000",
        textAlign: "left"
      }}>
        9. LOGISTICS
      </div>

      {/* Fee Division Section */}
      <div style={{ marginBottom: 30 }}>
        {/* Fee Division Title */}
        <div style={{ 
          fontSize: 18, 
          fontWeight: "bold", 
          marginBottom: 15, 
          color: "#000",
          textAlign: "left"
        }}>
          9.1 FEE DIVISION:
        </div>
        
        <div style={{ 
          marginBottom: 20, 
          color: "#000",
          textAlign: "left"
        }}>
          Design Maths proposes a lighting design fee:
        </div>

        {/* Main Fee Box */}
        <div style={{ 
          border: "2px solid #000", 
          padding: 20, 
          marginBottom: 25,
          backgroundColor: "#fff"
        }}>
          {/* Fee Amount Section */}
          <div style={{ marginBottom: 25 }}>
            <div style={{ 
              display: "flex", 
              alignItems: "center",
              marginBottom: 8
            }}>
              <div style={{ 
                width: "60%", 
                fontWeight: "bold", 
                color: "#000",
                fontSize: 14
              }}>
                <input
                  value="Fee for Lighting Design"
                  onChange={(e) => updatePage(index, { ...pg, feeTitle: e.target.value })}
                  style={{
                    width: "100%",
                    border: "none",
                    background: "transparent",
                    color: "#000",
                    fontSize: 14,
                    fontWeight: "bold"
                  }}
                />
              </div>
              <div style={{ 
                width: "10%", 
                textAlign: "center",
                color: "#000",
                fontSize: 14
              }}>
                :
              </div>
              <div style={{ 
                width: "30%", 
                color: "#000",
                fontSize: 14
              }}>
                <input
                  value={pg.feeAmount || "₹ 11,00,000/-"}
                  onChange={(e) => updatePage(index, { ...pg, feeAmount: e.target.value })}
                  style={{
                    width: "100%",
                    border: "none",
                    background: "transparent",
                    color: "#000",
                    fontSize: 14,
                    textAlign: "right"
                  }}
                  placeholder="₹ 11,00,000/-"
                />
              </div>
            </div>

            <div style={{ 
              display: "flex", 
              alignItems: "center",
              marginBottom: 8
            }}>
              <div style={{ 
                width: "60%", 
                color: "#000",
                fontSize: 14
              }}>
                <input
                  value={pg.currencyLabel || "Rupees"}
                  onChange={(e) => updatePage(index, { ...pg, currencyLabel: e.target.value })}
                  style={{
                    width: "100%",
                    border: "none",
                    background: "transparent",
                    color: "#000",
                    fontSize: 14
                  }}
                  placeholder="Rupees"
                />
              </div>
              <div style={{ 
                width: "10%", 
                textAlign: "center",
                color: "#000",
                fontSize: 14
              }}>
                :
              </div>
              <div style={{ 
                width: "30%", 
                color: "#000",
                fontSize: 14,
                fontStyle: "italic"
              }}>
                <input
                  value={pg.amountInWords || "Eleven Lakhs Only (excluding GST)"}
                  onChange={(e) => updatePage(index, { ...pg, amountInWords: e.target.value })}
                  style={{
                    width: "100%",
                    border: "none",
                    background: "transparent",
                    color: "#000",
                    fontSize: 14,
                    fontStyle: "italic",
                    textAlign: "right"
                  }}
                  placeholder="Eleven Lakhs Only (excluding GST)"
                />
              </div>
            </div>
          </div>

          {/* Fee Breakdown Table */}
          <div style={{ marginBottom: 20 }}>
            {/* Table Header */}
            <div style={{ 
              display: "grid", 
              gridTemplateColumns: "2fr 1fr",
              borderBottom: "2px solid #000",
              paddingBottom: 8,
              marginBottom: 8
            }}>
              <div style={{ 
                fontWeight: "bold", 
                color: "#000",
                fontSize: 14
              }}>
                Design Steps
              </div>
              <div style={{ 
                fontWeight: "bold", 
                color: "#000",
                textAlign: "right",
                fontSize: 14
              }}>
                %
              </div>
            </div>

            {/* Design Steps */}
            <div style={{ marginBottom: 15 }}>
              {pg.feeBreakup?.slice(0, 4).map((item, idx) => (
                <div key={idx} style={{ 
                  display: "grid", 
                  gridTemplateColumns: "2fr 1fr",
                  marginBottom: 5
                }}>
                  <div style={{ color: "#000", fontSize: 14 }}>
                    <input
                      value={item.stage}
                      onChange={(e) => updateFeeBreakup(index, idx, "stage", e.target.value)}
                      style={{
                        width: "100%",
                        border: "none",
                        background: "transparent",
                        color: "#000",
                        fontSize: 14
                      }}
                    />
                  </div>
                  <div style={{ textAlign: "right", color: "#000", fontSize: 14 }}>
                    <input
                      type="number"
                      value={item.percentage}
                      onChange={(e) => updateFeeBreakup(index, idx, "percentage", parseInt(e.target.value) || 0)}
                      style={{
                        width: 50,
                        border: "none",
                        background: "transparent",
                        color: "#000",
                        textAlign: "right",
                        fontSize: 14
                      }}
                    />
                    %
                  </div>
                </div>
              ))}
            </div>

            {/* Construction Steps Header */}
            <div style={{ 
              display: "grid", 
              gridTemplateColumns: "2fr 1fr",
              borderBottom: "1px solid #000",
              paddingBottom: 8,
              marginBottom: 8
            }}>
              <div style={{ 
                fontWeight: "bold", 
                color: "#000",
                fontSize: 14
              }}>
                Construction Steps
              </div>
              <div style={{ 
                fontWeight: "bold", 
                color: "#000",
                textAlign: "right",
                fontSize: 14
              }}>
                %
              </div>
            </div>

            {/* Construction Steps */}
            <div style={{ marginBottom: 20 }}>
              {pg.feeBreakup?.slice(4).map((item, idx) => (
                <div key={idx + 4} style={{ 
                  display: "grid", 
                  gridTemplateColumns: "2fr 1fr",
                  marginBottom: 5
                }}>
                  <div style={{ color: "#000", fontSize: 14 }}>
                    <input
                      value={item.stage}
                      onChange={(e) => updateFeeBreakup(index, idx + 4, "stage", e.target.value)}
                      style={{
                        width: "100%",
                        border: "none",
                        background: "transparent",
                        color: "#000",
                        fontSize: 14
                      }}
                    />
                  </div>
                  <div style={{ textAlign: "right", color: "#000", fontSize: 14 }}>
                    <input
                      type="number"
                      value={item.percentage}
                      onChange={(e) => updateFeeBreakup(index, idx + 4, "percentage", parseInt(e.target.value) || 0)}
                      style={{
                        width: 50,
                        border: "none",
                        background: "transparent",
                        color: "#000",
                        textAlign: "right",
                        fontSize: 14
                      }}
                    />
                    %
                  </div>
                </div>
              ))}
            </div>

            {/* Total Fee */}
            <div style={{ 
              display: "grid", 
              gridTemplateColumns: "2fr 1fr",
              borderTop: "2px solid #000",
              paddingTop: 10,
              marginTop: 10
            }}>
              <div style={{ 
                fontWeight: "bold", 
                color: "#000",
                fontSize: 14
              }}>
                TOTAL FEE
              </div>
              <div style={{ 
                fontWeight: "bold", 
                color: "#000",
                textAlign: "right",
                fontSize: 14
              }}>
                {(() => {
                  const totalFee = pg.feeBreakup?.reduce((sum, item) => sum + (item.percentage || 0), 0) || 0;
                  const isTotalValid = totalFee === 100;
                  
                  return (
                    <span style={{ 
                      color: isTotalValid ? "#000" : "#ff0000",
                      border: isTotalValid ? "none" : "1px solid #ff0000",
                      padding: isTotalValid ? "0" : "2px 5px",
                      backgroundColor: isTotalValid ? "transparent" : "#fff0f0"
                    }}>
                      {totalFee}%
                      {!isTotalValid && " ❌"}
                      {isTotalValid && " ✅"}
                    </span>
                  );
                })()}
              </div>
            </div>
          </div>
        </div>

        {/* Note */}
        <div style={{ 
          fontSize: 12, 
          color: "#000",
          fontStyle: "italic",
          textAlign: "left",
          marginTop: 20
        }}>
          Note: the above breakup is for billing purposes only and in-case the scope is reduced / or changes we reserve the right to change fee
        </div>
      </div>
    </div>

    {/* Footer Area */}
    <div style={{ position: "absolute", bottom: 30, left: 40, color: "#000" }}>
      <textarea
        value={currentProject?.name || ""}
        onChange={(e) => updateProjectField("name", e.target.value)}
        style={{
          width: "300px",
          fontSize: "14px",
          border: "none",
          background: "transparent",
          color: "#000"
        }}
      />
    </div>

    <div style={{ 
      position: "absolute", 
      bottom: 30, 
      right: 40, 
      textAlign: "right",
      color: "#000"
    }}>
      Lighting Design Service Proposal
    </div>
  </>
)}
{/* Terms and Conditions Page (Page 12) */}
{pg.type === "terms-conditions" && (
  <>
    {/* Header with logo, date and document number */}
    <div style={{ position: "absolute", top: 20, left: 20 }}>
      <img src="/dmlogo.png" style={{ width: 140 }} />
    </div>
    
    <div style={{ position: "absolute", top: 20, right: 40, textAlign: "right", color: "#000" }}>
      {currentProject?.date && <div style={{ fontWeight: 700 }}>{currentProject.date}</div>}
      {renderDocNumber(index)}
    </div>

    {/* Main Content */}
    <div style={{ marginTop: 100 }}>
      {/* Title */}
      <textarea
        value={pg.title}
        onChange={(e) => updatePage(index, { ...pg, title: e.target.value })}
        style={{
          width: "100%",
          fontSize: 24,
          fontWeight: "bold",
          border: "none",
          background: "transparent",
          marginBottom: 30,
          color: "#000",
          textAlign: "left"
        }}
      />

      {/* Content */}
      <textarea
        value={pg.content}
        onChange={(e) => updatePage(index, { ...pg, content: e.target.value })}
        style={{
          width: "100%",
          minHeight: "700px",
          fontSize: 14,
          lineHeight: 1.6,
          border: "none",
          background: "transparent",
          whiteSpace: "pre-wrap",
          color: "#000"
        }}
      />
    </div>

    {/* Footer Area */}
    <div style={{ position: "absolute", bottom: 30, left: 40, color: "#000" }}>
      <textarea
        value={currentProject?.name || ""}
        onChange={(e) => updateProjectField("name", e.target.value)}
        style={{
          width: "300px",
          fontSize: 14,
          border: "none",
          background: "transparent",
          color: "#000"
        }}
      />
    </div>

    <div style={{ 
      position: "absolute", 
      bottom: 30, 
      right: 40, 
      textAlign: "right",
      color: "#000"
    }}>
      Lighting Design Service Proposal
    </div>
  </>
)}
{pg.type === "visual-materials" && (
  <>
    <img src="/dmlogo.png"
      style={{
        width: 140,
        position: "absolute",
        top: 20,
        left: 20
      }}
    />

    <div style={{
      position: "absolute",
      top: 20,
      right: 40,
      textAlign: "right",
      color: "#000"
    }}>
      {currentProject?.date && <div style={{ fontWeight: 700 }}>{currentProject.date}</div>}
      {renderDocNumber(index)}
    </div>

    <div style={{ marginTop: 100, color: "#000" }}>
      <textarea
        value={pg.title}
        onChange={(e) => updatePage(index, { ...pg, title: e.target.value })}
        style={{
          width: "100%",
          fontSize: 22,
          fontWeight: "bold",
          border: "none",
          background: "transparent",
          marginBottom: 20,
          color: "#000"
        }}
      />

      <textarea
        value={pg.content}
        onChange={(e) => updatePage(index, { ...pg, content: e.target.value })}
        style={{
          width: "100%",
          minHeight: 780,
          fontSize: 14,
          lineHeight: 1.6,
          border: "none",
          background: "transparent",
          whiteSpace: "pre-wrap",
          color: "#000"
        }}
      />
    </div>

    <div style={{ position: "absolute", bottom: 30, left: 40 }}>
      <textarea
        value={currentProject?.name}
        onChange={(e) => updateProjectField("name", e.target.value)}
        style={{
          width: 260,
          fontSize: 14,
          border: "none",
          background: "transparent",
          color: "#000"
        }}
      />
    </div>

    <div style={{
      position: "absolute",
      bottom: 30,
      right: 40,
      color: "#000"
    }}>
      Lighting Design Service Proposal
    </div>
  </>
)}
{/* INSURANCE PAGE – ONLY RIGHT SIDE LOGO */}
{pg.type === "insurance-page" && (
  <>
    {/* DM LOGO LEFT TOP */}
    <img
      src="/dmlogo.png"
      style={{
        width: 140,
        position: "absolute",
        top: 20,
        left: 20
      }}
    />

    {/* DATE + DOC NO RIGHT TOP */}
    <div
      style={{
        position: "absolute",
        top: 20,
        right: 40,
        textAlign: "right",
        color: "#000"
      }}
    >
      {currentProject?.date && (
        <div style={{ fontWeight: 700 }}>{currentProject.date}</div>
      )}
      {renderDocNumber(index)}
    </div>

    {/* TITLE */}
    <textarea
      value={pg.title}
      onChange={(e) =>
        updatePage(index, { ...pg, title: e.target.value })
      }
      style={{
        width: "100%",
        marginTop: 120,
        fontSize: 22,
        fontWeight: "bold",
        border: "none",
        background: "transparent",
        color: "#000",
      }}
    />

    {/* RIGHT SIDE LOGO ONLY */}
    <div style={{
      width: "100%",
      display: "flex",
      justifyContent: "flex-end",
      marginTop: 10
    }}>
      <img
        src={pg.image || "/insurance.png"}
        style={{
          width: 180,
          border: "1px solid #ccc",
          padding: 5
        }}
      />
    </div>

    {/* FULL WIDTH TABLE */}
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
        marginTop: 20,
        fontSize: 13,
        color: "#000"
      }}
    >
      <tbody>
        {pg.table.map((row, rIdx) => (
          <tr key={rIdx}>
            <td
              style={{
                width: "30%",
                border: "1px solid #000",
                padding: 6,
                fontWeight: "bold"
              }}
              contentEditable
              onInput={(e) => {
                const val = e.currentTarget.innerText;
                let newTable = [...pg.table];
                newTable[rIdx][0] = val;
                updatePage(index, { ...pg, table: newTable });
              }}
            >
              {row[0]}
            </td>

            <td
              style={{
                width: "70%",
                border: "1px solid #000",
                padding: 6
              }}
              contentEditable
              onInput={(e) => {
                const val = e.currentTarget.innerText;
                let newTable = [...pg.table];
                newTable[rIdx][1] = val;
                updatePage(index, { ...pg, table: newTable });
              }}
            >
              {row[1]}
            </td>
          </tr>
        ))}
      </tbody>
    </table>

    {/* FOOTER */}
    <div style={{ position: "absolute", bottom: 30, left: 40 }}>
      {currentProject?.name}
    </div>
    <div style={{ position: "absolute", bottom: 30, right: 40 }}>
      Lighting Design Service Proposal
    </div>
  </>
)}
{/* PAGE 15 – CORE IMAGE PAGE */}
{pg.type === "core-page" && (
  <>
    {/* TOP-LEFT LOGO */}
    <img
      src="/dmlogo.png"
      style={{
        width: 140,
        position: "absolute",
        top: 20,
        left: 20
      }}
    />

    {/* TOP-RIGHT: DATE + DOCUMENT NUMBER */}
    <div
      style={{
        position: "absolute",
        top: 20,
        right: 40,
        textAlign: "right",
        color: "#000"
      }}
    >
      {currentProject?.date && (
        <div style={{ fontWeight: "bold" }}>{currentProject.date}</div>
      )}
      {renderDocNumber(index)}
    </div>

    {/* CENTER IMAGE */}
    <div style={{ width: "100%", textAlign: "center", marginTop: 120 }}>
      <img
        src={pg.image}
        style={{
          width: "80%",
          border: "1px solid #ccc"
        }}
      />
    </div>

    {/* FOOTER */}
    <div style={{ position: "absolute", bottom: 30, left: 40 }}>
      {currentProject?.name}
    </div>

    <div style={{ position: "absolute", bottom: 30, right: 40 }}>
      Lighting Design Service Proposal
    </div>
  </>
)}

{/* DECLARATION PAGE (PAGE 16) */}
{pg.type === "declaration-page" && (
  <>
    {/* TOP-LEFT LOGO */}
    <img
      src="/dmlogo.png"
      style={{
        width: 140,
        position: "absolute",
        top: 20,
        left: 20
      }}
    />

    {/* TOP-RIGHT DATE + DOCUMENT NUMBER */}
    <div
      style={{
        position: "absolute",
        top: 20,
        right: 40,
        textAlign: "right",
        color: "#000"
      }}
    >
      {currentProject?.date && (
        <div style={{ fontWeight: 700 }}>{currentProject.date}</div>
      )}
      {renderDocNumber(index)}
    </div>

    {/* TITLE */}
    <textarea
      value={pg.title}
      onChange={(e) =>
        updatePage(index, { ...pg, title: e.target.value })
      }
      style={{
        width: "100%",
        marginTop: 120,
        fontSize: 22,
        fontWeight: "bold",
        border: "none",
        background: "transparent",
        color: "#000"
      }}
    />

    {/* MAIN CONTENT */}
    <textarea
      value={pg.content}
      onChange={(e) =>
        updatePage(index, { ...pg, content: e.target.value })
      }
      style={{
        width: "100%",
        minHeight: 400,
        fontSize: 14,
        lineHeight: 1.6,
        border: "none",
        background: "transparent",
        color: "#000",
        whiteSpace: "pre-wrap",
        marginTop: 20
      }}
    />

    {/* SIGNATURE + STAMP AREA */}
    <div
      style={{
        marginTop: 20,
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start"
      }}
    >
      {/* FOR & ON BEHALF */}
      <div style={{ fontWeight: "bold", marginBottom: 5, color: "#000" }}>
        For and on Behalf of:
      </div>

      <div style={{ marginBottom: 15, color: "#000" }}>
        Design Matrix
      </div>

      {/* STAMP IMAGE – NO BORDER */}
      <div
        style={{
          width: 160,
          height: 160,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          marginBottom: 10
        }}
      >
        <img
          src={pg.stamp}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain"
          }}
        />
      </div>

      {/* SIGNER NAME */}
      <div style={{ fontWeight: 700, marginTop: 5, color: "#000" }}>
        {pg.signerName}
      </div>

      {/* SIGNER DESIGNATION */}
      <div style={{ marginTop: 2, color: "#000" }}>
        {pg.signerDesignation}
      </div>
    </div>

    {/* FOOTER LEFT */}
    <div style={{ position: "absolute", bottom: 30, left: 40, color: "#000" }}>
      {currentProject?.name}
    </div>

    {/* FOOTER RIGHT */}
    <div
      style={{
        position: "absolute",
        bottom: 30,
        right: 40,
        textAlign: "right",
        color: "#000"
      }}
    >
      Lighting Design Service Proposal
    </div>
  </>
)}
{/* PAGE 17 – CONCLUSION PAGE */}
{pg.type === "conclusion-page" && (
  <>
    {/* TOP-LEFT LOGO */}
    <img
      src="/dmlogo.png"
      style={{
        width: 140,
        position: "absolute",
        top: 20,
        left: 20
      }}
    />

    {/* TOP-RIGHT DATE + DOCUMENT NUMBER */}
    <div
      style={{
        position: "absolute",
        top: 20,
        right: 40,
        textAlign: "right",
        color: "#000"
      }}
    >
      {currentProject?.date && (
        <div style={{ fontWeight: 700 }}>{currentProject.date}</div>
      )}
      {renderDocNumber(index)}
    </div>

    {/* TITLE */}
    <textarea
      value={pg.title}
      onChange={(e) => updatePage(index, { ...pg, title: e.target.value })}
      style={{
        width: "100%",
        marginTop: 120,
        fontSize: 22,
        fontWeight: "bold",
        border: "none",
        background: "transparent",
        color: "#000"
      }}
    />

    {/* MAIN CONTENT */}
    <textarea
      value={pg.content}
      onChange={(e) => updatePage(index, { ...pg, content: e.target.value })}
      style={{
        width: "100%",
        minHeight: 240,
        fontSize: 14,
        lineHeight: 1.6,
        border: "none",
        background: "transparent",
        color: "#000",
        whiteSpace: "pre-wrap",
        marginTop: 10
      }}
    />

    {/* SIGNATURE BLOCK */}
    <div
      style={{
        marginTop: 20,
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start"
      }}
    >
      <div style={{ fontWeight: "bold", marginBottom: 5, color: "#000" }}>
        For and on behalf of:
      </div>

      <div style={{ marginBottom: 15, color: "#000" }}>
        Design Matrix
      </div>

      {/* STAMP IMAGE – NO BORDER */}
      <div
        style={{
          width: 160,
          height: 160,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          marginBottom: 10
        }}
      >
        <img
          src={pg.stamp}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain"
          }}
        />
      </div>

      {/* NAME */}
      <div style={{ fontWeight: 700, marginTop: 5, color: "#000" }}>
        {pg.signerName}
      </div>

      {/* DESIGNATION */}
      <div style={{ marginTop: 2, color: "#000" }}>
        {pg.signerDesignation}
      </div>
    </div>

    {/* FOOTER LEFT */}
    <div
      style={{
        position: "absolute",
        bottom: 30,
        left: 40,
        color: "#000"
      }}
    >
      {currentProject?.name}
    </div>

    {/* FOOTER RIGHT */}
    <div
      style={{
        position: "absolute",
        bottom: 30,
        right: 40,
        textAlign: "right",
        color: "#000"
      }}
    >
      Lighting Design Service Proposal
    </div>
  </>
)}
 {/* PAGE 18 – CONTRACT PAGE (editable, web-safe JSX) */}
{pg.type === "contract-page" && (
  <>
    {/* TOP-LEFT LOGO */}
    <img
      src="/dmlogo.png"
      style={{
        width: 140,
        position: "absolute",
        top: 20,
        left: 20
      }}
      alt="dm logo"
    />

    {/* TOP-RIGHT DATE + DOCUMENT NUMBER */}
    <div
      style={{
        position: "absolute",
        top: 20,
        right: 40,
        textAlign: "right",
        color: "#000"
      }}
    >
      {currentProject?.date && <div style={{ fontWeight: 700 }}>{currentProject.date}</div>}
      {renderDocNumber(index)}
    </div>

    {/* TITLE */}
    <textarea
      value={pg.title || "14. CONTRACT PAGE"}
      onChange={(e) => updatePage(index, { ...pg, title: e.target.value })}
      style={{
        width: "100%",
        marginTop: 120,
        fontSize: 22,
        fontWeight: "bold",
        border: "none",
        background: "transparent",
        color: "#000",
        resize: "none",
      }}
    />

    {/* CONTRACT LINE */}
    <textarea
      value={pg.contractLine || "Contract signed this day, ________________________________________ 2025."}
      onChange={(e) => updatePage(index, { ...pg, contractLine: e.target.value })}
      style={{
        width: "100%",
        marginTop: 20,
        fontSize: 14,
        border: "none",
        background: "transparent",
        color: "#000",
        resize: "none",
      }}
    />

    {/* SIGNATURE BLOCKS */}
    <div style={{ width: "100%", marginTop: 40, display: "flex", justifyContent: "space-between", color: "#000" }}>
      {/* LEFT BLOCK */}
      <div style={{ width: "45%" }}>
        <textarea
          value={pg.leftHeading || "For and on Behalf of:"}
          onChange={(e) => updatePage(index, { ...pg, leftHeading: e.target.value })}
          style={{ width: "100%", border: "none", background: "transparent", fontWeight: "bold", color: "#000", resize: "none" }}
        />

        <textarea
          value={pg.leftCompany || "Design Matrix"}
          onChange={(e) => updatePage(index, { ...pg, leftCompany: e.target.value })}
          style={{ width: "100%", border: "none", background: "transparent", marginBottom: 12, color: "#000", resize: "none" }}
        />

        {/* STAMP IMAGE */}
        <div style={{ width: 150, height: 150, overflow: "hidden", marginBottom: 10 }}>
          <img src={pg.stamp || "/stamp.png"} style={{ width: "100%", height: "100%", objectFit: "contain" }} alt="stamp" />
        </div>

        {/* NAME */}
        <textarea
          value={pg.signerName || "Harmeet Singh"}
          onChange={(e) => updatePage(index, { ...pg, signerName: e.target.value })}
          style={{ width: "100%", border: "none", background: "transparent", fontWeight: 700, color: "#000", resize: "none" }}
        />

        {/* DESIGNATION */}
        <textarea
          value={pg.signerDesignation || "Design Director"}
          onChange={(e) => updatePage(index, { ...pg, signerDesignation: e.target.value })}
          style={{ width: "100%", border: "none", background: "transparent", marginTop: 4, color: "#000", resize: "none" }}
        />

        {/* UNDERLINE + TEXT BELOW */}
        <div style={{ marginTop: 20 }}>
          <div style={{ height: 1, background: "#000", marginBottom: 6 }} />
          <textarea
            value={pg.leftStampLine || "(Date, Sign and Company Stamp)"}
            onChange={(e) => updatePage(index, { ...pg, leftStampLine: e.target.value })}
            style={{ width: "100%", border: "none", background: "transparent", fontSize: 12, color: "#000", resize: "none" }}
          />
        </div>
      </div>

      {/* RIGHT BLOCK */}
      <div style={{ width: "45%" }}>
        <textarea
          value={pg.rightHeading || "Confirmed and Accepted"}
          onChange={(e) => updatePage(index, { ...pg, rightHeading: e.target.value })}
          style={{ width: "100%", border: "none", background: "transparent", fontWeight: "bold", color: "#000", resize: "none" }}
        />

        <textarea
          value={pg.rightParty || "Client"}
          onChange={(e) => updatePage(index, { ...pg, rightParty: e.target.value })}
          style={{ width: "100%", border: "none", background: "transparent", marginBottom: 80, color: "#000", resize: "none" }}
        />

        {/* UNDERLINE + TEXT BELOW (right side) */}
<div style={{ marginTop: 226 }}>
  <div style={{ height: 1, background: "#000", marginBottom: 6 }} />
  <textarea
    value={pg.rightStampLine || "(Date, Sign and Company Stamp)"}
    onChange={(e) => updatePage(index, { ...pg, rightStampLine: e.target.value })}
    style={{
      width: "100%",
      border: "none",
      background: "transparent",
      fontSize: 12,
      color: "#000",
      resize: "none"
    }}
  />
</div>

      </div>
    </div>

    {/* FOOTERS */}
    <div style={{ position: "absolute", bottom: 30, left: 40, color: "#000" }}>
      <textarea
        value={currentProject?.name || ""}
        onChange={(e) => updateProjectField("name", e.target.value)}
        style={{ width: 300, border: "none", background: "transparent", color: "#000", resize: "none" }}
      />
    </div>

    <div style={{ position: "absolute", bottom: 30, right: 40, textAlign: "right", color: "#000" }}>
      <textarea
        value={"Lighting Design Service Proposal"}
        readOnly
        style={{ width: 250, border: "none", background: "transparent", color: "#000", textAlign: "right", resize: "none" }}
      />
    </div>
  </>
)}
{pg.type === "design-methodology" && (
  <>
    {/* TOP-LEFT LOGO */}
    <img
      src="/dmlogo.png"
      style={{
        width: 140,
        position: "absolute",
        top: 20,
        left: 20
      }}
    />

    {/* TOP-RIGHT DATE + DOCUMENT NUMBER */}
    <div
      style={{
        position: "absolute",
        top: 20,
        right: 40,
        textAlign: "right",
        color: "#000"
      }}
    >
      {currentProject?.date && (
        <div style={{ fontWeight: 700 }}>{currentProject.date}</div>
      )}
      {renderDocNumber(index)}
    </div>

    {/* TITLE */}
    <textarea
      value={pg.title}
      onChange={(e) =>
        updatePage(index, { ...pg, title: e.target.value })
      }
      style={{
        width: "100%",
        marginTop: 110,
        fontSize: 24,
        fontWeight: "bold",
        border: "none",
        background: "transparent",
        color: "#000",
      }}
    />

    {/* INTRO PARAGRAPH */}
    <textarea
      value={pg.content}
      onChange={(e) =>
        updatePage(index, { ...pg, content: e.target.value })
      }
      style={{
        width: "100%",
        minHeight: 120,
        fontSize: 14,
        lineHeight: 1.6,
        border: "none",
        background: "transparent",
        color: "#000",
        whiteSpace: "pre-wrap",
        marginBottom: 20
      }}
    />

    {/* SECTION 1 – LOGICAL CIRCUITING IMAGE */}
    <div style={{ marginTop: 20 }}>
      <div
        style={{
          fontSize: 16,
          fontWeight: "bold",
          marginBottom: 8,
          color: "#000"
        }}
      >
        Drawing with Logical Circuiting
      </div>

      <div
        style={{
          width: "100%",
          minHeight: 200,
          border: "1px dashed #ccc",
          padding: 10,
          borderRadius: 8
        }}
      >
        <img
          src={pg.logicalImage || "/logical.png"}
          style={{
            width: "100%",
            borderRadius: 6
          }}
        />
      </div>
    </div>

    {/* SECTION 2 – SINGLE LINE DIAGRAM IMAGE */}
    <div style={{ marginTop: 30 }}>
      <div
        style={{
          fontSize: 16,
          fontWeight: "bold",
          marginBottom: 8,
          color: "#000"
        }}
      >
        Single-line diagram for the lighting control system
      </div>

      <div
        style={{
          width: "100%",
          minHeight: 200,
          border: "1px dashed #ccc",
          padding: 10,
          borderRadius: 8
        }}
      >
        <img
          src={pg.singleImage || "/single.png"}
          style={{
            width: "100%",
            borderRadius: 6
          }}
        />
      </div>
    </div>

    {/* FOOTER LEFT */}
    <div
      style={{
        position: "absolute",
        bottom: 30,
        left: 40,
        color: "#000"
      }}
    >
      {currentProject?.name}
    </div>

    {/* FOOTER RIGHT */}
    <div
      style={{
        position: "absolute",
        bottom: 30,
        right: 40,
        textAlign: "right",
        color: "#000"
      }}
    >
      Lighting Design Service Proposal
    </div>
  </>
)}
{/* PAGE 20 – EMPIRICAL + CONTROL PAGE */}
{pg.type === "empirical-control-page" && (
  <>
    {/* TOP-LEFT LOGO */}
    <img
      src="/dmlogo.png"
      style={{
        width: 140,
        position: "absolute",
        top: 20,
        left: 20
      }}
    />

    {/* TOP-RIGHT DATE + DOC NUMBER */}
    <div
      style={{
        position: "absolute",
        top: 20,
        right: 40,
        textAlign: "right",
        color: "#000"
      }}
    >
      {currentProject?.date && (
        <div style={{ fontWeight: 700 }}>{currentProject.date}</div>
      )}
      {renderDocNumber(index)}
    </div>

    {/* EMPIRICAL ANALYSIS */}
    <div style={{ marginTop: 60 }}>
      <div
        style={{
          fontSize: 16,
          fontWeight: 700,
          marginBottom: 10,
          color: "#000",
          marginLeft: 10
        }}
      >
        Empirical Analysis
      </div>

      <div style={{ textAlign: "center" }}>
        <img
          src={pg.empiricalImage}
          style={{
            width: "75%",
            border: "1px solid #ccc",
            padding: 10,
            background: "#fff"
          }}
        />
      </div>
    </div>

    {/* CONTROL SCHEDULE */}
    <div style={{ marginTop: 50 }}>
      <div
        style={{
          fontSize: 16,
          fontWeight: 700,
          marginBottom: 10,
          color: "#000",
          marginLeft: 10
        }}
      >
        Control Schedule
      </div>

      <div style={{ textAlign: "center" }}>
        <img
          src={pg.controlImage}
          style={{
            width: "95%",
            border: "1px solid #ccc",
            padding: 10,
            background: "#fff"
          }}
        />
      </div>
    </div>

    {/* FOOTER LEFT */}
    <div style={{ position: "absolute", bottom: 30, left: 40, color: "#000" }}>
      {currentProject?.name}
    </div>

    {/* FOOTER RIGHT */}
    <div
      style={{
        position: "absolute",
        bottom: 30,
        right: 40,
        textAlign: "right",
        color: "#000"
      }}
    >
      Lighting Design Service Proposal
    </div>
  </>
)}
{/* PAGE 21 – BOQ + SPECIFICATION SHEETS */}
{pg.type === "boq-spec-page" && (
  <>
    {/* TOP-LEFT LOGO */}
    <img
      src="/dmlogo.png"
      style={{
        width: 140,
        position: "absolute",
        top: 20,
        left: 20
      }}
    />

    {/* TOP-RIGHT DATE + DOC NUMBER */}
    <div
      style={{
        position: "absolute",
        top: 20,
        right: 40,
        textAlign: "right",
        color: "#000"
      }}
    >
      {currentProject?.date && (
        <div style={{ fontWeight: 700 }}>{currentProject.date}</div>
      )}
      {renderDocNumber(index)}
    </div>

    {/* BILL OF QUANTITIES */}
    <div style={{ marginTop: 60 }}>
      <div
        style={{
          fontSize: 16,
          fontWeight: 700,
          marginBottom: 10,
          color: "#000",
          marginLeft: 10
        }}
      >
        Bill of quantities
      </div>

      <div style={{ textAlign: "center" }}>
        <img
          src={pg.billImage}
          style={{
            width: "90%",
            border: "1px solid #ccc",
            padding: 10,
            background: "#fff"
          }}
        />
      </div>
    </div>

    {/* SPECIFICATION SHEETS */}
    <div style={{ marginTop: 60 }}>
      <div
        style={{
          fontSize: 16,
          fontWeight: 700,
          marginBottom: 10,
          color: "#000",
          marginLeft: 10
        }}
      >
        Specification sheets
      </div>

      <div style={{ textAlign: "center" }}>
        <img
          src={pg.sheetImage}
          style={{
            width: "90%",
            border: "1px solid #ccc",
            padding: 10,
            background: "#fff"
          }}
        />
      </div>
    </div>

    {/* FOOTER LEFT */}
    <div style={{ position: "absolute", bottom: 30, left: 40, color: "#000" }}>
      {currentProject?.name}
    </div>

    {/* FOOTER RIGHT */}
    <div
      style={{
        position: "absolute",
        bottom: 30,
        right: 40,
        textAlign: "right",
        color: "#000"
      }}
    >
      Lighting Design Service Proposal
    </div>
  </>
)}
 {/* PAGE 22 – LIGHTING CONTROL SYSTEM, ZONING PLANS */}
{pg.type === "lighting-zoning-page" && (
  <>
    {/* TOP LEFT LOGO */}
    <img
      src="/dmlogo.png"
      style={{
        width: 140,
        position: "absolute",
        top: 20,
        left: 20
      }}
    />

    {/* TOP RIGHT DATE + DOC NUMBER */}
    <div
      style={{
        position: "absolute",
        top: 20,
        right: 40,
        textAlign: "right",
        color: "#000"
      }}
    >
      {currentProject?.date && (
        <div style={{ fontWeight: 700 }}>{currentProject.date}</div>
      )}
      {renderDocNumber(index)}
    </div>

    {/* HEADING */}
    <div
      style={{
        marginTop: 60,
        fontSize: 16,
        fontWeight: 700,
        color: "#000",
        marginLeft: 10,
        marginBottom: 20
      }}
    >
      Lighting control system, zoning plans
    </div>

    {/* MAIN IMAGE */}
    <div style={{ textAlign: "center" }}>
      <img
        src={pg.lightingImage}
        style={{
          width: "90%",
          border: "1px solid #ccc",
          padding: 10,
          background: "#fff"
        }}
      />
    </div>

    {/* FOOTER LEFT */}
    <div
      style={{
        position: "absolute",
        bottom: 30,
        left: 40,
        color: "#000"
      }}
    >
      {currentProject?.name}
    </div>

    {/* FOOTER RIGHT */}
    <div
      style={{
        position: "absolute",
        bottom: 30,
        right: 40,
        textAlign: "right",
        color: "#000"
      }}
    >
      Lighting Design Service Proposal
    </div>
  </>
)}
 {/* Personal Profile Page (Page 23) */}
{pg.type === "personal-profile-page" && (
  <>
    {/* TOP-LEFT LOGO */}
    <img
      src="/dmlogo.png"
      alt="DM Logo"
      style={{
        width: 140,
        position: "absolute",
        top: 20,
        left: 20
      }}
    />

    {/* TOP-RIGHT DATE + DOCUMENT NUMBER - SINGLE SOURCE */}
    <div
      style={{
        position: "absolute",
        top: 20,
        right: 40,
        textAlign: "right",
        color: "#000",
        fontSize: 12,
        fontFamily: "Arial, sans-serif",
        lineHeight: 1.2
      }}
    >
      {/* Date */}
      {currentProject?.date && (
        <div style={{ fontWeight: 700, fontSize: 12 }}>
        </div>
      )}
      
      {/* Document Number - Page 23 is not page 0, so show it */}
      {currentProject?.documentNumber && (
        <div style={{ 
          fontSize: 12, 
          fontWeight: 700, 
          textTransform: "uppercase",
          marginTop: 2
        }}>
        </div>
      )}
    </div>
    {/* MAIN CONTENT AREA */}
    <div style={{ 
      marginTop: 100,
      minHeight: "750px",
      color: "#000",
      fontFamily: "Arial, sans-serif"
    }}>
      {/* NAME & DESIGNATION */}
      <div style={{ marginBottom: 10 }}>
        <textarea
          value={pg.name || "Sanjeev Nangia"}
          onChange={(e) => updatePage(index, { ...pg, name: e.target.value })}
          style={{
            width: "100%",
            fontSize: 22,
            fontWeight: "bold",
            border: "none",
            background: "transparent",
            color: "#000",
            marginBottom: 2,
            padding: 0,
            lineHeight: 1.2,
            fontFamily: "inherit"
          }}
        />
        <textarea
          value={pg.designation || "Founding Partner & Principal Director"}
          onChange={(e) => updatePage(index, { ...pg, designation: e.target.value })}
          style={{
            width: "100%",
            fontSize: 16,
            fontWeight: "600",
            border: "none",
            background: "transparent",
            color: "#000",
            padding: 0,
            lineHeight: 1.2,
            fontFamily: "inherit"
          }}
        />
      </div>

      {/* TWO-COLUMN LAYOUT */}
      <div style={{ 
        display: "flex", 
        gap: 25,
        width: "100%"
      }}>
        {/* LEFT COLUMN - MAIN DETAILS (70%) */}
        <div style={{ 
          width: "70%",
          fontSize: 11,
          lineHeight: 1.2
        }}>
          {/* BASIC INFO */}
          <div style={{ marginBottom: 8 }}>
            <div style={{ display: "flex", marginBottom: 1 }}>
              <div style={{ width: "85px", fontWeight: "bold", flexShrink: 0 }}>Date of Birth:</div>
              <textarea
                value={pg.dateOfBirth || "30/11/1959"}
                onChange={(e) => updatePage(index, { ...pg, dateOfBirth: e.target.value })}
                style={{
                  width: "calc(100% - 85px)",
                  border: "none",
                  background: "transparent",
                  color: "#000",
                  padding: 0,
                  fontSize: 11,
                  margin: 0,
                  lineHeight: 1.2,
                  fontFamily: "inherit"
                }}
              />
            </div>
            <div style={{ display: "flex", marginBottom: 1 }}>
              <div style={{ width: "85px", fontWeight: "bold", flexShrink: 0 }}>Nationality:</div>
              <textarea
                value={pg.nationality || "Indian"}
                onChange={(e) => updatePage(index, { ...pg, nationality: e.target.value })}
                style={{
                  width: "calc(100% - 85px)",
                  border: "none",
                  background: "transparent",
                  color: "#000",
                  padding: 0,
                  fontSize: 11,
                  margin: 0,
                  lineHeight: 1.2,
                  fontFamily: "inherit"
                }}
              />
            </div>
          </div>

          {/* EDUCATION */}
          <div style={{ marginBottom: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 1 }}>Education:</div>
            <textarea
              value={pg.education || "Directorate of Marine Engineering, Bachelor of Marine Engineering, 1982"}
              onChange={(e) => updatePage(index, { ...pg, education: e.target.value })}
              style={{
                width: "100%",
                minHeight: 20,
                border: "none",
                background: "transparent",
                color: "#000",
                padding: 0,
                fontSize: 11,
                margin: 0,
                lineHeight: 1.2,
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "8px 0 8px 0",
            width: "100%" 
          }} />

          {/* MEMBERSHIPS */}
          <div style={{ marginBottom: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 1 }}>Membership of Professional Associations:</div>
            <textarea
              value={pg.memberships || "Member of Illuminating Engineering Society of North America\nAwarded Member status from Institute of Engineers, India, 1995"}
              onChange={(e) => updatePage(index, { ...pg, memberships: e.target.value })}
              style={{
                width: "100%",
                minHeight: 30,
                border: "none",
                background: "transparent",
                color: "#000",
                padding: 0,
                fontSize: 11,
                margin: 0,
                lineHeight: 1.2,
                whiteSpace: "pre-wrap",
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "8px 0 8px 0",
            width: "100%" 
          }} />

          {/* EMPLOYMENT RECORD */}
          <div style={{ marginTop: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Employment Record:</div>
            <textarea
              value={pg.employment || `2006 – Present: Design Matrix, New Delhi, Mumbai, Bengaluru, Sydney – Founding Partner & Principal Director
2016 – Present: Design Objects, New Delhi – Founding Partner
2014 – Present: Despoke, New Delhi – Founding Partner
2017 – Present: King Network, New Delhi – Founding Partner
2007 – Present: mCultural Infrastructure Consulting Pvt. Ltd – Managing Director
2008 – 2009: IAD India Pvt. Ltd, New Delhi – Principal
2009 – Present: China Engineering Pvt. Ltd, New Delhi – Managing Director
1982 – 1992: Orient Slip Management, Hong Kong – Chief Engineer`}
              onChange={(e) => updatePage(index, { ...pg, employment: e.target.value })}
              style={{
                width: "100%",
                minHeight: 120,
                border: "none",
                background: "transparent",
                color: "#000",
                whiteSpace: "pre-wrap",
                lineHeight: 1.2,
                padding: 0,
                fontSize: 10.5,
                margin: 0,
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "8px 0 8px 0",
            width: "100%" 
          }} />

          {/* CURRENT ASSIGNED TASKS */}
          <div style={{ marginTop: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Current Assigned Tasks:</div>
            <textarea
              value={pg.currentTasks || `2006 – Present, Design Matrix, Founding Partner & Principal Director`}
              onChange={(e) => updatePage(index, { ...pg, currentTasks: e.target.value })}
              style={{
                width: "100%",
                minHeight: 20,
                border: "none",
                background: "transparent",
                color: "#000",
                whiteSpace: "pre-wrap",
                lineHeight: 1.2,
                padding: 0,
                fontSize: 10.5,
                margin: 0,
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "8px 0 8px 0",
            width: "100%" 
          }} />

          {/* MAHABOODI TEMPLE */}
          <div style={{ marginTop: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Mahaboodi Temple, Bedinger:</div>
            <textarea
              value={pg.templeTask || `During the team in the design of the temple as a service and offering the staff of Dejan, conducted CSR training, Sanjeev's design overlooked the design, coordinated its well as execution of the project. During the year, while approach for the lighting proposal and ensuring an aesthetic and context sensitive solution through selection and installation of products is reflective of his design, understanding and understanding of how to work with at site to personally enhance seamless integration of services with the lighting design and a smooth-access integration between the various stakeholders – both of which are key to the success of the project. His personal research and study of Buddha and his philosophy and the religion comes together in the design of a bespoke and top lantern for the project.`}
              onChange={(e) => updatePage(index, { ...pg, templeTask: e.target.value })}
              style={{
                width: "100%",
                minHeight: 120,
                border: "none",
                background: "transparent",
                color: "#000",
                whiteSpace: "pre-wrap",
                lineHeight: 1.2,
                padding: 0,
                fontSize: 10.5,
                margin: 0,
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "8px 0 8px 0",
            width: "100%" 
          }} />

          {/* CITY PALACE */}
          <div style={{ marginTop: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>City Palace, Jaipur:</div>
            <textarea
              value={pg.palaceTask || `Sanjeev's content service approach is the driver behind the lighting design concept for the project. His vast knowledge repository and experience of electrical at site, helped ensure a minimally invasive installation in his heritage structure. Under his direction, Dejgan Marks not only put together the lighting and electrical design for this project in the absence of any architectural or services drawing, but also closely coordinated the provisioning and installation of the (friends) lighting for the complex. While consultant shortlisting process was long and drawn out access to finish, the whole project took less than a year from start to finish.`}
              onChange={(e) => updatePage(index, { ...pg, palaceTask: e.target.value })}
              style={{
                width: "100%",
                minHeight: 100,
                border: "none",
                background: "transparent",
                color: "#000",
                whiteSpace: "pre-wrap",
                lineHeight: 1.2,
                padding: 0,
                fontSize: 10.5,
                margin: 0,
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "8px 0 8px 0",
            width: "100%" 
          }} />

          {/* WATM1 */}
          <div style={{ marginTop: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>WATM1, Ankadakha d'Italia, New Delhi:</div>
            <textarea
              value={pg.watm1Task || `Ankadakha has been one of the very through a bespoke site of several companies that take part through offering a different installation along a tree-faced backyard offering a wide space. It offers perspective from each other point, designed visualizations and art direction. This way in developing the concept here is a two people care over some the same work done. Developed by the "Light First" event at the Italian Consulate in New Delhi, the installation received much appreciation and media attention. Based on Daniel Katherenberg a popular notion of "What You See Is All There Is" – it symbolizes the cognitive bias-as and heuristics that color our perceptions.`}
              onChange={(e) => updatePage(index, { ...pg, watm1Task: e.target.value })}
              style={{
                width: "100%",
                minHeight: 120,
                border: "none",
                background: "transparent",
                color: "#000",
                whiteSpace: "pre-wrap",
                lineHeight: 1.2,
                padding: 0,
                fontSize: 10.5,
                margin: 0,
                fontFamily: "inherit"
              }}
            />
          </div>
        </div>

        {/* RIGHT COLUMN - IMAGE AND ADJACENT TEXT (30%) */}
        <div style={{ 
          width: "30%",
          display: "flex",
          flexDirection: "column",
          fontSize: 11,
          lineHeight: 1.2
        }}>
          {/* IMAGE */}
          <div style={{
            width: "100%",
            border: "1px solid #ccc",
            padding: 6,
            borderRadius: 3,
            background: "#fff",
            marginBottom: 15
          }}>
            <img
              src={pg.profileImage || "/nangia.png"}
              alt="Sanjeev Nangia"
              style={{
                width: "100%",
                height: "auto",
                display: "block"
              }}
            />
          </div>

          {/* COUNTRIES OF WORK EXPERIENCE */}
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Countries of Work Experience:</div>
            <textarea
              value={pg.countries || "India, Kenya, Zambia, Congo, Bahrain, United Arab Emirates."}
              onChange={(e) => updatePage(index, { ...pg, countries: e.target.value })}
              style={{
                width: "100%",
                minHeight: 35,
                border: "none",
                background: "transparent",
                color: "#000",
                padding: 0,
                fontSize: 11,
                margin: 0,
                lineHeight: 1.2,
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* LANGUAGES */}
          <div style={{ marginBottom: 15 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Languages:</div>
            <textarea
              value={pg.languages || "English: Fluent; Hindi: Fluent"}
              onChange={(e) => updatePage(index, { ...pg, languages: e.target.value })}
              style={{
                width: "100%",
                minHeight: 25,
                border: "none",
                background: "transparent",
                color: "#000",
                padding: 0,
                fontSize: 11,
                margin: 0,
                lineHeight: 1.2,
                fontFamily: "inherit"
              }}
            />
          </div>
        </div>
      </div>
    </div>

    {/* FOOTER LEFT */}
    <div style={{ position: "absolute", bottom: 30, left: 40, color: "#000" }}>
      <textarea
        value={currentProject?.name || ""}
        onChange={(e) => updateProjectField("name", e.target.value)}
        style={{
          width: 300,
          fontSize: 12,
          border: "none",
          background: "transparent",
          color: "#000",
          padding: 0,
          fontFamily: "Arial, sans-serif"
        }}
      />
    </div>

    {/* FOOTER RIGHT */}
    <div style={{ 
      position: "absolute", 
      bottom: 30, 
      right: 40, 
      textAlign: "right",
      color: "#000",
      fontSize: 12,
      fontFamily: "Arial, sans-serif"
    }}>
      Lighting Design Service Proposal
    </div>
  </>
)}
{/* PAGE 24 – SANJEEV NANGIA PAGE 2 (CLEAN FORMATTED VERSION) */}
{pg.type === "sanjeev-page-2" && (
  <>
    {/* TOP-LEFT LOGO */}
    <img
      src="/dmlogo.png"
      alt="DM Logo"
      style={{
        width: 140,
        position: "absolute",
        top: 20,
        left: 20
      }}
    />

    {/* TOP-RIGHT DATE + DOCUMENT NUMBER */}
    <div
      style={{
        position: "absolute",
        top: 20,
        right: 40,
        textAlign: "right",
        color: "#000",
        fontSize: 12,
        fontFamily: "Arial, sans-serif",
        lineHeight: 1.2
      }}
    >
      {/* Date */}
      {currentProject?.date && (
        <div style={{ fontWeight: 700, fontSize: 12 }}>
        </div>
      )}
      
      {/* Document Number */}
      {currentProject?.documentNumber && (
        <div style={{ 
          fontSize: 12, 
          fontWeight: 700, 
          textTransform: "uppercase",
          marginTop: 2
        }}>
        </div>
      )}
    </div>

    {/* MAIN CONTENT AREA - CLEAN LAYOUT */}
    <div style={{ 
      marginTop: 100,
      color: "#000",
      fontFamily: "Arial, sans-serif",
      fontSize: 12,
      lineHeight: 1.4,
      width: "100%"
    }}>
      {/* EXPERIENCE SECTION WITH PROPER GAPS */}
      <div style={{ marginBottom: 25 }}>
        {/* First Experience */}
        <div style={{ marginBottom: 25 }}>
          <div style={{ 
            fontWeight: "bold", 
            fontSize: 12,
            marginBottom: 5
          }}>
            2007 – Present
          </div>
          <div style={{ 
            fontWeight: "bold", 
            fontSize: 12,
            marginBottom: 5
          }}>
            mCritical Infrastructure Consulting Pvt. Ltd., Managing Director
          </div>
          <div style={{ fontSize: 12 }}>
            <textarea
              value={pg.sections?.experience?.[0]?.description || "MEP Services Design, Energy Efficiency, Security & Threat Analysis, Power Reliability Studies & Computational Analysis."}
              onChange={(e) => {
                const newSections = { ...pg.sections };
                if (!newSections.experience) newSections.experience = [];
                newSections.experience[0] = {
                  period: "2007 – Present",
                  company: "mCritical Infrastructure Consulting Pvt. Ltd.",
                  role: "Managing Director",
                  description: e.target.value
                };
                updatePage(index, { ...pg, sections: newSections });
              }}
              style={{
                width: "100%",
                height: "50px",
                border: "none",
                background: "transparent",
                color: "#000",
                padding: 0,
                fontSize: 12,
                lineHeight: 1.4,
                fontFamily: "inherit",
                resize: "vertical"
              }}
            />
          </div>
        </div>

        {/* Second Experience */}
        <div style={{ marginBottom: 25 }}>
          <div style={{ 
            fontWeight: "bold", 
            fontSize: 12,
            marginBottom: 5
          }}>
            1992 – Present
          </div>
          <div style={{ 
            fontWeight: "bold", 
            fontSize: 12,
            marginBottom: 5
          }}>
            Janus Engineering Pvt Ltd. New Delhi, Managing Director
          </div>
          <div style={{ fontSize: 12 }}>
            <textarea
              value={pg.sections?.experience?.[1]?.description || "Established Electrical Consulting and Facilities Management Company – Janus Engineering Pvt Ltd. Which has since successfully completed over 150 projects in Hospitality, IT, Retail, Ports, Residential and Industrial segments for clients including Microsoft, Fujitsu, Star TV, Hyatt Hotels, Cargill, HP, IOL, Citibank, Honeywell"}
              onChange={(e) => {
                const newSections = { ...pg.sections };
                if (!newSections.experience) newSections.experience = [];
                newSections.experience[1] = {
                  period: "1992 – Present",
                  company: "Janus Engineering Pvt Ltd. New Delhi",
                  role: "Managing Director",
                  description: e.target.value
                };
                updatePage(index, { ...pg, sections: newSections });
              }}
              style={{
                width: "100%",
                height: "70px",
                border: "none",
                background: "transparent",
                color: "#000",
                padding: 0,
                fontSize: 12,
                lineHeight: 1.4,
                fontFamily: "inherit",
                resize: "vertical"
              }}
            />
          </div>
        </div>

        {/* Third Experience */}
        <div style={{ marginBottom: 25 }}>
          <div style={{ 
            fontWeight: "bold", 
            fontSize: 12,
            marginBottom: 5
          }}>
            1982 – 1992
          </div>
          <div style={{ 
            fontWeight: "bold", 
            fontSize: 12,
            marginBottom: 5
          }}>
            Orient Ship Management, Chief Engineer
          </div>
          <div style={{ fontSize: 12 }}>
            <textarea
              value={pg.sections?.experience?.[2]?.description || "Worked as a Marine Engineer with Orient Ship Management, a Hong Kong based operator of OBO ships. Joined OSM in 1982 as an 5th Engineer to become Chief Engineer. Certified for 'Fire Fighting on Tankers' from Southampton Marine College, England"}
              onChange={(e) => {
                const newSections = { ...pg.sections };
                if (!newSections.experience) newSections.experience = [];
                newSections.experience[2] = {
                  period: "1982 – 1992",
                  company: "Orient Ship Management",
                  role: "Chief Engineer",
                  description: e.target.value
                };
                updatePage(index, { ...pg, sections: newSections });
              }}
              style={{
                width: "100%",
                height: "60px",
                border: "none",
                background: "transparent",
                color: "#000",
                padding: 0,
                fontSize: 12,
                lineHeight: 1.4,
                fontFamily: "inherit",
                resize: "vertical"
              }}
            />
          </div>
        </div>
      </div>

      {/* SEPARATOR LINE */}
      <div style={{ 
        height: "1px", 
        background: "#000", 
        margin: "30px 0",
        width: "100%" 
      }} />

      {/* TWO COLUMN LAYOUT - AWARDS LEFT, PUBLICATIONS RIGHT */}
      <div style={{ 
        display: "flex", 
        gap: 40,
        width: "100%",
        marginTop: 20
      }}>
        {/* LEFT COLUMN - AWARDS */}
        <div style={{ width: "50%" }}>
          <div style={{ 
            fontWeight: "bold", 
            fontSize: 13, 
            marginBottom: 15,
            textDecoration: "underline"
          }}>
            Awards Received:
          </div>
          {pg.sections?.awards?.map((award, idx) => (
            <div key={idx} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "flex-start" }}>
                <div style={{ 
                  width: 15, 
                  flexShrink: 0,
                  fontSize: 12,
                  fontWeight: "bold",
                  paddingTop: 3
                }}>
                  •
                </div>
                <div style={{ flex: 1 }}>
                  <textarea
                    value={award}
                    onChange={(e) => {
                      const newSections = { ...pg.sections };
                      newSections.awards[idx] = e.target.value;
                      updatePage(index, { ...pg, sections: newSections });
                    }}
                    style={{
                      width: "100%",
                      height: "45px",
                      border: "none",
                      background: "transparent",
                      color: "#000",
                      padding: 0,
                      fontSize: 12,
                      lineHeight: 1.4,
                      fontFamily: "inherit",
                      resize: "vertical"
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT COLUMN - PUBLICATIONS */}
        <div style={{ width: "50%" }}>
          <div style={{ 
            fontWeight: "bold", 
            fontSize: 13, 
            marginBottom: 15,
            textDecoration: "underline"
          }}>
            Publications
          </div>
          {pg.sections?.publications?.map((pub, idx) => (
            <div key={idx} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "flex-start" }}>
                <div style={{ 
                  width: 15, 
                  flexShrink: 0,
                  fontSize: 12,
                  fontWeight: "bold",
                  paddingTop: 3
                }}>
                  •
                </div>
                <div style={{ flex: 1 }}>
                  <textarea
                    value={pub}
                    onChange={(e) => {
                      const newSections = { ...pg.sections };
                      newSections.publications[idx] = e.target.value;
                      updatePage(index, { ...pg, sections: newSections });
                    }}
                    style={{
                      width: "100%",
                      height: "35px",
                      border: "none",
                      background: "transparent",
                      color: "#000",
                      padding: 0,
                      fontSize: 12,
                      lineHeight: 1.4,
                      fontFamily: "inherit",
                      resize: "vertical"
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* FOOTER LEFT - PROJECT NAME */}
    <div style={{ 
      position: "absolute", 
      bottom: 30, 
      left: 40, 
      color: "#000",
      fontSize: 12,
      fontFamily: "Arial, sans-serif"
    }}>
      <textarea
        value={currentProject?.name || ""}
        onChange={(e) => updateProjectField("name", e.target.value)}
        style={{
          width: 300,
          fontSize: 12,
          border: "none",
          background: "transparent",
          color: "#000",
          padding: 0,
          fontFamily: "inherit",
          resize: "none",
          height: "30px"
        }}
      />
    </div>

    {/* FOOTER RIGHT - LIGHTING DESIGN SERVICE PROPOSAL */}
    <div style={{ 
      position: "absolute", 
      bottom: 30, 
      right: 40, 
      textAlign: "right",
      color: "#000",
      fontSize: 12,
      fontFamily: "Arial, sans-serif"
    }}>
      Lighting Design Service Proposal
    </div>
  </>
)}
{/* Harmeet Singh Page (Page 25) */}
{pg.type === "harmeet-page" && (
  <>
    {/* TOP-LEFT LOGO */}
    <img
      src="/dmlogo.png"
      alt="DM Logo"
      style={{
        width: 140,
        position: "absolute",
        top: 20,
        left: 20
      }}
    />

    {/* TOP-RIGHT DATE + DOCUMENT NUMBER */}
    <div
      style={{
        position: "absolute",
        top: 20,
        right: 40,
        textAlign: "right",
        color: "#000",
        fontSize: 12,
        fontFamily: "Arial, sans-serif",
        lineHeight: 1.2
      }}
    >
      {/* Date */}
      {currentProject?.date && (
        <div style={{ fontWeight: 700, fontSize: 12 }}>
        </div>
      )}
      
      {/* Document Number */}
      {currentProject?.documentNumber && (
        <div style={{ 
          fontSize: 12, 
          fontWeight: 700, 
          textTransform: "uppercase",
          marginTop: 2
        }}>
        </div>
      )}
    </div>

    {/* MAIN CONTENT AREA */}
    <div style={{ 
      marginTop: 100,
      minHeight: "750px",
      color: "#000",
      fontFamily: "Arial, sans-serif"
    }}>
      {/* NAME & DESIGNATION */}
      <div style={{ marginBottom: 10 }}>
        <textarea
          value={pg.name || "Harmeet Singh Issar"}
          onChange={(e) => updatePage(index, { ...pg, name: e.target.value })}
          style={{
            width: "100%",
            fontSize: 22,
            fontWeight: "bold",
            border: "none",
            background: "transparent",
            color: "#000",
            marginBottom: 2,
            padding: 0,
            lineHeight: 1.2,
            fontFamily: "inherit"
          }}
        />
        <textarea
          value={pg.designation || "Founding Partner and Design Director"}
          onChange={(e) => updatePage(index, { ...pg, designation: e.target.value })}
          style={{
            width: "100%",
            fontSize: 16,
            fontWeight: "600",
            border: "none",
            background: "transparent",
            color: "#000",
            padding: 0,
            lineHeight: 1.2,
            fontFamily: "inherit"
          }}
        />
      </div>

      {/* TWO-COLUMN LAYOUT */}
      <div style={{ 
        display: "flex", 
        gap: 25,
        width: "100%"
      }}>
        {/* LEFT COLUMN - MAIN DETAILS (70%) */}
        <div style={{ 
          width: "70%",
          fontSize: 11,
          lineHeight: 1.2
        }}>
          {/* BASIC INFO */}
          <div style={{ marginBottom: 8 }}>
            <div style={{ display: "flex", marginBottom: 1 }}>
              <div style={{ width: "85px", fontWeight: "bold", flexShrink: 0 }}>Date of Birth:</div>
              <textarea
                value={pg.dateOfBirth || "17/12/2023"}
                onChange={(e) => updatePage(index, { ...pg, dateOfBirth: e.target.value })}
                style={{
                  width: "calc(100% - 85px)",
                  border: "none",
                  background: "transparent",
                  color: "#000",
                  padding: 0,
                  fontSize: 11,
                  margin: 0,
                  lineHeight: 1.2,
                  fontFamily: "inherit"
                }}
              />
            </div>
            <div style={{ display: "flex", marginBottom: 1 }}>
              <div style={{ width: "85px", fontWeight: "bold", flexShrink: 0 }}>Nationality:</div>
              <textarea
                value={pg.nationality || "Indian"}
                onChange={(e) => updatePage(index, { ...pg, nationality: e.target.value })}
                style={{
                  width: "calc(100% - 85px)",
                  border: "none",
                  background: "transparent",
                  color: "#000",
                  padding: 0,
                  fontSize: 11,
                  margin: 0,
                  lineHeight: 1.2,
                  fontFamily: "inherit"
                }}
              />
            </div>
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "8px 0 8px 0",
            width: "100%" 
          }} />

          {/* EDUCATION */}
          <div style={{ marginBottom: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 1 }}>Education:</div>
            <textarea
              value={pg.education || "Gurv Ngaral Dev Engineering Culture, Delhi\nD.E. in Electronic & Communication, 2020"}
              onChange={(e) => updatePage(index, { ...pg, education: e.target.value })}
              style={{
                width: "100%",
                minHeight: 30,
                border: "none",
                background: "transparent",
                color: "#000",
                padding: 0,
                fontSize: 11,
                margin: 0,
                lineHeight: 1.2,
                whiteSpace: "pre-wrap",
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "8px 0 8px 0",
            width: "100%" 
          }} />

          {/* MEMBERSHIPS */}
          <div style={{ marginBottom: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 1 }}>Membership of Professional Associations:</div>
            <textarea
              value={pg.memberships || "Vice President Lghtang Dengyang Association of India (LDA)\nInternational Association of Lighting Designers (MET) (IBA)"}
              onChange={(e) => updatePage(index, { ...pg, memberships: e.target.value })}
              style={{
                width: "100%",
                minHeight: 30,
                border: "none",
                background: "transparent",
                color: "#000",
                padding: 0,
                fontSize: 11,
                margin: 0,
                lineHeight: 1.2,
                whiteSpace: "pre-wrap",
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "8px 0 8px 0",
            width: "100%" 
          }} />

          {/* EMPLOYMENT RECORD */}
          <div style={{ marginTop: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Employment Record:</div>
            <textarea
              value={pg.employment || `2006 – Present: Design Matrix, New Delhi, Marina, Bengaluru, Senegal – Founding Partner & Design Director
2014 – Present: Despoke, New Delhi – Founding Partner
2015 – Present: Design Objects, New Delhi – Founding Partner
2008 – 2009: IAD India Pvt. Ltd., New Delhi – Principal
2009 – Present: China Engineering Pvt. Ltd., New Delhi – Managing Director
1982 – 1992: Orient Ship Management, Hong Kong – Chief Engineer`}
              onChange={(e) => updatePage(index, { ...pg, employment: e.target.value })}
              style={{
                width: "100%",
                minHeight: 120,
                border: "none",
                background: "transparent",
                color: "#000",
                whiteSpace: "pre-wrap",
                lineHeight: 1.2,
                padding: 0,
                fontSize: 10.5,
                margin: 0,
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "8px 0 8px 0",
            width: "100%" 
          }} />

          {/* CURRENT ASSIGNED TASKS */}
          <div style={{ marginTop: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Current Assigned Tasks:</div>
            <textarea
              value={pg.currentTasks || `2006 – Present, Design Matrix, Founding Partner & Design Director`}
              onChange={(e) => updatePage(index, { ...pg, currentTasks: e.target.value })}
              style={{
                width: "100%",
                minHeight: 20,
                border: "none",
                background: "transparent",
                color: "#000",
                whiteSpace: "pre-wrap",
                lineHeight: 1.2,
                padding: 0,
                fontSize: 10.5,
                margin: 0,
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "8px 0 8px 0",
            width: "100%" 
          }} />

          {/* JCB VILLAGE EXPERIENCE CENTRE */}
          <div style={{ marginTop: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>JCB Village Experience Centre:</div>
            <textarea
              value={pg.jcbTask || `Supporting the service has extensive expertise. Moreover this issue has been important in developing media and abroad. This was an industry-wide organisation that has a wide range of stakeholders to develop the new 'Skin's all JCB village experience programme.`}
              onChange={(e) => updatePage(index, { ...pg, jcbTask: e.target.value })}
              style={{
                width: "100%",
                minHeight: 50,
                border: "none",
                background: "transparent",
                color: "#000",
                whiteSpace: "pre-wrap",
                lineHeight: 1.2,
                padding: 0,
                fontSize: 10.5,
                margin: 0,
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "8px 0 8px 0",
            width: "100%" 
          }} />

          {/* HERITAGE TRANSPORT MUSEUM */}
          <div style={{ marginTop: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Heritage Transport Museum, Bilkispur:</div>
            <textarea
              value={pg.heritageTask || `A project has set strategic conditions for our associates, serving the central many fields of support. It is crucial to encourage local residents to access information from their community. The main focus of this area is to provide services to the communities and communities they are working with. In addition, it is essential to ensure that the community is working with and to help them improve their lives.`}
              onChange={(e) => updatePage(index, { ...pg, heritageTask: e.target.value })}
              style={{
                width: "100%",
                minHeight: 70,
                border: "none",
                background: "transparent",
                color: "#000",
                whiteSpace: "pre-wrap",
                lineHeight: 1.2,
                padding: 0,
                fontSize: 10.5,
                margin: 0,
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "8px 0 8px 0",
            width: "100%" 
          }} />

          {/* LIGHTING MISSION PLANNING */}
          <div style={{ marginTop: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Lighting Mission planning for Australia, Delhi International Airport:</div>
            <textarea
              value={pg.airportTask || `The first two largest international flights are equipped with a five-degree development of the municipality located starting north by the city. Overall full Airport, Establishing unmanaging performance criteria for its mission based on the current number of flights were applied. To create a low flight range, we will see all the "local" planned areas in respect of the day-to-day travel restrictions. These targets encompassed the following areas: the northern and southern parts of the town, the south and west of the city, and the east of the city.`}
              onChange={(e) => updatePage(index, { ...pg, airportTask: e.target.value })}
              style={{
                width: "100%",
                minHeight: 100,
                border: "none",
                background: "transparent",
                color: "#000",
                whiteSpace: "pre-wrap",
                lineHeight: 1.2,
                padding: 0,
                fontSize: 10.5,
                margin: 0,
                fontFamily: "inherit"
              }}
            />
          </div>
        </div>

        {/* RIGHT COLUMN - IMAGE AND ADJACENT TEXT (30%) */}
        <div style={{ 
          width: "30%",
          display: "flex",
          flexDirection: "column",
          fontSize: 11,
          lineHeight: 1.2
        }}>
          {/* IMAGE */}
          <div style={{
            width: "100%",
            border: "1px solid #ccc",
            padding: 6,
            borderRadius: 3,
            background: "#fff",
            marginBottom: 15
          }}>
            <img
              src={pg.profileImage || "/harmeet.png"}
              alt="Harmeet Singh Issar"
              style={{
                width: "100%",
                height: "auto",
                display: "block"
              }}
            />
          </div>

          {/* COUNTRIES OF WORK EXPERIENCE */}
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Countries of Work Experience:</div>
            <textarea
              value={pg.countries || "Chile Kumar, Zandan, Gangu, Raham, United Arab Emirates"}
              onChange={(e) => updatePage(index, { ...pg, countries: e.target.value })}
              style={{
                width: "100%",
                minHeight: 35,
                border: "none",
                background: "transparent",
                color: "#000",
                padding: 0,
                fontSize: 11,
                margin: 0,
                lineHeight: 1.2,
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* LANGUAGES */}
          <div style={{ marginBottom: 15 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Languages:</div>
            <textarea
              value={pg.languages || "English: French; French; French; English: French"}
              onChange={(e) => updatePage(index, { ...pg, languages: e.target.value })}
              style={{
                width: "100%",
                minHeight: 25,
                border: "none",
                background: "transparent",
                color: "#000",
                padding: 0,
                fontSize: 11,
                margin: 0,
                lineHeight: 1.2,
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "8px 0 8px 0",
            width: "100%" 
          }} />

          {/* GREATER BANGALORE */}
          <div style={{ marginTop: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Greater Bangalore Customs, Bengaluru:</div>
            <textarea
              value={pg.greaterTask || `Greece over 25 years, highways and general sectors for the construction of the region have already been built. The site is also provided by the government and other staff who are not able to maintain operational resources. Delegin has also been actively involved in a recent lighting design for the public sector. Following recently the invitation of the local people who interviewed and work there, to attend the municipal gymnasium reports, local staff have become obliged to meet needs and the physical environment of the municipalities, providing safe guidance.`}
              onChange={(e) => updatePage(index, { ...pg, greaterTask: e.target.value })}
              style={{
                width: "100%",
                minHeight: 120,
                border: "none",
                background: "transparent",
                color: "#000",
                whiteSpace: "pre-wrap",
                lineHeight: 1.2,
                padding: 0,
                fontSize: 10.5,
                margin: 0,
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "8px 0 8px 0",
            width: "100%" 
          }} />

          {/* SRI KALI KHAN TEMPLET */}
          <div style={{ marginTop: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Sri Kali Khan Templet, Delhi:</div>
            <textarea
              value={pg.sriTask || "Sri Kali Khan Templet, Delhi"}
              onChange={(e) => updatePage(index, { ...pg, sriTask: e.target.value })}
              style={{
                width: "100%",
                minHeight: 20,
                border: "none",
                background: "transparent",
                color: "#000",
                whiteSpace: "pre-wrap",
                lineHeight: 1.2,
                padding: 0,
                fontSize: 10.5,
                margin: 0,
                fontFamily: "inherit"
              }}
            />
          </div>
        </div>
      </div>
    </div>

    {/* FOOTER LEFT - PROJECT NAME */}
    <div style={{ 
      position: "absolute", 
      bottom: 30, 
      left: 40, 
      color: "#000",
      fontSize: 12,
      fontFamily: "Arial, sans-serif"
    }}>
      <textarea
        value={currentProject?.name || ""}
        onChange={(e) => updateProjectField("name", e.target.value)}
        style={{
          width: 300,
          fontSize: 12,
          border: "none",
          background: "transparent",
          color: "#000",
          padding: 0,
          fontFamily: "inherit"
        }}
      />
    </div>

    {/* FOOTER RIGHT - LIGHTING DESIGN SERVICE PROPOSAL */}
    <div style={{ 
      position: "absolute", 
      bottom: 30, 
      right: 40, 
      textAlign: "right",
      color: "#000",
      fontSize: 12,
      fontFamily: "Arial, sans-serif"
    }}>
      Lighting Design Service Proposal
    </div>
  </>
)}
{/* PAGE 26 - Additional Content Page */}
{pg.type === "page-26" && (
  <>
    {/* TOP-LEFT LOGO */}
    <img
      src="/dmlogo.png"
      alt="DM Logo"
      style={{
        width: 140,
        position: "absolute",
        top: 20,
        left: 20
      }}
    />

    {/* TOP-RIGHT DATE + DOCUMENT NUMBER */}
    <div
      style={{
        position: "absolute",
        top: 20,
        right: 40,
        textAlign: "right",
        color: "#000",
        fontSize: 12,
        fontFamily: "Arial, sans-serif",
        lineHeight: 1.2
      }}
    >
      {/* Date */}
      {currentProject?.date && (
        <div style={{ fontWeight: 700, fontSize: 12 }}>
        </div>
      )}
      
      {/* Document Number */}
      {currentProject?.documentNumber && (
        <div style={{ 
          fontSize: 12, 
          fontWeight: 700, 
          textTransform: "uppercase",
          marginTop: 2
        }}>
        </div>
      )}
    </div>

    {/* MAIN CONTENT AREA */}
    <div style={{ 
      marginTop: 80,
      minHeight: "850px",
      color: "#000",
      fontFamily: "Arial, sans-serif",
      fontSize: 12,
      lineHeight: 1.4,
      background: "#ffffff"
    }}>
      {/* HOTEL SANKARA SECTION */}
      <div style={{ marginBottom: 10 }}>
        <textarea
          value={pg.sections?.hotelSankara?.title || "Hotel Sankara, Nairobi, Kenya"}
          onChange={(e) => {
            const newSections = { ...pg.sections };
            newSections.hotelSankara = {
              ...newSections.hotelSankara,
              title: e.target.value
            };
            updatePage(index, { ...pg, sections: newSections });
          }}
          style={{
            width: "100%",
            fontSize: 13,
            fontWeight: "bold",
            border: "none",
            background: "transparent",
            color: "#000",
            padding: 0,
            marginBottom: 5,
            fontFamily: "inherit"
          }}
        />
        <textarea
          value={pg.sections?.hotelSankara?.content || "Directing the lighting design for this 5 star property in the Westlands suburb, Harmeet was closely involved in the final approval and selection of light fixtures sourced from the far east, as well as the final aiming and commissioning of the lighting system."}
          onChange={(e) => {
            const newSections = { ...pg.sections };
            newSections.hotelSankara = {
              ...newSections.hotelSankara,
              content: e.target.value
            };
            updatePage(index, { ...pg, sections: newSections });
          }}
          style={{
            width: "100%",
            height: "45px",
            border: "none",
            background: "transparent",
            color: "#000",
            padding: 0,
            fontSize: 11,
            lineHeight: 1.4,
            fontFamily: "inherit",
            resize: "vertical"
          }}
        />
      </div>

      {/* PHILIPS ELECTRONICS SECTION */}
      <div style={{ marginBottom: 10 }}>
        <textarea
          value={pg.sections?.philips?.title || "2006 – 2007, Philips Electronics India Limited. (Lighting Division), Solid State Lighting Systems Specialist"}
          onChange={(e) => {
            const newSections = { ...pg.sections };
            newSections.philips = {
              ...newSections.philips,
              title: e.target.value
            };
            updatePage(index, { ...pg, sections: newSections });
          }}
          style={{
            width: "100%",
            fontSize: 13,
            fontWeight: "bold",
            border: "none",
            background: "transparent",
            color: "#000",
            padding: 0,
            marginBottom: 5,
            fontFamily: "inherit"
          }}
        />
        <textarea
          value={pg.sections?.philips?.content || "Design and technical support on Solid State Lighting to central and regional lighting design teams for Philips India and its application in various fields."}
          onChange={(e) => {
            const newSections = { ...pg.sections };
            newSections.philips = {
              ...newSections.philips,
              content: e.target.value
            };
            updatePage(index, { ...pg, sections: newSections });
          }}
          style={{
            width: "100%",
            height: "35px",
            border: "none",
            background: "transparent",
            color: "#000",
            padding: 0,
            fontSize: 11,
            lineHeight: 1.4,
            fontFamily: "inherit",
            resize: "vertical"
          }}
        />
      </div>

      {/* LIGHT SOUND IMAGES SECTION */}
      <div style={{ marginBottom: 10 }}>
        <textarea
          value={pg.sections?.lightSound?.title || "2002 – 2007, Light Sound Images System Private Limited, Engineering & Design Manager"}
          onChange={(e) => {
            const newSections = { ...pg.sections };
            newSections.lightSound = {
              ...newSections.lightSound,
              title: e.target.value
            };
            updatePage(index, { ...pg, sections: newSections });
          }}
          style={{
            width: "100%",
            fontSize: 13,
            fontWeight: "bold",
            border: "none",
            background: "transparent",
            color: "#000",
            padding: 0,
            marginBottom: 5,
            fontFamily: "inherit"
          }}
        />
        
        <div style={{ paddingLeft: 15 }}>
          <div style={{ marginBottom: 1 }}>
            <div style={{ fontWeight: "bold", marginBottom: 3, fontSize: 11 }}>Relationship Management:</div>
            <textarea
              value={pg.sections?.lightSound?.relationship || "Giving presentations & demonstrations to prospective and current clients; overseeing teams for various techno-commercial functions for securing lighting projects; ensuring customer satisfaction through effective delivery management & after-sales support for intelligent lighting and lighting control systems"}
              onChange={(e) => {
                const newSections = { ...pg.sections };
                newSections.lightSound = {
                  ...newSections.lightSound,
                  relationship: e.target.value
                };
                updatePage(index, { ...pg, sections: newSections });
              }}
              style={{
                width: "100%",
                height: "60px",
                border: "none",
                background: "transparent",
                color: "#000",
                padding: 0,
                fontSize: 11,
                lineHeight: 1.4,
                fontFamily: "inherit",
                resize: "vertical",
                marginBottom: 10
              }}
            />
          </div>
          
          <div style={{ marginBottom: 1 }}>
            <div style={{ fontWeight: "bold", marginBottom: 3, fontSize: 11 }}>Project Management:</div>
            <textarea
              value={pg.sections?.lightSound?.project || "Monitoring projects with respect to cost -resource deployment, time over-runs and quality compliance to ensure execution of projects within the time & cost parameters."}
              onChange={(e) => {
                const newSections = { ...pg.sections };
                newSections.lightSound = {
                  ...newSections.lightSound,
                  project: e.target.value
                };
                updatePage(index, { ...pg, sections: newSections });
              }}
              style={{
                width: "100%",
                height: "40px",
                border: "none",
                background: "transparent",
                color: "#000",
                padding: 0,
                fontSize: 11,
                lineHeight: 1.4,
                fontFamily: "inherit",
                resize: "vertical",
                marginBottom: 10
              }}
            />
          </div>
          
          <div style={{ marginBottom: 1 }}>
            <div style={{ fontWeight: "bold", marginBottom: 3, fontSize: 11 }}>Systems Design & Development:</div>
            <textarea
              value={pg.sections?.lightSound?.systems || "Requirement analysis and finalizing; establishing specifications; design validation and prototype development, including programming & coding using proprietary software; testing & inspection / quality assurance; commissioning of lighting management system and high-end audio & video control systems."}
              onChange={(e) => {
                const newSections = { ...pg.sections };
                newSections.lightSound = {
                  ...newSections.lightSound,
                  systems: e.target.value
                };
                updatePage(index, { ...pg, sections: newSections });
              }}
              style={{
                width: "100%",
                height: "60px",
                border: "none",
                background: "transparent",
                color: "#000",
                padding: 0,
                fontSize: 11,
                lineHeight: 1.4,
                fontFamily: "inherit",
                resize: "vertical"
              }}
            />
          </div>
        </div>
      </div>

      {/* SEPARATOR LINE */}
      <div style={{ 
        height: "1px", 
        background: "#000", 
        margin: "5px 0",
        width: "100%" 
      }} />

      {/* TWO COLUMN LAYOUT - AWARDS LEFT, PUBLICATIONS RIGHT */}
      <div style={{ 
        display: "flex", 
        gap: 40,
        width: "100%",
        marginTop: 10
      }}>
        {/* LEFT COLUMN - AWARDS */}
        <div style={{ width: "50%" }}>
          <div style={{ 
            fontWeight: "bold", 
            fontSize: 13, 
            marginBottom: 10,
            textDecoration: "underline"
          }}>
            Awards Received:
          </div>
          <div style={{ height: "400px", overflowY: "auto" }}>
            {pg.sections?.awards?.map((award, idx) => (
              <div key={idx} style={{ marginBottom: 0 }}>
                <textarea
                  value={award}
                  onChange={(e) => {
                    const newSections = { ...pg.sections };
                    newSections.awards[idx] = e.target.value;
                    updatePage(index, { ...pg, sections: newSections });
                  }}
                  style={{
                    width: "100%",
                    border: "none",
                    background: "transparent",
                    color: "#000",
                    padding: "2px 0",
                    fontSize: 10,
                    lineHeight: 1.3,
                    fontFamily: "inherit",
                    resize: "none",
                    minHeight: "1px"
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN - PUBLICATIONS */}
        <div style={{ width: "50%" }}>
          <div style={{ 
            fontWeight: "bold", 
            fontSize: 13, 
            marginBottom: 10,
            textDecoration: "underline"
          }}>
            Publications
          </div>
          <div style={{ height: "400px", overflowY: "auto" }}>
            {pg.sections?.publications?.map((pub, idx) => (
              <div key={idx} style={{ marginBottom: 3 }}>
                <textarea
                  value={pub}
                  onChange={(e) => {
                    const newSections = { ...pg.sections };
                    newSections.publications[idx] = e.target.value;
                    updatePage(index, { ...pg, sections: newSections });
                  }}
                  style={{
                    width: "100%",
                    border: "none",
                    background: "transparent",
                    color: "#000",
                    padding: "2px 0",
                    fontSize: 10,
                    lineHeight: 1.3,
                    fontFamily: "inherit",
                    resize: "none",
                    minHeight: "20px"
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* FOOTER LEFT - PROJECT NAME */}
    <div style={{ 
      position: "absolute", 
      bottom: 10, 
      left: 40, 
      color: "#000",
      fontSize: 12,
      fontFamily: "Arial, sans-serif"
    }}>
      <textarea
        value={currentProject?.name || ""}
        onChange={(e) => updateProjectField("name", e.target.value)}
        style={{
          width: 300,
          fontSize: 12,
          border: "none",
          background: "transparent",
          color: "#000",
          padding: 0,
          fontFamily: "inherit",
          resize: "none"
        }}
      />
    </div>

    {/* FOOTER RIGHT - LIGHTING DESIGN SERVICE PROPOSAL */}
    <div style={{ 
      position: "absolute", 
      bottom: 30, 
      right: 40, 
      textAlign: "right",
      color: "#000",
      fontSize: 12,
      fontFamily: "Arial, sans-serif"
    }}>
      Lighting Design Service Proposal
    </div>
  </>
)}
{/* PAGE 27 – NIVEDITA SEHRAWAT PAGE */}
{pg.type === "nivedita-page" && (
  <>
    {/* TOP-LEFT LOGO */}
    <img
      src="/dmlogo.png"
      alt="DM Logo"
      style={{
        width: 140,
        position: "absolute",
        top: 20,
        left: 20
      }}
    />

    {/* TOP-RIGHT DATE + DOCUMENT NUMBER */}
    <div
      style={{
        position: "absolute",
        top: 20,
        right: 40,
        textAlign: "right",
        color: "#000",
        fontSize: 12,
        fontFamily: "Arial, sans-serif",
        lineHeight: 1.2
      }}
    >
      {/* Date */}
      {currentProject?.date && (
        <div style={{ fontWeight: 700, fontSize: 12 }}>
        </div>
      )}
      
      {/* Document Number */}
      {currentProject?.documentNumber && (
        <div style={{ 
          fontSize: 12, 
          fontWeight: 700, 
          textTransform: "uppercase",
          marginTop: 2
        }}>
        </div>
      )}
    </div>

    {/* MAIN CONTENT AREA */}
    <div style={{ 
      marginTop: 100,
      minHeight: "750px",
      color: "#000",
      fontFamily: "Arial, sans-serif"
    }}>
      {/* NAME & DESIGNATION */}
      <div style={{ marginBottom: 10 }}>
        <textarea
          value={pg.name || "Nivedita Sehrawat"}
          onChange={(e) => updatePage(index, { ...pg, name: e.target.value })}
          style={{
            width: "100%",
            fontSize: 22,
            fontWeight: "bold",
            border: "none",
            background: "transparent",
            color: "#000",
            marginBottom: 2,
            padding: 0,
            lineHeight: 1.2,
            fontFamily: "inherit"
          }}
        />
        <textarea
          value={pg.designation || "Partner & Creative Director"}
          onChange={(e) => updatePage(index, { ...pg, designation: e.target.value })}
          style={{
            width: "100%",
            fontSize: 16,
            fontWeight: "600",
            border: "none",
            background: "transparent",
            color: "#000",
            padding: 0,
            lineHeight: 1.2,
            fontFamily: "inherit"
          }}
        />
      </div>

      {/* TWO-COLUMN LAYOUT */}
      <div style={{ 
        display: "flex", 
        gap: 25,
        width: "100%"
      }}>
        {/* LEFT COLUMN - MAIN DETAILS (70%) */}
        <div style={{ 
          width: "70%",
          fontSize: 11,
          lineHeight: 1.2
        }}>
          {/* BASIC INFO */}
          <div style={{ marginBottom: 8 }}>
            <div style={{ display: "flex", marginBottom: 1 }}>
              <div style={{ width: "85px", fontWeight: "bold", flexShrink: 0 }}>Date of Birth:</div>
              <textarea
                value={pg.dateOfBirth || "15/06/1983"}
                onChange={(e) => updatePage(index, { ...pg, dateOfBirth: e.target.value })}
                style={{
                  width: "calc(100% - 85px)",
                  border: "none",
                  background: "transparent",
                  color: "#000",
                  padding: 0,
                  fontSize: 11,
                  margin: 0,
                  lineHeight: 1.2,
                  fontFamily: "inherit"
                }}
              />
            </div>
            <div style={{ display: "flex", marginBottom: 1 }}>
              <div style={{ width: "85px", fontWeight: "bold", flexShrink: 0 }}>Nationality:</div>
              <textarea
                value={pg.nationality || "Indian"}
                onChange={(e) => updatePage(index, { ...pg, nationality: e.target.value })}
                style={{
                  width: "calc(100% - 85px)",
                  border: "none",
                  background: "transparent",
                  color: "#000",
                  padding: 0,
                  fontSize: 11,
                  margin: 0,
                  lineHeight: 1.2,
                  fontFamily: "inherit"
                }}
              />
            </div>
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "8px 0 8px 0",
            width: "100%" 
          }} />

          {/* EDUCATION */}
          <div style={{ marginBottom: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 1 }}>Education:</div>
            <textarea
              value={pg.education || "School of Planning and Architecture, Bachelor of Architecture, 2006\nIndian Institute of Technology, Delhi, 2021\nMaster's in Business Administration (Exec)"}
              onChange={(e) => updatePage(index, { ...pg, education: e.target.value })}
              style={{
                width: "100%",
                minHeight: 40,
                border: "none",
                background: "transparent",
                color: "#000",
                padding: 0,
                fontSize: 11,
                margin: 0,
                lineHeight: 1.2,
                whiteSpace: "pre-wrap",
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "8px 0 8px 0",
            width: "100%" 
          }} />

          {/* MEMBERSHIPS */}
          <div style={{ marginBottom: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 1 }}>Membership of Professional Associations:</div>
            <textarea
              value={pg.memberships || "Council of Architecture, India\nRegional Co-Ordinated for India (2021 – 2023)\nInternational Association of Lighting Designers (IALD), USA\nAssociate Member, Lighting Designers' Association of India (LIDAI)\nMember, Indian Institute of Interior Designers, Delhi Chapter"}
              onChange={(e) => updatePage(index, { ...pg, memberships: e.target.value })}
              style={{
                width: "100%",
                minHeight: 60,
                border: "none",
                background: "transparent",
                color: "#000",
                padding: 0,
                fontSize: 11,
                margin: 0,
                lineHeight: 1.2,
                whiteSpace: "pre-wrap",
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "8px 0 8px 0",
            width: "100%" 
          }} />

          {/* EMPLOYMENT RECORD */}
          <div style={{ marginTop: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Employment Record:</div>
            <textarea
              value={pg.employment || `2013 – Present: Design Matrix, New Delhi, Mumbai, Bengaluru, Sydney – Partner & Creative Director
2015 – Present: Design Objects, New Delhi – Founding Partner
2014 – Present: Beepoke, New Delhi – Founding Partner
2008 – 2013: Design Matrix, New Delhi – Lighting Designer
2007 – 2008: Kaarn, New Delhi – Associate Architect`}
              onChange={(e) => updatePage(index, { ...pg, employment: e.target.value })}
              style={{
                width: "100%",
                minHeight: 90,
                border: "none",
                background: "transparent",
                color: "#000",
                whiteSpace: "pre-wrap",
                lineHeight: 1.2,
                padding: 0,
                fontSize: 10.5,
                margin: 0,
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "8px 0 8px 0",
            width: "100%" 
          }} />

          {/* CURRENT ASSIGNED TASKS */}
          <div style={{ marginTop: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Current Assigned Tasks:</div>
            <textarea
              value={pg.currentTasks || `Previous Assigned Tasks  
2013 – Present; Design Matrix, Partner & Creative Director`}
              onChange={(e) => updatePage(index, { ...pg, currentTasks: e.target.value })}
              style={{
                width: "100%",
                minHeight: 30,
                border: "none",
                background: "transparent",
                color: "#000",
                whiteSpace: "pre-wrap",
                lineHeight: 1.2,
                padding: 0,
                fontSize: 10.5,
                margin: 0,
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "8px 0 8px 0",
            width: "100%" 
          }} />

          {/* TRUMP TOWERS */}
          <div style={{ marginTop: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Trump Towers, Gurugram & Kolkata:</div>
            <textarea
              value={pg.trumpTowersTask || `Trump Towers, Gurugram & Kolkata
Nivedita is fore fronting the design of the façade, interior and landscape lighting for the luxury branded residences. Lighting has been conceived as integral to the façade Design Matrix cameo on board in 2017, and it is closely involved in the design vs value proposition of the development as construction of shell is on-going at site`}
              onChange={(e) => updatePage(index, { ...pg, trumpTowersTask: e.target.value })}
              style={{
                width: "100%",
                minHeight: 70,
                border: "none",
                background: "transparent",
                color: "#000",
                whiteSpace: "pre-wrap",
                lineHeight: 1.2,
                padding: 0,
                fontSize: 10.5,
                margin: 0,
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "8px 0 8px 0",
            width: "100%" 
          }} />

          {/* SWAMINARAYAN TEMPLE */}
          <div style={{ marginTop: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Stree Cutch Swaminarayan Temple, Nairobi:</div>
            <textarea
              value={pg.templeTask || `Stree Cutch Swaminarayan Temple, Nairobi,
One of the first temples for the sect in the African continent, the façade lighting is designed to transform from a subtle, elegant enhancement of the fire detailing and craftsman up in stone to more celebratory expression of devotion and religious fervor.`}
              onChange={(e) => updatePage(index, { ...pg, templeTask: e.target.value })}
              style={{
                width: "100%",
                minHeight: 60,
                border: "none",
                background: "transparent",
                color: "#000",
                whiteSpace: "pre-wrap",
                lineHeight: 1.2,
                padding: 0,
                fontSize: 10.5,
                margin: 0,
                fontFamily: "inherit"
              }}
            />
          </div>
        </div>

        {/* RIGHT COLUMN - IMAGE AND ADJACENT TEXT (30%) */}
        <div style={{ 
          width: "30%",
          display: "flex",
          flexDirection: "column",
          fontSize: 11,
          lineHeight: 1.2
        }}>
          {/* IMAGE */}
          <div style={{
            width: "100%",
            border: "1px solid #ccc",
            padding: 6,
            borderRadius: 3,
            background: "#fff",
            marginBottom: 15
          }}>
            <img
              src={pg.profileImage || "/nivedita.png"}
              alt="Nivedita Sehrawat"
              style={{
                width: "100%",
                height: "auto",
                display: "block"
              }}
            />
          </div>

          {/* COUNTRIES OF WORK EXPERIENCE */}
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Countries of Work Experience:</div>
            <textarea
              value={pg.countries || "India, Kenya, Zambia, Congo, Bahrain, United Arab Emirates."}
              onChange={(e) => updatePage(index, { ...pg, countries: e.target.value })}
              style={{
                width: "100%",
                minHeight: 35,
                border: "none",
                background: "transparent",
                color: "#000",
                padding: 0,
                fontSize: 11,
                margin: 0,
                lineHeight: 1.2,
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* LANGUAGES */}
          <div style={{ marginBottom: 15 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Languages:</div>
            <textarea
              value={pg.languages || "English: Fluent; Hindi: Fluent"}
              onChange={(e) => updatePage(index, { ...pg, languages: e.target.value })}
              style={{
                width: "100%",
                minHeight: 25,
                border: "none",
                background: "transparent",
                color: "#000",
                padding: 0,
                fontSize: 11,
                margin: 0,
                lineHeight: 1.2,
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "42px 0 10px 0",
            width: "100%" 
          }} />

          {/* HOTEL IBIS */}
          <div style={{ marginTop: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Hotel Ibis, Pune, Jaipur, Nasik, New Delhi, Chennai, Mumbai, Hyderabad, Bengaluru:</div>
            <textarea
              value={pg.hotelIbisTask || `Hotel Ibis, Pune, Jaipur, Nasik, New Delhi, Chennai, Mumbai, Hyderabad, Bengaluru
He this chain of hotels in India feature dynamic and vibrant interiors wherein lighting plays an important role increasing a young, energetic ambience and the overall guest experience. With minimal landscape opportunities afforded an opportunity to be uniquely memorable to every property and every city.`}
              onChange={(e) => updatePage(index, { ...pg, hotelIbisTask: e.target.value })}
              style={{
                width: "100%",
                minHeight: 100,
                border: "none",
                background: "transparent",
                color: "#000",
                whiteSpace: "pre-wrap",
                lineHeight: 1.2,
                padding: 0,
                fontSize: 10.5,
                margin: 0,
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "8px 0 8px 0",
            width: "100%" 
          }} />

          {/* THE BROOK */}
          <div style={{ marginTop: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>the brook, Bengaluru:</div>
            <textarea
              value={pg.brookTask || `the brook, Bengaluru
Inspired by Lord Alfred Temyson's poem by the same name, "brook" is a custom-designed, dynamic installation. Floating above the dining space of a large corporate headquarters it makes for an arresting view from the façade and an engaging experience when indoor. The installation is composed of nearly 800 light fixtures, weighing 17 tons, spread over 1500 sq. ft., suspended mid-air at 17" above floor. From creating structural integrity, to the inter-wearving of building services: from logistic planning, to the coming together of architectural thought, training, intent, product design, structural engineering & electrical trades, "the brook" represents life & an ecosystem in itself`}
              onChange={(e) => updatePage(index, { ...pg, brookTask: e.target.value })}
              style={{
                width: "100%",
                minHeight: 150,
                border: "none",
                background: "transparent",
                color: "#000",
                whiteSpace: "pre-wrap",
                lineHeight: 1.2,
                padding: 0,
                fontSize: 10.5,
                margin: 0,
                fontFamily: "inherit"
              }}
            />
          </div>
        </div>
      </div>
    </div>

    {/* FOOTER LEFT - PROJECT NAME */}
    <div style={{ 
      position: "absolute", 
      bottom: 30, 
      left: 40, 
      color: "#000",
      fontSize: 12,
      fontFamily: "Arial, sans-serif"
    }}>
      <textarea
        value={currentProject?.name || ""}
        onChange={(e) => updateProjectField("name", e.target.value)}
        style={{
          width: 300,
          fontSize: 12,
          border: "none",
          background: "transparent",
          color: "#000",
          padding: 0,
          fontFamily: "inherit"
        }}
      />
    </div>

    {/* FOOTER RIGHT - LIGHTING DESIGN SERVICE PROPOSAL */}
    <div style={{ 
      position: "absolute", 
      bottom: 30, 
      right: 40, 
      textAlign: "right",
      color: "#000",
      fontSize: 12,
      fontFamily: "Arial, sans-serif"
    }}>
      Lighting Design Service Proposal
    </div>
  </>
)}
{/* PAGE 28 – NIVEDITA SEHRAWAT PAGE 2 */}
{pg.type === "nivedita-page-2" && (
  <>
    {/* TOP-LEFT LOGO */}
    <img
      src="/dmlogo.png"
      alt="DM Logo"
      style={{
        width: 140,
        position: "absolute",
        top: 20,
        left: 20
      }}
    />

    {/* TOP-RIGHT DATE + DOCUMENT NUMBER */}
    <div
      style={{
        position: "absolute",
        top: 20,
        right: 40,
        textAlign: "right",
        color: "#000",
        fontSize: 12,
        fontFamily: "Arial, sans-serif",
        lineHeight: 1.2
      }}
    >
      {/* Date */}
      {currentProject?.date && (
        <div style={{ fontWeight: 700, fontSize: 12 }}>
        </div>
      )}
      
      {/* Document Number */}
      {currentProject?.documentNumber && (
        <div style={{ 
          fontSize: 12, 
          fontWeight: 700, 
          textTransform: "uppercase",
          marginTop: 2
        }}>
        </div>
      )}
    </div>

    {/* MAIN CONTENT AREA */}
    <div style={{ 
      marginTop: 80,
      minHeight: "850px",
      color: "#000",
      fontFamily: "Arial, sans-serif",
      fontSize: 12,
      lineHeight: 1.4
    }}>
      {/* HERITAGE TRANSPORT MUSEUM */}
      <div style={{ marginBottom: 20 }}>
        <textarea
          value={pg.sections?.heritageMuseum?.title || "The Heritage Transport Museum, Bilaspur"}
          onChange={(e) => {
            const newSections = { ...pg.sections };
            newSections.heritageMuseum = {
              ...newSections.heritageMuseum,
              title: e.target.value
            };
            updatePage(index, { ...pg, sections: newSections });
          }}
          style={{
            width: "100%",
            fontSize: 13,
            fontWeight: "bold",
            border: "none",
            background: "transparent",
            color: "#000",
            padding: 0,
            marginBottom: 8,
            fontFamily: "inherit"
          }}
        />
        <textarea
          value={pg.sections?.heritageMuseum?.content || "The lighting design for the museum takes a inspiration from what is increasingly becoming an effective and widely accepted management technique the world over – Jugaad innovation. The lighting does what needs to be done with a complete disregard to what is conventionally applied in this type of situation. The design of the light fixture developed for the project, using locally and readily available material and skill, makes no fuss and has no pretensions. Yet it conceals contemporary lighting technology which replaces the energy inefficient, short-life tungsten halogen lamp and reduces operational and maintenance costs for the museum. The so called Jugaad automotive is one of the highlights and symbolises the best of fungi engineering in India when considering the evolution of local, particularly rural, means of transportation in India. Nivedita spearheaded the conceptualization of design of both the space and the product deployed across the three floors."}
          onChange={(e) => {
            const newSections = { ...pg.sections };
            newSections.heritageMuseum = {
              ...newSections.heritageMuseum,
              content: e.target.value
            };
            updatePage(index, { ...pg, sections: newSections });
          }}
          style={{
            width: "100%",
            height: "150px",
            border: "none",
            background: "transparent",
            color: "#000",
            padding: 0,
            fontSize: 11,
            lineHeight: 1.4,
            fontFamily: "inherit",
            resize: "vertical",
            whiteSpace: "pre-wrap"
          }}
        />
      </div>

      {/* JANARR HOTEL */}
      <div style={{ marginBottom: 20 }}>
        <textarea
          value={pg.sections?.janarrHotel?.title || "Janarr, Le Meridien, New Delhi"}
          onChange={(e) => {
            const newSections = { ...pg.sections };
            newSections.janarrHotel = {
              ...newSections.janarrHotel,
              title: e.target.value
            };
            updatePage(index, { ...pg, sections: newSections });
          }}
          style={{
            width: "100%",
            fontSize: 13,
            fontWeight: "bold",
            border: "none",
            background: "transparent",
            color: "#000",
            padding: 0,
            marginBottom: 8,
            fontFamily: "inherit"
          }}
        />
        <textarea
          value={pg.sections?.janarrHotel?.content || "Conceived to draw focus towards the bar-entrance in a busy hotel atrium, this light-air installation drew on the idea of infinity and multiplicity. Nivedita conceived and directed the design, engineering and prototyping of this instal and directed the team in the production, installation and commissioning. It features a transparent semi-circular honeycombed structure created out of stacking 300 mirrors, acrylic cubes with programmed lights placed against the existing black glass façade of the atrium, the semicircular form reflects in the mirror and completes the entire circle, keeping true to its name. The negative of a doorway lintel was carved out of the structure, creating a sense of architectural wonder."}
          onChange={(e) => {
            const newSections = { ...pg.sections };
            newSections.janarrHotel = {
              ...newSections.janarrHotel,
              content: e.target.value
            };
            updatePage(index, { ...pg, sections: newSections });
          }}
          style={{
            width: "100%",
            height: "120px",
            border: "none",
            background: "transparent",
            color: "#000",
            padding: 0,
            fontSize: 11,
            lineHeight: 1.4,
            fontFamily: "inherit",
            resize: "vertical",
            whiteSpace: "pre-wrap"
          }}
        />
      </div>

      {/* SEPARATOR LINE */}
      <div style={{ 
        height: "1px", 
        background: "#000", 
        margin: "20px 0",
        width: "100%" 
      }} />

      {/* TWO COLUMN LAYOUT - AWARDS LEFT, PUBLICATIONS RIGHT */}
      <div style={{ 
        display: "flex", 
        gap: 40,
        width: "100%",
        marginTop: 20
      }}>
        {/* LEFT COLUMN - AWARDS */}
        <div style={{ width: "50%" }}>
          <div style={{ 
            fontWeight: "bold", 
            fontSize: 13, 
            marginBottom: 15,
            textDecoration: "underline"
          }}>
            Awards Received:
          </div>
          {pg.sections?.awards?.map((award, idx) => (
            <div key={idx} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "flex-start" }}>
                <div style={{ 
                  width: 15, 
                  flexShrink: 0,
                  fontSize: 12,
                  fontWeight: "bold",
                  paddingTop: 3
                }}>
                  •
                </div>
                <div style={{ flex: 1 }}>
                  <textarea
                    value={award}
                    onChange={(e) => {
                      const newSections = { ...pg.sections };
                      newSections.awards[idx] = e.target.value;
                      updatePage(index, { ...pg, sections: newSections });
                    }}
                    style={{
                      width: "100%",
                      height: "45px",
                      border: "none",
                      background: "transparent",
                      color: "#000",
                      padding: 0,
                      fontSize: 11,
                      lineHeight: 1.4,
                      fontFamily: "inherit",
                      resize: "vertical"
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT COLUMN - PUBLICATIONS */}
        <div style={{ width: "50%" }}>
          <div style={{ 
            fontWeight: "bold", 
            fontSize: 13, 
            marginBottom: 15,
            textDecoration: "underline"
          }}>
            Publications:
          </div>
          {pg.sections?.publications?.map((pub, idx) => (
            <div key={idx} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "flex-start" }}>
                <div style={{ 
                  width: 15, 
                  flexShrink: 0,
                  fontSize: 12,
                  fontWeight: "bold",
                  paddingTop: 3
                }}>
                  •
                </div>
                <div style={{ flex: 1 }}>
                  <textarea
                    value={pub}
                    onChange={(e) => {
                      const newSections = { ...pg.sections };
                      newSections.publications[idx] = e.target.value;
                      updatePage(index, { ...pg, sections: newSections });
                    }}
                    style={{
                      width: "100%",
                      height: "35px",
                      border: "none",
                      background: "transparent",
                      color: "#000",
                      padding: 0,
                      fontSize: 11,
                      lineHeight: 1.4,
                      fontFamily: "inherit",
                      resize: "vertical"
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* FOOTER LEFT - PROJECT NAME */}
    <div style={{ 
      position: "absolute", 
      bottom: 30, 
      left: 40, 
      color: "#000",
      fontSize: 12,
      fontFamily: "Arial, sans-serif"
    }}>
      <textarea
        value={currentProject?.name || ""}
        onChange={(e) => updateProjectField("name", e.target.value)}
        style={{
          width: 300,
          fontSize: 12,
          border: "none",
          background: "transparent",
          color: "#000",
          padding: 0,
          fontFamily: "inherit",
          resize: "none",
          height: "30px"
        }}
      />
    </div>

    {/* FOOTER RIGHT - LIGHTING DESIGN SERVICE PROPOSAL */}
    <div style={{ 
      position: "absolute", 
      bottom: 30, 
      right: 40, 
      textAlign: "right",
      color: "#000",
      fontSize: 12,
      fontFamily: "Arial, sans-serif"
    }}>
      Lighting Design Service Proposal
    </div>
  </>
)}
 {/* PAGE 29 – ANDRE PAUL TAMMES PROFILE PAGE */}
{pg.type === "paul-page" && (
  <>
    {/* TOP-LEFT LOGO */}
    <img
      src="/dmlogo.png"
      alt="DM Logo"
      style={{
        width: 140,
        position: "absolute",
        top: 20,
        left: 20
      }}
    />

    {/* TOP-RIGHT DATE + DOCUMENT NUMBER */}
    <div
      style={{
        position: "absolute",
        top: 20,
        right: 40,
        textAlign: "right",
        color: "#000",
        fontSize: 12,
        fontFamily: "Arial, sans-serif",
        lineHeight: 1.2
      }}
    >
      {/* Date */}
      {currentProject?.date && (
        <div style={{ fontWeight: 700, fontSize: 12 }}>
        </div>
      )}
      
      {/* Document Number */}
      {currentProject?.documentNumber && (
        <div style={{ 
          fontSize: 12, 
          fontWeight: 700, 
          textTransform: "uppercase",
          marginTop: 2
        }}>
        </div>
      )}
    </div>

    {/* MAIN CONTENT AREA */}
    <div style={{ 
      marginTop: 100,
      minHeight: "750px",
      color: "#000",
      fontFamily: "Arial, sans-serif"
    }}>
      {/* NAME & DESIGNATION */}
      <div style={{ marginBottom: 10 }}>
        <textarea
          value={pg.name || "Andre Paul Tammes"}
          onChange={(e) => updatePage(index, { ...pg, name: e.target.value })}
          style={{
            width: "100%",
            fontSize: 22,
            fontWeight: "bold",
            border: "none",
            background: "transparent",
            color: "#000",
            marginBottom: 2,
            padding: 0,
            lineHeight: 1.2,
            fontFamily: "inherit"
          }}
        />
        <textarea
          value={pg.designation || "Development Director"}
          onChange={(e) => updatePage(index, { ...pg, designation: e.target.value })}
          style={{
            width: "100%",
            fontSize: 16,
            fontWeight: "600",
            border: "none",
            background: "transparent",
            color: "#000",
            padding: 0,
            lineHeight: 1.2,
            fontFamily: "inherit"
          }}
        />
      </div>

      {/* TWO-COLUMN LAYOUT */}
      <div style={{ 
        display: "flex", 
        gap: 25,
        width: "100%"
      }}>
        {/* LEFT COLUMN - MAIN DETAILS (70%) */}
        <div style={{ 
          width: "70%",
          fontSize: 11,
          lineHeight: 1.2
        }}>
          {/* BASIC INFO */}
          <div style={{ marginBottom: 8 }}>
            <div style={{ display: "flex", marginBottom: 1 }}>
              <div style={{ width: "85px", fontWeight: "bold", flexShrink: 0 }}>Date of Birth:</div>
              <textarea
                value={pg.dateOfBirth || "6/12/1943"}
                onChange={(e) => updatePage(index, { ...pg, dateOfBirth: e.target.value })}
                style={{
                  width: "calc(100% - 85px)",
                  border: "none",
                  background: "transparent",
                  color: "#000",
                  padding: 0,
                  fontSize: 11,
                  margin: 0,
                  lineHeight: 1.2,
                  fontFamily: "inherit"
                }}
              />
            </div>
            <div style={{ display: "flex", marginBottom: 1 }}>
              <div style={{ width: "85px", fontWeight: "bold", flexShrink: 0 }}>Nationality:</div>
              <textarea
                value={pg.nationality || "Australian"}
                onChange={(e) => updatePage(index, { ...pg, nationality: e.target.value })}
                style={{
                  width: "calc(100% - 85px)",
                  border: "none",
                  background: "transparent",
                  color: "#000",
                  padding: 0,
                  fontSize: 11,
                  margin: 0,
                  lineHeight: 1.2,
                  fontFamily: "inherit"
                }}
              />
            </div>
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "8px 0 8px 0",
            width: "100%" 
          }} />

          {/* MEMBERSHIPS */}
          <div style={{ marginBottom: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 1 }}>Membership of Professional Associations:</div>
            <textarea
              value={pg.memberships || "International Association of Lighting Designers (IALD) President 2002-2009, Corporate Memoirs, Past Voice President & Member and author, Commission Internationale de l'Eclairage (CIE) Technical Committee 5.21 responsible for clarifying 'A Guide to Urban Lighting Master Planning Vice President, Commission' in accordance with the 'Eclairage (CIE) Australia National Committee 2014–2015 Member of steering group responsible for founding the Lighting Centre of Excellence in Australian Society of Light & Lighting (UK); member Society of Theatre Consultants (UK); member"}
              onChange={(e) => updatePage(index, { ...pg, memberships: e.target.value })}
              style={{
                width: "100%",
                minHeight: 100,
                border: "none",
                background: "transparent",
                color: "#000",
                padding: 0,
                fontSize: 11,
                margin: 0,
                lineHeight: 1.2,
                whiteSpace: "pre-wrap",
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "1px 0 1px 0",
            width: "100%" 
          }} />

          {/* EMPLOYMENT RECORD */}
          <div style={{ marginTop: 1 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Employment Record:</div>
            <textarea
              value={pg.employment || `2014 – Present: Delegated by: Melbourne
2015 – 2016: Independent Manager – Lighting Editor
1998 – 2014: University of Sydney – Occasional Lighting Teacher
1984 – 2000: Battist School of the Bull Environment, University College London – Visiting Professor, Lighting
1984: Founded Lighting Design Partnerships
1984 – 2012: Managing and Founding Director in UK, Australia and Singapore
1971 – 1986: Northern Light – A Major Entertainment and Arts Industry Services Company, Edinburgh, Scotland – Founder and Managing Director
1970 – 1984: Advising on Design and Specification of Technical Installations for New and Refurbished Theatre Projects – Theatre Consultants
1985 – 1982: Royal Lyceum Theatre Company, Edinburgh, Scotland – Resident Production Lighting Designer`}
              onChange={(e) => updatePage(index, { ...pg, employment: e.target.value })}
              style={{
                width: "100%",
                minHeight: 180,
                border: "none",
                background: "transparent",
                color: "#000",
                whiteSpace: "pre-wrap",
                lineHeight: 1.2,
                padding: 0,
                fontSize: 10.5,
                margin: 0,
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "1px 0 1px 0",
            width: "100%" 
          }} />

          {/* URBAN LIGHTING PLANNING PROJECTS */}
          <div style={{ marginTop: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2, fontSize: 12 }}>Urban lighting planning</div>
            {pg.urbanProjects?.map((project, idx) => (
              <div key={idx} style={{ display: "flex",  marginBottom: 1 }}>
                <div style={{ 
                  width: 15, 
                  flexShrink: 0,
                  fontSize: 12,
                  fontWeight: "bold",
                  paddingTop: 3
                }}>
                  
                </div>
                <div style={{ flex: 1 }}>
                  <textarea
                    value={project}
                    onChange={(e) => {
                      const updatedProjects = [...pg.urbanProjects];
                      updatedProjects[idx] = e.target.value;
                      updatePage(index, { ...pg, urbanProjects: updatedProjects });
                    }}
                    style={{
                      width: "100%",
                      border: "none",
                      background: "transparent",
                      color: "#000",
                      padding: 0,
                      fontSize: 15,
                      margin: 0,
                      lineHeight: 1.2,
                      fontFamily: "inherit"
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN - IMAGE AND ADJACENT TEXT (30%) */}
        <div style={{ 
          width: "30%",
          display: "flex",
          flexDirection: "column",
          fontSize: 11,
          lineHeight: 1.2
        }}>
          {/* IMAGE */}
          <div style={{
            width: "100%",
            border: "1px solid #ccc",
            padding: 6,
            borderRadius: 3,
            background: "#fff",
            marginBottom: 15
          }}>
            <img
              src={pg.profileImage || "/paul.png"}
              alt="Andre Paul Tammes"
              style={{
                width: "100%",
                height: "auto",
                display: "block"
              }}
            />
          </div>

          {/* COUNTRIES OF WORK EXPERIENCE */}
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Countries of Work Experience:</div>
            <textarea
              value={pg.countries || "Dubai, United Kingdom, Australia, Malaysia, South Korea, Dubai, New Zealand, Taiwan"}
              onChange={(e) => updatePage(index, { ...pg, countries: e.target.value })}
              style={{
                width: "100%",
                minHeight: 60,
                border: "none",
                background: "transparent",
                color: "#000",
                padding: 0,
                fontSize: 11,
                margin: 0,
                lineHeight: 1.2,
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* LANGUAGES */}
          <div style={{ marginBottom: 15 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Languages:</div>
            <textarea
              value={pg.languages || "English: Fluent"}
              onChange={(e) => updatePage(index, { ...pg, languages: e.target.value })}
              style={{
                width: "100%",
                minHeight: 25,
                border: "none",
                background: "transparent",
                color: "#000",
                padding: 0,
                fontSize: 11,
                margin: 0,
                lineHeight: 1.2,
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "8px 0 8px 0",
            width: "100%" 
          }} />

          {/* ARTS PROJECTS */}
          <div style={{ marginTop: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2, fontSize: 12 }}>Arts</div>
            {pg.artsProjects?.map((project, idx) => (
              <div key={idx} style={{ display: "flex", alignItems: "flex-start", marginBottom: 1 }}>
                <div style={{ 
                  width: 15, 
                  flexShrink: 0,
                  fontSize: 12,
                  fontWeight: "bold",
                  paddingTop: 3
                }}>
                  •
                </div>
                <div style={{ flex: 1 }}>
                  <textarea
                    value={project}
                    onChange={(e) => {
                      const updatedProjects = [...pg.artsProjects];
                      updatedProjects[idx] = e.target.value;
                      updatePage(index, { ...pg, artsProjects: updatedProjects });
                    }}
                    style={{
                      width: "100%",
                      border: "none",
                      background: "transparent",
                      color: "#000",
                      padding: 0,
                      fontSize: 10.5,
                      margin: 0,
                      lineHeight: 1.2,
                      fontFamily: "inherit"
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* FOOTER LEFT - PROJECT NAME */}
    <div style={{ 
      position: "absolute", 
      bottom: 30, 
      left: 40, 
      color: "#000",
      fontSize: 12,
      fontFamily: "Arial, sans-serif"
    }}>
      <textarea
        value={currentProject?.name || ""}
        onChange={(e) => updateProjectField("name", e.target.value)}
        style={{
          width: 300,
          fontSize: 12,
          border: "none",
          background: "transparent",
          color: "#000",
          padding: 0,
          fontFamily: "inherit"
        }}
      />
    </div>

    {/* FOOTER RIGHT - LIGHTING DESIGN SERVICE PROPOSAL */}
    <div style={{ 
      position: "absolute", 
      bottom: 30, 
      right: 40, 
      textAlign: "right",
      color: "#000",
      fontSize: 12,
      fontFamily: "Arial, sans-serif"
    }}>
      Lighting Design Service Proposal
    </div>
  </>
)}
{pg.type === "page-30" && (
  <>
    {/* TOP-LEFT LOGO */}
    <img
      src="/dmlogo.png"
      alt="DM Logo"
      style={{
        width: 140,
        position: "absolute",
        top: 20,
        left: 20
      }}
    />

    {/* TOP-RIGHT DATE + DOCUMENT NUMBER */}
    <div
      style={{
        position: "absolute",
        top: 20,
        right: 40,
        textAlign: "right",
        color: "#000",
        fontSize: 12,
        fontFamily: "Arial, sans-serif",
        lineHeight: 1.2
      }}
    >
      {/* Date */}
      {currentProject?.date && (
        <div style={{ fontWeight: 700, fontSize: 12, color: "#000" }}>
        </div>
      )}
      
      {/* Document Number */}
      {currentProject?.documentNumber && (
        <div style={{ 
          fontSize: 12, 
          fontWeight: 700, 
          textTransform: "uppercase",
          marginTop: 2,
          color: "#000"
        }}>
        </div>
      )}
    </div>

    {/* MAIN CONTENT AREA - TWO COLUMNS */}
    <div style={{ 
      marginTop: 100,
      minHeight: "650px",
      color: "#000",
      fontFamily: "Arial, sans-serif",
      fontSize: 12,
      lineHeight: 1.4,
      background: "#fff",
      display: "flex",
      gap: "40px"
    }}>
      {/* LEFT COLUMN */}
      <div style={{ 
        width: "48%"
      }}>
        <textarea
          value={pg.leftContent}
          onChange={(e) => updatePage(index, { ...pg, leftContent: e.target.value })}
          style={{
            width: "100%",
            height: "650px",
            border: "none",
            background: "transparent",
            color: "#000",
            padding: 0,
            fontSize: 12,
            lineHeight: 1.4,
            fontFamily: "inherit",
            resize: "vertical",
            whiteSpace: "pre-wrap"
          }}
        />
      </div>

      {/* RIGHT COLUMN */}
      <div style={{ 
        width: "48%"
      }}>
        <textarea
          value={pg.rightContent}
          onChange={(e) => updatePage(index, { ...pg, rightContent: e.target.value })}
          style={{
            width: "100%",
            height: "650px",
            border: "none",
            background: "transparent",
            color: "#000",
            padding: 0,
            fontSize: 12,
            lineHeight: 1.4,
            fontFamily: "inherit",
            resize: "vertical",
            whiteSpace: "pre-wrap"
          }}
        />
      </div>
    </div>

    {/* FOOTER NOTES AREA - BELOW THE TWO COLUMNS */}
    <div style={{
      position: "absolute",
      bottom: 200,
      left: 40,
      right: 40,
      color: "#000",
      fontSize: 11,
      fontFamily: "Arial, sans-serif",
      lineHeight: 1.4,
      borderTop: "1px solid #ccc",
      paddingTop: "10px",
      marginTop: "20px"
    }}>
      <textarea
        value={pg.footerNotes || ""}
        onChange={(e) => updatePage(index, { ...pg, footerNotes: e.target.value })}
        style={{
          width: "100%",
          height: "60px",
          border: "none",
          background: "transparent",
          color: "#000",
          padding: 0,
          fontSize: 11,
          lineHeight: 1.4,
          fontFamily: "inherit",
          resize: "vertical",
          whiteSpace: "pre-wrap"
        }}
      />
    </div>

    {/* FOOTER LEFT - PROJECT NAME */}
    <div style={{ 
      position: "absolute", 
      bottom: 30, 
      left: 40, 
      color: "#000",
      fontSize: 12,
      fontFamily: "Arial, sans-serif"
    }}>
      <textarea
        value={currentProject?.name || ""}
        onChange={(e) => updateProjectField("name", e.target.value)}
        style={{
          width: 300,
          fontSize: 12,
          border: "none",
          background: "transparent",
          color: "#000",
          padding: 0,
          fontFamily: "inherit",
          resize: "none"
        }}
      />
    </div>

    {/* FOOTER RIGHT - LIGHTING DESIGN SERVICE PROPOSAL */}
    <div style={{ 
      position: "absolute", 
      bottom: 30, 
      right: 40, 
      textAlign: "right",
      color: "#000",
      fontSize: 12,
      fontFamily: "Arial, sans-serif"
    }}>
      Lighting Design Service Proposal
    </div>
  </>
)}
 {/* PAGE 31 – BHARTI CHHABRA EXECUTIVE DIRECTOR */}
{pg.type === "bharti-page" && (
  <>
    {/* TOP-LEFT LOGO */}
    <img
      src="/dmlogo.png"
      alt="DM Logo"
      style={{
        width: 140,
        position: "absolute",
        top: 20,
        left: 20
      }}
    />

    {/* TOP-RIGHT DATE + DOCUMENT NUMBER */}
    <div
      style={{
        position: "absolute",
        top: 20,
        right: 40,
        textAlign: "right",
        color: "#000",
        fontSize: 12,
        fontFamily: "Arial, sans-serif",
        lineHeight: 1.2
      }}
    >
      {/* Date */}
      {currentProject?.date && (
        <div style={{ fontWeight: 700, fontSize: 12 }}>
        </div>
      )}
      
      {/* Document Number */}
      {currentProject?.documentNumber && (
        <div style={{ 
          fontSize: 12, 
          fontWeight: 700, 
          textTransform: "uppercase",
          marginTop: 2
        }}>
        </div>
      )}
    </div>

    {/* MAIN CONTENT AREA */}
    <div style={{ 
      marginTop: 60,  /* Reduced from 100px to move content much higher */
      minHeight: "750px",
      color: "#000",
      fontFamily: "Arial, sans-serif"
    }}>
      {/* NAME & DESIGNATION */}
      <div style={{ marginBottom: 8 }}>
        <textarea
          value={pg.name || "Bharti Chhabra"}
          onChange={(e) => updatePage(index, { ...pg, name: e.target.value })}
          style={{
            width: "100%",
            fontSize: 22,
            fontWeight: "bold",
            border: "none",
            background: "transparent",
            color: "#000",
            marginBottom: 2,
            padding: 0,
            lineHeight: 1.2,
            fontFamily: "inherit"
          }}
        />
        <textarea
          value={pg.designation || "Executive Director"}
          onChange={(e) => updatePage(index, { ...pg, designation: e.target.value })}
          style={{
            width: "100%",
            fontSize: 16,
            fontWeight: "600",
            border: "none",
            background: "transparent",
            color: "#000",
            padding: 0,
            lineHeight: 1.2,
            fontFamily: "inherit"
          }}
        />
      </div>

      {/* TWO-COLUMN LAYOUT */}
      <div style={{ 
        display: "flex", 
        gap: 25,
        width: "100%"
      }}>
        {/* LEFT COLUMN - MAIN DETAILS (70%) */}
        <div style={{ 
          width: "70%",
          fontSize: 11,
          lineHeight: 1.2,
          marginTop: -10  /* Pull left column slightly upward */
        }}>
          {/* BASIC INFO */}
          <div style={{ marginBottom: 8 }}>
            <div style={{ display: "flex", marginBottom: 1 }}>
              <div style={{ width: "85px", fontWeight: "bold", flexShrink: 0 }}>Date of Birth:</div>
              <textarea
                value={pg.dateOfBirth || "15/09/1967"}
                onChange={(e) => updatePage(index, { ...pg, dateOfBirth: e.target.value })}
                style={{
                  width: "calc(100% - 85px)",
                  border: "none",
                  background: "transparent",
                  color: "#000",
                  padding: 0,
                  fontSize: 11,
                  margin: 0,
                  lineHeight: 1.2,
                  fontFamily: "inherit"
                }}
              />
            </div>
            <div style={{ display: "flex", marginBottom: 1 }}>
              <div style={{ width: "85px", fontWeight: "bold", flexShrink: 0 }}>Nationality:</div>
              <textarea
                value={pg.nationality || "Indian"}
                onChange={(e) => updatePage(index, { ...pg, nationality: e.target.value })}
                style={{
                  width: "calc(100% - 85px)",
                  border: "none",
                  background: "transparent",
                  color: "#000",
                  padding: 0,
                  fontSize: 11,
                  margin: 0,
                  lineHeight: 1.2,
                  fontFamily: "inherit"
                }}
              />
            </div>
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "8px 0 8px 0",
            width: "100%" 
          }} />

          {/* EDUCATION */}
          <div style={{ marginBottom: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 1 }}>Education:</div>
            <textarea
              value={pg.education || `Indian Institute of Technology, Roorkee, Bachelor of Architecture, 1981
Indian Institute of Management, Kolkata, 2015
Master of Business Administration (SMP)
Indian Institute of Management, Kozhukode, 2021
Advanced Operations Management and Analytics
Harvard Business School Online, 2022
Strategic Execution`}
              onChange={(e) => updatePage(index, { ...pg, education: e.target.value })}
              style={{
                width: "100%",
                minHeight: 80,
                border: "none",
                background: "transparent",
                color: "#000",
                padding: 0,
                fontSize: 11,
                margin: 0,
                lineHeight: 1.2,
                whiteSpace: "pre-wrap",
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "8px 0 8px 0",
            width: "100%" 
          }} />

          {/* MEMBERSHIPS */}
          <div style={{ marginBottom: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 1 }}>Membership of Professional Associations:</div>
            <textarea
              value={pg.memberships || `Council of Architecture, India
Affiliate of the International Association of Lighting Designers
Member – Project Management Institute PMI`}
              onChange={(e) => updatePage(index, { ...pg, memberships: e.target.value })}
              style={{
                width: "100%",
                minHeight: 40,
                border: "none",
                background: "transparent",
                color: "#000",
                padding: 0,
                fontSize: 11,
                margin: 0,
                lineHeight: 1.2,
                whiteSpace: "pre-wrap",
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "8px 0 8px 0",
            width: "100%" 
          }} />

          {/* EMPLOYMENT RECORD */}
          <div style={{ marginTop: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Employment Record:</div>
            <textarea
              value={pg.employment || `2023 - Phoenix Design Matrix, New Delhi, Bengaluru, Sydney, Dubai – Executive Director
2008 - 2022: Debate Group, Executive Director – India
2003 - 2006: Light Sound Images System Private Limited – Manager, Lighting Solutions
2000 - 2003: Module 3 Architects - Director
1997 - 2000: Thorn Lighting India - Manager
1991 - 1993: P.G. Patik & Associates, Architect`}
              onChange={(e) => updatePage(index, { ...pg, employment: e.target.value })}
              style={{
                width: "100%",
                minHeight: 120,
                border: "none",
                background: "transparent",
                color: "#000",
                whiteSpace: "pre-wrap",
                lineHeight: 1.2,
                padding: 0,
                fontSize: 10.5,
                margin: 0,
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* HORIZONTAL LINE */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "8px 0 8px 0",
            width: "100%" 
          }} />

          {/* HOSPITALITY PROJECTS */}
          <div style={{ marginTop: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Projects Associated with Hospitality:</div>
            <textarea
              value={pg.hospitalityProjects || `Ritz Carlton Hotel, Bengaluru
Oberoi Sukh Vilas, Chandigarh
Intercontinental Resorts, Chennai
Grand Hyatt, Goa
WV Marriott, New Delhi
Pullman, New Delhi
Park, Kolkata
Weston, Raitkash
Shangri-La, Bengaluru
Four Seasons, Bengaluru
Taj Vivaran, Gurgaon
Crowne Plaza, Nokia
Hole Sahara Site, Mumbai
The Triton, Gurgaon
Westin, Gurgaon
Pro Lelli- Great Eastern, Kolkata
Courtyard Marriott, Faridabad
Jaypeg Palace Hotel, Agra
Hole Sahara Site, Mumbai
Isla Hyatt, Hyderabad
Oualia Restaurant, Mumbai
Treatin, Gubu
Oberoi Udaivilas, Udaipur`}
              onChange={(e) => updatePage(index, { ...pg, hospitalityProjects: e.target.value })}
              style={{
                width: "100%",
                minHeight: 120,
                border: "none",
                background: "transparent",
                color: "#000",
                whiteSpace: "pre-wrap",
                lineHeight: 1.2,
                padding: 0,
                fontSize: 10.5,
                margin: 0,
                fontFamily: "inherit"
              }}
            />
          </div>
        </div>

        {/* RIGHT COLUMN - IMAGE AND ADJACENT TEXT (30%) */}
        <div style={{ 
          width: "30%",
          display: "flex",
          flexDirection: "column",
          fontSize: 11,
          lineHeight: 1.2,
          marginTop: -30  /* Pull entire right column upward */
        }}>
          {/* IMAGE - POSITIONED MUCH MORE UPPER */}
          <div style={{
            width: "100%",
            border: "1px solid #ccc",
            padding: 6,
            borderRadius: 3,
            background: "#fff",
            marginTop: -40,  /* Much larger negative margin to pull image higher */
            marginBottom: 8  /* Reduced bottom margin */
          }}>
            <img
              src={pg.profileImage || "/bharti.png"}
              alt="Bharti Chhabra"
              style={{
                width: "100%",
                height: "auto",
                display: "block"
              }}
            />
          </div>

          {/* COUNTRIES OF WORK EXPERIENCE - MOVED CLOSER TO IMAGE */}
          <div style={{ marginBottom: 6, marginTop: 2 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Countries of Work Experience:</div>
            <textarea
              value={pg.countries || "India"}
              onChange={(e) => updatePage(index, { ...pg, countries: e.target.value })}
              style={{
                width: "100%",
                minHeight: 25,
                border: "none",
                background: "transparent",
                color: "#000",
                padding: 0,
                fontSize: 11,
                margin: 0,
                lineHeight: 1.2,
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* LANGUAGES - MOVED CLOSER */}
          <div style={{ marginBottom: 8 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Languages:</div>
            <textarea
              value={pg.languages || "English: Fluent; Hindi: Fluent"}
              onChange={(e) => updatePage(index, { ...pg, languages: e.target.value })}
              style={{
                width: "100%",
                minHeight: 25,
                border: "none",
                background: "transparent",
                color: "#000",
                padding: 0,
                fontSize: 11,
                margin: 0,
                lineHeight: 1.2,
                fontFamily: "inherit"
              }}
            />
          </div>

          {/* HORIZONTAL LINE - ADJUSTED POSITION */}
          <div style={{ 
            height: 1, 
            background: "#000", 
            margin: "6px 0 6px 0",
            width: "100%" 
          }} />

          {/* RESIDENTIAL PROJECTS - ADJUSTED POSITION */}
          <div style={{ marginTop: 6 }}>
            <div style={{ fontWeight: "bold", marginBottom: 2 }}>Residential:</div>
            <textarea
              value={pg.residentialProjects || `Embassy Boulevard, Bengaluru
Lodha World One, Mumbai
Atmosphere IP Forum, Kolkata
Prestige White Meadows, Bengaluru
DLT Magnolias, New Delhi
DLP Cannibals, New Delhi
Conscient House, Goa
Lodha Baltimore, Mumbai
Island City Centre, Mumbai
Embassy Lake Terracos, Bengaluru
Prestige Penminkehare, Bangaluru
Grande Windsor, Mumbai
Lodha Belisterno, Mumbai
United Cities, Gurgaon
Goebel Summit, Gurgaon
Sobhu developers' private residence, Bengaluru
Karma Laketlands, Gurgaon
Embassy Grove, Bengaluru
Wallace Fortuna, Mumbai
Lodha Supremus, Mumbai
Lakesher Development, Bengaluru
Lodha Belemonop, Pune
Paramount Villas, Nokia
Adarsh Developer's private residence, Bengaluru`}
              onChange={(e) => updatePage(index, { ...pg, residentialProjects: e.target.value })}
              style={{
                width: "100%",
                minHeight: 200,
                border: "none",
                background: "transparent",
                color: "#000",
                whiteSpace: "pre-wrap",
                lineHeight: 1.2,
                padding: 0,
                fontSize: 10.5,
                margin: 0,
                fontFamily: "inherit"
              }}
            />
          </div>
        </div>
      </div>
    </div>

    {/* FOOTER LEFT - PROJECT NAME */}
    <div style={{ 
      position: "absolute", 
      bottom: 30, 
      left: 40, 
      color: "#000",
      fontSize: 12,
      fontFamily: "Arial, sans-serif"
    }}>
      <textarea
        value={currentProject?.name || ""}
        onChange={(e) => updateProjectField("name", e.target.value)}
        style={{
          width: 300,
          fontSize: 12,
          border: "none",
          background: "transparent",
          color: "#000",
          padding: 0,
          fontFamily: "inherit"
        }}
      />
    </div>

    {/* FOOTER RIGHT - LIGHTING DESIGN SERVICE PROPOSAL */}
    <div style={{ 
      position: "absolute", 
      bottom: 30, 
      right: 40, 
      textAlign: "right",
      color: "#000",
      fontSize: 12,
      fontFamily: "Arial, sans-serif"
    }}>
      Lighting Design Service Proposal
    </div>
  </>
)}
{/* PAGE 32 – Two Column Projects List Page */}
{pg.type === "page-32" && (
  <>
    {/* TOP-LEFT LOGO */}
    <img
      src="/dmlogo.png"
      alt="DM Logo"
      style={{
        width: 140,
        position: "absolute",
        top: 20,
        left: 20
      }}
    />

    {/* TOP-RIGHT DATE + DOCUMENT NUMBER */}
    <div
      style={{
        position: "absolute",
        top: 20,
        right: 40,
        textAlign: "right",
        color: "#000",
        fontSize: 12,
        fontFamily: "Arial, sans-serif",
        lineHeight: 1.2
      }}
    >
      {/* Date */}
      {currentProject?.date && (
        <div style={{ fontWeight: 700, fontSize: 12 }}>
        </div>
      )}
      
      {/* Document Number */}
      {currentProject?.documentNumber && (
        <div style={{ 
          fontSize: 12, 
          fontWeight: 700, 
          textTransform: "uppercase",
          marginTop: 2
        }}>
        </div>
      )}
    </div>

    {/* MAIN CONTENT AREA - TWO COLUMNS */}
    <div style={{ 
      marginTop: 100,
      minHeight: "750px",
      color: "#000",
      fontFamily: "Arial, sans-serif",
      fontSize: 12,
      lineHeight: 1.4,
      background: "#fff",
      display: "flex",
      gap: "40px"
    }}>
      {/* LEFT COLUMN */}
      <div style={{ 
        width: "48%"
      }}>
        <textarea
          value={pg.leftContent}
          onChange={(e) => updatePage(index, { ...pg, leftContent: e.target.value })}
          style={{
            width: "100%",
            height: "750px",
            border: "none",
            background: "transparent",
            color: "#000",
            padding: 0,
            fontSize: 12,
            lineHeight: 1.4,
            fontFamily: "inherit",
            resize: "vertical",
            whiteSpace: "pre-wrap"
          }}
        />
      </div>

      {/* RIGHT COLUMN */}
      <div style={{ 
        width: "48%"
      }}>
        <textarea
          value={pg.rightContent}
          onChange={(e) => updatePage(index, { ...pg, rightContent: e.target.value })}
          style={{
            width: "100%",
            height: "750px",
            border: "none",
            background: "transparent",
            color: "#000",
            padding: 0,
            fontSize: 12,
            lineHeight: 1.4,
            fontFamily: "inherit",
            resize: "vertical",
            whiteSpace: "pre-wrap"
          }}
        />
      </div>
    </div>

    {/* FOOTER LEFT - PROJECT NAME */}
    <div style={{ 
      position: "absolute", 
      bottom: 30, 
      left: 40, 
      color: "#000",
      fontSize: 12,
      fontFamily: "Arial, sans-serif"
    }}>
      <textarea
        value={currentProject?.name || ""}
        onChange={(e) => updateProjectField("name", e.target.value)}
        style={{
          width: 300,
          fontSize: 12,
          border: "none",
          background: "transparent",
          color: "#000",
          padding: 0,
          fontFamily: "inherit",
          resize: "none"
        }}
      />
    </div>

    {/* FOOTER RIGHT - LIGHTING DESIGN SERVICE PROPOSAL */}
    <div style={{ 
      position: "absolute", 
      bottom: 30, 
      right: 40, 
      textAlign: "right",
      color: "#000",
      fontSize: 12,
      fontFamily: "Arial, sans-serif"
    }}>
      Lighting Design Service Proposal
    </div>
  </>
)}
{pg.type === "page-33" && (
  <>
    {/* TOP-LEFT LOGO */}
    <img
      src="/dmlogo.png"
      alt="DM Logo"
      style={{
        width: 140,
        position: "absolute",
        top: 20,
        left: 20
      }}
    />

    {/* TOP-RIGHT DATE + DOCUMENT NUMBER */}
    <div
      style={{
        position: "absolute",
        top: 20,
        right: 40,
        textAlign: "right",
        color: "#000",
        fontSize: 12,
        fontFamily: "Arial, sans-serif",
        lineHeight: 1.2
      }}
    >
      {/* Date */}
      {currentProject?.date && (
        <div style={{ fontWeight: 700, fontSize: 12, marginBottom: 4 }}>
        </div>
      )}
      
      {/* Document Number */}
      {currentProject?.documentNumber && (
        <div style={{ 
          fontSize: 12, 
          fontWeight: 700, 
          textTransform: "uppercase",
          color: "#000"
        }}>
        </div>
      )}
    </div>

    {/* MAIN CONTENT AREA - Centered with proper spacing */}
    <div style={{ 
      position: "absolute",
      top: "150px",
      left: "50%",
      transform: "translateX(-50%)",
      width: "80%",
      maxWidth: "600px",
      color: "#000",
      fontFamily: "Arial, sans-serif",
      fontSize: 14,
      lineHeight: 1.8,
      background: "#fff",
      textAlign: "left"
    }}>
      {/* Editable content with special email formatting */}
      <div style={{ whiteSpace: "pre-wrap" }}>
        {(() => {
          const content = pg.content || "";
          const lines = content.split('\n');
          
          return lines.map((line, index) => {
            // Check if this is the email line
            if (line.includes('info@designmatrix.in')) {
              const parts = line.split('@');
              return (
                <div key={index} style={{ marginBottom: 16 }}>
                  <span style={{ color: "#000", fontSize: 16, fontWeight: "bold" }}>
                    {parts[0]}@
                  </span>
                  <span style={{ color: "#FF6B00", fontSize: 16, fontWeight: "bold" }}>
                    {parts[1]}
                  </span>
                </div>
              );
            }
            
            // Check if line is a location header (contains ":")
            if (line.includes(':')) {
              return (
                <div key={index} style={{ 
                  marginBottom: 8, 
                  color: "#000",
                  fontSize: 14,
                  fontWeight: "bold",
                  marginTop: 12
                }}>
                  {line}
                </div>
              );
            }
            
            // Regular line
            return (
              <div key={index} style={{ 
                marginBottom: 6, 
                color: "#000",
                fontSize: 13,
                paddingLeft: line.trim() ? "20px" : "0"
              }}>
                {line}
              </div>
            );
          });
        })()}
      </div>
    </div>

    {/* FOOTER LEFT - PROJECT NAME */}
    <div style={{ 
      position: "absolute", 
      bottom: 30, 
      left: 40, 
      color: "#000",
      fontSize: 12,
      fontFamily: "Arial, sans-serif"
    }}>
      <textarea
        value={currentProject?.name || ""}
        onChange={(e) => updateProjectField("name", e.target.value)}
        style={{
          width: 300,
          fontSize: 12,
          border: "none",
          background: "transparent",
          color: "#000",
          padding: 0,
          fontFamily: "inherit",
          resize: "none"
        }}
      />
    </div>

    {/* FOOTER RIGHT - LIGHTING DESIGN SERVICE PROPOSAL */}
    <div style={{ 
      position: "absolute", 
      bottom: 30, 
      right: 40, 
      textAlign: "right",
      color: "#000",
      fontSize: 12,
      fontFamily: "Arial, sans-serif"
    }}>
      Lighting Design Service Proposal
    </div>
  </>
)}
              {/* text page */}
              {pg.type === "text" && (
                <textarea value={pg.content} onChange={(e) => updateTextPageContent(index, e.target.value)}
                  style={{ width: "100%", minHeight: "1000px", marginTop: "120px", fontSize: 16, lineHeight: 1.6, border: "none", background: "transparent", color: "#000" }} />
              )}
            </div>
          ))} 
        </div>

        {/* RIGHT: image upload */}
        <div style={{ width: 350 }}>
          <h3>Upload Images</h3>

          {selectedImageCategory ? (
            <div onDrop={handleDrop} onDragOver={handleDragOver}
              style={{ border: "2px dashed #555", padding: 16, borderRadius: 10, background: "#fafafa", minHeight: 260 }}>
              <p>Drag, Drop or Paste Images…</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
                {categoryImages[selectedImageCategory]?.map((img) => (
                  <div key={img.id} style={{ width: 120, height: 120, border: "1px solid #ccc", borderRadius: 8, overflow: "hidden", position: "relative" }}>
                    <img src={img.url} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    <button onClick={() => removeImage(selectedImageCategory, img.id)} style={{ position: "absolute", top: 6, right: 6, background: "rgba(0,0,0,0.6)", color: "#fff", border: "none", padding: "4px", borderRadius: 4 }}>×</button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p style={{ color: "#777" }}>Select Category in WordView</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default CreateWord;
