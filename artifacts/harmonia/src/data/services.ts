export interface ServiceData {
  slug: string;
  icon: string;
  heroImage: string;
  en: {
    title: string;
    tagline: string;
    overview: string;
    sections: { heading: string; body: string }[];
    deliverables: string[];
  };
  ar: {
    title: string;
    tagline: string;
    overview: string;
    sections: { heading: string; body: string }[];
    deliverables: string[];
  };
}

export const services: ServiceData[] = [
  {
    slug: "interior-design",
    icon: "Heart",
    heroImage: "room1",
    en: {
      title: "Interior Design",
      tagline: "Creating balance in every space.",
      overview:
        "Our interior design approach combines meticulous planning with creative vision. We focus on every detail through collaborative teamwork to craft personalized spaces that inspire and endure — harmonious environments that reflect your unique style and needs, blending functionality with aesthetic appeal.",
      sections: [
        {
          heading: "Concept & Vision",
          body:
            "Every project begins with listening. We immerse ourselves in your lifestyle, aspirations, and the character of the space to develop a concept that is uniquely yours. Mood boards, material palettes, and spatial narratives are developed collaboratively before a single line is drawn.",
        },
        {
          heading: "Space Planning",
          body:
            "We craft detailed floor plans and furniture layouts that optimize flow, function, and proportion. Every square metre is considered — from primary living zones to transitional spaces — ensuring the plan serves your daily life beautifully.",
        },
        {
          heading: "Material & Finish Selection",
          body:
            "Our team curates a cohesive palette of finishes, fabrics, stone, timber, and custom elements. Each material is selected for its quality, longevity, and its contribution to the overall sensory experience of the space.",
        },
        {
          heading: "Furniture & Styling",
          body:
            "We source and specify bespoke and curated furniture pieces, lighting, artwork, and decorative objects that anchor the design vision. Our styling process ensures every element is intentional and contributes to the final composition.",
        },
      ],
      deliverables: [
        "Concept design presentation",
        "Space planning and furniture layouts",
        "Material and finish schedules",
        "Furniture and lighting specifications",
        "3D visualizations and renders",
        "Procurement and sourcing support",
        "Site coordination during fit-out",
      ],
    },
    ar: {
      title: "التصميم الداخلي",
      tagline: "إيجاد التوازن في كل مساحة.",
      overview:
        "يجمع نهجنا في التصميم الداخلي بين التخطيط الدقيق والرؤية الإبداعية. نركز على كل تفصيل من خلال العمل الجماعي لإنشاء مساحات مخصصة تلهم وتدوم — بيئات متناسقة تعكس أسلوبك الفريد واحتياجاتك، مع الجمع بين الوظيفية والجمال.",
      sections: [
        {
          heading: "المفهوم والرؤية",
          body:
            "يبدأ كل مشروع بالاستماع. نغوص في أسلوب حياتك وتطلعاتك وطابع المساحة لتطوير مفهوم فريد من نوعه. يتم تطوير لوحات المزاج وألوان المواد والسرديات المكانية بالتعاون معك قبل رسم أي خط.",
        },
        {
          heading: "التخطيط المكاني",
          body:
            "نصمم مخططات أرضية مفصلة وتوزيعات للأثاث تُحسّن التدفق والوظيفة والتناسب. كل متر مربع مدروس — من مناطق المعيشة الرئيسية إلى المساحات الانتقالية — لضمان أن يخدم المخطط حياتك اليومية بشكل جميل.",
        },
        {
          heading: "اختيار المواد والتشطيبات",
          body:
            "يُنسّق فريقنا مجموعة متناسقة من التشطيبات والأقمشة والحجارة والأخشاب والعناصر المخصصة. يتم اختيار كل مادة لجودتها ومتانتها ومساهمتها في التجربة الحسية الشاملة للمساحة.",
        },
        {
          heading: "الأثاث والتنسيق",
          body:
            "نحدد ونوفر قطع الأثاث والإضاءة والأعمال الفنية والديكورات التي تُرسّخ رؤية التصميم. تضمن عملية التنسيق لدينا أن كل عنصر مقصود ويساهم في التركيبة النهائية.",
        },
      ],
      deliverables: [
        "عرض التصميم المفاهيمي",
        "التخطيط المكاني وتوزيع الأثاث",
        "جداول المواد والتشطيبات",
        "مواصفات الأثاث والإضاءة",
        "تصورات ثلاثية الأبعاد",
        "دعم الشراء والتوريد",
        "تنسيق الموقع أثناء التجهيز",
      ],
    },
  },
  {
    slug: "architectural-design",
    icon: "Building2",
    heroImage: "room2",
    en: {
      title: "Architectural Design",
      tagline: "Structure, identity, and timeless elegance.",
      overview:
        "Expert planning and design for architectural spaces, ensuring structural integrity and timeless elegance. We design the architecture according to your brand, image, and wishes — defining the plan, the identity, the materials and colors of the building so they perfectly integrate with the interior.",
      sections: [
        {
          heading: "Architectural Planning",
          body:
            "We develop comprehensive architectural plans that respond to site conditions, programme requirements, and your design ambitions. Our process is rigorous and iterative — producing drawings and models that test ideas before they become permanent.",
        },
        {
          heading: "Façade & Form",
          body:
            "The exterior of a building communicates its identity before a visitor steps inside. We design façades that are architecturally coherent, materially resolved, and appropriate to their context — from contemporary glass and steel to textured stone and timber cladding.",
        },
        {
          heading: "Structural Coordination",
          body:
            "Architecture must perform as well as it looks. We coordinate closely with structural and MEP engineers to ensure our designs are buildable, compliant, and technically robust — without compromising the spatial quality.",
        },
        {
          heading: "Permit & Regulatory Compliance",
          body:
            "Our team navigates local authority submissions, building regulations, and approval processes to keep your project on schedule. We prepare all documentation required for permits and liaising with relevant authorities.",
        },
      ],
      deliverables: [
        "Concept and schematic design drawings",
        "Detailed architectural drawings",
        "Façade design and material specifications",
        "Structural and MEP coordination",
        "Permit drawings and submissions",
        "3D massing models and renderings",
        "Technical specifications package",
      ],
    },
    ar: {
      title: "التصميم المعماري",
      tagline: "البنية والهوية والأناقة الخالدة.",
      overview:
        "تخطيط وتصميم خبير للمساحات المعمارية مع ضمان السلامة الإنشائية والأناقة الخالدة. نصمم المعمار وفق علامتك التجارية وصورتك وأمانيك — نحدد المخطط والهوية والمواد والألوان بحيث تندمج تماماً مع التصميم الداخلي.",
      sections: [
        {
          heading: "التخطيط المعماري",
          body:
            "نطور مخططات معمارية شاملة تستجيب لظروف الموقع ومتطلبات البرنامج وطموحاتك التصميمية. عمليتنا صارمة وتكرارية — تنتج رسومات ونماذج تختبر الأفكار قبل أن تصبح دائمة.",
        },
        {
          heading: "الواجهات والأشكال",
          body:
            "تُعبّر واجهة المبنى عن هويته قبل أن يخطو الزائر إلى الداخل. نصمم واجهات متماسكة معمارياً ومدروسة في موادها ومناسبة لسياقها — من الزجاج والصلب المعاصر إلى الحجر ذي الملمس وكسوة الخشب.",
        },
        {
          heading: "التنسيق الإنشائي",
          body:
            "يجب أن يؤدي المعمار وظيفته كما يبدو جميلاً. ننسق عن كثب مع المهندسين الإنشائيين ومهندسي الأنظمة لضمان قابلية البناء والامتثال والمتانة التقنية دون المساس بجودة المساحة.",
        },
        {
          heading: "الامتثال التنظيمي والتراخيص",
          body:
            "يتنقل فريقنا في تقديمات السلطات المحلية ولوائح البناء وعمليات الموافقة للحفاظ على جدول مشروعك. نعد جميع الوثائق المطلوبة للتراخيص والتواصل مع الجهات المعنية.",
        },
      ],
      deliverables: [
        "رسومات التصميم المفاهيمي والتخطيطي",
        "الرسومات المعمارية التفصيلية",
        "تصميم الواجهات ومواصفات المواد",
        "التنسيق الإنشائي والتقني",
        "رسومات التراخيص والتقديمات",
        "نماذج ثلاثية الأبعاد والتصورات",
        "حزمة المواصفات التقنية",
      ],
    },
  },
  {
    slug: "branding",
    icon: "Pen",
    heroImage: "brandBrochure",
    en: {
      title: "Branding",
      tagline: "Compelling narratives, built to endure.",
      overview:
        "Engaging, smart brands tell great stories. We develop cohesive brand identities through strategic visual communication and design elements — seeking the heart of an institution's story and expressing it architecturally and visually in ways that inspire and maintain their character across all touchpoints.",
      sections: [
        {
          heading: "Brand Strategy",
          body:
            "Before a logo is drawn, we develop the strategic foundation of your brand — its purpose, positioning, values, and personality. This thinking informs every visual and verbal decision that follows, ensuring your brand communicates with clarity and conviction.",
        },
        {
          heading: "Visual Identity",
          body:
            "We design complete visual identity systems: logotype, symbol, colour palette, typography, graphic language, and supporting iconography. Every element is considered in relationship to the others — creating a coherent, distinctive, and flexible system.",
        },
        {
          heading: "Brand Applications",
          body:
            "A brand lives across many surfaces. We design and specify how your identity translates to stationery, signage, digital platforms, environmental graphics, uniforms, and collateral — ensuring consistency and quality at every touchpoint.",
        },
        {
          heading: "Brand Guidelines",
          body:
            "We deliver comprehensive brand guidelines that empower your team and partners to apply the identity correctly and confidently. These are living documents — thorough, practical, and designed to evolve with your organisation.",
        },
      ],
      deliverables: [
        "Brand strategy and positioning document",
        "Logo and visual identity system",
        "Colour palette and typography specification",
        "Stationery and collateral design",
        "Signage and environmental graphics",
        "Digital brand assets",
        "Brand guidelines manual",
      ],
    },
    ar: {
      title: "الهوية التجارية",
      tagline: "سرديات جذابة مبنية للأمد البعيد.",
      overview:
        "العلامات التجارية الذكية الجذابة تروي قصصاً عظيمة. نطور هويات تجارية متماسكة من خلال التواصل البصري الاستراتيجي وعناصر التصميم — نسعى للوصول إلى قلب قصة المؤسسة والتعبير عنها معمارياً وبصرياً بطرق تلهم وتحافظ على طابعها عبر جميع نقاط الاتصال.",
      sections: [
        {
          heading: "استراتيجية العلامة التجارية",
          body:
            "قبل رسم أي شعار، نطور الأساس الاستراتيجي لعلامتك التجارية — غرضها وموقعها وقيمها وشخصيتها. هذا التفكير يُرشد كل قرار بصري ولفظي يلي ذلك، مما يضمن تواصل علامتك التجارية بوضوح واقتناع.",
        },
        {
          heading: "الهوية البصرية",
          body:
            "نصمم أنظمة هوية بصرية متكاملة: شعار، رمز، لوحة ألوان، طباعة، لغة بيانية، وأيقونات داعمة. كل عنصر يُعتبر في علاقته بالآخرين — لخلق نظام متماسك ومميز ومرن.",
        },
        {
          heading: "تطبيقات العلامة التجارية",
          body:
            "تعيش العلامة التجارية عبر أسطح عديدة. نصمم ونحدد كيف تُترجم هويتك إلى قرطاسية ولافتات ومنصات رقمية ورسومات بيئية وزي موحد ومطبوعات — لضمان الاتساق والجودة في كل نقطة اتصال.",
        },
        {
          heading: "دليل العلامة التجارية",
          body:
            "نُسلّم أدلة شاملة للعلامة التجارية تُمكّن فريقك وشركاءك من تطبيق الهوية بشكل صحيح وواثق. هذه وثائق حية — شاملة وعملية ومصممة للتطور مع مؤسستك.",
        },
      ],
      deliverables: [
        "وثيقة استراتيجية العلامة التجارية",
        "نظام الشعار والهوية البصرية",
        "مواصفات لوحة الألوان والطباعة",
        "تصميم القرطاسية والمطبوعات",
        "اللافتات والرسومات البيئية",
        "الأصول الرقمية للعلامة التجارية",
        "دليل العلامة التجارية",
      ],
    },
  },
  {
    slug: "design-build",
    icon: "Hammer",
    heroImage: "dining2",
    en: {
      title: "Design & Build",
      tagline: "One team. One vision. Complete delivery.",
      overview:
        "We serve as specialist design and build contractor, operating with a strong reputation for delivering excellent projects and best value for money. Our integrated approach means design and construction work as one seamless process — from the first sketch to the final key handover.",
      sections: [
        {
          heading: "Integrated Delivery",
          body:
            "By combining design and construction under one roof, we eliminate the communication gaps and cost overruns that plague traditional project delivery. Our designers and contractors work together from day one, producing designs that are buildable, efficient, and on budget.",
        },
        {
          heading: "Turnkey Solutions",
          body:
            "We manage the entire project lifecycle — design, procurement, construction, fit-out, and handover — so our clients enjoy a single point of accountability. From blank canvas to fully furnished, move-in-ready space.",
        },
        {
          heading: "Quality Control",
          body:
            "Our in-house quality assurance process ensures every element of the build meets our exacting standards. Regular inspections, material testing, and detailed snagging procedures are embedded in our site management approach.",
        },
        {
          heading: "Cost & Programme Management",
          body:
            "Transparent cost management and realistic programme planning protect your investment from the outset. We provide detailed cost plans, regular financial reporting, and proactive risk management throughout the construction phase.",
        },
      ],
      deliverables: [
        "Design and construction under one contract",
        "Detailed cost plan and budget management",
        "Construction programme and milestone schedule",
        "Procurement and supply chain management",
        "On-site quality assurance and inspection",
        "Subcontractor coordination",
        "Snagging, handover, and post-completion support",
      ],
    },
    ar: {
      title: "التصميم والبناء",
      tagline: "فريق واحد. رؤية واحدة. تسليم متكامل.",
      overview:
        "نعمل كمقاول متخصص في التصميم والبناء، مع سمعة قوية في تسليم مشاريع ممتازة وأفضل قيمة مقابل المال. نهجنا المتكامل يعني أن التصميم والإنشاء يعملان كعملية واحدة سلسة — من أول رسمة إلى تسليم المفتاح النهائي.",
      sections: [
        {
          heading: "التسليم المتكامل",
          body:
            "بدمج التصميم والبناء تحت سقف واحد، نُلغي فجوات التواصل وتجاوزات التكلفة التي تعاني منها طرق التسليم التقليدية. يعمل مصممونا ومقاولونا معاً من اليوم الأول، لإنتاج تصاميم قابلة للبناء وفعّالة وفي الميزانية.",
        },
        {
          heading: "الحلول الشاملة",
          body:
            "ندير دورة حياة المشروع بأكملها — التصميم والشراء والإنشاء والتجهيز والتسليم — بحيث يستمتع عملاؤنا بنقطة مسؤولية واحدة. من لوحة بيضاء إلى مساحة مؤثثة بالكامل جاهزة للسكن.",
        },
        {
          heading: "ضبط الجودة",
          body:
            "تضمن عملية ضمان الجودة الداخلية لدينا أن كل عنصر من عناصر البناء يلبي معاييرنا الصارمة. تفتيشات منتظمة واختبار مواد وإجراءات تفصيلية لاكتشاف العيوب مدمجة في نهج إدارة الموقع لدينا.",
        },
        {
          heading: "إدارة التكلفة والجدول الزمني",
          body:
            "تحمي إدارة التكلفة الشفافة والتخطيط الواقعي للبرنامج استثمارك من البداية. نقدم خطط تكلفة تفصيلية وتقارير مالية منتظمة وإدارة استباقية للمخاطر طوال مرحلة البناء.",
        },
      ],
      deliverables: [
        "التصميم والبناء تحت عقد واحد",
        "خطة تكلفة تفصيلية وإدارة الميزانية",
        "برنامج الإنشاء وجدول المعالم",
        "إدارة الشراء وسلسلة التوريد",
        "ضمان الجودة والتفتيش في الموقع",
        "تنسيق المقاولين الفرعيين",
        "اكتشاف العيوب والتسليم ودعم ما بعد الإنجاز",
      ],
    },
  },
  {
    slug: "project-management",
    icon: "Calendar",
    heroImage: "dining1",
    en: {
      title: "Project Management",
      tagline: "Delivered on time, on budget, to the highest standards.",
      overview:
        "We deliver value for money by providing the highest standards of project management, utilizing our experienced project managers to realize business benefits and deliver projects to time, cost, and quality. Efficient oversight and coordination of all project phases, ensuring timely and cost-effective delivery.",
      sections: [
        {
          heading: "Pre-Construction Planning",
          body:
            "Rigorous planning before ground breaks. We develop detailed programmes, cost plans, risk registers, and procurement strategies — establishing a robust project baseline that guides every subsequent decision.",
        },
        {
          heading: "Programme Management",
          body:
            "Our project managers maintain a live master programme, tracking progress against milestones and identifying delay risks before they materialise. Weekly site meetings, progress reports, and look-ahead schedules keep every stakeholder aligned.",
        },
        {
          heading: "Cost Management",
          body:
            "We manage the project budget with precision — tracking expenditure, processing contractor valuations, managing change orders, and forecasting final account positions. Clients receive regular cost reports with complete financial transparency.",
        },
        {
          heading: "Stakeholder Coordination",
          body:
            "Complex projects involve many parties — consultants, contractors, authorities, suppliers, and end users. Our project managers serve as the central coordination hub, managing communications and resolving conflicts efficiently to protect programme and budget.",
        },
      ],
      deliverables: [
        "Project execution plan",
        "Master programme and milestone tracker",
        "Detailed cost plan and monthly reporting",
        "Risk register and mitigation strategy",
        "Procurement and tender management",
        "Site progress reports and meeting minutes",
        "Final account and project close-out report",
      ],
    },
    ar: {
      title: "إدارة المشاريع",
      tagline: "تسليم في الوقت المحدد وبالميزانية المحددة وبأعلى المعايير.",
      overview:
        "نقدم قيمة مقابل المال من خلال توفير أعلى معايير إدارة المشاريع، باستخدام مديري المشاريع ذوي الخبرة لدينا لتحقيق الفوائد التجارية وتسليم المشاريع في الوقت والتكلفة والجودة المحددة. إشراف وتنسيق فعّال لجميع مراحل المشروع.",
      sections: [
        {
          heading: "التخطيط قبل البناء",
          body:
            "تخطيط صارم قبل بدء العمل. نطور برامج تفصيلية وخطط تكلفة وسجلات مخاطر واستراتيجيات شراء — لإرساء خط أساس قوي للمشروع يوجه كل قرار لاحق.",
        },
        {
          heading: "إدارة البرنامج",
          body:
            "يحتفظ مديرو مشاريعنا ببرنامج رئيسي حي، يتتبعون التقدم مقابل المعالم ويحددون مخاطر التأخير قبل أن تتحقق. اجتماعات موقع أسبوعية وتقارير تقدم وجداول تطلعية تُبقي كل أصحاب المصلحة متوافقين.",
        },
        {
          heading: "إدارة التكلفة",
          body:
            "ندير ميزانية المشروع بدقة — نتتبع الإنفاق ونعالج تقييمات المقاولين وندير أوامر التغيير ونتوقع مواقف الحساب النهائي. يتلقى العملاء تقارير تكلفة منتظمة بشفافية مالية كاملة.",
        },
        {
          heading: "تنسيق أصحاب المصلحة",
          body:
            "تشمل المشاريع المعقدة أطرافاً عديدة — مستشارين ومقاولين وسلطات وموردين ومستخدمين نهائيين. يعمل مديرو مشاريعنا كمركز تنسيق مركزي، يديرون الاتصالات ويحلون النزاعات بكفاءة لحماية البرنامج والميزانية.",
        },
      ],
      deliverables: [
        "خطة تنفيذ المشروع",
        "البرنامج الرئيسي ومتتبع المعالم",
        "خطة تكلفة تفصيلية وتقارير شهرية",
        "سجل المخاطر واستراتيجية التخفيف",
        "إدارة الشراء والعطاءات",
        "تقارير تقدم الموقع ومحاضر الاجتماعات",
        "الحساب النهائي وتقرير إغلاق المشروع",
      ],
    },
  },
  {
    slug: "id-contracting",
    icon: "Wrench",
    heroImage: "bar",
    en: {
      title: "ID Contracting",
      tagline: "Craftsmanship that speaks for itself.",
      overview:
        "Professional interior design contracting services delivering high-quality craftsmanship and finishes. You have the design for your interiors and we complete them with our highly specialized workers and specialists. We are dedicated to safety, integrity, and adding value to everything we do.",
      sections: [
        {
          heading: "Fit-Out Execution",
          body:
            "Our fit-out teams execute interior design specifications to the highest standards of workmanship. From partition systems and suspended ceilings to bespoke joinery and stone installation, every trade is managed by experienced site supervisors with an eye for detail.",
        },
        {
          heading: "Joinery & Millwork",
          body:
            "We manufacture and install bespoke joinery in our dedicated workshop — from kitchen cabinetry and wardrobes to reception desks and feature wall panels. Precision craftsmanship with a range of finishes including veneer, lacquer, laminate, and solid timber.",
        },
        {
          heading: "Stone & Tile Work",
          body:
            "Our specialist stone and tile teams handle everything from marble flooring and feature walls to intricate mosaic installations. We source material directly from leading international quarries and tile manufacturers to ensure quality and consistency.",
        },
        {
          heading: "MEP Coordination",
          body:
            "Interior fit-out requires seamless coordination with mechanical, electrical, and plumbing works. Our site teams manage this integration precisely — ensuring that lighting, air conditioning, data, and plumbing services are perfectly coordinated with the design intent.",
        },
      ],
      deliverables: [
        "Complete interior fit-out works",
        "Bespoke joinery manufacture and installation",
        "Stone, tile, and flooring installation",
        "Ceiling, partition, and drywall systems",
        "Painting and decorative finishes",
        "MEP rough-in coordination",
        "Snagging and quality sign-off",
      ],
    },
    ar: {
      title: "مقاولات التصميم الداخلي",
      tagline: "حرفية تتحدث عن نفسها.",
      overview:
        "خدمات مقاولات تصميم داخلي احترافية تُقدّم حرفية وتشطيبات عالية الجودة. لديك التصميم لمساحاتك الداخلية، ونحن ننفّذه عبر فريقنا من العمال والمتخصصين المهرة. نلتزم بالسلامة والنزاهة وإضافة القيمة في كل ما نقوم به.",
      sections: [
        {
          heading: "تنفيذ التجهيز الداخلي",
          body:
            "تُنفّذ فرق التجهيز لدينا مواصفات التصميم الداخلي وفق أعلى معايير الحرفية. من أنظمة الحواجز والأسقف المعلقة إلى النجارة المصممة خصيصاً وتركيب الحجارة، كل حرفة يديرها مشرفو مواقع ذوو خبرة وعين ثاقبة للتفاصيل.",
        },
        {
          heading: "النجارة والتصنيع",
          body:
            "نصنع ونركّب نجارة مخصصة في ورشتنا المتخصصة — من خزائن المطبخ والدواليب إلى طاولات الاستقبال وألواح الجدران المميزة. حرفية دقيقة بمجموعة من التشطيبات تشمل القشرة الخشبية واللاكيه واللامينيت والخشب الصلب.",
        },
        {
          heading: "الحجارة والبلاط",
          body:
            "تتولى فرقنا المتخصصة في الحجارة والبلاط كل شيء من أرضيات الرخام والجدران المميزة إلى تركيبات الفسيفساء المعقدة. نوفر المواد مباشرة من المحاجر الدولية الرائدة ومصنّعي البلاط لضمان الجودة والاتساق.",
        },
        {
          heading: "تنسيق الأنظمة الميكانيكية والكهربائية",
          body:
            "يتطلب التجهيز الداخلي تنسيقاً سلساً مع الأعمال الميكانيكية والكهربائية والسباكة. تدير فرق موقعنا هذا التكامل بدقة — لضمان تنسيق مثالي بين خدمات الإضاءة والتكييف والبيانات والسباكة بما ينسجم مع رؤية التصميم.",
        },
      ],
      deliverables: [
        "أعمال التجهيز الداخلي الكاملة",
        "تصنيع النجارة المخصصة وتركيبها",
        "تركيب الحجارة والبلاط والأرضيات",
        "أنظمة الأسقف والحواجز والجدران الجافة",
        "الطلاء والتشطيبات الزخرفية",
        "تنسيق الأنظمة الميكانيكية والكهربائية",
        "اكتشاف العيوب والموافقة على الجودة",
      ],
    },
  },
];

export const serviceBySlug = (slug: string) =>
  services.find(s => s.slug === slug);
