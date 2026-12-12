/**
 * Sample data for demonstration. Each array mirrors one table of the
 * database design; localized demo fields supplement the schema so the
 * language switch can be previewed before the backend provides translations.
 */

/* ------------------------------------------------------------ CATEGORY */
export const categories = [
  { category_id: 1, parent_category_id: null, category_name_bm: 'Ibadah', category_name_eng: 'Worship', category_name_ar: 'العبادات', slug_bm: 'ibadah', slug_eng: 'worship', description_bm: 'Fatwa berkaitan solat, puasa, zakat dan haji.', description_eng: '', is_active: 1 },
  { category_id: 2, parent_category_id: 1, category_name_bm: 'Solat', category_name_eng: 'Prayer', category_name_ar: 'الصلاة', slug_bm: 'solat', slug_eng: 'prayer', description_bm: '', description_eng: '', is_active: 1 },
  { category_id: 3, parent_category_id: 1, category_name_bm: 'Puasa', category_name_eng: 'Fasting', category_name_ar: 'الصيام', slug_bm: 'puasa', slug_eng: 'fasting', description_bm: '', description_eng: '', is_active: 1 },
  { category_id: 4, parent_category_id: 1, category_name_bm: 'Zakat', category_name_eng: 'Zakat', category_name_ar: 'الزكاة', slug_bm: 'zakat', slug_eng: 'zakat', description_bm: '', description_eng: '', is_active: 1 },
  { category_id: 5, parent_category_id: null, category_name_bm: 'Muamalat', category_name_eng: 'Transactions', category_name_ar: 'المعاملات', slug_bm: 'muamalat', slug_eng: 'transactions', description_bm: 'Fatwa berkaitan urus niaga dan kewangan.', description_eng: '', is_active: 1 },
  { category_id: 6, parent_category_id: 5, category_name_bm: 'Kewangan Islam', category_name_eng: 'Islamic Finance', category_name_ar: 'المالية الإسلامية', slug_bm: 'kewangan-islam', slug_eng: 'islamic-finance', description_bm: 'Fatwa berkaitan perbankan Islam, pelaburan dan takaful.', description_eng: '', is_active: 1 },
  { category_id: 7, parent_category_id: 5, category_name_bm: 'Perniagaan', category_name_eng: 'Commerce', category_name_ar: 'التجارة', slug_bm: 'perniagaan', slug_eng: 'commerce', description_bm: '', description_eng: '', is_active: 1 },
  { category_id: 8, parent_category_id: null, category_name_bm: 'Akidah', category_name_eng: 'Creed', category_name_ar: 'العقيدة', slug_bm: 'akidah', slug_eng: 'creed', description_bm: '', description_eng: '', is_active: 1 },
  { category_id: 9, parent_category_id: null, category_name_bm: 'Munakahat', category_name_eng: 'Family Law', category_name_ar: 'الأحوال الأسرية', slug_bm: 'munakahat', slug_eng: 'family-law', description_bm: '', description_eng: '', is_active: 1 },
  { category_id: 10, parent_category_id: null, category_name_bm: 'Jenayah Syariah', category_name_eng: 'Shariah Offences', category_name_ar: 'الجرائم الشرعية', slug_bm: 'jenayah-syariah', slug_eng: 'shariah-offences', description_bm: '', description_eng: '', is_active: 0 }
]

