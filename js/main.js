/* Dandara Investment Services v2 — main.js
   Language toggle (AR default, EN), mobile menu, back-to-top,
   WhatsApp form (no backend) and per-service WhatsApp links.
   Temporary contact (to be replaced later — see README.md):
   WhatsApp / Phone +249965517312, Email ahmed.yahia.sd@gmail.com */
(function () {
  "use strict";
  var WA_NUMBER = "249965517312";
  var WA_BASE = "https://wa.me/" + WA_NUMBER + "?text=";
  var EMAIL = "ahmed.yahia.sd@gmail.com";

  var I18N = {
    ar: {
      title_index: "دندرة للخدمات الاستثمارية | Dandara Investment Services",
      title_services: "خدماتنا | دندرة للخدمات الاستثمارية",
      title_about: "من نحن | دندرة للخدمات الاستثمارية",
      title_contact: "تواصل معنا | دندرة للخدمات الاستثمارية",
      skip: "تخطَّ إلى المحتوى",
      topbar_note: "معلومات موثوقة • تحليل واضح • دعم استثماري",
      nav_home: "الرئيسية",
      nav_services: "الخدمات",
      nav_about: "من نحن",
      nav_contact: "تواصل معنا",
      nav_cta: "اطلب استشارة",
      menu_close: "إغلاق القائمة",
      menu_open: "فتح القائمة",
      ov_contact: "تواصل معنا",
      hero_eyebrow: "شريكك نحو قرار استثماري أوضح",
      hero_t1: "نحو استثمارٍ",
      hero_t2: "أكثر وعياً وثقة",
      hero_lead: "نقدم خدمات استثمارية افتراضية ومباشرة، ونساعد المستثمر على الوصول إلى المعلومات وتحليلها وعرضها بصورة علمية وشفافة، قبل اتخاذ القرار.",
      hero_cta1: "تعرّف على خدماتنا",
      hero_cta2: "اطلب استشارة مجانية",
      hero_caption: "INFORMATION · RESEARCH · INVESTMENT",
      trust1l: "انطلقت الفكرة",
      trust2l: "مجالات خدمية",
      trust3l: "خبراء في الفريق",
      trust4l: "أهداف استراتيجية",
      about_kicker: "عن المشروع",
      about_title: "الفكرة التي انطلقت منها دندرة",
      about_lead: "مشروع يفتح آفاقاً للاستفادة من المهارات والخبرات والعلاقات، وتحويلها إلى خدمات ذات قيمة اقتصادية.",
      about_card: "جاءت فكرة مشروع دندرة للخدمات الاستثمارية من المنتدى الاقتصادي السابع (الافتراضي)، بعنوان «دفع القلة بطرق الأبواب والأخذ بالأسباب» في أكتوبر 2021 بمركز دندرة الثقافي – مصر. وتقوم الفكرة على تمكين الشابة والشاب الدندراوي من تحسين وضعهم الاقتصادي، سواء كانوا في مرحلة الدراسة الجامعية أو يعملون في وظائف لا تحقق متطلبات الحياة وطموحاتهم.",
      p1t: "المعلومة أولاً",
      p1d: "جمع المعلومات من الواقع والتحقق منها قبل البناء عليها.",
      p2t: "الشفافية",
      p2d: "عرض منطقي وواضح يحترم عقلية المستثمر.",
      p3t: "العمل المتوازن",
      p3d: "تنظيم الوقت بما يحقق الانسجام بين الدراسة والعمل.",
      p4t: "التحول الرقمي",
      p4d: "تقديم الخدمات في قالب رقمي جاذب وعملي.",
      vision_label: "رؤيتنا",
      vision_text: "أن يستمر الشاب أو الشابة في دراستهم الجامعية أو أعمالهم الحالية دون تقصير، مع تحسين وضعهم الاقتصادي من خلال الفرص المتاحة. ويقدم كل فرد الخدمة الاستثمارية التي تتماشى مع ميوله النفسية والعاطفية والأكاديمية والحياتية، مع إدارة الوقت بانضباط وتوازن.",
      about_more: "اقرأ قصتنا كاملة",
      svc_kicker: "ماذا نقدم؟",
      svc_title: "مجالات الخدمات الاستثمارية",
      svc_sub: "أربع خدمات أساسية نقدمها مباشرة، وخمس خدمات مساندة عبر شبكة دندرة، تتكامل لتقديم صورة أشمل للمستثمر.",
      core_tag: "خدمة أساسية",
      c1t: "البحوث ودراسة الحالات",
      c1d: "بحوث ميدانية ودراسة الحالات وجمع المعلومات وتحليلها.",
      c1_inc_t: "ما تشمل",
      c1_i1: "بحوث ميدانية وجمع المعلومات من الواقع",
      c1_i2: "دراسة الحالات وتحليلها",
      c1_i3: "التحقق من المعلومات قبل البناء عليها",
      c1_for_t: "لمن تناسب",
      c1_for: "مستثمر يدرس فكرة جديدة أو يريد التحقق من فرصة قبل الدخول فيها.",
      c1_del_t: "ماذا تستلم",
      c1_del: "تقرير بحثي مكتوب يتضمن الحقائق والأرقام والتحليل والتوصيات.",
      c1_cta: "اطلب هذه الخدمة",
      c2t: "المسح التسويقي وبحوث السوق",
      c2d: "فهم السوق والفرص والاحتياجات قبل اتخاذ القرار.",
      c2_inc_t: "ما تشمل",
      c2_i1: "مسح تسويقي لفهم السوق والمنافسين",
      c2_i2: "بحوث سوق لتحديد الفرص والاحتياجات",
      c2_i3: "قراءة اتجاهات الطلب قبل اتخاذ القرار",
      c2_for_t: "لمن تناسب",
      c2_for: "مستثمر يريد معرفة حجم السوق والفرصة الحقيقية قبل الاستثمار.",
      c2_del_t: "ماذا تستلم",
      c2_del: "تقرير سوق يتضمن الفرص والمخاطر وأبرز ما يحتاجه القرار.",
      c2_cta: "اطلب هذه الخدمة",
      c3t: "الخدمات القانونية",
      c3d: "معلومات وإرشاد حول الجوانب القانونية ومتطلبات الأعمال.",
      c3_inc_t: "ما تشمل",
      c3_i1: "معلومات وإرشاد حول الجوانب القانونية للأعمال",
      c3_i2: "متطلبات تأسيس الأعمال والتراخيص",
      c3_i3: "مراجعة الالتزامات قبل توقيع أي اتفاق",
      c3_for_t: "لمن تناسب",
      c3_for: "مستثمر يريد دخول السوق بخطوات قانونية سليمة.",
      c3_del_t: "ماذا تستلم",
      c3_del: "مذكرة إرشادية توضح المتطلبات القانونية والخطوات التالية.",
      c3_cta: "اطلب هذه الخدمة",
      c4t: "الخدمات الرقمية",
      c4d: "التقنيات الرقمية المتاحة في السودان والإنترنت وتطبيقات الهاتف في الأعمال.",
      c4_inc_t: "ما تشمل",
      c4_i1: "التقنيات الرقمية المتاحة في السودان",
      c4_i2: "الإنترنت وتطبيقات الهاتف في الأعمال",
      c4_i3: "عرض الخدمات والمعلومات في قالب رقمي",
      c4_for_t: "لمن تناسب",
      c4_for: "مستثمر أو صاحب عمل يريد توظيف التقنية في مشروعه.",
      c4_del_t: "ماذا تستلم",
      c4_del: "خطة رقمية عملية توضح الأدوات المتاحة وكيفية استخدامها.",
      c4_cta: "اطلب هذه الخدمة",
      sup_kicker: "خدمات مساندة",
      sup_title: "خدمات مساندة عبر شبكة دندرة",
      sup_sub: "خدمات تكميلية نقدمها عبر خبراء الشبكة عند الحاجة، ضمن خدمة المكان الواحد.",
      sup_note: "هذه الخدمات مساندة وتُقدَّم عند الطلب عبر شبكة دندرة، وليست خدماتنا الاستشارية الأساسية. تواصل معنا لمعرفة ما يناسب مشروعك.",
      s5t: "الخدمات الطبية",
      s5d: "خدمات في مجال الطب والصحة العامة.",
      s6t: "الخدمات الأمنية والحراسة",
      s6d: "الحراسة وتأمين المنشآت وتقييم المخاطر.",
      s7t: "العلاقات العامة والاتصال",
      s7d: "خدمات الاتصال والعلاقات العامة وتنسيق التواصل.",
      s8t: "التعليم والتدريب",
      s8d: "التعليم والتدريب وبناء المهارات وتطوير القدرات.",
      s9t: "مجالات مساندة متنوعة",
      s9d: "الزراعة والصناعة والصيانة والنظافة والإعلان وتنظيم الفعاليات وغيرها.",
      svc_all: "عرض كل الخدمات بالتفصيل",
      journey_kicker: "من الفكرة إلى القرار",
      journey_title: "كيف نعمل معك؟",
      journey_sub: "أربع خطوات واضحة من أول تواصل حتى القرار، تعرف فيها ماذا يحدث ومتى.",
      step1t: "استشارة أولية",
      step1d: "نتعرف على فكرتك أو الفرصة التي تدرسها، ونحدد معك الخدمة المناسبة ونطاق العمل.",
      step2t: "جمع المعلومات والتحقق",
      step2d: "نجمع المعلومات من الواقع والمصادر المتاحة، ونتحقق منها قبل البناء عليها.",
      step3t: "تحليل وتقرير واضح",
      step3d: "نحلل المعلومات ونعرضها في تقرير مكتوب بالحقائق والأرقام، بلغة واضحة.",
      step4t: "قرار ومتابعة",
      step4d: "نناقش معك التقرير والتوصيات، ونتابع معك متطلبات الخطوة التالية.",
      report_kicker: "ماذا تستلم؟",
      report_title: "نموذج تقرير دندرة",
      report_text: "لا نبيع وعوداً، بل معلومة موثقة. تقريرنا يقدم لك ما تحتاجه لاتخاذ القرار، ويمكنك طلب نموذج للاطلاع على طريقة العرض قبل أن تبدأ.",
      r_i1: "ملخص تنفيذي للنتائج بلغة واضحة",
      r_i2: "بيانات السوق والميدان في صورة حقائق وأرقام",
      r_i3: "تحليل للفرص والمخاطر",
      r_i4: "توصيات واضحة وخطوات تالية",
      r_i5: "مصادر المعلومات لتتحقق منها بنفسك",
      report_cta: "اطلب نموذج تقرير",
      faq_kicker: "أسئلة شائعة",
      faq_title: "قبل أن تسأل",
      faq_q1: "كيف أبدأ؟",
      faq_a1: "تواصل معنا عبر واتساب أو عبر نموذج التواصل، واذكر فكرتك باختصار. نبدأ باستشارة أولية نحدد فيها احتياجك والخدمة المناسبة.",
      faq_q2: "كم تستغرق الدراسة أو البحث؟",
      faq_a2: "حسب نطاق المشروع وتوفر البيانات. نحدد المدة معك قبل البدء، ونلتزم بإطلاعك على التقدم.",
      faq_q3: "كم تكلفة الخدمة؟",
      faq_a3: "التكلفة حسب المشروع ونطاقه، ولا توجد أسعار ثابتة معلنة. تواصل معنا عبر واتساب لمعرفة التفاصيل.",
      faq_q4: "هل تضمنون عائداً على الاستثمار؟",
      faq_a4: "لا. لا نضمن أي عائد، ولا نقدم وعوداً بالأرباح. نقدم معلومات وتحليلاً موثوقاً لمساعدتك على القرار، والقرار النهائي مسؤوليتك.",
      faq_q5: "لمن تقدمون خدماتكم؟",
      faq_a5: "للمستثمر السوداني وغير السوداني، من الأفراد والشركات، سواء كان في السودان أو خارجه.",
      faq_q6: "هل الخدمة افتراضية أم مباشرة؟",
      faq_a6: "الاثنتان. نقدم خدمات افتراضية عبر الإنترنت، وخدمات مباشرة حسب الاتفاق وطبيعة المشروع.",
      contact_kicker: "تواصل معنا",
      contact_title: "ابدأ باستشارة أولية",
      contact_text: "أخبرنا عن فكرتك أو الفرصة التي تدرسها، وسنرد عليك عبر واتساب لتحديد الخطوة التالية.",
      contact_cta: "أرسل طلبك عبر النموذج",
      cc_wa_t: "واتساب",
      cc_wa_d: "أسرع طريق للتواصل والاستفسار",
      cc_phone_t: "اتصال هاتفي",
      cc_phone_d: "للاتصال المباشر والاستشارة الأولية",
      cc_mail_t: "البريد الإلكتروني",
      cc_mail_d: "لإرسال التفاصيل والمستندات",
      cc_note: "نقدم خدماتنا افتراضياً عبر الإنترنت، ومباشرة حسب الاتفاق وطبيعة المشروع.",
      form_title: "نموذج طلب استشارة",
      form_sub: "املأ النموذج وسيتم تحويل طلبك إلى واتساب مباشرة — لا نحتفظ ببياناتك في أي خادم.",
      f_name: "الاسم الكامل",
      f_name_ph: "مثال: أحمد محمد",
      f_phone: "رقم الهاتف",
      f_phone_ph: "مثال: 0912345678",
      f_service: "الخدمة المطلوبة",
      f_service_ph: "اختر الخدمة",
      f_msg: "تفاصيل طلبك",
      f_msg_ph: "اكتب باختصار فكرتك أو الفرصة التي تدرسها...",
      f_submit: "إرسال عبر واتساب",
      f_note: "بالضغط على «إرسال عبر واتساب» سيُفتح واتساب برسالة جاهزة تحتوي طلبك.",
      f_ok: "تم تجهيز رسالتك — أكمل الإرسال من واتساب.",
      opt1: "البحوث ودراسة الحالات",
      opt2: "المسح التسويقي وبحوث السوق",
      opt3: "الخدمات القانونية",
      opt4: "الخدمات الطبية",
      opt5: "الخدمات الأمنية والحراسة",
      opt6: "العلاقات العامة والاتصال",
      opt7: "الخدمات الرقمية",
      opt8: "التعليم والتدريب",
      opt9: "مجالات مساندة متنوعة",
      disc_title: "تنبيه مهم",
      disc_text: "المعلومات والتحليلات التي نقدمها لأغراض بحثية وإرشادية، ولا تشكل توصية استثمارية ملزمة ولا ضماناً لأي عائد. الاستثمار يحمل مخاطر، وقد تتغير الظروف والسوق، والقرار الاستثماري النهائي مسؤولية المستثمر وحده.",
      closing_title: "المعلومة الواضحة بداية القرار الصحيح.",
      closing_text: "دندرة للخدمات الاستثمارية — نعمل على ربط المعرفة بالفرص.",
      closing_cta: "اطلب استشارتك الآن",
      foot_about: "خدمات بحثية وتسويقية وقانونية ورقمية لدعم المستثمر واتخاذ القرار على أساس معلومات موثوقة.",
      foot_links_t: "روابط سريعة",
      foot_contact_t: "تواصل معنا",
      foot_rights: "جميع الحقوق محفوظة.",
      foot_disc: "إخلاء المسؤولية",
      svc_hero_title: "خدماتنا بالتفصيل",
      svc_hero_lead: "أربع خدمات أساسية نقدمها مباشرة، وخمس خدمات مساندة عبر شبكة دندرة — لكل خدمة ما تشملها، ولمن تناسب، وماذا تستلم.",
      about_hero_title: "قصتنا ورؤيتنا",
      about_hero_lead: "من المنتدى الاقتصادي السابع في أكتوبر 2021 إلى مشروع يخدم المستثمر بالمعلومة الموثوقة.",
      contact_hero_title: "تواصل معنا",
      contact_hero_lead: "استشارة أولية عبر واتساب أو البريد أو النموذج — نرد عليك لتحديد الخطوة التالية.",
      goals_kicker: "وجهتنا",
      goals_title: "أهدافنا الاستراتيجية",
      goals_sub: "نركز على تمكين المستثمر بالمعلومة الموثوقة، وبناء علاقة مهنية تقوم على الوضوح والمتابعة.",
      goal1: "تقديم الخدمات الاستثمارية الافتراضية والمباشرة للمستثمر السوداني وغير السوداني، مع التركيز على المستثمر السوداني.",
      goal2: "تشجيع المستثمرين وتوفير المعلومات والدراسة والتقصي قبل الدخول في الاستثمار.",
      goal3: "الاستفادة من التحول الرقمي لعرض الخدمات بصورة جاذبة وشفافة وتحليل منطقي.",
      goal4: "تقديم خدمات المكان الواحد، بما يشمل العلاقات العامة والاتصال والخدمات الأمنية والقانونية.",
      goal5: "تعزيز الثقة في البيئة الاستثمارية السودانية من خلال الصدق في توفير البيانات والمعلومات.",
      goal6: "متابعة متطلبات الاستثمارات المحلية والأجنبية وتوفير الدعم والمساندة الافتراضية أو المباشرة.",
      goal7: "الاستفادة من الكوادر والخبرات والتجارب والعلاقات المثمرة ضمن شبكة دندرة.",
      goal8: "التدريب على جمع المعلومات وتقديمها علمياً في صورة حقائق وأرقام تساعد المستثمر على اتخاذ القرار.",
      team_kicker: "خبرات متعددة",
      team_title: "فريق الخدمات",
      team_sub: "الأسماء والتخصصات التالية كما وردت ضمن عرض المشروع التعريفي.",
      tm1n: "ضحى عبد الغني أحمد",
      tm1f: "01 / بحث ودراسة",
      tm1r: "الخدمات البحثية ودراسة الحالات",
      tm2n: "دعاء عبد الغني أحمد",
      tm2f: "02 / بحوث السوق",
      tm2r: "خدمات المسح التسويقي وبحوث السوق",
      tm3n: "إبراهيم الحجازي عمر إبراهيم",
      tm3f: "03 / قانون",
      tm3r: "الخدمات القانونية",
      tm4n: "علي محمد علي العباسي",
      tm4f: "04 / صحة",
      tm4r: "الخدمات الطبية",
      tm5n: "عمران علي عبد الله",
      tm5f: "05 / أمن",
      tm5r: "الخدمات الأمنية والحراسة",
      tm6n: "عبد المجيد عثمان جودة",
      tm6f: "06 / اتصال",
      tm6r: "العلاقات العامة والاتصال",
      tm7n: "محمد الفضل سليمان إبراهيم",
      tm7f: "07 / اتصال",
      tm7r: "العلاقات العامة والاتصال",
      tm8n: "أحمد عبد الله قباني",
      tm8f: "08 / تقنية",
      tm8r: "الخدمات الرقمية",
      dev_kicker: "من الفكرة إلى التنفيذ",
      dev_title: "خطة التطوير الداخلي",
      dev_sub: "حدد العرض التعريفي مجموعة من الأولويات التنفيذية خلال ستة أشهر لتطوير الفريق وطريقة العمل.",
      dev1: "تعزيز التوعية بأهمية المشروع وإتاحة الإنتاج الخدمي رقمياً.",
      dev2: "التدريب على مهارات جمع المعلومات ومعالجتها رقمياً.",
      dev3: "بناء مهارات التقديم وعرض المعلومات وإعداد محتوى جاذب.",
      dev4: "تحسين مهارات التعبير باللغة الإنجليزية شفاهة وكتابة.",
      dev5: "العمل على مقومات النجاح السبعة: بناء الذات، وضوح المفاهيم، حسن تقدير الهدف، صدق العزيمة، الصبر، الشجاعة، ونقد الذات والتجربة.",
      dev6: "البدء في تأسيس قاعدة بيانات للمعلومات التي تفيد المستثمر.",
      net1l: "مجامع لمركز دندرة الثقافي في السودان",
      net2l: "مركزاً في أربعين مدينة وفق العرض التعريفي",
      wa_general: "السلام عليكم، أرغب في الاستفسار عن خدمات دندرة للخدمات الاستثمارية.",
      wa_consult: "السلام عليكم، أرغب في حجز استشارة أولية مع دندرة للخدمات الاستثمارية.",
      wa_sample: "السلام عليكم، أرغب في الاطلاع على نموذج تقرير من دندرة للخدمات الاستثمارية.",
      wa_c1: "السلام عليكم، أرغب في خدمة البحوث ودراسة الحالات من دندرة للخدمات الاستثمارية.",
      wa_c2: "السلام عليكم، أرغب في خدمة المسح التسويقي وبحوث السوق من دندرة للخدمات الاستثمارية.",
      wa_c3: "السلام عليكم، أرغب في الخدمات القانونية من دندرة للخدمات الاستثمارية.",
      wa_c4: "السلام عليكم، أرغب في الخدمات الرقمية من دندرة للخدمات الاستثمارية."
    },
    en: {
      title_index: "Dandara Investment Services | Research, Market & Advisory",
      title_services: "Our Services | Dandara Investment Services",
      title_about: "About Us | Dandara Investment Services",
      title_contact: "Contact Us | Dandara Investment Services",
      skip: "Skip to content",
      topbar_note: "Trusted information • Clear analysis • Investment support",
      nav_home: "Home",
      nav_services: "Services",
      nav_about: "About",
      nav_contact: "Contact",
      nav_cta: "Request a consultation",
      menu_close: "Close menu",
      menu_open: "Open menu",
      ov_contact: "Contact us",
      hero_eyebrow: "Your partner towards a clearer investment decision",
      hero_t1: "Towards a more",
      hero_t2: "aware and confident investment",
      hero_lead: "We provide virtual and in-person investment services, helping the investor reach information, analyse it and present it in a scientific, transparent way — before making the decision.",
      hero_cta1: "Explore our services",
      hero_cta2: "Request a free consultation",
      hero_caption: "INFORMATION · RESEARCH · INVESTMENT",
      trust1l: "Idea launched",
      trust2l: "Service fields",
      trust3l: "Experts on the team",
      trust4l: "Strategic goals",
      about_kicker: "About the project",
      about_title: "The idea Dandara started from",
      about_lead: "A project that opens horizons for using skills, experience and relationships, turning them into services of economic value.",
      about_card: "The idea of Dandara Investment Services came from the 7th Economic Forum (virtual), titled “Pushing the few to knock on doors and take the means”, in October 2021 at the Dandara Cultural Centre – Egypt. The idea is to enable young Dandara men and women to improve their economic situation, whether they are university students or working in jobs that do not meet the requirements of life and their ambitions.",
      p1t: "Information first",
      p1d: "Gathering information from reality and verifying it before building on it.",
      p2t: "Transparency",
      p2d: "A logical, clear presentation that respects the investor's mind.",
      p3t: "Balanced work",
      p3d: "Organising time to keep study and work in harmony.",
      p4t: "Digital transformation",
      p4d: "Delivering services in an attractive, practical digital form.",
      vision_label: "Our vision",
      vision_text: "That young men and women continue their university studies or current work without falling short, while improving their economic situation through the opportunities available. Each person offers the investment service that matches their psychological, emotional, academic and life inclinations, with disciplined, balanced time management.",
      about_more: "Read our full story",
      svc_kicker: "What we offer",
      svc_title: "Investment service fields",
      svc_sub: "Four core services we deliver directly, and five support services through the Dandara network — together giving the investor a fuller picture.",
      core_tag: "Core service",
      c1t: "Research & Case Studies",
      c1d: "Field research, case studies, and gathering and analysing information.",
      c1_inc_t: "What it includes",
      c1_i1: "Field research and gathering information from reality",
      c1_i2: "Case studies and analysis",
      c1_i3: "Verifying information before building on it",
      c1_for_t: "Who it is for",
      c1_for: "An investor studying a new idea or wanting to verify an opportunity before entering it.",
      c1_del_t: "What you receive",
      c1_del: "A written research report with facts, figures, analysis and recommendations.",
      c1_cta: "Request this service",
      c2t: "Market Survey & Market Research",
      c2d: "Understanding the market, opportunities and needs before deciding.",
      c2_inc_t: "What it includes",
      c2_i1: "Marketing survey to understand the market and competitors",
      c2_i2: "Market research to identify opportunities and needs",
      c2_i3: "Reading demand trends before deciding",
      c2_for_t: "Who it is for",
      c2_for: "An investor who wants to know the real market size and opportunity before investing.",
      c2_del_t: "What you receive",
      c2_del: "A market report covering opportunities, risks and what the decision needs.",
      c2_cta: "Request this service",
      c3t: "Legal Services",
      c3d: "Information and guidance on the legal aspects of business and its requirements.",
      c3_inc_t: "What it includes",
      c3_i1: "Information and guidance on the legal aspects of business",
      c3_i2: "Business formation and licensing requirements",
      c3_i3: "Reviewing obligations before signing any agreement",
      c3_for_t: "Who it is for",
      c3_for: "An investor who wants to enter the market with sound legal steps.",
      c3_del_t: "What you receive",
      c3_del: "A guidance note explaining the legal requirements and next steps.",
      c3_cta: "Request this service",
      c4t: "Digital Services",
      c4d: "The digital technologies available in Sudan, the internet and phone apps in business.",
      c4_inc_t: "What it includes",
      c4_i1: "Digital technologies available in Sudan",
      c4_i2: "The internet and phone apps in business",
      c4_i3: "Presenting services and information in a digital form",
      c4_for_t: "Who it is for",
      c4_for: "An investor or business owner who wants to use technology in their project.",
      c4_del_t: "What you receive",
      c4_del: "A practical digital plan showing the available tools and how to use them.",
      c4_cta: "Request this service",
      sup_kicker: "Support services",
      sup_title: "Support services through the Dandara network",
      sup_sub: "Complementary services delivered through network experts when needed, as part of one-stop service.",
      sup_note: "These are support services, provided on request through the Dandara network — not our core advisory services. Contact us to find what fits your project.",
      s5t: "Medical Services",
      s5d: "Services in medicine and public health.",
      s6t: "Security & Guarding Services",
      s6d: "Guarding, securing facilities and risk assessment.",
      s7t: "Public Relations & Communication",
      s7d: "Communication, public relations and coordination services.",
      s8t: "Education & Training",
      s8d: "Education, training, skill-building and capacity development.",
      s9t: "Diverse Support Fields",
      s9d: "Agriculture, industry, maintenance, cleaning, advertising, event organisation and more.",
      svc_all: "View all services in detail",
      journey_kicker: "From idea to decision",
      journey_title: "How we work with you",
      journey_sub: "Four clear steps from first contact to decision — you always know what happens and when.",
      step1t: "Initial consultation",
      step1d: "We learn about your idea or the opportunity you are studying, and agree with you on the right service and scope.",
      step2t: "Gathering and verifying information",
      step2d: "We collect information from reality and available sources, and verify it before building on it.",
      step3t: "Analysis and a clear report",
      step3d: "We analyse the information and present it in a written report of facts and figures, in clear language.",
      step4t: "Decision and follow-up",
      step4d: "We discuss the report and recommendations with you, and follow up on the requirements of the next step.",
      report_kicker: "What do you receive?",
      report_title: "A sample Dandara report",
      report_text: "We do not sell promises — we sell verified information. Our report gives you what you need to decide, and you can ask for a sample to see how it is presented before you start.",
      r_i1: "An executive summary of the findings, in clear language",
      r_i2: "Market and field data as facts and figures",
      r_i3: "Analysis of opportunities and risks",
      r_i4: "Clear recommendations and next steps",
      r_i5: "Sources of information, so you can verify them yourself",
      report_cta: "Request a sample report",
      faq_kicker: "Frequently asked questions",
      faq_title: "Before you ask",
      faq_q1: "How do I start?",
      faq_a1: "Contact us on WhatsApp or through the contact form, and briefly describe your idea. We start with an initial consultation to identify your need and the right service.",
      faq_q2: "How long does a study or research take?",
      faq_a2: "It depends on the scope of the project and the availability of data. We agree the timeline with you before starting, and keep you updated on progress.",
      faq_q3: "What does the service cost?",
      faq_a3: "The cost depends on the project and its scope; there are no fixed published prices. Contact us on WhatsApp for details.",
      faq_q4: "Do you guarantee a return on investment?",
      faq_a4: "No. We do not guarantee any return, and we make no promises of profit. We provide trusted information and analysis to help you decide — the final decision is your responsibility.",
      faq_q5: "Who are your services for?",
      faq_a5: "Sudanese and non-Sudanese investors, individuals and companies, whether in Sudan or abroad.",
      faq_q6: "Is the service virtual or in person?",
      faq_a6: "Both. We provide virtual services online, and in-person services as agreed and as the project requires.",
      contact_kicker: "Contact us",
      contact_title: "Start with an initial consultation",
      contact_text: "Tell us about your idea or the opportunity you are studying, and we will reply on WhatsApp to agree on the next step.",
      contact_cta: "Send your request via the form",
      cc_wa_t: "WhatsApp",
      cc_wa_d: "The fastest way to reach us and ask",
      cc_phone_t: "Phone call",
      cc_phone_d: "For direct calls and an initial consultation",
      cc_mail_t: "Email",
      cc_mail_d: "For sending details and documents",
      cc_note: "We deliver our services virtually online, and in person as agreed and as the project requires.",
      form_title: "Consultation request form",
      form_sub: "Fill in the form and your request will be sent straight to WhatsApp — we do not store your data on any server.",
      f_name: "Full name",
      f_name_ph: "e.g. Ahmed Mohamed",
      f_phone: "Phone number",
      f_phone_ph: "e.g. 0912345678",
      f_service: "Service requested",
      f_service_ph: "Choose a service",
      f_msg: "Request details",
      f_msg_ph: "Briefly describe your idea or the opportunity you are studying...",
      f_submit: "Send via WhatsApp",
      f_note: "By pressing “Send via WhatsApp”, WhatsApp will open with a ready message containing your request.",
      f_ok: "Your message is ready — complete sending it from WhatsApp.",
      opt1: "Research & Case Studies",
      opt2: "Market Survey & Market Research",
      opt3: "Legal Services",
      opt4: "Medical Services",
      opt5: "Security & Guarding Services",
      opt6: "Public Relations & Communication",
      opt7: "Digital Services",
      opt8: "Education & Training",
      opt9: "Diverse Support Fields",
      disc_title: "Important notice",
      disc_text: "The information and analysis we provide are for research and guidance purposes. They are not binding investment advice and do not guarantee any return. Investment carries risk, and conditions and markets may change — the final investment decision is the investor's sole responsibility.",
      closing_title: "Clear information is the start of the right decision.",
      closing_text: "Dandara Investment Services — connecting knowledge with opportunity.",
      closing_cta: "Request your consultation now",
      foot_about: "Research, marketing, legal and digital services supporting the investor to decide on the basis of trusted information.",
      foot_links_t: "Quick links",
      foot_contact_t: "Contact us",
      foot_rights: "All rights reserved.",
      foot_disc: "Disclaimer",
      svc_hero_title: "Our services in detail",
      svc_hero_lead: "Four core services we deliver directly, and five support services through the Dandara network — for each service, what it includes, who it is for, and what you receive.",
      about_hero_title: "Our story and vision",
      about_hero_lead: "From the 7th Economic Forum in October 2021 to a project serving the investor with trusted information.",
      contact_hero_title: "Contact us",
      contact_hero_lead: "An initial consultation on WhatsApp, by email or via the form — we reply to agree on the next step.",
      goals_kicker: "Our direction",
      goals_title: "Our strategic goals",
      goals_sub: "We focus on empowering the investor with trusted information, and building a professional relationship based on clarity and follow-up.",
      goal1: "Providing virtual and in-person investment services to Sudanese and non-Sudanese investors, with a focus on the Sudanese investor.",
      goal2: "Encouraging investors and providing information, study and investigation before entering an investment.",
      goal3: "Using digital transformation to present services in an attractive, transparent way with logical analysis.",
      goal4: "Providing one-stop services, including public relations, communication, security and legal services.",
      goal5: "Strengthening confidence in the Sudanese investment environment through honesty in providing data and information.",
      goal6: "Following up on the requirements of local and foreign investments and providing virtual or in-person support.",
      goal7: "Benefiting from the cadres, expertise, experience and fruitful relationships within the Dandara network.",
      goal8: "Training in gathering information and presenting it scientifically as facts and figures that help the investor decide.",
      team_kicker: "Many expertises",
      team_title: "The services team",
      team_sub: "The following names and specialisations are as stated in the project's introductory presentation.",
      tm1n: "Duha Abdelghani Ahmed",
      tm1f: "01 / Research",
      tm1r: "Research and case-study services",
      tm2n: "Duaa Abdelghani Ahmed",
      tm2f: "02 / Market research",
      tm2r: "Marketing survey and market research services",
      tm3n: "Ibrahim Al-Hijazi Omar Ibrahim",
      tm3f: "03 / Legal",
      tm3r: "Legal services",
      tm4n: "Ali Mohamed Ali Al-Abbasi",
      tm4f: "04 / Health",
      tm4r: "Medical services",
      tm5n: "Omran Ali Abdullah",
      tm5f: "05 / Security",
      tm5r: "Security and guarding services",
      tm6n: "Abdelmajeed Osman Jouda",
      tm6f: "06 / Communication",
      tm6r: "Public relations and communication",
      tm7n: "Mohamed Al-Fadl Suleiman Ibrahim",
      tm7f: "07 / Communication",
      tm7r: "Public relations and communication",
      tm8n: "Ahmed Abdullah Qabbani",
      tm8f: "08 / Technology",
      tm8r: "Digital services",
      dev_kicker: "From idea to execution",
      dev_title: "Internal development plan",
      dev_sub: "The introductory presentation set out a group of execution priorities over six months to develop the team and the way of working.",
      dev1: "Raising awareness of the project's importance and making service production available digitally.",
      dev2: "Training in the skills of gathering information and processing it digitally.",
      dev3: "Building presentation skills, presenting information and preparing attractive content.",
      dev4: "Improving English expression skills, spoken and written.",
      dev5: "Working on the seven elements of success: self-building, clarity of concepts, sound judgement of the goal, sincerity of determination, patience, courage, and self-criticism and learning from experience.",
      dev6: "Starting to build a database of information that benefits the investor.",
      net1l: "Complexes of the Dandara Cultural Centre in Sudan",
      net2l: "Centres in forty cities, as stated in the introductory presentation",
      wa_general: "Hello, I would like to ask about Dandara Investment Services.",
      wa_consult: "Hello, I would like to book an initial consultation with Dandara Investment Services.",
      wa_sample: "Hello, I would like to see a sample report from Dandara Investment Services.",
      wa_c1: "Hello, I would like the Research & Case Studies service from Dandara Investment Services.",
      wa_c2: "Hello, I would like the Market Survey & Market Research service from Dandara Investment Services.",
      wa_c3: "Hello, I would like the Legal Services from Dandara Investment Services.",
      wa_c4: "Hello, I would like the Digital Services from Dandara Investment Services."
    }
  };

  var lang = "ar";
  try {
    lang = localStorage.getItem("dis_lang") || "ar";
  } catch (e) { lang = "ar"; }
  if (lang !== "ar" && lang !== "en") lang = "ar";

  function tr(key) {
    var pack = I18N[lang] || I18N.ar;
    if (pack[key] !== undefined) return pack[key];
    return I18N.ar[key] || "";
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    var els = document.querySelectorAll("[data-key]");
    for (var i = 0; i < els.length; i++) {
      els[i].textContent = tr(els[i].getAttribute("data-key"));
    }
    var phs = document.querySelectorAll("[data-key-ph]");
    for (var j = 0; j < phs.length; j++) {
      phs[j].setAttribute("placeholder", tr(phs[j].getAttribute("data-key-ph")));
    }
    var was = document.querySelectorAll("[data-wa]");
    for (var k = 0; k < was.length; k++) {
      was[k].setAttribute("href", WA_BASE + encodeURIComponent(tr(was[k].getAttribute("data-wa"))));
    }
    var btns = document.querySelectorAll(".lang-btn");
    for (var m = 0; m < btns.length; m++) {
      btns[m].textContent = lang === "ar" ? "EN" : "عربي";
    }
    var mt = document.getElementById("menuToggle");
    if (mt) mt.setAttribute("aria-label", tr(overlayOpen() ? "menu_close" : "menu_open"));
    var mc = document.getElementById("menuClose");
    if (mc) mc.setAttribute("aria-label", tr("menu_close"));
    var page = document.body.getAttribute("data-page") || "index";
    document.title = tr("title_" + page);
    try { localStorage.setItem("dis_lang", lang); } catch (e) {}
  }

  function overlayOpen() {
    var o = document.getElementById("menuOverlay");
    return !!(o && o.classList.contains("open"));
  }

  function setLang(next) {
    lang = next;
    applyLang();
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLang();

    var langBtns = document.querySelectorAll(".lang-btn");
    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].addEventListener("click", function () {
        setLang(lang === "ar" ? "en" : "ar");
      });
    }

    /* Full-screen mobile menu */
    var toggle = document.getElementById("menuToggle");
    var overlay = document.getElementById("menuOverlay");
    var closeBtn = document.getElementById("menuClose");
    function closeMenu() {
      if (!overlay) return;
      overlay.classList.remove("open");
      document.body.style.overflow = "";
      if (toggle) {
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "☰";
      }
    }
    function openMenu() {
      if (!overlay) return;
      overlay.classList.add("open");
      document.body.style.overflow = "hidden";
      if (toggle) {
        toggle.setAttribute("aria-expanded", "true");
        toggle.textContent = "×";
      }
    }
    if (toggle && overlay) {
      toggle.addEventListener("click", function () {
        if (overlay.classList.contains("open")) closeMenu(); else openMenu();
      });
      if (closeBtn) closeBtn.addEventListener("click", closeMenu);
      var links = overlay.querySelectorAll("a");
      for (var l = 0; l < links.length; l++) {
        links[l].addEventListener("click", closeMenu);
      }
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeMenu();
      });
    }

    /* Back to top */
    var backTop = document.getElementById("backTop");
    if (backTop) {
      window.addEventListener("scroll", function () {
        backTop.classList.toggle("show", window.scrollY > 500);
      });
      backTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    /* Year */
    var yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* WhatsApp form (no backend) */
    var form = document.getElementById("contactForm");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var name = document.getElementById("fName").value.trim();
        var phone = document.getElementById("fPhone").value.trim();
        var serviceSel = document.getElementById("fService");
        var service = serviceSel.options[serviceSel.selectedIndex]
          ? serviceSel.options[serviceSel.selectedIndex].textContent.trim()
          : "";
        var msg = document.getElementById("fMsg").value.trim();
        var text;
        if (lang === "ar") {
          text = "السلام عليكم، أنا " + name + "، رقم هاتفي " + phone + ".\n" +
            "الخدمة المطلوبة: " + service + ".\n" + msg;
        } else {
          text = "Hello, I am " + name + ", my phone is " + phone + ".\n" +
            "Service requested: " + service + ".\n" + msg;
        }
        var ok = document.getElementById("formOk");
        if (ok) ok.style.display = "block";
        window.open(WA_BASE + encodeURIComponent(text), "_blank");
      });
    }
  });
})();
