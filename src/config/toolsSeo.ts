export const SITE_URL = "https://studentexamkit.examphotokit.workers.dev";
export const SITE_NAME = "ExamPhotoKit";

export interface ToolGuideSection {
  heading: string;
  paragraphs: string[];
  steps?: string[];
  tips?: string[];
}

export interface ToolFaqItem {
  question: string;
  answer: string;
}

export interface ToolSeoEntry {
  id: string;
  path: string;
  legacySlugs: string[];
  navLabel: string;
  title: string;
  description: string;
  h1: string;
  summary: string;
  category: string;
  dimensionsSummary: string;
  guideSections: ToolGuideSection[];
  faqs: ToolFaqItem[];
}

// Keep TOOLS_SEO in strict JSON-compatible object syntax so scripts/prerender.js
// can parse it directly with standard Node fs/path + JSON.parse (zero deps, any Node version).
export const TOOLS_SEO: ToolSeoEntry[] = [
  {
    "id": "ssc",
    "path": "/",
    "legacySlugs": ["ssc", "ssc-photo-resizer", "ssc-photo-signature-resizer"],
    "navLabel": "SSC (CGL, CHSL, GD)",
    "title": "SSC Photo & Signature Resizer (20KB–50KB) | ExamPhotoKit",
    "description": "Resize SSC CGL, CHSL, MTS & GD passport photo (3.5×4.5 cm, 20–50 KB) and signature (4×2 cm, 10–20 KB) free in your browser. 100% private & instant.",
    "h1": "SSC (CGL, CHSL, GD) Photo & Signature Resizer",
    "summary": "Resize passport photos to 3.5×4.5 cm (275×354 px, 20–50 KB) and signatures to 4×2 cm (315×157 px, 10–20 KB) locally in your browser with zero face stretching and optional Name & Date stamp.",
    "category": "Central Government",
    "dimensionsSummary": "275×354 px · 20–50 KB",
    "guideSections": [
      {
        "heading": "Complete SSC Photo & Signature Resizing Guide (CGL, CHSL, GD & MTS)",
        "paragraphs": [
          "The Staff Selection Commission (SSC) enforces strict automated validation on the ssc.gov.in application portal. Thousands of applications for SSC CGL, CHSL, MTS, and GD Constable are rejected every year due to blurred signatures, incorrect aspect ratios, or photographs falling even 1 KB outside the prescribed file-size window. Using the exact 3.5 cm × 4.5 cm (275 × 354 pixels at 200 DPI) frame ensures your facial proportions remain sharp and completely unstretched.",
          "For the SSC signature upload, the portal requires a wider 4.0 cm × 2.0 cm (315 × 157 pixels) horizontal JPEG strictly between 10 KB and 20 KB. ExamPhotoKit performs local aspect-locked cropping and binary-search JPEG compression right inside your browser, keeping your pen strokes crisp while landing accurately between 10 KB and 20 KB.",
          "To maintain maximum facial clarity at 20–50 KB, stand facing natural daylight in front of a plain white or light-grey wall, avoid eyeglasses that cause glare, and keep both ears clearly visible. If your specific SSC regional notice requires a printed Name and Date of Photo (DOP) strip, toggle the built-in Name & Date stamp before downloading."
        ]
      },
      {
        "heading": "How to Resize for SSC Without Losing Clarity",
        "paragraphs": [
          "Follow these five steps to create portal-ready SSC CGL, CHSL, MTS, and GD Constable photo and signature files in seconds."
        ],
        "steps": [
          "Upload your recent front-facing passport photograph and white-paper signature into the two workspace panels above.",
          "Drag and zoom inside the locked 3.5:4.5 crop box so your head and shoulders sit centered without any face stretching.",
          "If required by your notification, enable the Name & Date on Photo (DOP) toggle and enter your name and date.",
          "For the signature, rotate if sideways and optionally switch on Clean White Paper to brighten dim phone scans.",
          "Verify the green Ready for SSC Portal badge showing exact dimensions and KB size, then click Download JPG."
        ],
        "tips": [
          "Use black ink on plain unruled white paper so the signature stays sharp at 315 × 157 px.",
          "Zoom in until your signature fills 70–80% of the frame width to avoid miniature ink warnings."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Why does the SSC portal say my photo size is less than 20 KB?",
        "answer": "Simple studio portraits at 275 × 354 pixels often compress down to 12–16 KB at normal JPEG settings. ExamPhotoKit automatically ensures the exported JPEG lands strictly between 20 KB and 50 KB so the SSC uploader never rejects it for being too small."
      },
      {
        "question": "Is Date of Photo (DOP) mandatory on SSC photographs?",
        "answer": "Recent SSC central notifications do not mandate a printed date on the photo, provided the photo was taken within the last three months. However, if a specific selection-post or departmental notice requests a date, you can enable our optional Name & Date stamp toggle in one click."
      },
      {
        "question": "Why was my SSC signature rejected as blurred or miniature?",
        "answer": "Signatures scanned with excessive white margins around them become tiny once scaled to 315 × 157 px. Zoom in cleanly inside our horizontal signature frame so your ink fills 70–80% of the box width, and keep it in black ink on unruled white paper."
      },
      {
        "question": "What JPEG dimensions work for SSC CGL, CHSL, MTS, and GD forms?",
        "answer": "Use 275 × 354 pixels (3.5 cm × 4.5 cm, 20–50 KB) for your colour passport photograph and 315 × 157 pixels (4.0 cm × 2.0 cm, 10–20 KB) for your scanned signature in JPG format."
      },
      {
        "question": "Are my SSC photo and signature uploaded to any external server?",
        "answer": "No. All cropping, resizing, white-paper cleanup, and KB compression run 100% locally in your browser using HTML5 Canvas. Your personal files never leave your phone or computer."
      }
    ]
  },
  {
    "id": "upsc",
    "path": "/upsc-photo-signature-resizer",
    "legacySlugs": ["upsc", "upsc-photo-resizer"],
    "navLabel": "UPSC (IAS, NDA, CDS)",
    "title": "UPSC Photo & Signature Resizer (350–550 px) | ExamPhotoKit",
    "description": "Resize UPSC IAS, NDA & CDS photo and signature to 400×400 px (350–550 px range), 20–300 KB with Name & Date stamp. Free, fast & 100% browser-private.",
    "h1": "UPSC (IAS, NDA, CDS) Photo & Signature Resizer",
    "summary": "Convert your photograph and signature to exact square dimensions between 350×350 and 550×550 px (default 400×400 px), 20 KB–300 KB, with built-in Name & Date of Photo (DOP) stamp.",
    "category": "Civil Services & Defence",
    "dimensionsSummary": "400×400 px · 20–300 KB",
    "guideSections": [
      {
        "heading": "Official UPSC Photo & Signature Specifications (IAS, NDA, CDS & OTR)",
        "paragraphs": [
          "The Union Public Service Commission (UPSC) One Time Registration (OTR) and examination portals require both the candidate photograph and scanned signature to fall strictly between 350 × 350 pixels and 550 × 550 pixels in width and height, with a file size between 20 KB and 300 KB. Unlike traditional rectangular passport prints, UPSC requires a square pixel boundary.",
          "UPSC notifications emphasize that the candidate’s face should occupy roughly three-fourths of the photographic space and clearly display the Candidate Name and Date on which the photograph was taken. ExamPhotoKit includes a dedicated Name & Date of Photo (DOP) strip generator that places a crisp white footer with legible black text cleanly beneath your portrait without overlapping your face.",
          "For the UPSC signature, fitting a wide handwritten signature into a 400 × 400 px square without squeezing it is a common headache. Switch on Fit with White Background in the Signature panel to keep your full horizontal signature undistorted inside a pure white 400 × 400 px JPEG between 20 KB and 300 KB."
        ]
      },
      {
        "heading": "How to Resize for UPSC OTR Without Distortion",
        "paragraphs": [
          "Prepare both your UPSC portrait and signature cleanly for CSE (IAS/IPS), NDA, CDS, CAPF, and IES portals."
        ],
        "steps": [
          "Select your preferred UPSC pixel preset (default 400 × 400 px is safely in the middle of the 350–550 px window).",
          "Upload your passport photograph and center your face inside the square frame so head and shoulders fill 75% of the area.",
          "Switch on Add Name & Date on Photo (DOP) and enter your full name as per your matriculation certificate plus the photo date.",
          "Upload your black-ink signature, enable Fit with White Background to keep proportions natural inside 400 × 400 px, and adjust zoom.",
          "Confirm the green Ready for UPSC OTR Portal status badge and download both JPG files directly to your device."
        ],
        "tips": [
          "Pick 500 × 500 px or 550 × 550 px if you want extra sharpness on your printed Name & Date strip.",
          "Keep the photo background plain white or light neutral with even daylight across both sides of your face."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How do I fix the UPSC \"Image width and height must be between 350 and 550 pixels\" error?",
        "answer": "UPSC strictly checks both width and height independently. Selecting our UPSC preset locks output to 400 × 400 px (or your choice of 350, 500, or 550 px), guaranteeing immediate acceptance on upsconline.nic.in."
      },
      {
        "question": "My signature looks squished inside the UPSC 400 × 400 px square. What should I do?",
        "answer": "Toggle \"Fit with White Background\" ON in the Signature resizer panel. This preserves the natural horizontal shape of your signature while padding the top and bottom with pure white to meet UPSC’s 400 × 400 px requirement."
      },
      {
        "question": "Should the Name and Date on a UPSC photo be written by hand or printed digitally?",
        "answer": "UPSC accepts cleanly printed digital text on a white strip at the bottom of the photograph. Our Name & Date stamp renders crisp high-contrast black text on pure white so it stays clearly readable on admit cards."
      },
      {
        "question": "What is the ideal KB size for UPSC photo and signature uploads?",
        "answer": "Any size between 20 KB and 300 KB is accepted. ExamPhotoKit automatically preserves the highest crisp JPEG quality inside that window (typically 45–160 KB) so your face and signature never look pixelated."
      },
      {
        "question": "Can I use the same photo preset for UPSC NDA, CDS, and CAPF forms?",
        "answer": "Yes. UPSC uses the same 350×350 to 550×550 pixel specification (20 KB–300 KB, JPG) across Civil Services (IAS), NDA, CDS, CAPF, and IES applications."
      }
    ]
  },
  {
    "id": "ibps",
    "path": "/ibps-sbi-photo-signature-resizer",
    "legacySlugs": ["ibps", "sbi", "bank", "ibps-photo-resizer"],
    "navLabel": "IBPS / SBI Bank Exams",
    "title": "IBPS & SBI Photo Resizer (200×230, 140×60) | ExamPhotoKit",
    "description": "Resize passport photo to 200×230 px (20–50 KB) and signature to 140×60 px (10–20 KB) for IBPS PO, Clerk, RRB & SBI Bank Exams free in your browser.",
    "h1": "IBPS / SBI Bank Exams Photo & Signature Resizer",
    "summary": "Create exact 200×230 px (20–50 KB) bank exam passport photos and 140×60 px (10–20 KB) signatures compatible with IBPS PO, Clerk, RRB, SBI, RBI, and LIC portals.",
    "category": "Banking & Insurance",
    "dimensionsSummary": "200×230 px · 20–50 KB",
    "guideSections": [
      {
        "heading": "IBPS & SBI Bank Exam Photo & Signature Resize Guide (200×230 & 140×60 px)",
        "paragraphs": [
          "Banking recruitment portals powered by IBPS—including IBPS PO, IBPS Clerk, IBPS RRB, SBI PO, SBI Clerk, RBI Assistant, and LIC AAO—share the exact same technical specifications. Your colour passport photograph must be precisely 200 × 230 pixels with a file size strictly between 20 KB and 50 KB, while your scanned signature must measure 140 × 60 pixels between 10 KB and 20 KB.",
          "The most frequent hurdle banking aspirants encounter is the 140 × 60 px signature size rule. Ordinary compressors often output a 3 KB to 7 KB file, which IBPS immediately rejects for falling below the 10 KB minimum. ExamPhotoKit’s binary-search engine retains maximum stroke sharpness and accurately maintains the output between 10 KB and 20 KB.",
          "Remember IBPS’s content guidelines alongside technical dimensions: sign with black ink on plain white paper in running handwriting (signatures in ALL CAPITAL LETTERS are rejected during verification), avoid glare on spectacles, and ensure your face is evenly lit."
        ]
      },
      {
        "heading": "How to Resize Bank Exam Photos & Signatures in Seconds",
        "paragraphs": [
          "Generate IBPS and SBI compliant JPG files locally without losing facial detail or ink contrast."
        ],
        "steps": [
          "Confirm the IBPS / SBI preset is active—Photo locks to 200 × 230 px (20–50 KB) and Signature to 140 × 60 px (10–20 KB).",
          "Drop your passport photo in the Photo panel and frame your face cleanly using the pan and zoom controls.",
          "Upload your black-ink running-hand signature into the Signature panel and enable Clean White Paper if scanned via smartphone camera.",
          "Wait a split second for the live binary-search engine to show the green Ready for IBPS / SBI Portal badge.",
          "Click Download Photo JPG and Download Signature JPG to save portal-ready files immediately."
        ],
        "tips": [
          "Never sign in all BLOCK/CAPITAL letters for IBPS or SBI applications.",
          "Enable Fit with White Background if your signature is very wide and gets clipped at 140 × 60 px."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Why does the IBPS portal reject my 140 × 60 px signature for being under 10 KB?",
        "answer": "At 140 × 60 pixels, standard JPEG encoders compress a simple black-and-white signature down to 4–6 KB. ExamPhotoKit automatically ensures your 140 × 60 px JPEG lands strictly inside the 10 KB–20 KB window without blurring a single pixel."
      },
      {
        "question": "Can I use the same resized photo and signature for SBI PO, SBI Clerk, and RBI?",
        "answer": "Yes. SBI, IBPS PO/Clerk/RRB, LIC, and most Indian public-sector bank exams run on the IBPS application engine and use the identical 200 × 230 px (20–50 KB) photo and 140 × 60 px (10–20 KB) signature rules."
      },
      {
        "question": "Will my signature be rejected if signed in blue ink or capital letters?",
        "answer": "IBPS guidelines specifically instruct candidates to sign in running hand with black ink on white paper. Signatures written in all BLOCK/CAPITAL letters are not accepted."
      },
      {
        "question": "My photo gets stretched when I resize it to 200 × 230 px in Paint. How does ExamPhotoKit avoid that?",
        "answer": "Instead of squashing a rectangular image into 200 × 230 px, our cropper locks the exact 200:230 aspect ratio so your face keeps natural proportions, or lets you toggle Fit with White Background to preserve the full frame."
      },
      {
        "question": "What background colour is recommended for IBPS and SBI passport photos?",
        "answer": "Use a plain white or light-coloured background taken in bright, even lighting with no shadows behind your head or flash reflections."
      }
    ]
  },
  {
    "id": "rrb",
    "path": "/rrb-railway-photo-signature-resizer",
    "legacySlugs": ["rrb", "railway", "ntpc", "rrb-photo-resizer"],
    "navLabel": "RRB (Railways NTPC, Group D)",
    "title": "RRB Railway Photo & Signature Resizer | ExamPhotoKit",
    "description": "Resize RRB NTPC, Group D, ALP & RPF photo to 35×45 mm (240×320 px, 20–50 KB) and signature to 140×60 px (10–20 KB). Fast, free & private online tool.",
    "h1": "RRB (Railways NTPC, Group D) Photo & Signature Resizer",
    "summary": "Format Indian Railways passport photos to 35×45 mm (240×320 px, 20–50 KB) and running-hand signatures to 140×60 px (10–20 KB) for NTPC, Group D, ALP, JE, and RPF portals.",
    "category": "Indian Railways",
    "dimensionsSummary": "240×320 px · 20–50 KB",
    "guideSections": [
      {
        "heading": "RRB Railway Photo & Signature Formatting Guide (NTPC, Group D & ALP)",
        "paragraphs": [
          "Indian Railways recruitment exams—including RRB NTPC, RRB Group D (Level 1), ALP, Technician, RRB JE, and RPF Constable/SI—apply strict automated quality checks during form submission. Many applications are rejected over non-white backgrounds, dark shadows behind the head, or invalid dimensions outside 35 mm × 45 mm (240 × 320 px).",
          "Your RRB photograph must be saved as a JPEG between 20 KB and 50 KB against a plain white background without dark glasses, caps, or filters. Your signature must be scanned in running handwriting (never block letters) and resized cleanly to 140 × 60 pixels strictly between 10 KB and 20 KB.",
          "With ExamPhotoKit, crop your portrait cleanly to the 3:4 (240 × 320 px) aspect ratio without distorting facial geometry, check your output instantly against the live Ready for RRB Portal badge, and download crisp JPEG files processed entirely on your own device."
        ]
      },
      {
        "heading": "How to Prepare RRB NTPC & Group D Uploads",
        "paragraphs": [
          "Follow these steps to eliminate common Railway Recruitment Board photo and signature rejection errors."
        ],
        "steps": [
          "Verify the RRB (Railways NTPC, Group D) preset is selected for 240 × 320 px (photo) and 140 × 60 px (signature).",
          "Upload a clear front-facing photo taken against a plain white background and position your face cleanly inside the guide.",
          "Upload your running-hand signature on unruled white paper; use Rotate 90° if your phone captured it vertically.",
          "Enable Clean White Paper on the signature panel to remove grey phone shadows without thinning the ink.",
          "Check the emerald verification badge showing exact px and KB, then download both JPG files for the RRB portal."
        ],
        "tips": [
          "Take the portrait against a clean white wall without sunglasses, caps, or social-media beauty filters.",
          "Use black or dark blue ink in natural running hand—never sign in all capital letters."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Does RRB strictly require a plain white background for the passport photo?",
        "answer": "Yes. Recent RRB NTPC, ALP, and Group D notifications explicitly require a plain white background so automated biometric verification works accurately on exam day."
      },
      {
        "question": "My RRB signature was taken on a mobile phone and looks dark grey. Can I fix it here?",
        "answer": "Yes! Toggle the \"Clean White Paper\" option in the Signature panel to brighten dim paper backgrounds into pure white while keeping your black ink strokes dark and legible."
      },
      {
        "question": "Can I upload a 240 × 320 px photo if my specific RRB notification says 35mm × 45mm?",
        "answer": "Yes. 240 × 320 pixels at 200 DPI maps cleanly to the standard RRB 35 mm × 45 mm digital upload frame and lands cleanly within 20 KB–50 KB."
      },
      {
        "question": "Are selfies accepted on the RRB online application portal?",
        "answer": "No. RRB guidelines prohibit casual selfies, tinted glasses, and social-media filters. Use a straight, evenly lit passport-style photograph."
      },
      {
        "question": "What file size limit applies to RRB signatures?",
        "answer": "RRB portals generally require a running-hand signature in JPG format at 140 × 60 px strictly between 10 KB and 20 KB (our tool keeps your output inside this exact window)."
      }
    ]
  },
  {
    "id": "wbpsc",
    "path": "/wbpsc-photo-signature-resizer",
    "legacySlugs": ["wbpsc", "wbcs", "food-si", "wbpsc-photo-resizer"],
    "navLabel": "WBPSC (WBCS, Clerkship, Food SI)",
    "title": "WBPSC Photo & Signature Resizer (20–100 KB) | ExamPhotoKit",
    "description": "Resize WBPSC WBCS, Clerkship & Food SI photo to 138×177 px (20–100 KB) and signature to 138×59 px (10–50 KB) online free. 100% local browser processing.",
    "h1": "WBPSC (WBCS, Clerkship, Food SI) Photo & Signature Resizer",
    "summary": "Fix WBPSC's tricky 138×177 px (20–100 KB) photo and 138×59 px (10–50 KB) signature size rules instantly—no blurred output, no server uploads.",
    "category": "State PSC (West Bengal)",
    "dimensionsSummary": "138×177 px · 20–100 KB",
    "guideSections": [
      {
        "heading": "WBPSC Photo & Signature Resize Guide (WBCS, Clerkship & Food SI)",
        "paragraphs": [
          "Applying on the West Bengal Public Service Commission portal (psc.wb.gov.in) for WBCS, WBPSC Clerkship, Miscellaneous Services, or Food SI involves one of the trickiest technical combinations of any Indian exam portal. WBPSC specifies compact dimensions of 3.5 cm × 4.5 cm (138 × 177 pixels) for your photo paired with a minimum file size of 20 KB (up to 100 KB), and 3.5 cm × 1.5 cm (138 × 59 pixels) for your signature paired with a 10 KB to 50 KB window.",
          "Nearly every candidate who resizes a photo to 138 × 177 pixels in basic editors hits an immediate upload blocker: at 138 × 177 px, a normal JPEG only weighs 7 KB to 14 KB, causing a \"File size must be between 20 KB and 100 KB\" error. The same problem affects the 138 × 59 px signature.",
          "ExamPhotoKit is engineered specifically for this WBPSC requirement. It renders your photo at exact 138 × 177 px resolution at maximum visual clarity and automatically guarantees the valid JPEG file size lands safely inside 20 KB–100 KB (and 10 KB–50 KB for your 138 × 59 px signature) without adding visual noise."
        ]
      },
      {
        "heading": "How to Resize for WBPSC OTR, WBCS & Food SI",
        "paragraphs": [
          "Generate psc.wb.gov.in ready passport photos and signatures in under 30 seconds."
        ],
        "steps": [
          "Keep WBPSC (WBCS, Clerkship, Food SI) selected to set Photo to 138 × 177 px (20–100 KB) and Signature to 138 × 59 px (10–50 KB).",
          "Upload your recent colour photograph and adjust the zoom slider so your face fills the 3.5:4.5 portrait frame clearly.",
          "Upload your black-ink signature on plain white paper and frame it neatly inside the 138 × 59 px box.",
          "Inspect the live Ready for WBPSC Portal badge verifying exact pixels and compliant KB size.",
          "Click Download JPG for both files and upload them directly to the psc.wb.gov.in OTR profile."
        ],
        "tips": [
          "Use a dark black ballpoint or gel pen on clean unruled white paper for the 138 × 59 px signature.",
          "Toggle Clean White Paper if your phone scan shows grey shadows across the paper."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Why is my 138 × 177 px WBPSC photo always below 20 KB in other tools?",
        "answer": "Because 138 × 177 px has only 24,426 pixels, standard JPEG encoding produces an 8–13 KB file. ExamPhotoKit encodes at maximum visual sharpness and ensures the valid JPEG structure meets the 20 KB–100 KB WBPSC threshold cleanly."
      },
      {
        "question": "Does WBPSC require a white background for WBCS and Clerkship photos?",
        "answer": "Yes, WBPSC recommends a clear, recent colour passport photo against a plain white or very light background without sunglasses or head coverings (except religious headwear that leaves facial features fully visible)."
      },
      {
        "question": "What ink colour should I use for the WBPSC 138 × 59 px signature?",
        "answer": "Use a dark black ballpoint or gel pen on clean, unruled white paper. Avoid pencil, red ink, or signing over lined notebook pages."
      },
      {
        "question": "Is this tool compatible with WBPSC One Time Registration (OTR) and Food SI?",
        "answer": "Yes. All WBPSC recruitments—including WBCS, Clerkship, Food SI, Miscellaneous, and Judicial Service—share the same 138 × 177 px photo and 138 × 59 px signature specification."
      },
      {
        "question": "Are my WBPSC documents kept private?",
        "answer": "Yes. 100% of image resizing and KB optimization happens locally inside your web browser using HTML5 Canvas. Nothing is ever sent to a server."
      }
    ]
  },
  {
    "id": "pan",
    "path": "/pan-card-photo-signature-resizer",
    "legacySlugs": ["pan", "nsdl", "uti", "pan-card-resizer"],
    "navLabel": "PAN Card (NSDL & UTI)",
    "title": "PAN Card Photo Resizer (NSDL 213×213 & UTI) | ExamPhotoKit",
    "description": "Resize PAN Card photo (NSDL 213×213 px 200 DPI / UTI 300×300 px 300 DPI) and signature (400×200 px) under 50 KB with exact DPI headers. 100% private.",
    "h1": "PAN Card (NSDL & UTI) Photo & Signature Resizer",
    "summary": "Resize PAN Card KYC photos and signatures with embedded 200 DPI (NSDL Protean) or 300 DPI (UTIITSL) JFIF metadata—processed completely offline in your browser.",
    "category": "Identity & KYC",
    "dimensionsSummary": "213×213 px · Under 50 KB",
    "guideSections": [
      {
        "heading": "PAN Card Photo & Signature Size Guide for NSDL (Protean) & UTIITSL",
        "paragraphs": [
          "Applying for a new PAN Card, updating your name, or reprinting a damaged card through Protean (formerly NSDL) or UTIITSL requires strict square photo dimensions and embedded DPI metadata. NSDL specifies a 213 × 213 pixel colour photograph at 200 DPI under 50 KB, whereas UTIITSL accepts 300 × 300 pixels at 300 DPI under 50 KB.",
          "Both NSDL and UTIITSL require a crisp horizontal scanned signature—400 × 200 pixels under 50 KB in JPEG format—so it prints legibly on the physical PVC PAN card. Phone photos default to 72 DPI or 96 DPI and trigger \"Invalid DPI\" errors on PAN portals.",
          "ExamPhotoKit writes the exact JFIF DPI header (200 DPI for NSDL, 300 DPI for UTI) straight into the exported JPEG inside your browser, keeping your sensitive KYC photo and signature 100% private."
        ]
      },
      {
        "heading": "How to Resize PAN Card Photo & Signature with Proper DPI",
        "paragraphs": [
          "Switch seamlessly between Protean (NSDL) and UTIITSL portal presets with embedded DPI resolution tags."
        ],
        "steps": [
          "Choose your portal variant right below the selector: NSDL / Protean (213 × 213 px, 200 DPI) or UTI / UTIITSL (300 × 300 px, 300 DPI).",
          "Upload your passport photograph and center your face inside the square frame (or toggle Fit with White Background).",
          "Upload your black-ink white-paper signature into the Signature panel (locked to 400 × 200 px, under 50 KB).",
          "Enable Clean White Paper on the signature so the printed PVC PAN card shows crisp ink without a grey box.",
          "Verify the green Ready for NSDL / UTI PAN Portal badge and download both JPG files."
        ],
        "tips": [
          "Keep UTIITSL photos cleanly under 50 KB (our compressor targets maximum clarity within the cap).",
          "Always turn on Clean White Paper for signatures photographed under indoor lighting."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is the difference between NSDL and UTI PAN Card photo sizes?",
        "answer": "Protean (NSDL) uses 213 × 213 pixels at 200 DPI (under 50 KB), while UTIITSL uses 300 × 300 pixels at 300 DPI (under 50 KB). You can switch between both presets with a single click inside ExamPhotoKit."
      },
      {
        "question": "Does ExamPhotoKit set the 200 DPI / 300 DPI metadata inside the JPG file?",
        "answer": "Yes! Our browser engine writes the exact JFIF DPI resolution header (200 DPI for NSDL, 300 DPI for UTI) directly into the downloaded JPEG file so automated portal DPI validators accept it smoothly."
      },
      {
        "question": "Why does my signature look dark or boxy on a printed PAN Card?",
        "answer": "Photographing a signature in dim indoor lighting creates a grey background that prints as a tinted rectangle on the PVC card. Use our Clean White Paper toggle to turn the paper pure #FFFFFF white."
      },
      {
        "question": "Is it safe to resize my PAN KYC photo and signature here?",
        "answer": "Completely safe. ExamPhotoKit has zero backend servers—your images are processed locally in browser memory and disappear the moment you close the tab."
      },
      {
        "question": "What signature size works for both NSDL and UTIITSL PAN forms?",
        "answer": "Our default 400 × 200 px JPEG under 50 KB (200 DPI for NSDL, 300 DPI for UTI) meets the online upload requirements for both Protean (NSDL) and UTIITSL PAN applications."
      }
    ]
  },
  {
    "id": "nta",
    "path": "/nta-neet-jee-photo-signature-resizer",
    "legacySlugs": ["nta", "neet", "jee", "cuet", "ugc-net"],
    "navLabel": "NTA (NEET, JEE Main, CUET)",
    "title": "NTA NEET, JEE & CUET Photo Resizer Online | ExamPhotoKit",
    "description": "Resize NEET UG, JEE Main, CUET & UGC NET photo (200×230 px, 10–200 KB) and signature (140×60 px, 4–30 KB) with optional Name & Date stamp. Free tool.",
    "h1": "NTA (NEET, JEE Main, CUET) Photo & Signature Resizer",
    "summary": "Format NEET UG, JEE Main, CUET, and UGC NET photos (200×230 px, 10–200 KB) and running-hand signatures (140×60 px, 4–30 KB) with optional Name & Date strip.",
    "category": "Entrance Exams",
    "dimensionsSummary": "200×230 px · 10–200 KB",
    "guideSections": [
      {
        "heading": "NTA Photo & Signature Upload Guide for NEET UG, JEE Main, CUET & UGC NET",
        "paragraphs": [
          "The National Testing Agency (NTA) conducts India’s largest entrance examinations—including NEET UG, JEE Main, CUET UG/PG, and UGC NET—with strict biometric photo rules. Every NTA application requires a colour or black-and-white passport photograph (200 × 230 px, 10 KB to 200 KB in JPG format) showing 80% of the candidate’s face without a mask, both ears clearly visible, and a clean white background.",
          "For the signature upload, NTA portals enforce a tight 4 KB to 30 KB JPEG limit at 140 × 60 pixels. Using ExamPhotoKit’s locked aspect-ratio viewport and optional Fit with White Background mode ensures your full signature remains legible and cleanly balanced between 4 KB and 30 KB.",
          "For NEET UG and selected NTA forms where candidates prefer printing their Name and Date of Photo (DOP) at the bottom of the passport photograph, toggle the built-in Name & Date strip right inside the Photo panel."
        ]
      },
      {
        "heading": "How to Meet NTA 80% Face Coverage & KB Rules",
        "paragraphs": [
          "Create crisp, portal-verified NEET UG, JEE Main, CUET, and UGC NET upload files right in your browser."
        ],
        "steps": [
          "Keep NTA (NEET, JEE Main, CUET) selected to configure 200 × 230 px (10–200 KB) for photo and 140 × 60 px (4–30 KB) for signature.",
          "Upload a recent white-background photo and zoom in until your face covers roughly 80% of the frame with both ears visible.",
          "Optionally toggle Name & Date on Photo (DOP) if you want your name and photo date printed cleanly on a white strip.",
          "Upload your black-ink running-hand signature into the Signature panel and use Clean White Paper for crisp contrast.",
          "Confirm the green Ready for NTA Portal badge and download both JPG files ready for immediate submission."
        ],
        "tips": [
          "Make sure both ears are clearly visible with no cap, mask, or tinted glasses.",
          "NTA only accepts JPG/JPEG format—uploading PNG or WebP here automatically converts it to JPG."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Is Name and Date of Photo required for NEET UG and JEE Main?",
        "answer": "NTA allows plain white-background photos and also accepts photos bearing the candidate’s Name and Date of taking the photograph on a clean white strip—especially helpful for NEET UG verification. You can toggle it on or off anytime."
      },
      {
        "question": "What does NTA mean by \"80% face coverage without mask\"?",
        "answer": "Your face from chin to crown should occupy most of the vertical portrait frame rather than showing half your torso. Use our zoom slider and oval alignment guide inside the Photo cropper to frame your face cleanly."
      },
      {
        "question": "Can I upload a PNG image on the NTA portal?",
        "answer": "No, NTA portals strictly require JPG/JPEG format. You can upload a PNG, WebP, or HEIC/JPG photo into ExamPhotoKit, and it automatically converts and compresses it into a standard JPG file."
      },
      {
        "question": "Why does the NTA portal say \"Signature size should be between 4KB and 30KB\"?",
        "answer": "Raw phone photos of signatures are usually 500 KB to 3 MB. ExamPhotoKit resizes your signature to 140 × 60 px and automatically optimizes the JPEG file to land comfortably between 4 KB and 30 KB."
      },
      {
        "question": "Can I use this preset for CUET UG/PG and UGC NET forms?",
        "answer": "Yes. CUET UG, CUET PG, UGC NET, JEE Main, and NEET UG all accept JPG passport photos (10–200 KB) and signatures (4–30 KB) formatted with this NTA preset."
      }
    ]
  },
  {
    "id": "custom",
    "path": "/custom-exam-photo-resizer",
    "legacySlugs": ["custom", "custom-size", "custom-photo-resizer"],
    "navLabel": "Custom Size Mode",
    "title": "Custom Photo & Signature Resizer (px, cm, KB) | ExamPhotoKit",
    "description": "Resize any photo or signature to custom width, height in pixels or cm, DPI & exact min/max KB range locally in your browser. Free, fast & 100% private.",
    "h1": "Custom Exam Photo & Signature Resizer (px, cm & Exact KB)",
    "summary": "Enter any custom width, height (pixels or centimeters at 100/200/300 DPI), and exact min/max KB limits for state PSC, police, university, scholarship, or visa forms.",
    "category": "Any Portal / Form",
    "dimensionsSummary": "Custom px / cm & KB",
    "guideSections": [
      {
        "heading": "Custom Photo & Signature Resizer for State Exams, Scholarships & Portals",
        "paragraphs": [
          "Not every Indian recruitment form follows central SSC or IBPS standards. State Public Service Commissions (UPPSC, BPSC, MPSC, TNPSC, RPSC, KPSC), police constable portals, university admission forms, scholarship sites, and municipal job portals each publish their own unique pixel dimensions, centimeter measurements, and strict kilobyte caps.",
          "ExamPhotoKit’s Custom Size Mode gives you complete precision over both your Passport Photo and Signature simultaneously. Enter your required width and height directly in pixels (px) or switch units to centimeters (cm) at 100, 200, or 300 DPI—our engine locks the crop frame to that exact aspect ratio so your image is never stretched.",
          "Set your minimum and maximum KB limits, optionally attach a Name & Date of Photo (DOP) strip, and let our iterative binary-search JPEG compressor dial in the sharpest possible image strictly within your target range—completely offline inside your browser."
        ]
      },
      {
        "heading": "How to Use Custom px, cm & KB Size Mode",
        "paragraphs": [
          "Match any official government notification, university portal, or visa photo guideline accurately."
        ],
        "steps": [
          "Choose Pixels (px) or Centimeters (cm) in the Custom Dimensions bar above the workspace.",
          "Enter the exact Width, Height, Min KB, and Max KB stated in your official exam or scholarship notification.",
          "Upload your photo and signature, then pan, zoom, rotate, or toggle Fit with White Background as needed.",
          "Optionally add a Name & Date of Photo (DOP) strip for forms requiring dated portraits.",
          "Check the green verification badge confirming exact pixel dimensions and target KB, then click Download JPG."
        ],
        "tips": [
          "If your notification only lists a maximum KB (e.g., \"under 50 KB\"), set Min KB to 1 or 5 and Max KB to 50.",
          "Switch to 300 DPI when converting centimeters to pixels for print-grade KYC portals."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How does Custom Mode convert centimeters (cm) to pixels (px)?",
        "answer": "ExamPhotoKit converts centimeters to pixels using the standard formula: pixels = (cm / 2.54) × DPI. By default we use 200 DPI (the standard across Indian government portals), and you can switch to 300 DPI or 100 DPI anytime."
      },
      {
        "question": "What if my form only specifies a Maximum KB (like \"under 50 KB\") with no minimum?",
        "answer": "Simply set Min KB to 1 or 5 and Max KB to 50. Our binary-search engine will preserve the highest possible image quality that stays cleanly under 50 KB."
      },
      {
        "question": "Can I resize a signature for UPPSC, BPSC, MPSC, or Police Recruitment here?",
        "answer": "Yes! Just type the exact width, height, and KB limits printed in your state notification into Custom Size Mode—for example 3.5 cm × 1.5 cm or 150 × 60 px—and download immediately."
      },
      {
        "question": "Why does the output remain sharp even when compressing under 20 KB?",
        "answer": "Our iterative binary-search compressor tests 12 precision quality levels via HTML5 Canvas to pick the exact highest JPEG quality that satisfies your KB cap rather than blindly over-compressing."
      },
      {
        "question": "Does Custom Size Mode work on mobile phones without installing an app?",
        "answer": "Yes. Everything runs in any modern mobile or desktop browser with full touch-drag cropping and 1-click JPG download."
      }
    ]
  }
];

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  const trimmed = pathname.replace(/\/+$/, "").toLowerCase();
  return trimmed || "/";
}

export function getToolSeoById(id: string | null | undefined): ToolSeoEntry {
  if (!id) return TOOLS_SEO[0];
  const normalized = id.trim().toLowerCase();
  return (
    TOOLS_SEO.find(
      (tool) =>
        tool.id === normalized ||
        tool.legacySlugs.includes(normalized) ||
        tool.path === `/${normalized}`
    ) || TOOLS_SEO[0]
  );
}

export function getToolSeoByPath(pathname: string): ToolSeoEntry | null {
  const clean = normalizePathname(pathname);
  if (clean === "/") return TOOLS_SEO[0];
  const slug = clean.slice(1);
  return (
    TOOLS_SEO.find(
      (tool) => tool.path === clean || tool.id === slug || tool.legacySlugs.includes(slug)
    ) || null
  );
}

export function getCanonicalUrlForTool(tool: ToolSeoEntry): string {
  return tool.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${tool.path}`;
}