/* ----------------------------------------------------------------- TAG */
export const tags = [
  { tag_id: 1, tag_name_bm: 'mata wang digital', tag_name_eng: 'digital currency', tag_name_ar: 'العملات الرقمية', slug_bm: 'mata-wang-digital', slug_eng: 'digital-currency' },
  { tag_id: 2, tag_name_bm: 'pelaburan', tag_name_eng: 'investment', tag_name_ar: 'الاستثمار', slug_bm: 'pelaburan', slug_eng: 'investment' },
  { tag_id: 3, tag_name_bm: 'gharar', tag_name_eng: 'gharar', tag_name_ar: 'الغرر', slug_bm: 'gharar', slug_eng: 'gharar' },
  { tag_id: 4, tag_name_bm: 'riba', tag_name_eng: 'riba', tag_name_ar: 'الربا', slug_bm: 'riba', slug_eng: 'riba' },
  { tag_id: 5, tag_name_bm: 'wakaf tunai', tag_name_eng: 'cash waqf', tag_name_ar: 'الوقف النقدي', slug_bm: 'wakaf-tunai', slug_eng: 'cash-waqf' },
  { tag_id: 6, tag_name_bm: 'halal', tag_name_eng: 'halal', tag_name_ar: 'حلال', slug_bm: 'halal', slug_eng: 'halal' },
  { tag_id: 7, tag_name_bm: 'takaful', tag_name_eng: 'takaful', tag_name_ar: 'التكافل', slug_bm: 'takaful', slug_eng: 'takaful' },
  { tag_id: 8, tag_name_bm: 'solat', tag_name_eng: 'prayer', tag_name_ar: 'الصلاة', slug_bm: 'solat-tag', slug_eng: 'prayer-tag' }
]

/* ------------------------------------------------------------- MEETING */
export const meetings = [
  { meeting_id: 12, meeting_number: '12/2024', meeting_year: 2024, meeting_name: 'Mesyuarat Jawatankuasa Fatwa Negeri Perlis Kali Ke-12', meeting_name_eng: '12th Meeting of the Perlis State Fatwa Committee', meeting_name_ar: 'الاجتماع الثاني عشر للجنة الفتوى بولاية برليس', start_date: '2024-02-18', end_date: '2024-02-19', hijri_date_text: '8–9 Syaaban 1445H', hijri_date_text_eng: '8–9 Sha’ban 1445 AH', hijri_date_text_ar: '٨–٩ شعبان ١٤٤٥هـ', approval_date: '2024-03-06', approval_meeting_no: 'MMKN 3/2024' },
  { meeting_id: 11, meeting_number: '11/2023', meeting_year: 2023, meeting_name: 'Mesyuarat Jawatankuasa Fatwa Negeri Perlis Kali Ke-11', meeting_name_eng: '11th Meeting of the Perlis State Fatwa Committee', meeting_name_ar: 'الاجتماع الحادي عشر للجنة الفتوى بولاية برليس', start_date: '2023-09-05', end_date: '2023-09-06', hijri_date_text: '19–20 Safar 1445H', hijri_date_text_eng: '19–20 Safar 1445 AH', hijri_date_text_ar: '١٩–٢٠ صفر ١٤٤٥هـ', approval_date: '2023-09-28', approval_meeting_no: 'MMKN 7/2023' },
  { meeting_id: 10, meeting_number: 'K1/2023', meeting_year: 2023, meeting_name: 'Mesyuarat Khas Jawatankuasa Fatwa Negeri Perlis', meeting_name_eng: 'Special Meeting of the Perlis State Fatwa Committee', meeting_name_ar: 'الاجتماع الخاص للجنة الفتوى بولاية برليس', start_date: '2023-06-14', end_date: null, hijri_date_text: '25 Zulkaedah 1444H', hijri_date_text_eng: '25 Dhu al-Qi’dah 1444 AH', hijri_date_text_ar: '٢٥ ذو القعدة ١٤٤٤هـ', approval_date: null, approval_meeting_no: '' }
]

/* -------------------------------------------------------------- EDITOR */
export const editors = [
  { editor_id: 1, editor_name: 'Bahagian Penerbitan Fatwa', editor_name_eng: 'Fatwa Publication Division', editor_name_ar: 'قسم نشر الفتاوى', department: 'Bahagian Penerbitan', organization: 'Jabatan Mufti Negeri Perlis', is_active: 1 },
  { editor_id: 2, editor_name: 'Unit Teknologi Maklumat', editor_name_eng: 'Information Technology Unit', editor_name_ar: 'وحدة تقنية المعلومات', department: 'Unit ICT', organization: 'Jabatan Mufti Negeri Perlis', is_active: 1 }
]

