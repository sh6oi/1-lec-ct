import { LECTURE_8_QUESTIONS, LECTURE_8_SLIDES } from './ctLecture8Data';

export type LectureId = 'lec-7' | 'lec-8';
export type ExamSourceId = '23-24-1st' | '23-24-2nd' | '24-25-1st';
export type MatchType = 'direct' | 'related';
export type ChoiceLetter = 'A' | 'B' | 'C' | 'D' | 'E';

export interface QuestionChoice {
  letter: ChoiceLetter;
  text: string;
}

export interface ExtractedQuestion {
  id: number;
  examSource: ExamSourceId;
  examFileName: string;
  examLabelAr: string;
  examLabelEn: string;
  originalQNum: string;
  matchType: MatchType;
  topicId: string;
  topicAr: string;
  topicEn: string;
  question: string;
  choices: QuestionChoice[];
  correctLetter: ChoiceLetter;
  explanationAr: string;
  lectureSlideNumber: number;
  lectureSlideRef: string;
  lectureSectionTitle: string;
  lectureExcerpt: string;
  highlightPhrase: string;
}

export interface LectureSlideSummary {
  slideNumber: number;
  pageLabel: string;
  titleEn: string;
  titleAr: string;
  verbatimText: string;
  keyPointsAr: string[];
}

export const LECTURE_METADATA = {
  universityEn: 'AlAlayen Iraqi University',
  universityAr: 'جامعة العين العراقية',
  collegeEn: 'College of Health and Medical Technologies · Radiological Technics Department',
  collegeAr: 'كلية التقنيات الصحية والطبية · قسم تقنيات الأشعة',
  courseEn: 'Computed Tomography Equipment Techniques — Lec. 7 (CT-Scan)',
  courseAr: 'تقنيات أجهزة التصوير المقطعي المحوسب — المحاضرة السابعة',
  lecturerEn: 'Dr. Awsam A. Marza',
  lecturerAr: 'د. أوسم أ. مرزة',
  academicYear: '2nd Academic Year · 2026–2027',
  sourceLectureFile: 'lec_7._CT-Scan_df419460.pdf',
  examFiles: [
    {
      id: '23-24-1st' as ExamSourceId,
      fileName: '23-24_1st_attempt.pdf',
      labelAr: 'امتحان 2023–2024 · الدور الأول',
      labelEn: '2023–2024 · 1st Attempt',
      totalInFile: 109,
    },
    {
      id: '23-24-2nd' as ExamSourceId,
      fileName: '23-24_2nd_attempt.pdf',
      labelAr: 'امتحان 2023–2024 · الدور الثاني',
      labelEn: '2023–2024 · 2nd Attempt',
      totalInFile: 110,
    },
    {
      id: '24-25-1st' as ExamSourceId,
      fileName: '24-25_1st_attempt.pdf',
      labelAr: 'امتحان 2024–2025 · الدور الأول',
      labelEn: '2024–2025 · 1st Attempt',
      totalInFile: 100,
    },
  ],
};

export const HUB_HEADING_AR =
  'الاسئلة الوزارية الخاصة بمادة تقنيات أجهزة التصوير المقطعي المحوسب';

export const MAIN_HEADING_AR =
  'الاسئلة الوزارية الخاصة بمادة تقنيات أجهزة التصوير المقطعي المحوسب بالمحاضرة 7';

export const FOOTER_CREDITS: readonly string[] = [
  'Dr.AwsamA.Marza',
  'B.sc . Mojtaba kareem',
  'B.sc haneen maytham',
];

export const DESIGNER_INSTAGRAM_URL =
  'https://www.instagram.com/mojtabakr1.sc?jplx=ZjBkdGpraHR0M3cx';
export const DESIGNER_INSTAGRAM_HANDLE = '@mojtabakr1.sc';

export interface LectureCatalogItem {
  id: LectureId;
  titleAr: string;
  codeEn: string;
  descriptionAr: string;
  questionCount: number;
}

export interface LectureDataset extends LectureCatalogItem {
  shortCodeEn: string;
  pdfCoverCodeEn: string;
  headingAr: string;
  topicSubtitleAr: string;
  sourceFileName: string;
  downloadFilePrefix: string;
  searchPlaceholderHintAr: string;
  slides: LectureSlideSummary[];
  questions: ExtractedQuestion[];
}

export const LECTURES_CATALOG: LectureCatalogItem[] = [
  {
    id: 'lec-7',
    titleAr: 'المحاضرة السابعة',
    codeEn: 'CT-Scan · Lec. 7',
    descriptionAr:
      'الأسئلة الوزارية المستخرجة من امتحانات الأعوام السابقة المرتبطة بالمحاضرة السابعة (مبادئ ومكونات التصوير المقطعي) مع الإجابات الصحيحة والنصوص المرجعية.',
    questionCount: 21,
  },
  {
    id: 'lec-8',
    titleAr: 'المحاضرة الثامنة',
    codeEn: 'CT-Scan · Lec. 8',
    descriptionAr:
      'الأسئلة الوزارية المستخرجة من امتحانات الأعوام السابقة المرتبطة بالمحاضرة الثامنة (أجيال أجهزة التصوير المقطعي المحوسب 1st–5th / EBCT) مع الإجابات والنصوص المرجعية.',
    questionCount: LECTURE_8_QUESTIONS.length,
  },
];

