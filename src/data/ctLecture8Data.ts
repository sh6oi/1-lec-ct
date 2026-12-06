import type { ExtractedQuestion, LectureSlideSummary } from './ctLectureData';

export const LECTURE_8_SLIDES: LectureSlideSummary[] = [
  {
    slideNumber: 3,
    pageLabel: 'Slide 3 · Lec.2 Page 2',
    titleEn: 'Introduction — Generations of CT Scanners',
    titleAr: 'مقدمة — تاريخ وتطور أجيال أجهزة التصوير المقطعي',
    verbatimText:
      'CT scanners were first introduced in 1971 with a single detector for brain study under the leadership of Godfrey Hounsfield, an electrical engineer at EMI (Electric and Musical Industries Ltd). Thereafter, it has undergone several changes with an increase in the number of detectors and decrease in the scan time. The changes were majorly on the X-ray tube and detector arrangements.',
    keyPointsAr: [
      'قُدّم أول جهاز CT عام 1971 بكاشف واحد لدراسة الدماغ بقيادة المهندس Godfrey Hounsfield في شركة EMI.',
      'تطورت الأجيال اللاحقة بزيادة عدد الكواشف وتقليل زمن المسح، مع تركّز التغييرات في أنبوب الأشعة وترتيب الكواشف.',
    ],
  },
  {
    slideNumber: 4,
    pageLabel: 'Slide 4 · Lec.2 Page 3',
    titleEn: 'Major Adjustments in CT Scanner Technology',
    titleAr: 'التعديلات الرئيسية في تكنولوجيا أجهزة التصوير المقطعي',
    verbatimText:
      'A Major adjustment in the technology of CT scanners was manifested in: Tube orientation and shape of beam (from pencil beam through narrow beam to fan beam), Number of detectors (from single detectors to multiple detectors), and Detector arrangement.',
    keyPointsAr: [
      'تطور شكل الحزمة من حزمة قلمية (Pencil beam) إلى حزمة ضيقة ثم حزمة مروحية (Fan beam).',
      'زيادة عدد الكواشف من كاشف واحد إلى مئات وآلاف الكواشف مع تطور ترتيبها الهندسي.',
    ],
  },
  {
    slideNumber: 5,
    pageLabel: 'Slide 5 · Lec.2 Page 4',
    titleEn: 'First Generation: Parallel-Beam Geometry',
    titleAr: 'الجيل الأول — هندسة الحزمة المتوازية القلمية',
    verbatimText:
      'First-generation CT systems are characterized by a single X-ray source (pencil beam or parallel-beam geometry). Multiple measurements of x-ray transmission are obtained using a single highly collimated x-ray pencil beam and detector directing across the patient isocenter. Both, the source and the detector, translate simultaneously in a scan plane, where the beam is translated in a linear motion across the patient to obtain a projection profile.',
    keyPointsAr: [
      'يعتمد الجيل الأول على مصدر أشعة سينية واحد بحزمة قلمية متوازية (Pencil / Parallel beam) وكاشف واحد.',
      'يتحرك المصدر والكاشف معاً بحركة خطية متزامنة عبر المريض للحصول على ملف الإسقاط (Projection profile).',
    ],
  },
  {
    slideNumber: 6,
    pageLabel: 'Slide 6 · Lec.2 Page 5',
    titleEn: 'First Generation: Translate–Rotate Motion & Advantages',
    titleAr: 'الجيل الأول — حركة الانتقال والدوران والمزايا',
    verbatimText:
      'This process (translate – rotate scanning motion) is repeated for a given number of angular rotations, by approximately 1 degree, and another projection profile is obtained, until the source and detector have been rotated by 180 degrees. The advantages of this design are: Simplicity, Good view-to-view detector matching, Flexibility in the choice of scan parameters (such as resolution and contrast), and Highly collimated beam provides excellent rejection of radiation scattered in the patient.',
    keyPointsAr: [
      'يُعرف الجيل الأول باسم ماسح الانتقال والدوران (Translate–Rotate scanner) حيث يدور بمقدار درجة واحدة حتى 180 درجة.',
      'يمتاز بالبساطة، والتطابق الجيد بين الكواشف، والرفض الممتاز للأشعة المشتتة بفضل التحديد العالي للحزمة.',
    ],
  },
  {
    slideNumber: 7,
    pageLabel: 'Slide 7 · Lec.2 Page 6',
    titleEn: 'First Generation: Limitations & Slice-by-Slice Scan Time',
    titleAr: 'الجيل الأول — المحددات والمسح شريحة تلو الأخرى',
    verbatimText:
      'This scanner was limited because: Only head scans could be performed. Generates a lot of heat, therefore, require an elaborate cooling system. Scan time was very slow. About 1 minute per slice therefore the duration of scan (average): 25-30 mins.',
    keyPointsAr: [
      'كان مقتصراً على فحوصات الرأس فقط ويولّد حرارة عالية تتطلب نظام تبريد متقن.',
      'زمن المسح بطيء جداً (حوالي دقيقة واحدة لكل شريحة، وبمعدل 25–30 دقيقة للفحص الكامل) بنظام شريحة تلو الأخرى.',
    ],
  },
  {
    slideNumber: 8,
    pageLabel: 'Slide 8 · Lec.2 Page 7',
    titleEn: 'Second Generation: Fan Beam & Multiple Detectors',
    titleAr: 'الجيل الثاني — الحزمة المروحية والكواشف المتعددة',
    verbatimText:
      'Second-generation CT systems use the same translate/rotate scan geometry as the first generation. The difference here is that a pencil beam is replaced by a fan beam and a single detector by multiple detectors (5-30) so that, a series of views can be acquired during each translation, which leads to correspondingly shorter scanning times, about 20 seconds per slice therefore duration of scan (average): less than 90 sec.',
    keyPointsAr: [
      'يحتفظ بنفس هندسة الانتقال والدوران (Translate/Rotate) وبالمسح شريحة تلو الأخرى (Slice-by-slice) مثل الجيل الأول.',
      'استبدل الحزمة القلمية بحزمة مروحية (Fan beam) واستبدل الكاشف الواحد بعدة كواشف (5–30 كاشفاً)، مما خفض الزمن إلى نحو 20 ثانية للشريحة وأقل من 90 ثانية للفحص.',
    ],
  },
  {
    slideNumber: 9,
    pageLabel: 'Slide 9 · Lec.2 Page 8',
    titleEn: 'Second Generation: Wide Object Sizes & Fan-Beam Algorithms',
    titleAr: 'الجيل الثاني — مسح الأجسام الأكبر وخوارزميات الحزمة المروحية',
    verbatimText:
      'So, objects of wide range sizes can be easily scanned with the second-generation scanners. The reconstruction algorithms are slightly more complicated than those for first-generation algorithms because they must handle fan-beam projection data.',
    keyPointsAr: [
      'أصبح بالإمكان مسح أجسام بأحجام متنوعة (وليس الرأس فقط).',
      'خوارزميات إعادة البناء أكثر تعقيداً قليلاً لأنها تتعامل مع بيانات إسقاط الحزمة المروحية (Fan-beam).',
    ],
  },
  {
    slideNumber: 10,
    pageLabel: 'Slide 10 · Lec.2 Page 9',
    titleEn: 'Third Generation: Fan Beam & Rotating Detectors (360°)',
    titleAr: 'الجيل الثالث — الحزمة المروحية والدوران الكامل للأنبوب والكواشف',
    verbatimText:
      'A fan beam of x-rays is rotated 360 degrees around the isocenter. No translation motion is used; however, the fan beam must be wide enough to completely contain the patient. A curved detector array consisting of several hundred independent detectors (500-1000) is mechanically coupled to the x-ray source, and both rotate together. As a result, these rotate-only motions acquire projection data for a single image in as little as 1 s. Typically, third generation systems are faster than second-generation systems.',
    keyPointsAr: [
      'يعتمد على حزمة مروحية عريضة ودوران كامل بزاوية 360° حول المركز (Rotate–Rotate) دون أي حركة انتقالية.',
      'مصفوفة كواشف مقوسة تضم 500–1000 كاشف مرتبطة ميكانيكياً بالأنبوب وتدور معه، وبسبب هذا الارتباط قد يؤدي خلل أي كاشف إلى ظهور شوائب الحلقة (Ring artifacts).',
    ],
  },
  {
    slideNumber: 12,
    pageLabel: 'Slide 12 · Lec.2 Page 11',
    titleEn: 'Fourth Generation: Fan Beam & Stationary Detector Ring',
    titleAr: 'الجيل الرابع — الحزمة المروحية وحلقة الكواشف الثابتة',
    verbatimText:
      'In a fourth-generation scanner, the x-ray source and fan beam rotate about the isocenter, while the detector array remains stationary. The detector array consists of 600 to 4800 (depending on the manufacturer) independent detectors in a circle that completely surrounds the patient. Scan times are less to those of third-generation scanners (~ 2sec.). The number of views is equal to the number of detectors. Two detector geometries are currently used for fourth-generation systems: A rotating x-ray source inside a fixed detector array and A rotating x-ray source outside a nutating detector array.',
    keyPointsAr: [
      'يدور أنبوب الأشعة السينية والحزمة المروحية حول المركز بينما تبقى مصفوفة الكواشف ثابتة (Rotate–Stationary).',
      'تتكون حلقة الكواشف الكاملة من 600 إلى 4800 كاشف تحيط بالمريض بالكامل، ويوجد تصميم بكاشف ثابت أو كاشف مائل (Nutating).',
    ],
  },
  {
    slideNumber: 14,
    pageLabel: 'Slide 14 · Lec.2 Page 13',
    titleEn: 'Fifth Generation: Electron Beam Scanning (EBSCT / EBCT)',
    titleAr: 'الجيل الخامس — المسح بحزمة الإلكترونات (EBCT)',
    verbatimText:
      'Fifth-generation scanners are unique in that the x-ray source becomes an integral part of the system design. The detector array remains stationary, while a high-energy electron beams is electronically swept along a semicircular tungsten strip anode. X-rays are produced at the point where the electron beam hits the anode, resulting in a collimated fan beam x-rays that rotates about the patient with no moving parts. Projections data can be acquired in approximately (<50ms) and performing complete scans in a little as 10-20ms, which is fast enough to image the beating heart without significant motion artifacts.',
    keyPointsAr: [
      'لا توجد أجزاء متحركة؛ تبقى مصفوفة الكواشف ثابتة بينما تُمسح حزمة إلكترونات عالية الطاقة إلكترونياً على طول أنود تنغستن نصف دائري.',
      'تُنتج حزمة أشعة سينية مروحية محددة (Collimated fan beam) تدور حول المريض بزمن فائق السرعة (<50ms وحتى 10–20ms) لتصوير القلب النابض.',
    ],
  },
  {
    slideNumber: 15,
    pageLabel: 'Slide 15 · Lec.2 Page 14',
    titleEn: 'Fifth Generation: Ultrafast Cardiac EBCT & Deflection Coils',
    titleAr: 'الجيل الخامس — التصوير القلبي فائق السرعة وملفات الانحراف المغناطيسي',
    verbatimText:
      'So, it was designed for ultrafast scans to freeze cardiac motion in Cardiac CT scans, where was a hurdle with previous existed generation. The idea behind the ultrafast scanner is the large bell shaped x-ray tube. It doesn\'t use conventional x-ray tube, instead, a large arc of tungsten encircles the patient and lies directly opposite to the detector ring. X-rays are produced from a focal track as a high energy electron beam strikes the tungsten. The concept is known as EBCT (Electron Beam CT). [Fig. 6B components: Electron gun, Magnetic focus and deflection coils, Vacuum drift tube, X-ray collimators, Target rings, Detectors, Data acquisition system].',
    keyPointsAr: [
      'صُمم لتجميد حركة القلب في فحوصات القلب باستخدام أنبوب كبير على شكل جرس (Bell-shaped) وقوس تنغستن يحيط بالمريض.',
      'يوضح الشكل (Fig. 6B) استخدام ملفات التركيز والانحراف المغناطيسي (Magnetic focus and deflection coils) لتوجيه حزمة الإلكترونات نحو المسار البؤري على حلقات الهدف.',
    ],
  },
];