/* ------------------------------------------------------------- SCHOLAR */
export const scholars = [
  { scholar_id: 1, full_name: 'SS Dato’ Arif Perkasa Prof. Madya Dr. Mohd Asri bin Zainul Abidin', title: 'SS Dato’', position: 'Mufti Negeri Perlis', position_eng: 'Mufti of Perlis State', position_ar: 'مفتي ولاية برليس', institution: 'Jabatan Mufti Negeri Perlis', institution_eng: 'Perlis State Mufti Department', institution_ar: 'دائرة مفتي ولاية برليس', profile: '', is_active: 1 },
  { scholar_id: 2, full_name: 'Ustaz Ahmad Hafiz bin Sulaiman', title: 'Ustaz', position: 'Timbalan Mufti', position_eng: 'Deputy Mufti', position_ar: 'نائب المفتي', institution: 'Jabatan Mufti Negeri Perlis', institution_eng: 'Perlis State Mufti Department', institution_ar: 'دائرة مفتي ولاية برليس', profile: '', is_active: 1 },
  { scholar_id: 3, full_name: 'Dr. Nurul Syafiqah binti Othman', title: 'Dr.', position: 'Pensyarah Kanan Muamalat', position_eng: 'Senior Lecturer in Islamic Finance', position_ar: 'محاضرة أولى في المعاملات المالية', institution: 'Universiti Malaysia Perlis', institution_eng: 'Universiti Malaysia Perlis', institution_ar: 'جامعة ماليزيا برليس', profile: '', is_active: 1 }
]

/* ----------------------------------------------------------- REFERENCE */
export const references = [
  { reference_id: 1, reference_type: 'Al-Quran', reference_type_eng: 'Quran', reference_type_ar: 'القرآن الكريم', reference_title: 'Surah al-Baqarah, ayat 275', reference_title_eng: 'Surah al-Baqarah, verse 275', reference_title_ar: 'سورة البقرة، الآية ٢٧٥', reference_detail: 'Allah menghalalkan jual beli dan mengharamkan riba.', reference_detail_eng: 'Allah permits trade and forbids usury.', reference_detail_ar: 'وأحل الله البيع وحرم الربا.', source_url: '' },
  { reference_id: 2, reference_type: 'Hadis', reference_type_eng: 'Hadith', reference_type_ar: 'الحديث النبوي', reference_title: 'Riwayat Muslim, no. 1513', reference_title_eng: 'Narrated by Muslim, no. 1513', reference_title_ar: 'رواه مسلم، رقم ١٥١٣', reference_detail: 'Larangan jual beli yang mengandungi unsur gharar.', reference_detail_eng: 'Prohibition of sales involving gharar (excessive uncertainty).', reference_detail_ar: 'النهي عن البيع الذي يتضمن الغرر.', source_url: '' },
  { reference_id: 3, reference_type: 'Kitab', reference_type_eng: 'Classical text', reference_type_ar: 'كتاب فقهي', reference_title: 'Al-Majmu’ Syarh al-Muhazzab, jilid 9', reference_title_eng: 'Al-Majmu’ Sharh al-Muhadhdhab, volume 9', reference_title_ar: 'المجموع شرح المهذب، الجزء التاسع', reference_detail: 'Perbahasan syarat sah jual beli dan penentuan harta.', reference_detail_eng: 'Discussion of the conditions for valid sales and the classification of property.', reference_detail_ar: 'بحث شروط صحة البيع وتحديد المال.', source_url: '' },
  { reference_id: 4, reference_type: 'Keputusan', reference_type_eng: 'Resolution', reference_type_ar: 'قرار', reference_title: 'Muzakarah Jawatankuasa Fatwa Kebangsaan Kali Ke-120', reference_title_eng: '120th National Fatwa Committee Conference', reference_title_ar: 'الاجتماع رقم ١٢٠ للجنة الفتوى الوطنية', reference_detail: 'Pandangan berkaitan aset digital.', reference_detail_eng: 'Views concerning digital assets.', reference_detail_ar: 'آراء بشأن الأصول الرقمية.', source_url: 'https://e-smaf.islam.gov.my' }
]