export const LECTURE_SLIDES: LectureSlideSummary[] = [
  {
    slideNumber: 3,
    pageLabel: 'Slide 3 · Lec.1 Page 2',
    titleEn: 'Introduction & Terminology of CT',
    titleAr: 'مقدمة ومصطلحات التصوير المقطعي المحوسب',
    verbatimText:
      'Computed tomography (CT) is an imaging procedure that uses special x-ray equipment to create detailed pictures, or scans, of areas inside the body. It is also called computerized tomography, or computerized axial tomography (CAT). The term tomography comes from the Greek words tomos (a cut, a slice, or a section) and graphein (to write or record). Computed tomography (CT) is noninvasive and produces cross-sectional images of the body. Each cross-sectional image represents a "slice" of the person being imaged, like the slices in a loaf of bread.',
    keyPointsAr: [
      'يُعرف التصوير المقطعي أيضاً باسم Computerized Tomography أو Computerized Axial Tomography (CAT).',
      'كلمة Tomography مشتقة من اليونانية: tomos (شريحة/مقطع) و graphein (كتابة/تسجيل).',
      'إجراء غير باضع (Noninvasive) ينتج صوراً مقطعية عرضية (Cross-sectional slices) لأغراض تشخيصية وعلاجية.',
    ],
  },
  {
    slideNumber: 4,
    pageLabel: 'Slide 4 · Lec.1 Page 3',
    titleEn: 'Limitations of Film-Based Radiography (Superimposition)',
    titleAr: 'قصور التصوير الشعاعي التقليدي — تراكب التراكيب',
    verbatimText:
      'The major shortcoming of radiography is the super-imposition of all structures on the film, which makes it difficult and sometimes impossible to distinguish a particular detail (Fig. 1). This is especially true when structures differ only slightly in density, as is often the case with some tumors and their surrounding tissues.',
    keyPointsAr: [
      'العيب الرئيسي للتصوير الشعاعي التقليدي هو تراكب (Superimposition) جميع التراكيب فوق بعضها على الفيلم.',
      'تزداد صعوبة التمييز عندما تتقارب التراكيب في الكثافة كما في الأورام والأنسجة الرخوة المحيطة بها.',
    ],
  },
  {
    slideNumber: 5,
    pageLabel: 'Slide 5 · Lec.1 Page 4',
    titleEn: 'Qualitative vs. Quantitative Limitation',
    titleAr: 'القصور الثاني — التصوير الشعاعي عملية نوعية وليست كمية',
    verbatimText:
      'A second limitation is that radiography is a qualitative rather than quantitative process (Fig. 2). It is difficult to distinguish between a homogeneous object of nonuniform thickness and a heterogeneous object (Fig. 2) (includes bone, soft tissue, and air) of uniform thickness.',
    keyPointsAr: [
      'التصوير الشعاعي التقليدي عملية نوعية (Qualitative) وليست كمية (Quantitative).',
      'يصعب التمييز بين جسم متجانس غير منتظم السماكة وجسم غير متجانس (عظم، نسيج رخو، هواء) منتظم السماكة.',
    ],
  },
  {
    slideNumber: 6,
    pageLabel: 'Slide 6 · Lec.1 Page 5',
    titleEn: 'Limitations of Conventional (Geometric) Tomography',
    titleAr: 'قصور التصوير المقطعي التقليدي (الهندسي)',
    verbatimText:
      'The problem of superimposition in radiography can be somewhat overcome by conventional tomography. The most common method of conventional tomography is sometimes referred to as geometric tomography to distinguish it from CT (Fig. 3). The limitations of tomography include persistent image blurring that cannot be completely removed, degradation of image contrast because of the presence of scattered radiation created by the open geometry of the x-ray beam, and other problems resulting from film-screen combinations.',
    keyPointsAr: [
      'يحاول التصوير المقطعي الهندسي تقليل التراكب عبر تحريك الأنبوب والفيلم باتجاهين متعاكسين.',
      'من عيوبه: استمرار التغبيش (Persistent blurring) وتدهور التباين بسبب الإشعاع المبعثر (Scattered radiation).',
    ],
  },
  {
    slideNumber: 7,
    pageLabel: 'Slide 7 · Lec.1 Page 6',
    titleEn: 'Soft-Tissue Subject Contrast & Film Sensitivity',
    titleAr: 'تباين الأنسجة الرخوة وحساسية الفيلم الشعاعي',
    verbatimText:
      'In addition, both radiography and tomography fail to adequately demonstrate slight differences in subject contrast, which are characteristic of soft tissue. Radiographic film is not sensitive enough to resolve these small differences because typical film-screen combinations used today can only discriminate x-ray intensity differences of 5% to 10%.',
    keyPointsAr: [
      'يفشل كل من التصوير الشعاعي والمقطعي التقليدي في إظهار الفروقات الطفيفة في تباين الأنسجة الرخوة.',
      'الفيلم الشعاعي لا يميّز إلا فروقات شدة أشعة تتراوح بين 5% و 10%.',
    ],
  },
  {
    slideNumber: 8,
    pageLabel: 'Slide 8 · Lec.1 Page 7',
    titleEn: 'Digital Postprocessing, Contrast Adjustment & 3D Display',
    titleAr: 'المعالجة الرقمية وتعديل التباين وإعادة التشكيل ثلاثي الأبعاد',
    verbatimText:
      'The limitations of radiography and tomography result in the inability of film to image very small differences in tissue contrast. In addition, contrast cannot be adjusted after it has been recorded on the film. Digital imaging modalities such as CT, for example, can alter the contrast to suit the needs of the human observer (radiologists and technologists) by use of various digital image postprocessing techniques. The cross-sectional images generated during a CT scan can be reformatted in multiple planes, and can even generate three-dimensional images which can be viewed on a computer monitor, printed on film or transferred to electronic media.',
    keyPointsAr: [
      'لا يمكن تعديل التباين بعد تسجيله على الفيلم التقليدي، بعكس CT الذي يعدّله رقمياً بعد التصوير.',
      'يمكن إعادة تشكيل الصور بعدة مستويات وإنتاج صور ثلاثية الأبعاد وعرضها وحفظها وطباعتها.',
    ],
  },
  {
    slideNumber: 9,
    pageLabel: 'Slide 9 · Lec.1 Page 8',
    titleEn: 'Two Significant Ways CT Differs from Conventional Radiography',
    titleAr: 'أبرز فرقين بين التصوير المقطعي والتصوير الشعاعي التقليدي',
    verbatimText:
      'CT differs from the conventional radiography in two significant ways: First, CT forms a cross-sectional image, eliminating the superimposition of structures that occurs in plane film imaging because of compression of 3D body structures onto the two-dimensional recording system. Second, the sensitivity of CT to subtle differences in x-ray attenuation is at least a factor of 10 higher than normally achieved by screen-film recording systems because of the virtual elimination of scatter.',
    keyPointsAr: [
      'أولاً: يلغي تراكب التراكيب عبر تكوين صور مقطعية عرضية بدل ضغط البنية ثلاثية الأبعاد على فيلم ثنائي الأبعاد.',
      'ثانياً: حساسية CT للفروقات الدقيقة في توهين الأشعة السينية أعلى بعشر مرات على الأقل بفضل التخلص شبه التام من التبعثر.',
    ],
  },
  {
    slideNumber: 10,
    pageLabel: 'Slide 10 · Lec.1 Page 9',
    titleEn: 'Purpose of CT Scan & Digital Geometry Technique',
    titleAr: 'أهداف فحص CT وتقنية المعالجة الهندسية الرقمية',
    verbatimText:
      'CT-scans provide detailed cross-sectional images of various internal structures, for example, internal organs, blood vessels, bones, soft tissue etc., and can be used for: Diagnostic purposes; Guidance for specific treatment or further tests (surgeries, biopsies and radiation therapy); Detection and monitoring of conditions (Cancer, heart disease, lung nodules, liver masses). Technique: Digital geometry processing is used to generate a three-dimensional image of the inside of an object from a large series of two-dimensional X-ray images taken around a single axis of rotation.',
    keyPointsAr: [
      'تُستخدم فحوصات CT للتشخيص، توجيه الإجراءات العلاجية والخزعات، وكشف ومتابعة الأورام وأمراض القلب.',
      'تعتمد التقنية على المعالجة الهندسية الرقمية لتوليد صورة ثلاثية الأبعاد من سلسلة صور ثنائية الأبعاد حول محور دوران واحد.',
    ],
  },
  {
    slideNumber: 11,
    pageLabel: 'Slide 11 · Lec.1 Page 10',
    titleEn: 'Patient Couch, Scanner Gantry & Computer System',
    titleAr: 'طاولة المريض، البوابة الدوارة (Gantry)، ونظام الحاسوب',
    verbatimText:
      'In the circular opening a flat "patient couch (table)" is mounted, the diameter measures between 24-28 inches. The table moves the patient into the gantry and the x-ray tube rotates around the patient. The scanner gantry contains the rotating portion that holds the X-ray tube generator and the detector array. As x-rays pass through the patient to the detectors, a computer system acquires and performs the necessary calculations to go from measurements to a viewable image.',
    keyPointsAr: [
      'قطر فتحة الطاولة الدائرية يتراوح بين 24–28 إنش.',
      'تحتوي البوابة (Gantry) على الجزء الدوّار الذي يضم أنبوب ومولّد الأشعة السينية ومصفوفة الكواشف.',
      'يقوم نظام الحاسوب باستلام القياسات وإجراء الحسابات اللازمة لتحويلها إلى صورة قابلة للعرض.',
    ],
  },
  {
    slideNumber: 12,
    pageLabel: 'Slide 12 · Lec.1 Page 11',
    titleEn: 'Cross-Sectional Slice per Rotation & Profiles',
    titleAr: 'الحصول على شريحة مقطعية لكل دورة كاملة والـ Profiles',
    verbatimText:
      'One cross sectional slice of the body is obtained for each complete rotation. Multiple shots are taken as the scanner rotates and these are called "profiles". Within one rotation about 1,000 profiles are acquired. A two dimensional image (slice) is formed when a full set of profiles from each rotation that are analyzed by a computer are compiled.',
    keyPointsAr: [
      'يتم الحصول على شريحة مقطعية عرضية واحدة لكل دورة كاملة للماسح.',
      'تُلتقط نحو 1,000 لقطة (Profiles) خلال الدورة الواحدة، ويحللها الحاسوب ويجمعها لتكوين الصورة الثنائية الأبعاد.',
    ],
  },
];