export const LECTURE_8_QUESTIONS: ExtractedQuestion[] = [
  {
    id: 101,
    examSource: '23-24-2nd',
    examFileName: '23-24_2nd_attempt.pdf',
    examLabelAr: 'امتحان 2023–2024 · الدور الثاني',
    examLabelEn: '23–24 · 2nd Attempt',
    originalQNum: 'Q29',
    matchType: 'direct',
    topicId: 'fourth-generation',
    topicAr: 'الجيل الرابع — المكون الثابت أثناء المسح',
    topicEn: 'Fourth-Generation CT Stationary Component',
    question: 'In fourth-generation CT scans, which component remains stationary during the scanning?',
    choices: [
      { letter: 'A', text: 'X-ray source' },
      { letter: 'B', text: 'Patient table' },
      { letter: 'C', text: 'Detector array' },
      { letter: 'D', text: 'Collimator' },
      { letter: 'E', text: 'Isocenter' },
    ],
    correctLetter: 'C',
    explanationAr:
      'في الجيل الرابع (Fourth-generation) تبقى حلقة مصفوفة الكواشف (Detector array) ثابتة حول المريض بالكامل بينما يدور أنبوب الأشعة السينية والحزمة المروحية حول المركز.',
    lectureSlideNumber: 12,
    lectureSlideRef: 'Slide 12 · Lec.2 Page 11',
    lectureSectionTitle: 'Fourth Generation: (Fan Beam, Fixed Detectors)',
    lectureExcerpt:
      'In a fourth-generation scanner, the x-ray source and fan beam rotate about the isocenter, while the detector array remains stationary. The detector array consists of 600 to 4800 (depending on the manufacturer) independent detectors in a circle that completely surrounds the patient.',
    highlightPhrase: 'while the detector array remains stationary',
  },
  {
    id: 102,
    examSource: '23-24-2nd',
    examFileName: '23-24_2nd_attempt.pdf',
    examLabelAr: 'امتحان 2023–2024 · الدور الثاني',
    examLabelEn: '23–24 · 2nd Attempt',
    originalQNum: 'Q51',
    matchType: 'related',
    topicId: 'third-generation-ring-artifacts',
    topicAr: 'الجيل الثالث — شوائب الحلقة (Ring Artifacts)',
    topicEn: 'Third-Generation CT & Ring Artifacts',
    question: 'In which generation of CT scanners ring artifacts always do occur?',
    choices: [
      { letter: 'A', text: 'First-generation' },
      { letter: 'B', text: 'Second-generation' },
      { letter: 'C', text: 'Third-generation' },
      { letter: 'D', text: 'Fourth-generation' },
      { letter: 'E', text: 'Fifth-generation' },
    ],
    correctLetter: 'C',
    explanationAr:
      'تُعد شوائب الحلقة (Ring artifacts) سمة مميزة للجيل الثالث (Third-generation) لأن مصفوفة الكواشف المقوسة مرتبطة ميكانيكياً بالأنبوب وتدور معه 360 درجة، فأي خلل أو عدم معايرة في كاشف واحد يرسم حلقة دائرية في الصورة.',
    lectureSlideNumber: 10,
    lectureSlideRef: 'Slide 10 · Lec.2 Page 9',
    lectureSectionTitle: 'Third Generation: (Fan Beam, Rotating Detectors)',
    lectureExcerpt:
      'A fan beam of x-rays is rotated 360 degrees around the isocenter. A curved detector array consisting of several hundred independent detectors (500-1000) is mechanically coupled to the x-ray source, and both rotate together.',
    highlightPhrase:
      'A curved detector array consisting of several hundred independent detectors (500-1000) is mechanically coupled to the x-ray source, and both rotate together.',
  },
  {
    id: 103,
    examSource: '23-24-2nd',
    examFileName: '23-24_2nd_attempt.pdf',
    examLabelAr: 'امتحان 2023–2024 · الدور الثاني',
    examLabelEn: '23–24 · 2nd Attempt',
    originalQNum: 'Q65',
    matchType: 'direct',
    topicId: 'third-generation',
    topicAr: 'الجيل الثالث — الحزمة المروحية والدوران الكامل',
    topicEn: 'Third-Generation Fan-Beam & Full Rotation',
    question:
      'Which CT scanner is based on a fan-beam geometry and complete rotation of the X-ray tube and detectors?',
    choices: [
      { letter: 'A', text: 'First-generation scanner' },
      { letter: 'B', text: 'Second-generation scanner' },
      { letter: 'C', text: 'Third-generation scanner' },
      { letter: 'D', text: 'Fourth-generation scanner' },
      { letter: 'E', text: 'EBCT' },
    ],
    correctLetter: 'C',
    explanationAr:
      'يعتمد ماسح الجيل الثالث (Third-generation scanner) على هندسة الحزمة المروحية العريضة مع دوران كامل بزاوية 360° لكل من أنبوب الأشعة السينية ومصفوفة الكواشف معاً دون حركة انتقالية.',
    lectureSlideNumber: 10,
    lectureSlideRef: 'Slide 10 · Lec.2 Page 9',
    lectureSectionTitle: 'Third Generation: (Fan Beam, Rotating Detectors)',
    lectureExcerpt:
      'A fan beam of x-rays is rotated 360 degrees around the isocenter. No translation motion is used; however, the fan beam must be wide enough to completely contain the patient. A curved detector array consisting of several hundred independent detectors (500-1000) is mechanically coupled to the x-ray source, and both rotate together.',
    highlightPhrase: 'A fan beam of x-rays is rotated 360 degrees around the isocenter',
  },
  {
    id: 104,
    examSource: '23-24-1st',
    examFileName: '23-24_1st_attempt.pdf',
    examLabelAr: 'امتحان 2023–2024 · الدور الأول',
    examLabelEn: '23–24 · 1st Attempt',
    originalQNum: 'Q2',
    matchType: 'direct',
    topicId: 'third-generation',
    topicAr: 'الجيل الثالث — اكتساب البيانات بدوران 360°',
    topicEn: 'Third-Generation 360° Data Acquisition',
    question:
      'The data acquisition scheme, using a fan beam of X-rays and a 360° rotation of the x-ray tube and detectors is referred to as:',
    choices: [
      { letter: 'A', text: 'First-generation scanning' },
      { letter: 'B', text: 'Second-generation scanning' },
      { letter: 'C', text: 'Third-generation scanning' },
      { letter: 'D', text: 'Fourth-generation scanning' },
      { letter: 'E', text: 'EBCT' },
    ],
    correctLetter: 'C',
    explanationAr:
      'نفس مبدأ الجيل الثالث (Third-generation scanning): استخدام حزمة أشعة سينية مروحية ودوران كامل بزاوية 360° لكل من الأنبوب ومصفوفة الكواشف المقترنة به ميكانيكياً.',
    lectureSlideNumber: 10,
    lectureSlideRef: 'Slide 10 · Lec.2 Page 9',
    lectureSectionTitle: 'Third Generation: (Fan Beam, Rotating Detectors)',
    lectureExcerpt:
      'A fan beam of x-rays is rotated 360 degrees around the isocenter. A curved detector array consisting of several hundred independent detectors (500-1000) is mechanically coupled to the x-ray source, and both rotate together. As a result, these rotate-only motions acquire projection data for a single image in as little as 1 s.',
    highlightPhrase: 'A fan beam of x-rays is rotated 360 degrees around the isocenter',
  },
  {
    id: 105,
    examSource: '23-24-1st',
    examFileName: '23-24_1st_attempt.pdf',
    examLabelAr: 'امتحان 2023–2024 · الدور الأول',
    examLabelEn: '23–24 · 1st Attempt',
    originalQNum: 'Q3',
    matchType: 'direct',
    topicId: 'slice-by-slice',
    topicAr: 'المسح شريحة تلو الأخرى (Slice-by-Slice)',
    topicEn: 'Slice-by-Slice Scanning in Early Generations',
    question: 'Which generation/s of CT scanners utilized slice-by-slice scanning?',
    choices: [
      { letter: 'A', text: '1st & 2nd generation' },
      { letter: 'B', text: '4th & 5th generation' },
      { letter: 'C', text: '6th generation & 8th generation' },
      { letter: 'D', text: '7th generation' },
      { letter: 'E', text: '3rd generation' },
    ],
    correctLetter: 'A',
    explanationAr:
      'اعتمد الجيلان الأول والثاني (1st & 2nd generation) على المسح شريحة تلو الأخرى (Slice-by-slice) بحركة انتقالية ودورانية (Translate/Rotate)، بزمن يقارب دقيقة لكل شريحة في الجيل الأول و20 ثانية لكل شريحة في الجيل الثاني.',
    lectureSlideNumber: 7,
    lectureSlideRef: 'Slides 7 & 8 · Lec.2 Pages 6 & 7',
    lectureSectionTitle: '1st & 2nd Generation Translate/Rotate Slice Acquisition',
    lectureExcerpt:
      'Scan time was very slow. About 1 minute per slice therefore the duration of scan (average): 25-30 mins. Second-generation CT systems use the same translate/rotate scan geometry as the first generation... leading to correspondingly shorter scanning times, about 20 seconds per slice.',
    highlightPhrase: 'About 1 minute per slice',
  },
  {
    id: 106,
    examSource: '23-24-1st',
    examFileName: '23-24_1st_attempt.pdf',
    examLabelAr: 'امتحان 2023–2024 · الدور الأول',
    examLabelEn: '23–24 · 1st Attempt',
    originalQNum: 'Q4',
    matchType: 'direct',
    topicId: 'second-generation',
    topicAr: 'الجيل الثاني — الحزمة المروحية والكواشف المتعددة',
    topicEn: 'Second Generation: Pencil to Fan Beam & Multiple Detectors',
    question:
      'Which type of CT systems replaced the pencil beam with a fan beam and used multiple detectors?',
    choices: [
      { letter: 'A', text: 'First generation' },
      { letter: 'B', text: 'Second generation' },
      { letter: 'C', text: 'Third generation' },
      { letter: 'D', text: 'Fourth generation' },
      { letter: 'E', text: 'Fifth generation' },
    ],
    correctLetter: 'B',
    explanationAr:
      'استبدل الجيل الثاني (Second generation) الحزمة القلمية بحزمة مروحية (Fan beam) واستبدل الكاشف المفرد بكواشف متعددة (من 5 إلى 30 كاشفاً) مع الإبقاء على هندسة الانتقال والدوران.',
    lectureSlideNumber: 8,
    lectureSlideRef: 'Slide 8 · Lec.2 Page 7',
    lectureSectionTitle: 'Second Generation: (Fan Beam, Multiple Detectors)',
    lectureExcerpt:
      'Second-generation CT systems use the same translate/rotate scan geometry as the first generation. The difference here is that a pencil beam is replaced by a fan beam and a single detector by multiple detectors (5-30) so that, a series of views can be acquired during each translation.',
    highlightPhrase:
      'a pencil beam is replaced by a fan beam and a single detector by multiple detectors (5-30)',
  },
  {
    id: 107,
    examSource: '23-24-1st',
    examFileName: '23-24_1st_attempt.pdf',
    examLabelAr: 'امتحان 2023–2024 · الدور الأول',
    examLabelEn: '23–24 · 1st Attempt',
    originalQNum: 'Q10',
    matchType: 'direct',
    topicId: 'first-generation-motion',
    topicAr: 'تصنيف حركة أجيال أجهزة CT (الجيل الأول: انتقال–دوران)',
    topicEn: 'CT Scanner Generation Motion Classification',
    question:
      'Which of the following statements regarding different CT scanner generations are correct?',
    choices: [
      { letter: 'A', text: '1st generation scanners are often referred to as a rotate-translate scanner' },
      { letter: 'B', text: '3rd generation scanners are often referred to as a rotate-stationary scanner' },
      { letter: 'C', text: '4th generation scanners are often referred to as a rotate-rotate scanner' },
      { letter: 'D', text: '2nd generation scanners are the most popular scanners in current use' },
      { letter: 'E', text: '8th generation scanners used one energy source with one detector' },
    ],
    correctLetter: 'A',
    explanationAr:
      'العبارة الصحيحة هي (A) لأن الجيل الأول يعتمد على حركة الانتقال والدوران (Translate–Rotate)، بينما الجيل الثالث هو (Rotate–Rotate) والجيل الرابع هو (Rotate–Stationary) مما يجعل بقية الخيارات معكوسة أو خاطئة.',
    lectureSlideNumber: 6,
    lectureSlideRef: 'Slides 5 & 6 · Lec.2 Pages 4 & 5',
    lectureSectionTitle: 'First Generation: Translate–Rotate Scanning Motion',
    lectureExcerpt:
      'Both, the source and the detector, translate simultaneously in a scan plane, where the beam is translated in a linear motion across the patient to obtain a projection profile. This process (translate – rotate scanning motion) is repeated for a given number of angular rotations, by approximately 1 degree, until the source and detector have been rotated by 180 degrees.',
    highlightPhrase: 'translate – rotate scanning motion',
  },
  {
    id: 108,
    examSource: '23-24-1st',
    examFileName: '23-24_1st_attempt.pdf',
    examLabelAr: 'امتحان 2023–2024 · الدور الأول',
    examLabelEn: '23–24 · 1st Attempt',
    originalQNum: 'Q19',
    matchType: 'direct',
    topicId: 'fifth-generation-ebct',
    topicAr: 'الجيل الخامس (EBCT) — آلية تكوين الشرائح المقطعية',
    topicEn: 'EBCT Slice Creation via Electron Beam Sweep',
    question: 'How does EBCT create tomography-slices?',
    choices: [
      { letter: 'A', text: 'By translation the detectors array in a half circle' },
      { letter: 'B', text: 'By creating multiple scan for the body' },
      { letter: 'C', text: 'By producing slices with software reconstruction image' },
      { letter: 'D', text: 'By sweeping the electron beam at different focal spots' },
      { letter: 'E', text: 'By moving the patient couch forward and backward' },
    ],
    correctLetter: 'D',
    explanationAr:
      'في الجيل الخامس (EBCT) يتم مسح حزمة الإلكترونات عالية الطاقة إلكترونياً على طول أنود التنغستن نصف الدائري عند نقاط بؤرية مختلفة (Focal spots / track) لإنتاج حزمة أشعة سينية مروحية دون أجزاء متحركة.',
    lectureSlideNumber: 14,
    lectureSlideRef: 'Slides 14 & 15 · Lec.2 Pages 13 & 14',
    lectureSectionTitle: 'Fifth Generation: (Electron Beam Scanning EBSCT)',
    lectureExcerpt:
      'The detector array remains stationary, while a high-energy electron beams is electronically swept along a semicircular tungsten strip anode. X-rays are produced from a focal track as a high energy electron beam strikes the tungsten. The concept is known as EBCT (Electron Beam CT).',
    highlightPhrase:
      'a high-energy electron beams is electronically swept along a semicircular tungsten strip anode',
  },
  {
    id: 109,
    examSource: '24-25-1st',
    examFileName: '24-25_1st_attempt.pdf',
    examLabelAr: 'امتحان 2024–2025 · الدور الأول',
    examLabelEn: '24–25 · 1st Attempt',
    originalQNum: 'Q6',
    matchType: 'direct',
    topicId: 'first-generation-motion',
    topicAr: 'الاقتران الصحيح بين أجيال CT ونوع الحركة',
    topicEn: 'Correct Pairing of CT Generations & Motion',
    question:
      'Which of the following statements regarding different CT scanner generations are correctly paired?',
    choices: [
      { letter: 'A', text: '3rd generation scanners are often referred to as a rotate-stationary scanner' },
      { letter: 'B', text: '4th generation scanners are often referred to as a rotate-rotate scanner' },
      { letter: 'C', text: '6th generation scanners are often referred to as a rotate-rotate scanner' },
      { letter: 'D', text: '2nd generation scanners are the most popular scanners in current use' },
      { letter: 'E', text: '1st generation scanners are often referred to as a rotate-translate scanner' },
    ],
    correctLetter: 'E',
    explanationAr:
      'العبارة الوحيدة المقترنة بشكل صحيح هي (E): يُشار إلى أجهزة الجيل الأول بأنها ماسحات دوران–انتقال (Rotate–Translate)، أما الجيل الثالث فهو دوران–دوران والجيل الرابع دوران–ثابت.',
    lectureSlideNumber: 6,
    lectureSlideRef: 'Slide 6 · Lec.2 Page 5',
    lectureSectionTitle: 'First Generation: Translate–Rotate Scanning Motion',
    lectureExcerpt:
      'This process (translate – rotate scanning motion) is repeated for a given number of angular rotations, by approximately 1 degree, and another projection profile is obtained, until the source and detector have been rotated by 180 degrees.',
    highlightPhrase: 'translate – rotate scanning motion',
  },
  {
    id: 110,
    examSource: '24-25-1st',
    examFileName: '24-25_1st_attempt.pdf',
    examLabelAr: 'امتحان 2024–2025 · الدور الأول',
    examLabelEn: '24–25 · 1st Attempt',
    originalQNum: 'Q22',
    matchType: 'related',
    topicId: 'third-generation-ring-artifacts',
    topicAr: 'الشائبة المميزة لأجهزة الجيل الثالث (Ring Artifact)',
    topicEn: 'Characteristic Artifact of 3rd-Generation CT',
    question: 'Which image artifact is characteristic of third generation CT Scanners?',
    choices: [
      { letter: 'A', text: 'Beam hardening' },
      { letter: 'B', text: 'Motion' },
      { letter: 'C', text: 'Ring' },
      { letter: 'D', text: 'Noisy' },
      { letter: 'E', text: 'Streak' },
    ],
    correctLetter: 'C',
    explanationAr:
      'شائبة الحلقة (Ring artifact) هي السمة المميزة للجيل الثالث، لأن كل كاشف في المصفوفة الدوّارة يظل على مسافة ثابتة من المركز أثناء الدوران 360°، فإذا اختلت معايرة كاشف واحد ظهرت حلقة واضحة في الصورة.',
    lectureSlideNumber: 10,
    lectureSlideRef: 'Slide 10 · Lec.2 Page 9',
    lectureSectionTitle: 'Third Generation: (Fan Beam, Rotating Detectors)',
    lectureExcerpt:
      'A curved detector array consisting of several hundred independent detectors (500-1000) is mechanically coupled to the x-ray source, and both rotate together. As a result, these rotate-only motions acquire projection data for a single image in as little as 1 s.',
    highlightPhrase:
      'A curved detector array consisting of several hundred independent detectors (500-1000) is mechanically coupled to the x-ray source, and both rotate together.',
  },
  {
    id: 111,
    examSource: '24-25-1st',
    examFileName: '24-25_1st_attempt.pdf',
    examLabelAr: 'امتحان 2024–2025 · الدور الأول',
    examLabelEn: '24–25 · 1st Attempt',
    originalQNum: 'Q30',
    matchType: 'direct',
    topicId: 'fifth-generation-beam',
    topicAr: 'نوع حزمة الأشعة السينية في الجيل الخامس (EBCT)',
    topicEn: 'X-Ray Beam Type in 5th-Generation CT',
    question:
      'A term accurately describes the type of x-ray beam used in a 5th generation CT scanner:',
    choices: [
      { letter: 'A', text: 'Pencil beam' },
      { letter: 'B', text: 'Fan beam' },
      { letter: 'C', text: 'Nutating beam' },
      { letter: 'D', text: 'Focal track beam' },
      { letter: 'E', text: 'Cone beam' },
    ],
    correctLetter: 'B',
    explanationAr:
      'عند اصطدام حزمة الإلكترونات بأنود التنغستن نصف الدائري في الجيل الخامس (EBCT)، تتولد حزمة أشعة سينية مروحية محددة (Collimated fan beam) تدور إلكترونياً حول المريض دون أجزاء متحركة.',
    lectureSlideNumber: 14,
    lectureSlideRef: 'Slide 14 · Lec.2 Page 13',
    lectureSectionTitle: 'Fifth Generation: (Electron Beam Scanning EBSCT)',
    lectureExcerpt:
      'X-rays are produced at the point where the electron beam hits the anode, resulting in a collimated fan beam x-rays that rotates about the patient with no moving parts.',
    highlightPhrase:
      'resulting in a collimated fan beam x-rays that rotates about the patient with no moving parts',
  },
  {
    id: 112,
    examSource: '24-25-1st',
    examFileName: '24-25_1st_attempt.pdf',
    examLabelAr: 'امتحان 2024–2025 · الدور الأول',
    examLabelEn: '24–25 · 1st Attempt',
    originalQNum: 'Q55',
    matchType: 'related',
    topicId: 'ebct-deflection-coils',
    topicAr: 'ملفات الانحراف المغناطيسي في EBCT وأنبوب Straton',
    topicEn: 'Magnetic Deflecting Coils in EBCT & Straton Tube',
    question: 'In which technologies, the deflecting coils are significant to be employed?',
    choices: [
      { letter: 'A', text: 'Electron beam CT' },
      { letter: 'B', text: 'Straton tube' },
      { letter: 'C', text: 'Multi-slice detector arrays' },
      { letter: 'D', text: 'Only A & B' },
      { letter: 'E', text: 'All of A, B & C' },
    ],
    correctLetter: 'D',
    explanationAr:
      'تُستخدم ملفات الانحراف المغناطيسي (Magnetic focus and deflection coils) بشكل جوهري في الجيل الخامس (Electron beam CT) لتوجيه حزمة الإلكترونات على قوس التنغستن كما يظهر في الشكل (Fig. 6B) من المحاضرة الثامنة، وكذلك في أنبوب Straton (في محاضرة لاحقة).',
    lectureSlideNumber: 15,
    lectureSlideRef: 'Slide 15 · Lec.2 Page 14 (Fig. 6B)',
    lectureSectionTitle: 'Electron Beam Scanning EBSCT — Fig. (6B)',
    lectureExcerpt:
      'It doesn\'t use conventional x-ray tube, instead, a large arc of tungsten encircles the patient and lies directly opposite to the detector ring. X-rays are produced from a focal track as a high energy electron beam strikes the tungsten. [Fig. 6B: Electron gun → Magnetic focus and deflection coils → Vacuum drift tube → Target rings].',
    highlightPhrase: 'Magnetic focus and deflection coils',
  },
];