/* --------------------------------------------------------------- FATWA */
export const fatwas = [
  {
    fatwa_id: 128, category_id: 5, meeting_id: 12, editor_id: 1,
    title_bm: 'Hukum Pelaburan Mata Wang Kripto Menurut Perspektif Syarak',
    title_eng: 'Ruling on Cryptocurrency Investment from the Shariah Perspective',
    title_ar: 'حكم الاستثمار في العملات المشفرة من منظور الشريعة',
    slug_bm: 'hukum-pelaburan-mata-wang-kripto', slug_eng: 'ruling-cryptocurrency-investment',
    decision_no: 'JFP 12/2024', decision_year: 2024,
    summary_bm: 'Pelaburan mata wang kripto adalah harus dengan syarat bebas daripada riba, gharar yang berlebihan dan perjudian, serta dilakukan melalui platform yang dikawal selia.',
    summary_eng: 'Cryptocurrency investment is permissible provided it is free from usury, excessive uncertainty and gambling, and is conducted through a regulated platform.',
    summary_ar: 'يجوز الاستثمار في العملات المشفرة بشرط خلوه من الربا والغرر الفاحش والقمار، وأن يتم عبر منصة خاضعة للرقابة.',
    content_bm: 'Mesyuarat Jawatankuasa Fatwa Negeri Perlis yang bersidang pada 18 hingga 19 Februari 2024 telah membincangkan isu hukum pelaburan mata wang kripto dan memutuskan seperti berikut:\n\nPertama, mata wang kripto yang mempunyai nilai, diterima pakai dalam urus niaga dan tidak digunakan untuk tujuan yang haram boleh dikategorikan sebagai harta (mal) menurut pandangan jumhur ulama semasa.\n\nKedua, urus niaga yang melibatkan spekulasi melampau, manipulasi harga atau skim yang menjanjikan pulangan tetap adalah dilarang kerana mengandungi unsur gharar dan riba.',
    content_eng: 'The Perlis State Fatwa Committee, meeting on 18–19 February 2024, discussed the ruling on cryptocurrency investment and decided as follows:\n\nFirst, cryptocurrency that has value, is accepted in transactions, and is not used for unlawful purposes may be classified as property (māl) according to the view of the majority of contemporary scholars.\n\nSecond, transactions involving excessive speculation, price manipulation, or schemes promising fixed returns are prohibited because they contain elements of gharar and riba.',
    content_ar: 'عقد اجتماع لجنة الفتوى بولاية برليس المنعقد في ١٨–١٩ فبراير ٢٠٢٤ لمناقشة حكم الاستثمار في العملات المشفرة، وقرر ما يلي:\n\nأولًا، يمكن اعتبار العملات المشفرة التي لها قيمة، ويُتعامل بها، ولا تُستخدم لأغراض محرمة، مالًا وفقًا لرأي جمهور العلماء المعاصرين.\n\nثانيًا، تُحظر المعاملات التي تنطوي على مضاربات مفرطة أو التلاعب بالأسعار أو مخططات تعد بعوائد ثابتة، لما فيها من الغرر والربا.',
    created_date: '2024-03-01', published_date: '2024-03-14',
    view_count: 4812, language_code: 'bm', status: 'published',
    created_at: '2024-03-01 09:12', update_at: '2024-03-14 16:40',
    tag_ids: [1, 2, 3, 4],
    scholars: [
      { scholar_id: 1, role_in_fatwa: 'Pengerusi' },
      { scholar_id: 2, role_in_fatwa: 'Ahli' },
      { scholar_id: 3, role_in_fatwa: 'Pakar Rujuk' }
    ],
    reference_ids: [1, 2, 3, 4],
    documents: [
      { document_id: 1, document_title: 'Warta Kerajaan Negeri Perlis – JFP 12/2024', document_title_eng: 'Perlis State Gazette – JFP 12/2024', document_title_ar: 'الجريدة الرسمية لولاية برليس – JFP 12/2024', document_type: 'PDF', document_type_eng: 'PDF', document_type_ar: 'PDF', file_name: 'warta-jfp-12-2024.pdf', file_url: '#', mime_type: 'application/pdf', file_size: 1468006 },
      { document_id: 2, document_title: 'Kertas Kerja Mesyuarat Kali Ke-12', document_title_eng: 'Paper for the 12th Meeting', document_title_ar: 'ورقة عمل الاجتماع الثاني عشر', document_type: 'PDF', document_type_eng: 'PDF', document_type_ar: 'PDF', file_name: 'kertas-kerja-12.pdf', file_url: '#', mime_type: 'application/pdf', file_size: 839680 }
    ],
    related: [
      { related_id: 1, related_fatwa_id: 127, relationship_type: 'Topik serupa', relevance_score: 0.88, relation_source: 'Auto' },
      { related_id: 2, related_fatwa_id: 124, relationship_type: 'Topik serupa', relevance_score: 0.71, relation_source: 'Manual' }
    ],
    seo: {
      seo_id: 1, meta_title_bm: 'Hukum Pelaburan Mata Wang Kripto | iFATWAPERLIS', meta_title_eng: 'Ruling on Cryptocurrency Investment | iFATWAPERLIS',
      meta_title_ar: 'حكم الاستثمار في العملات المشفرة | iFATWAPERLIS',
      meta_description_bm: 'Keputusan Jawatankuasa Fatwa Negeri Perlis berkaitan pelaburan mata wang kripto.',
      meta_description_eng: 'Perlis State Fatwa Committee ruling on cryptocurrency investment.',
      meta_description_ar: 'قرار لجنة الفتوى بولاية برليس بشأن الاستثمار في العملات المشفرة.',
      canonical_url: 'https://fatwa.perlis.gov.my/fatwa/hukum-pelaburan-mata-wang-kripto',
      robots_index: 1, robots_follow: 1, og_title: 'Hukum Pelaburan Mata Wang Kripto',
      og_description: '', og_image_url: '', schema_type: 'Article', schema_json: ''
    }
  },
  {
    fatwa_id: 127, category_id: 5, meeting_id: 12, editor_id: 1,
    title_bm: 'Hukum Wakaf Tunai Melalui Platform Dalam Talian',
    title_eng: 'Ruling on Cash Waqf Through Online Platforms',
    title_ar: 'حكم الوقف النقدي عبر المنصات الإلكترونية',
    slug_bm: 'hukum-wakaf-tunai-dalam-talian', slug_eng: 'ruling-cash-waqf-online',
    decision_no: 'JFP 08/2024', decision_year: 2024,
    summary_bm: 'Wakaf tunai melalui platform dalam talian adalah sah sekiranya pengurusan dana dilakukan oleh pihak yang diiktiraf dan akad wakaf dinyatakan dengan jelas.',
    summary_eng: 'Cash waqf through online platforms is valid when the funds are managed by a recognized body and the waqf contract is clearly stated.',
    summary_ar: 'يصح الوقف النقدي عبر المنصات الإلكترونية إذا تولت إدارته جهة معتمدة ونص عقد الوقف بوضوح.',
    content_bm: 'Kandungan penuh fatwa wakaf tunai...', content_eng: 'Full text of the cash waqf ruling...', content_ar: 'النص الكامل لفتوى الوقف النقدي...',
    created_date: '2024-01-20', published_date: '2024-02-02',
    view_count: 2210, language_code: 'bm', status: 'published',
    created_at: '2024-01-20 10:02', update_at: '2024-02-02 11:15',
    tag_ids: [5, 2], scholars: [{ scholar_id: 1, role_in_fatwa: 'Pengerusi' }],
    reference_ids: [1], documents: [], related: [], seo: null
  },
  {
    fatwa_id: 126, category_id: 1, meeting_id: 12, editor_id: 1,
    title_bm: 'Hukum Penggunaan Kecerdasan Buatan Dalam Penyediaan Khutbah',
    title_eng: 'Ruling on the Use of Artificial Intelligence in Sermon Preparation',
    title_ar: 'حكم استخدام الذكاء الاصطناعي في إعداد الخطب',
    slug_bm: 'hukum-kecerdasan-buatan-khutbah', slug_eng: 'ruling-ai-sermon',
    decision_no: 'JFP 15/2024', decision_year: 2024,
    summary_bm: 'Penggunaan kecerdasan buatan sebagai alat bantu penyediaan khutbah adalah harus dengan syarat kandungan disemak oleh pihak berautoriti.',
    summary_eng: 'Artificial intelligence may be used as an aid in preparing sermons, provided the content is reviewed by the relevant authority.',
    summary_ar: 'يجوز استخدام الذكاء الاصطناعي أداةً مساعدة في إعداد الخطب، بشرط مراجعة المحتوى من الجهة المختصة.',
    content_bm: 'Kandungan penuh sedang disediakan.', content_eng: 'Full text is being prepared.', content_ar: 'النص الكامل قيد الإعداد.',
    created_date: '2026-09-09', published_date: null,
    view_count: 0, language_code: 'bm', status: 'draft',
    created_at: '2026-09-09 14:30', update_at: '2026-09-09 14:30',
    tag_ids: [], scholars: [], reference_ids: [], documents: [], related: [], seo: null
  },
  {
    fatwa_id: 125, category_id: 2, meeting_id: 11, editor_id: 1,
    title_bm: 'Hukum Menjamak Solat Bagi Petugas Perubatan Bertugas Syif',
    title_eng: 'Ruling on Combining Prayers for Medical Shift Workers',
    title_ar: 'حكم الجمع بين الصلوات للعاملين في المجال الطبي بنظام المناوبات',
    slug_bm: 'hukum-menjamak-solat-petugas-perubatan', slug_eng: 'ruling-combining-prayers-medical',
    decision_no: 'JFP 03/2023', decision_year: 2023,
    summary_bm: 'Petugas perubatan yang tidak mampu menunaikan solat pada waktunya diharuskan menjamak solat berdasarkan keperluan hajat yang diiktiraf syarak.',
    summary_eng: 'Medical workers who are unable to perform prayers at their prescribed times may combine prayers when a recognized need requires it.',
    summary_ar: 'يجوز للعاملين في المجال الطبي الذين يتعذر عليهم أداء الصلاة في وقتها الجمع بين الصلوات عند وجود حاجة معتبرة شرعًا.',
    content_bm: 'Kandungan penuh fatwa jamak solat...', content_eng: 'Full text of the ruling on combining prayers...', content_ar: 'النص الكامل لفتوى الجمع بين الصلوات...',
    created_date: '2023-08-20', published_date: '2023-09-11',
    view_count: 8940, language_code: 'bm', status: 'published',
    created_at: '2023-08-20 08:45', update_at: '2023-09-11 09:20',
    tag_ids: [8], scholars: [{ scholar_id: 2, role_in_fatwa: 'Pengerusi' }],
    reference_ids: [2], documents: [], related: [], seo: null
  },
  {
    fatwa_id: 124, category_id: 5, meeting_id: 11, editor_id: 1,
    title_bm: 'Penggunaan Bahan Gelatin Dalam Produk Farmaseutikal',
    title_eng: 'Use of Gelatin in Pharmaceutical Products',
    title_ar: 'استخدام الجيلاتين في المنتجات الصيدلانية',
    slug_bm: 'penggunaan-gelatin-produk-farmaseutikal', slug_eng: 'use-of-gelatin-pharmaceutical',
    decision_no: 'JFP 05/2023', decision_year: 2023,
    summary_bm: 'Gelatin daripada sumber tidak halal hanya diharuskan apabila tiada alternatif halal dan disahkan keperluannya oleh pakar perubatan Muslim.',
    summary_eng: 'Gelatin from a non-halal source is permissible only when no halal alternative is available and its necessity is confirmed by a Muslim medical specialist.',
    summary_ar: 'لا يجوز استخدام الجيلاتين من مصدر غير حلال إلا عند عدم وجود بديل حلال، وبعد أن يؤكد طبيب مسلم مختص ضرورة استخدامه.',
    content_bm: 'Kandungan penuh fatwa gelatin...', content_eng: 'Full text of the gelatin ruling...', content_ar: 'النص الكامل لفتوى الجيلاتين...',
    created_date: '2023-05-30', published_date: '2023-06-20',
    view_count: 3105, language_code: 'bm', status: 'published',
    created_at: '2023-05-30 15:00', update_at: '2023-06-20 10:10',
    tag_ids: [6], scholars: [], reference_ids: [3], documents: [], related: [], seo: null
  },
  {
    fatwa_id: 123, category_id: 4, meeting_id: 10, editor_id: 1,
    title_bm: 'Hukum Pembayaran Zakat Menggunakan Aset Digital',
    title_eng: 'Ruling on Paying Zakat Using Digital Assets',
    title_ar: 'حكم دفع الزكاة باستخدام الأصول الرقمية',
    slug_bm: 'hukum-zakat-aset-digital', slug_eng: 'ruling-zakat-digital-assets',
    decision_no: 'JFP 02/2023', decision_year: 2023,
    summary_bm: 'Zakat boleh dibayar menggunakan aset digital setelah ditukar kepada nilai mata wang semasa.',
    summary_eng: 'Zakat may be paid using digital assets after they have been converted to their current monetary value.',
    summary_ar: 'يجوز دفع الزكاة باستخدام الأصول الرقمية بعد تحويلها إلى قيمتها النقدية الحالية.',
    content_bm: 'Kandungan penuh fatwa zakat aset digital...', content_eng: 'Full text of the ruling on zakat paid with digital assets...', content_ar: 'النص الكامل لفتوى الزكاة المدفوعة بالأصول الرقمية...',
    created_date: '2023-01-02', published_date: '2023-01-18',
    view_count: 1780, language_code: 'bm', status: 'archived',
    created_at: '2023-01-02 09:00', update_at: '2023-01-18 12:00',
    tag_ids: [1], scholars: [], reference_ids: [], documents: [], related: [], seo: null
  }
]