export const EXTRACTED_QUESTIONS: ExtractedQuestion[] = [
  {
    id: 1,
    examSource: '23-24-1st',
    examFileName: '23-24_1st_attempt.pdf',
    examLabelAr: 'امتحان 2023–2024 · الدور الأول',
    examLabelEn: '23–24 · 1st Attempt',
    originalQNum: 'Q1',
    matchType: 'direct',
    topicId: 'radiography-limitations',
    topicAr: 'قصور التصوير الشعاعي التقليدي (التراكب)',
    topicEn: 'Limitations of Film-Based Radiography',
    question: 'Which of the following is an essential shortcoming of radiography?',
    choices: [
      { letter: 'A', text: 'Image fog due to tube motion' },
      { letter: 'B', text: 'Contrast degradation since low kVP techniques are used' },
      { letter: 'C', text: 'Superimposition of structures' },
      { letter: 'D', text: 'The presence of blur images due to anode movement' },
      { letter: 'E', text: 'Short exposure time' },
    ],
    correctLetter: 'C',
    explanationAr:
      'العيب الأساسي للتصوير الشعاعي التقليدي هو تراكب التراكيب (Superimposition of structures) فوق بعضها على الفيلم ثنائي الأبعاد مما يصعّب تمييز التفاصيل الدقيقة.',
    lectureSlideNumber: 4,
    lectureSlideRef: 'Slide 4 · Lec.1 Page 3',
    lectureSectionTitle: 'Limitations of Film-Based Radiography',
    lectureExcerpt:
      'The major shortcoming of radiography is the super-imposition of all structures on the film, which makes it difficult and sometimes impossible to distinguish a particular detail (Fig. 1). This is especially true when structures differ only slightly in density, as is often the case with some tumors and their surrounding tissues.',
    highlightPhrase: 'The major shortcoming of radiography is the super-imposition of all structures on the film',
  },
  {
    id: 2,
    examSource: '24-25-1st',
    examFileName: '24-25_1st_attempt.pdf',
    examLabelAr: 'امتحان 2024–2025 · الدور الأول',
    examLabelEn: '24–25 · 1st Attempt',
    originalQNum: 'Q2',
    matchType: 'direct',
    topicId: 'ct-terminology',
    topicAr: 'مقدمة ومسميات التصوير المقطعي',
    topicEn: 'Introduction & Terminology of CT',
    question: 'CT is commonly referred to as all of the following names EXCEPT:',
    choices: [
      { letter: 'A', text: 'Computerized axial tomography' },
      { letter: 'B', text: 'Computed tomography' },
      { letter: 'C', text: 'CAT-scan' },
      { letter: 'D', text: 'PET-CT' },
      { letter: 'E', text: 'Digital subtraction angiography' },
    ],
    correctLetter: 'E',
    explanationAr:
      'يُعرف التصوير المقطعي بـ Computed Tomography و Computerized Axial Tomography و CAT-scan (وتُدمج تقنيته في PET-CT)، بينما Digital Subtraction Angiography (DSA) تقنية تصوير أوعية مختلفة تماماً.',
    lectureSlideNumber: 3,
    lectureSlideRef: 'Slide 3 · Lec.1 Page 2',
    lectureSectionTitle: 'Introduction',
    lectureExcerpt:
      'Computed tomography (CT) is an imaging procedure that uses special x-ray equipment to create detailed pictures, or scans, of areas inside the body. It is also called computerized tomography, or computerized axial tomography (CAT).',
    highlightPhrase: 'also called computerized tomography, or computerized axial tomography (CAT)',
  },
  {
    id: 3,
    examSource: '23-24-1st',
    examFileName: '23-24_1st_attempt.pdf',
    examLabelAr: 'امتحان 2023–2024 · الدور الأول',
    examLabelEn: '23–24 · 1st Attempt',
    originalQNum: 'Q8',
    matchType: 'direct',
    topicId: 'cross-sectional',
    topicAr: 'الصور المقطعية العرضية مقابل الفيلم المسطح',
    topicEn: 'Cross-Sectional Imaging vs. Plane Film',
    question: 'Which of the following does not produce a transverse axial sectional image?',
    choices: [
      { letter: 'A', text: 'Computed tomography' },
      { letter: 'B', text: 'Conventional tomography' },
      { letter: 'C', text: 'Conventional radiography' },
      { letter: 'D', text: 'Computerized axial tomography' },
      { letter: 'E', text: 'EBCT' },
    ],
    correctLetter: 'C',
    explanationAr:
      'التصوير الشعاعي التقليدي (Conventional radiography) لا ينتج صوراً مقطعية عرضية، بل يضغط البنية ثلاثية الأبعاد للجسم على نظام تسجيل ثنائي الأبعاد (فيلم مسطح) مسبباً التراكب.',
    lectureSlideNumber: 9,
    lectureSlideRef: 'Slide 9 · Lec.1 Page 8',
    lectureSectionTitle: 'How CT Differs from Conventional Radiography',
    lectureExcerpt:
      'First, CT forms a cross-sectional image, eliminating the superimposition of structures that occurs in plane film imaging because of compression of 3D body structures onto the two-dimensional recording system.',
    highlightPhrase: 'CT forms a cross-sectional image, eliminating the superimposition of structures that occurs in plane film imaging',
  },
  {
    id: 4,
    examSource: '23-24-2nd',
    examFileName: '23-24_2nd_attempt.pdf',
    examLabelAr: 'امتحان 2023–2024 · الدور الثاني',
    examLabelEn: '23–24 · 2nd Attempt',
    originalQNum: 'Q104',
    matchType: 'direct',
    topicId: 'cross-sectional',
    topicAr: 'الصور المقطعية العرضية مقابل الفيلم المسطح',
    topicEn: 'Cross-Sectional Imaging vs. Plane Film',
    question: "One of the following doesn't produce a transverse axial sectional image:",
    choices: [
      { letter: 'A', text: 'Computed tomography' },
      { letter: 'B', text: 'PET-CT' },
      { letter: 'C', text: 'Conventional radiography' },
      { letter: 'D', text: 'Computerized axial tomography' },
      { letter: 'E', text: 'EBCT' },
    ],
    correctLetter: 'C',
    explanationAr:
      'جميع الخيارات الأخرى (CT, PET-CT, CAT, EBCT) تنتج مقاطع عرضية محورية (Transverse axial sections)، بينما Conventional radiography ينتج صورة إسقاطية مسطحة فقط.',
    lectureSlideNumber: 3,
    lectureSlideRef: 'Slide 3 & 9 · Lec.1 Pages 2 & 8',
    lectureSectionTitle: 'Introduction & CT vs. Conventional Radiography',
    lectureExcerpt:
      'Computed tomography (CT) is noninvasive and produces cross-sectional images of the body. First, CT forms a cross-sectional image, eliminating the superimposition of structures that occurs in plane film imaging because of compression of 3D body structures onto the two-dimensional recording system.',
    highlightPhrase: 'produces cross-sectional images of the body',
  },
  {
    id: 5,
    examSource: '23-24-1st',
    examFileName: '23-24_1st_attempt.pdf',
    examLabelAr: 'امتحان 2023–2024 · الدور الأول',
    examLabelEn: '23–24 · 1st Attempt',
    originalQNum: 'Q76',
    matchType: 'direct',
    topicId: 'qualitative-process',
    topicAr: 'التصوير الشعاعي كعملية نوعية وليست كمية',
    topicEn: 'Qualitative vs. Quantitative Process',
    question: 'Conventional radiography is a qualitative; that mean:',
    choices: [
      { letter: 'A', text: 'Radiographic film is sensitive to resolve small differences in soft tissue' },
      { letter: 'B', text: 'Eliminating the superimposition of structures that occurs in plane film' },
      { letter: 'C', text: 'It is difficult to distinguish between bone and soft tissue' },
      { letter: 'D', text: 'Contrast can be adjusted after it has been recorded on the film' },
      { letter: 'E', text: 'Demonstrates slight differences in subject contrast' },
    ],
    correctLetter: 'C',
    explanationAr:
      'لأن التصوير الشعاعي عملية نوعية وليست كمية، يصعب التمييز بين جسم متجانس متغير السماكة وجسم غير متجانس (يحتوي عظماً ونسيجاً رخواً وهواءً) منتظم السماكة؛ كما أن بقية الخيارات مناقضة تماماً لما ذكرته المحاضرة.',
    lectureSlideNumber: 5,
    lectureSlideRef: 'Slide 5 · Lec.1 Page 4',
    lectureSectionTitle: 'Qualitative Rather Than Quantitative Process',
    lectureExcerpt:
      'A second limitation is that radiography is a qualitative rather than quantitative process (Fig. 2). It is difficult to distinguish between a homogeneous object of nonuniform thickness and a heterogeneous object (Fig. 2) (includes bone, soft tissue, and air) of uniform thickness.',
    highlightPhrase: 'radiography is a qualitative rather than quantitative process (Fig. 2). It is difficult to distinguish',
  },
  {
    id: 6,
    examSource: '23-24-1st',
    examFileName: '23-24_1st_attempt.pdf',
    examLabelAr: 'امتحان 2023–2024 · الدور الأول',
    examLabelEn: '23–24 · 1st Attempt',
    originalQNum: 'Q21',
    matchType: 'direct',
    topicId: 'ct-overcomes-limitations',
    topicAr: 'كيف يتغلب CT على قصور التصوير التقليدي',
    topicEn: 'How CT Overcomes Radiography & Tomography',
    question: 'CT overcomes the limitations of radiography and tomography by:',
    choices: [
      { letter: 'A', text: 'Reducing the problem of superimposition' },
      { letter: 'B', text: 'Improving the contrast of the image' },
      { letter: 'C', text: 'Using quantitative detectors' },
      { letter: 'D', text: 'Reducing the exposure time' },
      { letter: 'E', text: 'All are correct' },
    ],
    correctLetter: 'E',
    explanationAr:
      'يتغلب التصوير المقطعي على قيود التصوير الشعاعي والمقطعي التقليدي بإلغاء التراكب، تحسين التباين بحساسية أعلى بـ 10 مرات وإمكانية تعديله رقمياً، واستخدام قياسات كمية دقيقة — ووفق نموذج الامتحان المعتمد الإجابة الشاملة هي All are correct.',
    lectureSlideNumber: 9,
    lectureSlideRef: 'Slides 5, 8 & 9 · Lec.1 Pages 4, 7 & 8',
    lectureSectionTitle: 'CT vs. Conventional Radiography & Tomography',
    lectureExcerpt:
      'First, CT forms a cross-sectional image, eliminating the superimposition of structures that occurs in plane film imaging. Second, the sensitivity of CT to subtle differences in x-ray attenuation is at least a factor of 10 higher than normally achieved by screen-film recording systems. Digital imaging modalities such as CT can alter the contrast to suit the needs of the human observer.',
    highlightPhrase: 'eliminating the superimposition of structures',
  },
  {
    id: 7,
    examSource: '23-24-1st',
    examFileName: '23-24_1st_attempt.pdf',
    examLabelAr: 'امتحان 2023–2024 · الدور الأول',
    examLabelEn: '23–24 · 1st Attempt',
    originalQNum: 'Q74',
    matchType: 'direct',
    topicId: 'digital-display',
    topicAr: 'المعالجة الرقمية والعرض والحفظ والطباعة',
    topicEn: 'Digital Postprocessing, Display & Storage',
    question: 'In CT after the images have been reconstructed, they are displayed on monitors that allow the operators to:',
    choices: [
      { letter: 'A', text: 'Manipulate' },
      { letter: 'B', text: 'Store' },
      { letter: 'C', text: 'Record' },
      { letter: 'D', text: 'All are allowed by operator' },
      { letter: 'E', text: 'Only manipulation allowed' },
    ],
    correctLetter: 'D',
    explanationAr:
      'تتيح الأنظمة الرقمية في CT للمشغّل تعديل الصورة والتباين ومعالجتها (Manipulate)، وعرضها وطباعتها/تسجيلها على فيلم (Record)، ونقلها وحفظها في الوسائط الإلكترونية (Store).',
    lectureSlideNumber: 8,
    lectureSlideRef: 'Slide 8 · Lec.1 Page 7',
    lectureSectionTitle: 'Digital Postprocessing & Image Display',
    lectureExcerpt:
      'Digital imaging modalities such as CT, for example, can alter the contrast to suit the needs of the human observer (radiologists and technologists) by use of various digital image postprocessing techniques. The cross-sectional images generated during a CT scan can be reformatted in multiple planes, and can even generate three-dimensional images which can be viewed on a computer monitor, printed on film or transferred to electronic media.',
    highlightPhrase: 'viewed on a computer monitor, printed on film or transferred to electronic media',
  },
  {
    id: 8,
    examSource: '23-24-1st',
    examFileName: '23-24_1st_attempt.pdf',
    examLabelAr: 'امتحان 2023–2024 · الدور الأول',
    examLabelEn: '23–24 · 1st Attempt',
    originalQNum: 'Q33',
    matchType: 'direct',
    topicId: 'gantry-components',
    topicAr: 'مكونات البوابة الدوارة (Gantry)',
    topicEn: 'Scanner Gantry Architecture',
    question: 'Which of the following houses the x-ray tube and detectors?',
    choices: [
      { letter: 'A', text: 'The gantry' },
      { letter: 'B', text: 'The protective housing of the x-ray tube' },
      { letter: 'C', text: 'The generator' },
      { letter: 'D', text: 'The detector box' },
      { letter: 'E', text: 'Data acquisition system' },
    ],
    correctLetter: 'A',
    explanationAr:
      'تحتوي البوابة (The gantry) على الجزء الدوّار الذي يضم أنبوب ومولّد الأشعة السينية ومصفوفة الكواشف التي تدور حول المريض.',
    lectureSlideNumber: 11,
    lectureSlideRef: 'Slide 11 · Lec.1 Page 10',
    lectureSectionTitle: 'Patient Couch & Scanner Gantry',
    lectureExcerpt:
      'The table moves the patient into the gantry and the x-ray tube rotates around the patient. The scanner gantry contains the rotating portion that holds the X-ray tube generator and the detector array.',
    highlightPhrase: 'The scanner gantry contains the rotating portion that holds the X-ray tube generator and the detector array.',
  },
  {
    id: 9,
    examSource: '24-25-1st',
    examFileName: '24-25_1st_attempt.pdf',
    examLabelAr: 'امتحان 2024–2025 · الدور الأول',
    examLabelEn: '24–25 · 1st Attempt',
    originalQNum: 'Q32',
    matchType: 'direct',
    topicId: 'gantry-components',
    topicAr: 'مكونات البوابة الدوارة (Gantry)',
    topicEn: 'Scanner Gantry Architecture',
    question: 'Where is the high-frequency generator often located in a modern CT scanner?',
    choices: [
      { letter: 'A', text: 'Inside the gantry' },
      { letter: 'B', text: 'Just outside the scan room' },
      { letter: 'C', text: 'Beneath the CT table' },
      { letter: 'D', text: "Inside the operator's console" },
      { letter: 'E', text: 'In the computer room' },
    ],
    correctLetter: 'A',
    explanationAr:
      'ذكرت المحاضرة صراحةً أن البوابة (Gantry) تحتوي على الجزء الدوّار الذي يحمل مولّد أنبوب الأشعة السينية (X-ray tube generator) ومصفوفة الكواشف.',
    lectureSlideNumber: 11,
    lectureSlideRef: 'Slide 11 · Lec.1 Page 10',
    lectureSectionTitle: 'Patient Couch & Scanner Gantry',
    lectureExcerpt:
      'The scanner gantry contains the rotating portion that holds the X-ray tube generator and the detector array.',
    highlightPhrase: 'holds the X-ray tube generator and the detector array',
  },
  {
    id: 10,
    examSource: '24-25-1st',
    examFileName: '24-25_1st_attempt.pdf',
    examLabelAr: 'امتحان 2024–2025 · الدور الأول',
    examLabelEn: '24–25 · 1st Attempt',
    originalQNum: 'Q8',
    matchType: 'direct',
    topicId: 'gantry-components',
    topicAr: 'مكونات البوابة مقابل نظام الحاسوب',
    topicEn: 'Gantry vs. Computer System',
    question: 'Which of the following is a component NOT normally located in the gantry of a modern CT system?',
    choices: [
      { letter: 'A', text: 'Solid-state detectors' },
      { letter: 'B', text: 'Pre-patient collimator' },
      { letter: 'C', text: 'X-ray tube' },
      { letter: 'D', text: 'Array processor' },
      { letter: 'E', text: 'Filters' },
    ],
    correctLetter: 'D',
    explanationAr:
      'معالج المصفوفات (Array processor) جزء من نظام الحاسوب المستقل الذي يعالج القياسات ويُجري الحسابات، وليس داخل البوابة (Gantry) التي تضم الأنبوب والمولّد والكواشف والمرشحات والمحددات.',
    lectureSlideNumber: 11,
    lectureSlideRef: 'Slide 11 · Lec.1 Page 10',
    lectureSectionTitle: 'Scanner Gantry & Computer System',
    lectureExcerpt:
      'The scanner gantry contains the rotating portion that holds the X-ray tube generator and the detector array. As x-rays pass through the patient to the detectors, A computer system acquires and performing the necessary calculations to go from measurements to a viewable image.',
    highlightPhrase: 'A computer system acquires and performing the necessary calculations',
  },
  {
    id: 11,
    examSource: '24-25-1st',
    examFileName: '24-25_1st_attempt.pdf',
    examLabelAr: 'امتحان 2024–2025 · الدور الأول',
    examLabelEn: '24–25 · 1st Attempt',
    originalQNum: 'Q56',
    matchType: 'direct',
    topicId: 'computer-reconstruction',
    topicAr: 'دور نظام الحاسوب وتكوين الصورة',
    topicEn: 'Computer System & Image Compilation',
    question: 'The role of the computer workstation in a CT scanner system is:',
    choices: [
      { letter: 'A', text: 'Controls the movement of the patient table' },
      { letter: 'B', text: 'Operates the X-ray generator during scans' },
      { letter: 'C', text: 'Manages the power supply to the gantry' },
      { letter: 'D', text: 'Processes and reconstructs data from scans' },
      { letter: 'E', text: 'It supports the patient during the scanning process' },
    ],
    correctLetter: 'D',
    explanationAr:
      'الدور الأساسي لنظام الحاسوب في CT هو استلام القياسات القادمة من الكواشف وإجراء الحسابات والتحليلات اللازمة لتجميع الـ Profiles وإعادة بناء الصورة المقطعية.',
    lectureSlideNumber: 11,
    lectureSlideRef: 'Slides 11 & 12 · Lec.1 Pages 10 & 11',
    lectureSectionTitle: 'Computer System & Profile Compilation',
    lectureExcerpt:
      'As x-rays pass through the patient to the detectors, A computer system acquires and performing the necessary calculations to go from measurements to a viewable image. A two dimensional image (slice) is formed when a full set of profiles from each rotation that are analyzed by a computer are compiled.',
    highlightPhrase: 'performing the necessary calculations to go from measurements to a viewable image',
  },
  {
    id: 12,
    examSource: '23-24-1st',
    examFileName: '23-24_1st_attempt.pdf',
    examLabelAr: 'امتحان 2023–2024 · الدور الأول',
    examLabelEn: '23–24 · 1st Attempt',
    originalQNum: 'Q12',
    matchType: 'direct',
    topicId: 'data-acquisition',
    topicAr: 'اكتساب البيانات عبر دوران الأنبوب والكواشف',
    topicEn: 'CT Data Acquisition & Rotation',
    question: 'Data acquisition in CT refers to:',
    choices: [
      { letter: 'A', text: 'Acquiring data from the pre-patient collimators' },
      { letter: 'B', text: 'Acquiring data from the computer' },
      { letter: 'C', text: 'Acquiring data from the patient through tube and detectors motion' },
      { letter: 'D', text: 'Acquiring data from the scattered rays' },
      { letter: 'E', text: 'Acquiring data from the bowtie filter' },
    ],
    correctLetter: 'C',
    explanationAr:
      'تتم عملية اكتساب البيانات أثناء دخول المريض في البوابة ودوران أنبوب الأشعة السينية ومصفوفة الكواشف حوله لالتقاط لقطات متعددة (Profiles) بعد نفاذ الأشعة عبر الجسم.',
    lectureSlideNumber: 11,
    lectureSlideRef: 'Slides 11 & 12 · Lec.1 Pages 10 & 11',
    lectureSectionTitle: 'Gantry Rotation & Profiles Acquisition',
    lectureExcerpt:
      'The table moves the patient into the gantry and the x-ray tube rotates around the patient. As x-rays pass through the patient to the detectors, A computer system acquires and performing the necessary calculations. Multiple shots are taken as the scanner rotates and these are called "profiles".',
    highlightPhrase: 'the x-ray tube rotates around the patient. As x-rays pass through the patient to the detectors',
  },
  {
    id: 13,
    examSource: '24-25-1st',
    examFileName: '24-25_1st_attempt.pdf',
    examLabelAr: 'امتحان 2024–2025 · الدور الأول',
    examLabelEn: '24–25 · 1st Attempt',
    originalQNum: 'Q52',
    matchType: 'direct',
    topicId: 'computer-reconstruction',
    topicAr: 'معالجة القياسات في نظام الحاسوب',
    topicEn: 'Computer Processing of Measurements',
    question: 'For image reconstruction, after transmission measurements have been collected by the detectors, they are sent to the computer firstly for:',
    choices: [
      { letter: 'A', text: 'Processing' },
      { letter: 'B', text: 'Display' },
      { letter: 'C', text: '3 - D monitoring' },
      { letter: 'D', text: 'Storing' },
      { letter: 'E', text: 'Wi-Fi sending' },
    ],
    correctLetter: 'A',
    explanationAr:
      'بمجرد جمع قياسات الأشعة النافذة عبر الكواشف، تُرسل أولاً إلى الحاسوب لمعالجتها وتحليلها حسابياً (Processing) قبل أن تصبح صورة مقطعية جاهزة للعرض أو الحفظ.',
    lectureSlideNumber: 11,
    lectureSlideRef: 'Slides 11 & 12 · Lec.1 Pages 10 & 11',
    lectureSectionTitle: 'Computer System & Profile Analysis',
    lectureExcerpt:
      'As x-rays pass through the patient to the detectors, A computer system acquires and performing the necessary calculations to go from measurements to a viewable image. A two dimensional image (slice) is formed when a full set of profiles from each rotation that are analyzed by a computer are compiled.',
    highlightPhrase: 'acquires and performing the necessary calculations to go from measurements to a viewable image',
  },
  {
    id: 14,
    examSource: '23-24-2nd',
    examFileName: '23-24_2nd_attempt.pdf',
    examLabelAr: 'امتحان 2023–2024 · الدور الثاني',
    examLabelEn: '23–24 · 2nd Attempt',
    originalQNum: 'Q22',
    matchType: 'direct',
    topicId: 'slice-per-rotation',
    topicAr: 'الحصول على شريحة واحدة لكل دورة كاملة',
    topicEn: 'Single Slice Acquisition per Rotation',
    question: 'Axial scanning means:',
    choices: [
      { letter: 'A', text: 'Gantry translate to acquire data from next slice' },
      { letter: 'B', text: 'Gantry rotates to acquire data from single slice' },
      { letter: 'C', text: 'Gantry stops to acquire data with x-rays switched off' },
      { letter: 'D', text: 'Gantry rotates in helical without interpolation' },
      { letter: 'E', text: 'None of the above' },
    ],
    correctLetter: 'B',
    explanationAr:
      'في المسح المحوري (Axial scanning)، تدور البوابة دورة كاملة حول المريض لاكتساب مجموعة كاملة من الـ Profiles وتكوين شريحة مقطعية عرضية واحدة في كل دورة.',
    lectureSlideNumber: 12,
    lectureSlideRef: 'Slide 12 · Lec.1 Page 11',
    lectureSectionTitle: 'Slice Formation per Complete Rotation',
    lectureExcerpt:
      'One cross sectional slice of the body is obtained for each complete rotation. Multiple shots are taken as the scanner rotates and these are called "profiles". Within one rotation about 1,000 profiles are acquired.',
    highlightPhrase: 'One cross sectional slice of the body is obtained for each complete rotation.',
  },
  {
    id: 15,
    examSource: '23-24-2nd',
    examFileName: '23-24_2nd_attempt.pdf',
    examLabelAr: 'امتحان 2023–2024 · الدور الثاني',
    examLabelEn: '23–24 · 2nd Attempt',
    originalQNum: 'Q1',
    matchType: 'related',
    topicId: 'xray-attenuation',
    topicAr: 'توهين الأشعة السينية عبر أنسجة الجسم',
    topicEn: 'X-Ray Penetration & Tissue Attenuation',
    question: 'X-rays are used in CT because:',
    choices: [
      { letter: 'A', text: 'They are easily produced by the high frequency generator' },
      { letter: 'B', text: 'They are less harmful than the heating effects of microwave radiation' },
      { letter: 'C', text: 'They penetrate the body according to specific attenuation characteristics of each tissue' },
      { letter: 'D', text: 'There is no effect on the patient for any dose' },
      { letter: 'E', text: 'The soft tissue appears clearly than bone' },
    ],
    correctLetter: 'C',
    explanationAr:
      'يعتمد التصوير المقطعي على نفاذ الأشعة السينية عبر جسم المريض وتوهينها بدرجات مختلفة حسب خصائص كل نسيج، وتتميّز تقنية CT بحساسية عالية جداً للفروقات الدقيقة في توهين الأشعة.',
    lectureSlideNumber: 9,
    lectureSlideRef: 'Slides 3, 9 & 11 · Lec.1 Pages 2, 8 & 10',
    lectureSectionTitle: 'CT Sensitivity to X-Ray Attenuation',
    lectureExcerpt:
      'Computed tomography (CT) is an imaging procedure that uses special x-ray equipment to create detailed pictures, or scans, of areas inside the body. Second, the sensitivity of CT to subtle differences in x-ray attenuation is at least a factor of 10 higher than normally achieved by screen-film recording systems.',
    highlightPhrase: 'sensitivity of CT to subtle differences in x-ray attenuation',
  },
  {
    id: 16,
    examSource: '24-25-1st',
    examFileName: '24-25_1st_attempt.pdf',
    examLabelAr: 'امتحان 2024–2025 · الدور الأول',
    examLabelEn: '24–25 · 1st Attempt',
    originalQNum: 'Q1',
    matchType: 'related',
    topicId: 'xray-attenuation',
    topicAr: 'توهين الأشعة السينية عبر أنسجة الجسم',
    topicEn: 'X-Ray Penetration & Tissue Attenuation',
    question: 'X-rays are used in CT because they:',
    choices: [
      { letter: 'A', text: 'Are easily produced by the high frequency generator' },
      { letter: 'B', text: 'Are less harmful than the heating effects of microwave radiation' },
      { letter: 'C', text: 'Penetrate the body according to specific attenuation characteristics' },
      { letter: 'D', text: 'No limited by the ICRP imposes in terms of the patient dose' },
      { letter: 'E', text: 'Can replaced by Gamma ray as they have similar radiation factor' },
    ],
    correctLetter: 'C',
    explanationAr:
      'تُستخدم الأشعة السينية في CT لقدرتها على اختراق الجسم وتكوين خريطة دقيقة لتوهين الأشعة السينية في كل نسيج عند مرورها من الأنبوب عبر المريض إلى مصفوفة الكواشف.',
    lectureSlideNumber: 9,
    lectureSlideRef: 'Slides 3, 9 & 11 · Lec.1 Pages 2, 8 & 10',
    lectureSectionTitle: 'CT Sensitivity to X-Ray Attenuation',
    lectureExcerpt:
      'Second, the sensitivity of CT to subtle differences in x-ray attenuation is at least a factor of 10 higher than normally achieved by screen-film recording systems because of the virtual elimination of scatter. As x-rays pass through the patient to the detectors, A computer system acquires and performing the necessary calculations.',
    highlightPhrase: 'subtle differences in x-ray attenuation',
  },
  {
    id: 17,
    examSource: '23-24-2nd',
    examFileName: '23-24_2nd_attempt.pdf',
    examLabelAr: 'امتحان 2023–2024 · الدور الثاني',
    examLabelEn: '23–24 · 2nd Attempt',
    originalQNum: 'Q3',
    matchType: 'related',
    topicId: 'soft-tissue-contrast',
    topicAr: 'تباين الأنسجة الرخوة والتوهين التفاضلي',
    topicEn: 'Soft-Tissue Subject Contrast',
    question: 'Subject soft-tissue contrast refer to:',
    choices: [
      { letter: 'A', text: 'Differential attenuation' },
      { letter: 'B', text: 'Subject blurring' },
      { letter: 'C', text: 'Radiographic artifact' },
      { letter: 'D', text: 'Density differences' },
      { letter: 'E', text: 'Differential of x-ray absorption' },
    ],
    correctLetter: 'A',
    explanationAr:
      'يشير تباين الأنسجة الرخوة (Subject soft-tissue contrast) إلى الفروقات التفاضلية في توهين الأشعة السينية (Differential attenuation) بين الأنسجة المتقاربة في الكثافة، وهو ما يعجز الفيلم التقليدي عن تمييزه بدقة ويتفوق فيه CT.',
    lectureSlideNumber: 7,
    lectureSlideRef: 'Slides 7 & 9 · Lec.1 Pages 6 & 8',
    lectureSectionTitle: 'Soft-Tissue Subject Contrast & Attenuation',
    lectureExcerpt:
      'In addition, both radiography and tomography fail to adequately demonstrate slight differences in subject contrast, which are characteristic of soft tissue. Second, the sensitivity of CT to subtle differences in x-ray attenuation is at least a factor of 10 higher than normally achieved by screen-film recording systems.',
    highlightPhrase: 'slight differences in subject contrast, which are characteristic of soft tissue',
  },
  {
    id: 18,
    examSource: '23-24-2nd',
    examFileName: '23-24_2nd_attempt.pdf',
    examLabelAr: 'امتحان 2023–2024 · الدور الثاني',
    examLabelEn: '23–24 · 2nd Attempt',
    originalQNum: 'Q33',
    matchType: 'related',
    topicId: 'soft-tissue-contrast',
    topicAr: 'التمييز بين الأورام والأنسجة الرخوة المحيطة',
    topicEn: 'Distinguishing Tumors from Soft Tissue',
    question: 'What determines the ability to distinguish a special tumor from soft tissue from another in CT imaging?',
    choices: [
      { letter: 'A', text: 'Image size' },
      { letter: 'B', text: 'Pixel number' },
      { letter: 'C', text: 'Magnification' },
      { letter: 'D', text: 'Contrast resolution' },
      { letter: 'E', text: 'Noise degree' },
    ],
    correctLetter: 'D',
    explanationAr:
      'القدرة على التمييز بين ورم والأنسجة الرخوة المحيطة به (والتي تتقارب جداً في الكثافة) تحددها دقة التباين (Contrast resolution)، وهي الميزة الجوهرية التي يتفوق فيها CT على التصوير الشعاعي التقليدي.',
    lectureSlideNumber: 4,
    lectureSlideRef: 'Slides 4, 7 & 8 · Lec.1 Pages 3, 6 & 7',
    lectureSectionTitle: 'Distinguishing Tumors & Small Contrast Differences',
    lectureExcerpt:
      'This is especially true when structures differ only slightly in density, as is often the case with some tumors and their surrounding tissues. The limitations of radiography and tomography result in the inability of film to image very small differences in tissue contrast.',
    highlightPhrase: 'as is often the case with some tumors and their surrounding tissues',
  },
  {
    id: 19,
    examSource: '24-25-1st',
    examFileName: '24-25_1st_attempt.pdf',
    examLabelAr: 'امتحان 2024–2025 · الدور الأول',
    examLabelEn: '24–25 · 1st Attempt',
    originalQNum: 'Q9',
    matchType: 'related',
    topicId: 'gantry-components',
    topicAr: 'وظيفة الكاشف (Detector Array)',
    topicEn: 'Purpose of CT Detectors',
    question: 'The main purpose of the detector is to:',
    choices: [
      { letter: 'A', text: 'Amplify the measured signal' },
      { letter: 'B', text: 'Capture x-ray photons and convert them to a measurable signal' },
      { letter: 'C', text: 'Provide additional collimation in order to reduce scatter' },
      { letter: 'D', text: 'Limit the x-ray dose to the patient' },
      { letter: 'E', text: 'Interpolate the spiral slices for specific KVp' },
    ],
    correctLetter: 'B',
    explanationAr:
      'بعد مرور الأشعة السينية عبر جسم المريض، تقوم مصفوفة الكواشف بالتقاط فوتونات الأشعة وتحويلها إلى قياسات وإشارة كهربائية يستقبلها نظام الحاسوب لبناء الصورة.',
    lectureSlideNumber: 11,
    lectureSlideRef: 'Slide 11 · Lec.1 Page 10',
    lectureSectionTitle: 'Detector Array & Measurements',
    lectureExcerpt:
      'The scanner gantry contains the rotating portion that holds the X-ray tube generator and the detector array. As x-rays pass through the patient to the detectors, A computer system acquires and performing the necessary calculations to go from measurements to a viewable image.',
    highlightPhrase: 'As x-rays pass through the patient to the detectors',
  },
  {
    id: 20,
    examSource: '23-24-2nd',
    examFileName: '23-24_2nd_attempt.pdf',
    examLabelAr: 'امتحان 2023–2024 · الدور الثاني',
    examLabelEn: '23–24 · 2nd Attempt',
    originalQNum: 'Q78',
    matchType: 'related',
    topicId: 'computer-reconstruction',
    topicAr: 'بناء الصورة المقطعية من بيانات الإسقاط',
    topicEn: 'Building the Image from Profiles',
    question: 'What is the main purpose of image reconstruction in CT?',
    choices: [
      { letter: 'A', text: 'To filter x-ray beams' },
      { letter: 'B', text: 'To measure the energy of x-ray photons' },
      { letter: 'C', text: 'To build up the image from x-ray projection data' },
      { letter: 'D', text: 'To generate x-ray photons' },
      { letter: 'E', text: 'To calculate the density of tissues' },
    ],
    correctLetter: 'C',
    explanationAr:
      'الهدف الأساسي من إعادة بناء الصورة في CT هو تكوين الصورة المقطعية القابلة للعرض من خلال تحليل وتجميع بيانات الإسقاط (Profiles) الملتقطة حول محور الدوران.',
    lectureSlideNumber: 12,
    lectureSlideRef: 'Slides 10, 11 & 12 · Lec.1 Pages 9–11',
    lectureSectionTitle: 'Technique & Compiling Profiles into a Slice',
    lectureExcerpt:
      'Digital geometry processing is used to generate a three-dimensional image of the inside of an object from a large series of two-dimensional X-ray images taken around a single axis of rotation. A two dimensional image (slice) is formed when a full set of profiles from each rotation that are analyzed by a computer are compiled.',
    highlightPhrase: 'A two dimensional image (slice) is formed when a full set of profiles from each rotation that are analyzed by a computer are compiled.',
  },
  {
    id: 21,
    examSource: '24-25-1st',
    examFileName: '24-25_1st_attempt.pdf',
    examLabelAr: 'امتحان 2024–2025 · الدور الأول',
    examLabelEn: '24–25 · 1st Attempt',
    originalQNum: 'Q12',
    matchType: 'related',
    topicId: 'data-acquisition',
    topicAr: 'جمع بيانات التصوير المقطعي حول محور الدوران',
    topicEn: 'Collection of CT Data Around Rotation Axis',
    question: 'Which of the following statements is FALSE regarding the collection of CT data?',
    choices: [
      { letter: 'A', text: 'X-rays must be passed through the body at many different angles' },
      { letter: 'B', text: 'Detectors measure x-rays which completely penetrate the patient' },
      { letter: 'C', text: 'The creation of the image occurs by reconstruction algorithms process' },
      { letter: 'D', text: 'Long scan times are more desirable because they reduce artifacts' },
      { letter: 'E', text: 'The collected data is a depictions of relative attenuation of x-rays' },
    ],
    correctLetter: 'D',
    explanationAr:
      'العبارة الخاطئة هي (D) لأن أوقات المسح الطويلة تزيد من تشوّهات الحركة (Motion artifacts) وليست مرغوبة؛ بينما بقية العبارات صحيحة تماماً وتصف مبدأ مرور الأشعة من زوايا متعددة حول محور الدوران وقياس توهينها وبناء الصورة.',
    lectureSlideNumber: 10,
    lectureSlideRef: 'Slides 9, 10 & 11 · Lec.1 Pages 8–10',
    lectureSectionTitle: 'CT Technique & Data Collection',
    lectureExcerpt:
      'Digital geometry processing is used to generate a three-dimensional image of the inside of an object from a large series of two-dimensional X-ray images taken around a single axis of rotation. As x-rays pass through the patient to the detectors, A computer system acquires and performing the necessary calculations to go from measurements to a viewable image.',
    highlightPhrase: 'large series of two-dimensional X-ray images taken around a single axis of rotation',
  },
];

