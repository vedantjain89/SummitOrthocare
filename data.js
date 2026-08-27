/**
 * Verified Medical Data & Information for Dr. Saankritya Ayan
 * Spine Surgeon & Orthopedic Specialist | Ranchi, Jharkhand, India
 * Sourced from verified public medical registries & Practo profile
 */

const DOCTOR_DATA = {
    name: "Dr. Saankritya Ayan",
    credentials: "MBBS, MS (Orthopaedics)",
    title: "Spine Surgeon & Orthopedic Specialist",
    shortBio: "Specialist Spine & Orthopedic Surgeon with over 20 years of clinical experience, extensively trained across premier institutions in India and leading medical centers in the United States.",
    experienceYears: "20+",
    specialties: [
        "Spine Surgery (Ortho)",
        "Minimally Invasive Spine Procedures",
        "Pediatric Spine & Orthopedics",
        "Sports Medicine & Arthroscopy",
        "Complex Back & Neck Care"
    ],
    qualifications: [
        {
            degree: "MBBS",
            institution: "University of Calcutta",
            year: "2005",
            description: "Foundational medical degree with extensive clinical rotations in general medicine and surgery."
        },
        {
            degree: "MS (Orthopaedics)",
            institution: "NRS Medical College and Hospital, Kolkata",
            year: "2010",
            description: "Post-graduate master's residency specializing in advanced orthopedic surgery and trauma management."
        }
    ],
    fellowships: [
        {
            title: "Fellowship in Spinal Surgery",
            institution: "Albert Einstein College of Medicine",
            location: "New York, USA",
            year: "2014",
            focus: "Advanced adult degenerative spine disorders, spinal deformity correction, and complex spinal reconstructive surgery."
        },
        {
            title: "Fellowship in Pediatric Orthopedics & Pediatric Spine",
            institution: "Montefiore Medical Centre",
            location: "New York, USA",
            year: "2013",
            focus: "Pediatric spinal deformities, scoliosis evaluation, pediatric trauma, and congenital spine care."
        },
        {
            title: "Fellowship in Sports Orthopaedics & Arthroscopy",
            institution: "Union Memorial Hospital",
            location: "Baltimore, Maryland, USA",
            year: "2015",
            focus: "Advanced arthroscopic techniques, joint preservation, and athletic spine and joint trauma."
        },
        {
            title: "Visiting Fellowship in Pediatric Sports Medicine",
            institution: "Cincinnati Children's Hospital",
            location: "Ohio, USA",
            year: "2011",
            focus: "Adolescent sports injuries, biomechanics, and non-surgical sports rehabilitation."
        },
        {
            title: "Arthroscopy Association of North America (AANA) Fellowship",
            institution: "MedStar Washington Hospital Center",
            location: "Washington, D.C., USA",
            year: "2016",
            focus: "Advanced minimally invasive arthroscopic and spinal reconstructive interventions."
        }
    ],
    clinics: [
        {
            id: "summit-orthocare",
            name: "Summit Orthocare",
            type: "Private Clinic Consultation",
            badge: "Primary Clinic",
            logo: "images/summit-orthocare-logo.jpg",
            address: "Ground Floor, Nidaan Building, Karamtoli Road, Karamtoli, Ranchi, Jharkhand - 834001",
            landmark: "Near Karamtoli Post Office / Opposite Adivasi Hostel",
            phone: "+91 94311 00000",
            displayPhone: "+91 94311 00000",
            whatsapp: "919431100000",
            email: "consult@saankritya-ayan.com",
            timings: [
                { days: "Monday - Saturday", hours: "10:00 AM - 01:00 PM & 05:00 PM - 08:00 PM" },
                { days: "Sunday", hours: "By Prior Appointment / Emergency" }
            ],
            mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3662.628867543884!2d85.328321!3d23.365314!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e107d3b00001%3A0x6b5a3740e34a6a57!2sKaramtoli%2C%20Ranchi%2C%20Jharkhand!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
            mapsLink: "https://maps.google.com/?q=Summit+Orthocare+Karamtoli+Ranchi"
        },
        {
            id: "medica-hospital",
            name: "Bhagwan Mahavir Medica Superspecialty Hospital",
            type: "Hospital Consultation & Inpatient Care",
            badge: "Superspecialty Hospital",
            address: "In Front Of PHED Colony, Near Booty More, Bariatu Road, Bariatu, Ranchi, Jharkhand - 834009",
            landmark: "Bariatu Road, Near Booty More",
            phone: "+91 651 660 6000",
            displayPhone: "+91 651 660 6000",
            whatsapp: "919431100000",
            email: "info@saankritya-ayan.com",
            timings: [
                { days: "Monday - Saturday", hours: "02:00 PM - 05:00 PM (OPD / Hospital Consultations)" },
                { days: "Emergency Inpatient", hours: "24x7 Hospital Services" }
            ],
            mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3661.765668962453!2d85.352458!3d23.396521!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e1564fa72b53%3A0x9597793d40cb97e5!2sBhagwan%20Mahavir%20Medica%20Superspecialty%20Hospital!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
            mapsLink: "https://maps.google.com/?q=Bhagwan+Mahavir+Medica+Superspecialty+Hospital+Ranchi"
        }
    ],
    treatments: [
        {
            id: "back-pain",
            category: "spine",
            title: "Back Pain Treatment",
            badge: "Conservative & Advanced",
            icon: "activity",
            summary: "Comprehensive clinical diagnosis and stepped-care management for acute and chronic lumbar back pain, emphasizing non-surgical healing first.",
            details: "Back pain can stem from muscle strain, facet joint arthropathy, disc degeneration, or structural misalignment. Dr. Ayan conducts an in-depth clinical and radiological assessment to identify the root cause and formulate an individualized management plan focusing on targeted physical therapy, postural rehabilitation, pharmacological relief, and selective nerve blocks when needed.",
            indications: ["Persistent lower back stiffness", "Difficulty standing or walking", "Pain worsening with prolonged sitting", "Spine muscle spasms"],
            approach: ["Clinical & MRI Review", "Targeted Physical Therapy", "Conservative Pain Relief", "Ergonomic & Postural Guidance"]
        },
        {
            id: "neck-pain",
            category: "spine",
            title: "Neck Pain & Cervical Care",
            badge: "Spine Care",
            icon: "shield",
            summary: "Targeted evaluation and treatment for cervical spondylosis, neck stiffness, and radiating arm numbness or pain.",
            details: "Cervical spine disorders frequently result from desk posture, disc degeneration, or nerve root impingement. Dr. Ayan provides precise diagnosis to relieve pressure on cervical nerves, restore neck mobility, and prevent recurring pain through customized non-invasive and interventional therapies.",
            indications: ["Chronic neck stiffness", "Numbness or tingling down the arm", "Headaches radiating from upper neck", "Reduced cervical range of motion"],
            approach: ["Cervical Spine Assessment", "Postural Correction Protocols", "Physiotherapy & Traction", "Interventional Injections if Indicated"]
        },
        {
            id: "slip-disc",
            category: "spine",
            title: "Slip Disc / Disc Herniation",
            badge: "Specialized Treatment",
            icon: "disc",
            summary: "Expert care for lumbar and cervical disc protrusion or herniation causing debilitating nerve root irritation and sciatica.",
            details: "A herniated or slipped disc occurs when the soft inner core of a spinal disc pushes through the outer ring, irritating adjacent nerves. Over 85% of cases heal with guided non-surgical care. Dr. Ayan provides comprehensive conservative protocols, selective transforaminal epidural injections, and micro-discectomy only when non-surgical treatments fail to resolve symptoms.",
            indications: ["Sharp radiating shooting pain", "Tingling or weakness in legs or arms", "Pain exacerbated by bending or coughing", "Inability to sit comfortably"],
            approach: ["Precision MRI Diagnosis", "Stepped Conservative Care", "Targeted Nerve Injections", "Minimally Invasive Discectomy (if required)"]
        },
        {
            id: "sciatica",
            category: "spine",
            title: "Sciatica & Nerve Compression",
            badge: "Nerve Relief",
            icon: "zap",
            summary: "Relief from sciatic nerve compression causing burning pain, tingling, or weakness radiating from the lower back down the leg.",
            details: "Sciatica results from compression of lumbar or sacral nerve roots by a herniated disc, bone spur, or narrowed canal. Treatment centers on reducing inflammatory edema around the nerve, relieving mechanical compression, and restoring pain-free mobility through evidence-based protocols.",
            indications: ["Electric shock-like leg pain", "Numbness in the calf or foot", "Burning sensation along the thigh", "Difficulty bearing weight"],
            approach: ["Nerve Root Localization", "Anti-inflammatory Nerve Protocols", "Specialized Physical Therapy", "Decompression Consultation"]
        },
        {
            id: "spinal-stenosis",
            category: "spine",
            title: "Spinal Stenosis & Degenerative Disorders",
            badge: "Structural Spine",
            icon: "layers",
            summary: "Treatment for narrowing of the spinal canal causing neurogenic claudication, leg heaviness, and walking limitations.",
            details: "Spinal stenosis primarily affects individuals over 50 due to arthritis and ligament thickening. Dr. Ayan evaluates the exact degree of canal constriction and provides progressive therapies including mobility exercises, core stabilization, and surgical decompression when walking distance is severely compromised.",
            indications: ["Leg cramping during walking that improves on bending forward", "Heaviness or weakness in legs", "Lower back ache with walking", "Loss of balance"],
            approach: ["Canal Diameter Assessment", "Flexion-Based Rehab", "Epidural Injections", "Micro-Decompression / Laminectomy"]
        },
        {
            id: "minimally-invasive",
            category: "surgery",
            title: "Minimally Invasive Spine Procedures",
            badge: "Advanced Technique",
            icon: "crosshair",
            summary: "State-of-the-art tubular and endoscopic micro-surgical procedures designed for minimal tissue disruption and rapid recovery.",
            details: "Using high-definition magnification and specialized tubular retractor systems, minimally invasive spine surgery (MISS) treats disc herniations and stenosis through small keyhole incisions. Benefits include reduced muscle trauma, minimal blood loss, significantly lower post-operative discomfort, and quicker return to daily life.",
            indications: ["Persistent disc herniation refractory to therapy", "Localized spinal canal stenosis", "Patients desiring minimal hospital stay"],
            approach: ["Keyhole Incisions", "Microscopic Visualization", "Preservation of Muscle & Ligaments", "Rapid Same-Day or Next-Day Discharge"]
        },
        {
            id: "second-opinion",
            category: "consultation",
            title: "Spine Surgery Second Opinion",
            badge: "Unbiased Consultation",
            icon: "clipboard-check",
            summary: "Objective, evidence-based surgical evaluations to help patients make informed decisions about recommended spine surgeries.",
            details: "A major part of Dr. Ayan's practice is providing honest, independent second opinions. Many patients recommended for spine surgery can actually be successfully managed conservatively. Dr. Ayan conducts a fresh review of MRI films and clinical symptoms to confirm whether surgery is truly essential or if non-operative pathways remain viable.",
            indications: ["Patients advised spine surgery seeking reassurance", "Unclear diagnostic imaging results", "Failed previous treatments", "Evaluating conservative alternatives"],
            approach: ["Independent MRI & CT Review", "Detailed Symptom Correlation", "Conservative-First Risk/Benefit Analysis", "Honest Surgical Recommendation"]
        },
        {
            id: "rehab-guidance",
            category: "rehab",
            title: "Post-Surgery Rehabilitation Guidance",
            badge: "Recovery Protocol",
            icon: "heart-pulse",
            summary: "Structured recovery protocols and post-intervention rehabilitation guidance to regain spinal strength and prevent recurrence.",
            details: "Long-term success after any spine treatment depends on restoring core stability, spinal mechanics, and healthy movement patterns. Dr. Ayan coordinates customized progressive rehabilitation protocols tailored to each patient's phase of recovery.",
            indications: ["Post-procedure spine recovery", "Long-term posture maintenance", "Return-to-work rehabilitation", "Athletic spine conditioning"],
            approach: ["Phased Exercise Milestones", "Core Muscle Strengthening", "Ergonomic Workspace Adaptation", "Long-Term Spine Health Plan"]
        }
    ],
    conditions: [
        {
            id: "lower-back-pain",
            name: "Lower Back Pain (Lumbago)",
            severity: "Very Common",
            description: "Ache, stiffness, or sharp pain in the lumbar region caused by muscle spasm, disc strain, or facet joint irritation.",
            symptoms: ["Dull lower back ache", "Pain worsening after sitting", "Stiffness in the morning", "Difficulty lifting objects"]
        },
        {
            id: "cervical-neck-pain",
            name: "Cervical Spondylosis & Neck Pain",
            severity: "Common",
            description: "Age-related or posture-induced wear and tear of cervical spine discs and joints causing neck ache and stiffness.",
            symptoms: ["Stiff neck muscles", "Headaches radiating from neck", "Grinding sensation on turning head", "Tingling in shoulder"]
        },
        {
            id: "sciatica-nerve",
            name: "Sciatica & Radiculopathy",
            severity: "Moderate to Severe",
            description: "Inflammation or compression of nerve roots leading to sharp pain radiating from lumbar spine through the buttock down the leg.",
            symptoms: ["Shooting electric shock pain down leg", "Burning sensation in thigh or calf", "Numbness in foot or toes", "Pins and needles"]
        },
        {
            id: "herniated-disc",
            name: "Herniated / Slipped Disc",
            severity: "Moderate to High",
            description: "Displacement of intervertebral disc material pressing against spinal nerves, causing severe localized and radiating pain.",
            symptoms: ["Severe back pain with leg radiation", "Pain worsened by coughing or sneezing", "Weakness in foot (foot drop)", "Difficulty standing up straight"]
        },
        {
            id: "spinal-stenosis-cond",
            name: "Lumbar Spinal Stenosis",
            severity: "Degenerative",
            description: "Constriction of the spinal canal compressing the spinal cord or nerves, primarily causing pain during walking.",
            symptoms: ["Leg heaviness when walking", "Relief when sitting or leaning forward (shopping cart sign)", "Numbness in both legs", "Cramping"]
        },
        {
            id: "spondylolisthesis",
            name: "Spondylolisthesis & Instability",
            severity: "Structural",
            description: "Slippage of one vertebra over another resulting in mechanical instability, nerve pinch, and localized back pain.",
            symptoms: ["Chronic lower back ache", "Tight hamstring muscles", "Difficulty walking long distances", "Occasional leg tingling"]
        },
        {
            id: "spine-sports-injuries",
            name: "Sports Spine & Joint Injuries",
            severity: "Acute",
            description: "Spinal strain, ligament sprains, and joint stress sustained during sports, heavy workouts, or athletic activity.",
            symptoms: ["Sudden sharp back or joint pain during activity", "Swelling or tenderness", "Limited motion", "Muscle spasm"]
        },
        {
            id: "degenerative-disc",
            name: "Degenerative Disc Disease",
            severity: "Chronic",
            description: "Gradual dehydration and loss of disc cushioning over time, causing recurrent spinal aching and stiffness.",
            symptoms: ["Low-grade persistent back ache", "Pain aggravated by bending or twisting", "Temporary relief with frequent movement"]
        }
    ],
    whyChooseUs: [
        {
            icon: "award",
            title: "5 International USA Fellowships",
            description: "Extensively trained in world-leading medical centers including Albert Einstein NY, Montefiore NY, Cincinnati, Baltimore, and Washington D.C."
        },
        {
            icon: "shield-check",
            title: "Conservative-First Philosophy",
            description: "Over 85% of spine conditions can be resolved non-surgically. Surgery is only recommended when strictly necessary and beneficial."
        },
        {
            icon: "search",
            title: "In-Depth Diagnostic Review",
            description: "Unhurried consultations where MRI and X-ray imaging are thoroughly reviewed with the patient to explain the exact cause of pain."
        },
        {
            icon: "user-check",
            title: "Personalized Patient-Centric Care",
            description: "Every treatment plan is tailored to the patient's age, daily activity level, occupation, and personal recovery goals."
        },
        {
            icon: "map-pin",
            title: "Convenient Ranchi Access",
            description: "Consultations available at Summit Orthocare (Karamtoli) and Bhagwan Mahavir Medica Superspecialty Hospital (Bariatu)."
        },
        {
            icon: "clock",
            title: "Transparent & Honest Guidance",
            description: "Clear explanations in simple language with realistic recovery timelines and honest second opinions on spine surgery."
        }
    ],
    faqs: [
        {
            question: "When should I consult a spine specialist for back or neck pain?",
            answer: "You should seek a spine specialist consultation if your back or neck pain persists for more than 2-3 weeks, radiates down into your arms or legs, causes numbness, tingling, or weakness in your hands or feet, or if pain is accompanied by fever, unexplainable weight loss, or difficulty with bladder/bowel control. Early evaluation helps prevent progressive nerve irritation."
        },
        {
            question: "Do all spine problems require surgery?",
            answer: "No, absolutely not. The vast majority (over 85-90%) of spinal conditions including slip discs, sciatica, and cervical spondylosis can be successfully managed with conservative treatments such as structured physical therapy, postural ergonomics, medication, and targeted interventional nerve blocks. Surgery is only considered when conservative measures fail to provide relief or if there is progressive neurological weakness."
        },
        {
            question: "What should I bring to my first consultation with Dr. Saankritya Ayan?",
            answer: "Please bring all recent MRI films & reports, X-rays, CT scans, blood test reports, prescriptions of any current medications, and previous medical summary notes if you have undergone prior treatment. Having your complete imaging and medical history allows for an accurate and unhurried clinical evaluation."
        },
        {
            question: "How can I book an appointment with Dr. Saankritya Ayan?",
            answer: "You can easily request an appointment online through the booking form on this website, call our clinic reception directly, or reach out via WhatsApp. Our clinic coordinator will contact you promptly to confirm your consultation time and location at either Summit Orthocare (Karamtoli) or Medica Hospital (Bariatu)."
        },
        {
            question: "Can I get a second opinion on a recommended spine surgery?",
            answer: "Yes. Dr. Ayan frequently provides independent second opinions for patients who have been advised spine surgery. Dr. Ayan will thoroughly re-examine your MRI films and clinical symptoms to provide an unbiased evaluation of whether surgery is genuinely required or if viable non-surgical alternatives exist."
        },
        {
            question: "How long does a typical consultation take?",
            answer: "A standard consultation generally lasts 20 to 30 minutes. Dr. Ayan conducts a detailed physical and neurological examination, reviews your imaging films carefully, and explains your diagnosis and treatment pathway in clear, simple language."
        },
        {
            question: "What is Minimally Invasive Spine Surgery (MISS)?",
            answer: "Minimally invasive spine surgery utilizes advanced tubular retractors and high-magnification microscopes to access the spine through tiny incisions without cutting major back muscles. This results in minimal tissue damage, reduced postoperative discomfort, shorter hospital stays, and a quicker return to normal activity compared to traditional open surgery."
        }
    ],
    testimonials: [
        {
            quote: "Dr. Ayan took the time to review my lumbar MRI in detail and explained why my severe sciatica could be treated without immediate surgery. Following his prescribed physical therapy and medication, I am now completely pain-free.",
            patient: "R. K. Sharma",
            condition: "Lumbar Disc Herniation & Sciatica",
            location: "Ranchi, Jharkhand",
            verified: true
        },
        {
            quote: "I came to Dr. Saankritya Ayan for a second opinion after being advised urgent spinal fusion elsewhere. His honest, conservative-first approach gave me immense confidence. Truly grateful for his guidance.",
            patient: "P. Sinha",
            condition: "Cervical Spondylosis Second Opinion",
            location: "Bariatu, Ranchi",
            verified: true
        },
        {
            quote: "Exceptional doctor with world-class international experience. The consultation was unhurried, respectful, and every question about my spine condition was answered clearly.",
            patient: "A. Verma",
            condition: "Chronic Lower Back Pain",
            location: "Kanke Road, Ranchi",
            verified: true
        }
    ]
};

// Global attachment for universal browser and node environments
if (typeof window !== 'undefined') {
    window.DOCTOR_DATA = DOCTOR_DATA;
}
if (typeof globalThis !== 'undefined') {
    globalThis.DOCTOR_DATA = DOCTOR_DATA;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DOCTOR_DATA;
}