/* ------------------------------------------------------------- helpers */
export const findCategory = (id) => categories.find((c) => c.category_id === id)
export const findMeeting = (id) => meetings.find((m) => m.meeting_id === id)
export const findEditor = (id) => editors.find((e) => e.editor_id === id)
export const findScholar = (id) => scholars.find((s) => s.scholar_id === id)
export const findReference = (id) => references.find((r) => r.reference_id === id)
export const findTag = (id) => tags.find((t) => t.tag_id === id)
export const findFatwa = (id) => fatwas.find((f) => f.fatwa_id === id) || null
export const findFatwaBySlug = (slug) =>
  fatwas.find((f) => f.slug_bm === slug || f.slug_eng === slug) || null

/** Number of fatwa rows per category, used for the counts in the sidebar. */
export const countByCategory = (categoryId) => {
  const childIds = categories
    .filter((c) => c.parent_category_id === categoryId)
    .map((c) => c.category_id)
  return fatwas.filter(
    (f) => f.category_id === categoryId || childIds.includes(f.category_id)
  ).length
}

/** Mirrors the query the backend will run for the listing screens. */
export function filterFatwa({
  search = '', category_id = '', meeting_id = '', status = '',
  tag_ids = [], decision_year = '', page = 1, per_page = 10, publicOnly = false
} = {}) {
  let rows = [...fatwas]
  if (publicOnly) rows = rows.filter((f) => f.status === 'published')
  if (status) rows = rows.filter((f) => f.status === status)
  if (category_id) {
    const id = Number(category_id)
    const childIds = categories.filter((c) => c.parent_category_id === id).map((c) => c.category_id)
    rows = rows.filter((f) => f.category_id === id || childIds.includes(f.category_id))
  }
  if (meeting_id) rows = rows.filter((f) => f.meeting_id === Number(meeting_id))
  if (decision_year) rows = rows.filter((f) => f.decision_year === Number(decision_year))
  if (tag_ids.length) rows = rows.filter((f) => tag_ids.every((t) => f.tag_ids.includes(t)))
  if (search) {
    const q = search.toLowerCase()
    rows = rows.filter((f) =>
      [f.title_bm, f.title_eng, f.title_ar,
        f.content_bm, f.content_eng, f.content_ar, f.decision_no]
        .filter(Boolean).some((v) => v.toLowerCase().includes(q))
    )
  }
  rows.sort((a, b) => b.fatwa_id - a.fatwa_id)
  const total = rows.length
  const start = (page - 1) * per_page
  return { data: rows.slice(start, start + per_page), total, page, per_page }
}