export const LECTURE_DATASETS: Record<LectureId, LectureDataset> = {
  'lec-7': {
    id: 'lec-7',
    titleAr: 'المحاضرة السابعة',
    codeEn: 'CT-Scan · Lec. 7',
    shortCodeEn: 'CT-SCAN LEC. 7',
    pdfCoverCodeEn: 'COMPUTED TOMOGRAPHY · LEC. 7',
    headingAr:
      'الاسئلة الوزارية الخاصة بمادة تقنيات أجهزة التصوير المقطعي المحوسب بالمحاضرة 7',
    topicSubtitleAr: 'مقدمة التصوير المقطعي المحوسب ومكوناته الأساسية',
    descriptionAr:
      'الأسئلة الوزارية المستخرجة من امتحانات الأعوام السابقة المرتبطة بالمحاضرة السابعة (مبادئ ومكونات التصوير المقطعي) مع الإجابات الصحيحة والنصوص المرجعية.',
    sourceFileName: 'lec_7._CT-Scan.pdf',
    downloadFilePrefix: 'CT_Scan_Lec7_Ministerial_Questions',
    searchPlaceholderHintAr: 'gantry أو superimposition أو qualitative أو تراكب',
    questionCount: EXTRACTED_QUESTIONS.length,
    slides: LECTURE_SLIDES,
    questions: EXTRACTED_QUESTIONS,
  },
  'lec-8': {
    id: 'lec-8',
    titleAr: 'المحاضرة الثامنة',
    codeEn: 'CT-Scan · Lec. 8',
    shortCodeEn: 'CT-SCAN LEC. 8',
    pdfCoverCodeEn: 'COMPUTED TOMOGRAPHY · LEC. 8',
    headingAr:
      'الاسئلة الوزارية الخاصة بمادة تقنيات أجهزة التصوير المقطعي المحوسب بالمحاضرة 8',
    topicSubtitleAr: 'أجيال أجهزة التصوير المقطعي المحوسب (Generations of CT Scanners)',
    descriptionAr:
      'الأسئلة الوزارية المستخرجة من امتحانات الأعوام السابقة المرتبطة بالمحاضرة الثامنة (أجيال أجهزة التصوير المقطعي المحوسب 1st–5th / EBCT) مع الإجابات والنصوص المرجعية.',
    sourceFileName: 'lec_8.CT-Scan.pdf',
    downloadFilePrefix: 'CT_Scan_Lec8_Ministerial_Questions',
    searchPlaceholderHintAr: 'third-generation أو EBCT أو ring أو fan beam أو stationary',
    questionCount: LECTURE_8_QUESTIONS.length,
    slides: LECTURE_8_SLIDES,
    questions: LECTURE_8_QUESTIONS,
  },
};
