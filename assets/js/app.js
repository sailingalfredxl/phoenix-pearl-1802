/* =========================================================
   Greenland Phoenix Pearl · Premium 4BR — i18n + interactions
   ========================================================= */

const ROOMS = [
  { id: "living",   count: 11, prefix: "living" },
  { id: "kitchen",  count: 6,  prefix: "kitchen" },
  { id: "master",   count: 7,  prefix: "master" },
  { id: "guestsuite", count: 3, prefix: "guest_suite" },
  { id: "guestbed", count: 3,  prefix: "guest_bedroom" },
  { id: "study",    count: 2,  prefix: "study" },
  { id: "entry",    count: 1,  prefix: "entry" },
  { id: "storage",  count: 1,  prefix: "storage" },
];
const CAR_COUNT = 8;

const I18N = {
zh: {
  "brand.sub": "绿地凤栖澜玥 · 楼王 1802",
  "nav.location": "区位", "nav.rooms": "空间", "nav.amenities": "配置",
  "nav.terms": "租约", "nav.car": "蔚来ES6", "nav.contact": "联系我们", "nav.cta": "预约看房",
  "hero.kicker": "青岛 · 西海岸新区 · 金沙滩",
  "hero.title": "精装四室豪华公寓出租",
  "hero.sub": "194㎡ 楼王臻品 · 四室三卫 · 全景落地窗 · 拎包即住",
  "hero.b1k": "建筑面积", "hero.b2k": "四室三卫", "hero.b3k": "楼王视野", "hero.b4k": "元 / 月",
  "hero.cta1": "浏览房源", "hero.cta2": "立即咨询",
  "aud.kicker": "专为国际家庭打造", "aud.title": "谁适合住在这里",
  "aud.c1t": "外资企业高管",
  "aud.c1d": "全屋高速 Wi-Fi 6 与独立书房，电动升降桌支持远程办公；博世全套厨电与每周深度保洁服务，让商务生活从容无忧。",
  "aud.c2t": "体育俱乐部外援",
  "aud.c2d": "194㎡ 宽敞空间与三间舒适卧室，供家人同住；可选蔚来 ES6 纯电 SUV 订阅，训练通勤、周末出游皆从容。",
  "aud.c3t": "国际学校与大学教师",
  "aud.c3d": "一年起租、租期稳定；全屋净水软水、静音遮光卧室，近地铁 1 号线，通勤与生活两相宜。",
  "loc.kicker": "物业概况与地理位置", "loc.title": "楼王之位 · 山海之间",
  "loc.lead": "该公寓位于绿地凤栖澜玥社区核心地标楼栋（“楼王”），视野开阔，采光通风极佳。",
  "loc.l1t": "核心地段", "loc.l1d": "毗邻金沙滩国家级旅游度假区、唐岛湾湿地公园及金沙滩啤酒城。",
  "loc.l2t": "畅达老城", "loc.l2d": "经胶州湾海底隧道，仅需 15 分钟即可直达青岛老城区。",
  "loc.l3t": "地铁出行", "loc.l3d": "步行即可抵达地铁 1 号线薛家岛站。",
  "loc.addrLabel": "房源地址",
  "loc.addr": "山东省青岛市西海岸新区珠江路196号绿地凤栖澜玥6栋2单元1802室",
  "rooms.kicker": "实景拍摄 · 所见即所得", "rooms.title": "空间巡礼",
  "rooms.lead": "全屋定制家具与精致水晶吊灯，高端家电一应俱全，拎包即住。",
  "room.living": "客厅与餐厅", "room.kitchen": "厨房", "room.master": "主卧套房",
  "room.guestsuite": "次卧套房", "room.guestbed": "次卧及卫浴", "room.study": "书房",
  "room.entry": "入户玄关", "room.storage": "储物与洗护",
  "rdesc.living": "超大落地玻璃幕墙，尽享一线海景；85 英寸小米 OLED 电视与仿真壁炉加湿器；大理石餐桌、岛台及真皮餐椅；天花板嵌入式隐藏智能电动晾衣架。",
  "rdesc.kitchen": "全套博世嵌入式厨电：双开门冰箱、烤箱、洗碗机、燃气灶及大吸力油烟机；嵌入式蒸箱、强力厨余粉碎机、美式大单槽；Maxims“鲶鱼”全自动咖啡机；全屋净水、软水及直饮水系统。",
  "rdesc.master": "主卧套房配备高端双人床、定制收纳衣柜与独立卫浴（含浴缸）；电动窗帘及全遮光帘，保证静谧睡眠。",
  "rdesc.guestsuite": "次卧套房配备高端双人床、定制收纳衣柜与独立卫浴，亲朋留宿亦显尊崇。",
  "rdesc.guestbed": "次卧配备高端双人床及定制收纳衣柜，邻近独立卫浴，动静分区合理。",
  "rdesc.study": "独立书房配备电动升降办公桌，满足远程办公与静心阅读需求。",
  "rdesc.entry": "入户玄关定制整体收纳柜，从容收纳鞋履与出行装备。",
  "rdesc.storage": "独立洗护区：高端博世洗衣机与独立烘干机，家务从容有度。",
  "ame.kicker": "室内配置与高端设施", "ame.title": "高端配置 · 一应俱全",
  "ame.g1t": "🛋 客厅与餐厅",
  "ame.g1l1": "超大落地玻璃幕墙，尽享一线海景",
  "ame.g1l2": "85 英寸小米 OLED 电视与仿真壁炉加湿器",
  "ame.g1l3": "高端大理石餐桌、岛台及真皮餐椅",
  "ame.g1l4": "天花板嵌入式隐藏智能电动晾衣架",
  "ame.g2t": "🍳 厨房配置",
  "ame.g2l1": "全套博世嵌入式厨电：双开门冰箱、烤箱、洗碗机、燃气灶、大吸力油烟机",
  "ame.g2l2": "嵌入式蒸箱、强力厨余粉碎机、美式大单槽",
  "ame.g2l3": "Maxims“鲶鱼”全自动咖啡机",
  "ame.g2l4": "全屋净水、软水及直饮水系统",
  "ame.g3t": "🛏 卧室与书房",
  "ame.g3l1": "3 间卧室均配备高端双人床及定制收纳衣柜",
  "ame.g3l2": "独立书房配备电动升降办公桌，满足远程办公",
  "ame.g4t": "⚡ 智能家居",
  "ame.g4l1": "全屋 Wi-Fi 6 高速网络全覆盖",
  "ame.g4l2": "卧室电动窗帘及全遮光帘，保证静谧睡眠",
  "ame.g4l3": "高端博世洗衣机与独立烘干机",
  "terms.kicker": "租赁条件与专属服务配套", "terms.title": "租约与服务",
  "terms.rentLabel": "月租金", "terms.perMonth": " / 月",
  "terms.p1": "按季支付", "terms.p2": "一次性年付享 9 折优惠",
  "terms.p3": "押金 30,000 元", "terms.p4": "租期一年起，续租请提前一个月告知",
  "terms.cta": "咨询租约", "terms.pkgTitle": "可选专属服务包",
  "terms.th1": "服务包", "terms.th2": "月费", "terms.th3": "详情",
  "terms.r1c1": "全屋管家服务", "terms.r1c3": "包含物业费、水费、宽带及每周一次全屋深度保洁",
  "terms.r2c1": "专属车位", "terms.r2c3": "1 个专属地下车位及管理费",
  "terms.r3c1": "能源费用", "terms.r3c2": "按实际账单", "terms.r3c3": "电费、燃气费、暖气费依实际账单支付",
  "car.kicker": "租客专属增值服务", "car.title": "蔚来 ES6 豪华纯电 SUV 订阅",
  "car.lead": "为追求出行品质的租客提供独家私家车订阅服务。",
  "car.perMonth": " / 月",
  "car.note": "6 个月起订 · 押金 30,000 元 · 提前一个月告知可灵活解除",
  "car.f1t": "车辆配置", "car.f1d": "2022 款蔚来 ES6 豪华纯电 SUV（四驱、空气悬挂、L2.5 级智能驾驶）",
  "car.f2t": "探索生活", "car.f2d": "加装专业车顶行李箱及侧帐，完美适配周末出游",
  "car.f3t": "极低用车成本", "car.f3d": "每月 4 次免费本地换电，每年 12 次异地换电（3 分钟满电出发）",
  "car.f4t": "无忧服务", "car.f4d": "含全额商业险及上门取送车维保服务；仅面向信用记录良好的租客开放",
  "ct.kicker": "联系我们", "ct.title": "预约看房 · 快速留资",
  "ct.lead": "留下您的联系方式，我们将在 24 小时内回复，为您安排专属看房时间。",
  "ct.wechat": "微信",
  "ct.hint": "支持中 / 英 / 西三语沟通，欢迎外籍家庭垂询。",
  "form.title": "快速留资", "form.name": "您的称呼 *", "form.namePh": "如：Mr. Smith / 王女士",
  "form.contact": "邮箱或电话 *", "form.contactPh": "email@example.com / +86 ...",
  "form.date": "期望入住日期", "form.msg": "留言",
  "form.msgPh": "家庭人数、租期需求、是否需要车位 / 蔚来ES6 订阅等",
  "form.submit": "提交，我们会尽快联系您",
  "form.note": "提交后信息将自动发送至房东邮箱，仅用于本次租赁联系。",
  "form.sending": "提交中…", "form.ok": "提交成功！我们将在 24 小时内与您联系。",
  "form.err": "提交失败，已为您打开邮件客户端，请直接发送邮件联系我们。",
  "form.invalid": "请填写称呼与联系方式。",
  "footer.addr": "山东省青岛市西海岸新区珠江路196号绿地凤栖澜玥6栋2单元1802室",
  "lb.close": "关闭",
},

en: {
  "brand.sub": "Greenland Phoenix Pearl · Unit 1802",
  "nav.location": "Location", "nav.rooms": "Rooms", "nav.amenities": "Amenities",
  "nav.terms": "Terms", "nav.car": "NIO ES6", "nav.contact": "Contact", "nav.cta": "Book a Tour",
  "hero.kicker": "Qingdao · West Coast New Area · Golden Beach",
  "hero.title": "Premium 4-Bedroom Luxury Apartment for Rent",
  "hero.sub": "194 sqm in the landmark “King of Buildings” · 4 Bedrooms, 3 Bathrooms · Move-in Ready",
  "hero.b1k": "Floor Area", "hero.b2k": "Bed + Bath", "hero.b3k": "Panoramic View", "hero.b4k": "RMB / mo",
  "hero.cta1": "Explore the Home", "hero.cta2": "Enquire Now",
  "aud.kicker": "Crafted for International Families", "aud.title": "Who This Home Is Perfect For",
  "aud.c1t": "Executives of Global Companies",
  "aud.c1d": "Whole-house Wi-Fi 6 and a dedicated study with a motorised standing desk for remote work; full Bosch appliances and weekly deep cleaning keep business life effortless.",
  "aud.c2t": "International Club Athletes",
  "aud.c2d": "A generous 194 sqm with three comfortable bedrooms for the whole family; an optional NIO ES6 all-electric SUV subscription covers daily training commutes and weekend getaways.",
  "aud.c3t": "International School & University Faculty",
  "aud.c3d": "Stable one-year-minimum lease; whole-house purified and softened water, quiet blackout bedrooms, and Metro Line 1 within walking distance — ideal for both work and life.",
  "loc.kicker": "Property Overview & Location", "loc.title": "The Landmark Address Between Sea & City",
  "loc.lead": "Situated in the most prestigious building (“King of Buildings”) within the Greenland Phoenix Pearl community, offering unparalleled panoramic views, natural ventilation, and optimal daylight.",
  "loc.l1t": "Prime Location", "loc.l1d": "Nestled near Golden Beach National Coastal Resort, Tangdao Bay Wetland Park, and Golden Beach Beer City.",
  "loc.l2t": "Fast to Old Town", "loc.l2d": "A short 15-minute drive to Qingdao Old Town Centre via the Jiaozhou Bay Undersea Tunnel.",
  "loc.l3t": "Metro Access", "loc.l3d": "Within walking distance to Xuejiadao Station on Metro Line 1.",
  "loc.addrLabel": "Property Address",
  "loc.addr": "Room 1802, Building 6, Greenland Phoenix Pearl, 196 Zhujiang Road, West Coast New Area, Qingdao, China",
  "rooms.kicker": "Real Photos · What You See Is What You Get", "rooms.title": "A Tour of the Spaces",
  "rooms.lead": "Custom cabinetry, crystal chandeliers, and premium appliances throughout — designed for an upscale, move-in-ready lifestyle.",
  "room.living": "Living & Dining", "room.kitchen": "Chef’s Kitchen", "room.master": "Master Suite",
  "room.guestsuite": "Guest Suite", "room.guestbed": "Guest Bedroom & Bath", "room.study": "Study Room",
  "room.entry": "Entry Foyer", "room.storage": "Storage & Laundry",
  "rdesc.living": "Extra-large floor-to-ceiling glass curtain wall with breathtaking sea views; 85-inch Xiaomi OLED TV and a realistic simulated fireplace humidifier; premium marble dining table, matching island, and genuine leather chairs; hidden motorised smart clothes-drying rack in the ceiling.",
  "rdesc.kitchen": "Full Bosch built-in appliances: side-by-side refrigerator, oven, dishwasher, gas stove, and high-performance range hood; built-in steamer, heavy-duty food waste disposer, American-style deep sink; Maxims “Catfish” automatic espresso machine; whole-house purified, softened, and direct-drinking water systems.",
  "rdesc.master": "The master suite features a premium double bed, custom-built wardrobes, and an en-suite bathroom with bathtub; motorised curtains and full blackout shades ensure restful sleep.",
  "rdesc.guestsuite": "A private guest suite with premium double bed, custom wardrobes, and its own en-suite bathroom — gracious hosting for family and friends.",
  "rdesc.guestbed": "A comfortable guest bedroom with premium double bed and custom wardrobes, served by a nearby full bathroom.",
  "rdesc.study": "A dedicated study with a motorised, height-adjustable standing desk — perfect for remote work and quiet reading.",
  "rdesc.entry": "A welcoming entry foyer with custom full-height storage for shoes, coats, and travel gear.",
  "rdesc.storage": "A dedicated laundry area with a high-end Bosch washing machine and a separate dryer.",
  "ame.kicker": "Interior Highlights & Premium Amenities", "ame.title": "Premium Fittings, All Included",
  "ame.g1t": "🛋 Living & Dining Area",
  "ame.g1l1": "Extra-large floor-to-ceiling glass curtain wall for breathtaking vistas",
  "ame.g1l2": "85-inch Xiaomi OLED TV & realistic simulated fireplace humidifier",
  "ame.g1l3": "Premium marble dining table, matching island & genuine leather chairs",
  "ame.g1l4": "Hidden motorised smart clothes-drying rack in the ceiling",
  "ame.g2t": "🍳 Chef’s Kitchen & Appliances",
  "ame.g2l1": "Full Bosch built-ins: side-by-side fridge, oven, dishwasher, gas stove, range hood",
  "ame.g2l2": "Built-in steamer, heavy-duty food waste disposer, American-style deep sink",
  "ame.g2l3": "Maxims “Catfish” top-tier automatic espresso machine",
  "ame.g2l4": "Whole-house purification, softening & direct drinking water systems",
  "ame.g3t": "🛏 Bedrooms & Study",
  "ame.g3l1": "3 bedrooms with premium double beds & custom-built storage wardrobes",
  "ame.g3l2": "Dedicated study with motorised, height-adjustable standing desk",
  "ame.g4t": "⚡ Smart Home & Utilities",
  "ame.g4l1": "Seamless, high-speed whole-house Wi-Fi 6 coverage",
  "ame.g4l2": "Motorised curtains & full blackout shades in bedrooms",
  "ame.g4l3": "High-end Bosch washing machine and separate dryer",
  "terms.kicker": "Rental Terms & Premium Packages", "terms.title": "Lease & Services",
  "terms.rentLabel": "Monthly Rent", "terms.perMonth": " / mo",
  "terms.p1": "Payable quarterly", "terms.p2": "10% OFF for one-time annual upfront payment",
  "terms.p3": "Security deposit: 30,000 RMB", "terms.p4": "1-year minimum; 1 month’s notice for renewal",
  "terms.cta": "Enquire About Lease", "terms.pkgTitle": "Optional Premium Packages",
  "terms.th1": "Service Package", "terms.th2": "Monthly Fee", "terms.th3": "Details & Inclusions",
  "terms.r1c1": "Full Property Care", "terms.r1c3": "Includes property management, water, internet, and weekly deep cleaning",
  "terms.r2c1": "Parking Space", "terms.r2c3": "One dedicated underground parking space + management fee",
  "terms.r3c1": "Utilities", "terms.r3c2": "Actual usage", "terms.r3c3": "Electricity, gas, and heating billed by actual monthly usage",
  "car.kicker": "Exclusive Add-on for Tenants", "car.title": "NIO ES6 All-Electric Luxury SUV Subscription",
  "car.lead": "For tenants seeking seamless mobility, we offer an exclusive private vehicle subscription.",
  "car.perMonth": " / mo",
  "car.note": "Min. 6 months · 30,000 RMB deposit · Flexible cancellation with 1-month notice",
  "car.f1t": "The Vehicle", "car.f1d": "2022 NIO ES6 All-Electric Luxury SUV (AWD, air suspension, L2.5 autonomous driving)",
  "car.f2t": "Adventure Ready", "car.f2d": "Professional roof rack cargo box and side awning — ideal for weekend trips",
  "car.f3t": "Virtually ZERO Running Cost", "car.f3d": "4 FREE local battery swaps/month + 12 FREE intercity swaps/year (fully charged in 3 minutes)",
  "car.f4t": "Worry-free Service", "car.f4d": "Includes commercial insurance and door-to-door valet maintenance; available exclusively to tenants with a verifiable credit background",
  "ct.kicker": "Contact Us", "ct.title": "Book a Tour · Quick Enquiry",
  "ct.lead": "Leave your details and we will reply within 24 hours to arrange a private viewing.",
  "ct.wechat": "WeChat",
  "ct.hint": "Service available in Chinese, English, and Spanish — international families are warmly welcome.",
  "form.title": "Quick Enquiry", "form.name": "Your Name *", "form.namePh": "e.g. Mr. Smith",
  "form.contact": "Email or Phone *", "form.contactPh": "email@example.com / +1 ...",
  "form.date": "Preferred Move-in Date", "form.msg": "Message",
  "form.msgPh": "Family size, lease duration, parking space / NIO ES6 subscription, etc.",
  "form.submit": "Send — We’ll Be in Touch Soon",
  "form.note": "Your enquiry is automatically forwarded to the landlord’s email and used only for this rental.",
  "form.sending": "Sending…", "form.ok": "Submitted successfully! We will contact you within 24 hours.",
  "form.err": "Submission failed — your mail client has been opened as a fallback. Please email us directly.",
  "form.invalid": "Please fill in your name and contact details.",
  "footer.addr": "Room 1802, Building 6, Greenland Phoenix Pearl, 196 Zhujiang Road, West Coast New Area, Qingdao, China",
  "lb.close": "Close",
},

es: {
  "brand.sub": "Greenland Phoenix Pearl · Unidad 1802",
  "nav.location": "Ubicación", "nav.rooms": "Espacios", "nav.amenities": "Equipamiento",
  "nav.terms": "Contrato", "nav.car": "NIO ES6", "nav.contact": "Contacto", "nav.cta": "Reservar visita",
  "hero.kicker": "Qingdao · Nueva Zona de la Costa Oeste · Golden Beach",
  "hero.title": "Apartamento de Lujo de 4 Dormitorios en Alquiler",
  "hero.sub": "194 m² en el edificio insignia · 4 dormitorios, 3 baños · Ventanales panorámicos · Listo para entrar a vivir",
  "hero.b1k": "Superficie", "hero.b2k": "Dorm. + Baños", "hero.b3k": "Vistas panorámicas", "hero.b4k": "RMB / mes",
  "hero.cta1": "Ver la vivienda", "hero.cta2": "Consultar ahora",
  "aud.kicker": "Pensado para familias internacionales", "aud.title": "¿Para quién es ideal?",
  "aud.c1t": "Ejecutivos de empresas multinacionales",
  "aud.c1d": "Wi-Fi 6 de alta velocidad en toda la casa y estudio independiente con escritorio elevable eléctrico para el teletrabajo; electrodomésticos Bosch completos y limpieza profunda semanal para una vida sin preocupaciones.",
  "aud.c2t": "Deportistas internacionales de clubes",
  "aud.c2d": "Amplios 194 m² con tres cómodos dormitorios para toda la familia; suscripción opcional al SUV eléctrico NIO ES6, perfecta para los desplazamientos diarios y las escapadas de fin de semana.",
  "aud.c3t": "Profesores de escuelas internacionales y universidades",
  "aud.c3d": "Contrato estable desde un año; agua purificada y descalcificada en toda la casa, dormitorios silenciosos con cortinas opacas y la Línea 1 del metro a pocos pasos.",
  "loc.kicker": "Descripción y ubicación", "loc.title": "Una dirección emblemática entre el mar y la ciudad",
  "loc.lead": "Situado en el edificio más prestigioso («el rey del complejo») de la comunidad Greenland Phoenix Pearl, con vistas panorámicas inigualables, ventilación natural y luz solar óptima.",
  "loc.l1t": "Ubicación céntrica", "loc.l1d": "Junto al complejo turístico nacional Golden Beach, el parque de humedales de la bahía de Tangdao y la Ciudad de la Cerveza de Golden Beach.",
  "loc.l2t": "Centro histórico cercano", "loc.l2d": "A solo 15 minutos en coche del casco antiguo de Qingdao por el túnel submarino de la bahía de Jiaozhou.",
  "loc.l3t": "Metro a pie", "loc.l3d": "A poca distancia a pie de la estación Xuejiadao de la Línea 1 del metro.",
  "loc.addrLabel": "Dirección",
  "loc.addr": "Habitación 1802, Edificio 6, Greenland Phoenix Pearl, 196 Zhujiang Road, West Coast New Area, Qingdao, China",
  "rooms.kicker": "Fotos reales · Lo que ves es lo que hay", "rooms.title": "Un recorrido por los espacios",
  "rooms.lead": "Armarios a medida, lámparas de araña de cristal y electrodomésticos premium en toda la casa: un estilo de vida listo para entrar a vivir.",
  "room.living": "Salón y comedor", "room.kitchen": "Cocina del chef", "room.master": "Suite principal",
  "room.guestsuite": "Suite de invitados", "room.guestbed": "Dormitorio y baño de invitados", "room.study": "Estudio",
  "room.entry": "Recibidor", "room.storage": "Lavandería y almacenaje",
  "rdesc.living": "Ventanal extragrande de suelo a techo con vistas al mar en primera línea; TV OLED Xiaomi de 85 pulgadas y humidificador con efecto chimenea; mesa de comedor de mármol premium, isla a juego y sillas de cuero genuino; tendedero inteligente motorizado oculto en el techo.",
  "rdesc.kitchen": "Electrodomésticos Bosch empotrados completos: frigorífico side-by-side, horno, lavavajillas, placa de gas y campana de alto rendimiento; vaporera empotrada, triturador de residuos de gran potencia y fregadero americano profundo; cafetera espresso automática Maxims «Catfish»; sistemas de purificación, descalcificación y agua potable directa en toda la casa.",
  "rdesc.master": "La suite principal cuenta con cama doble premium, armarios a medida y baño en suite con bañera; cortinas motorizadas y estores opacos totales para un descanso perfecto.",
  "rdesc.guestsuite": "Suite de invitados privada con cama doble premium, armarios a medida y baño en suite: ideal para recibir a familiares y amigos.",
  "rdesc.guestbed": "Cómodo dormitorio de invitados con cama doble premium y armarios a medida, junto a un baño completo independiente.",
  "rdesc.study": "Estudio independiente con escritorio elevable eléctrico ajustable en altura, perfecto para teletrabajar y leer con tranquilidad.",
  "rdesc.entry": "Recibidor con armarios de almacenaje a medida de altura completa para zapatos, abrigos y equipaje.",
  "rdesc.storage": "Zona de lavandería independiente con lavadora Bosch de gama alta y secadora separada.",
  "ame.kicker": "Interiores y equipamiento premium", "ame.title": "Equipamiento de gama alta, todo incluido",
  "ame.g1t": "🛋 Salón y comedor",
  "ame.g1l1": "Ventanal de suelo a techo extragrande con vistas espectaculares",
  "ame.g1l2": "TV OLED Xiaomi de 85\" y humidificador con efecto chimenea",
  "ame.g1l3": "Mesa de comedor de mármol premium, isla a juego y sillas de cuero genuino",
  "ame.g1l4": "Tendedero inteligente motorizado oculto en el techo",
  "ame.g2t": "🍳 Cocina y electrodomésticos",
  "ame.g2l1": "Bosch empotrados completos: frigorífico side-by-side, horno, lavavajillas, placa de gas y campana",
  "ame.g2l2": "Vaporera empotrada, triturador de residuos y fregadero americano profundo",
  "ame.g2l3": "Cafetera espresso automática Maxims «Catfish» de gama alta",
  "ame.g2l4": "Sistemas de purificación, descalcificación y agua potable directa en toda la casa",
  "ame.g3t": "🛏 Dormitorios y estudio",
  "ame.g3l1": "3 dormitorios con camas dobles premium y armarios a medida",
  "ame.g3l2": "Estudio independiente con escritorio elevable eléctrico ajustable en altura",
  "ame.g4t": "⚡ Hogar inteligente",
  "ame.g4l1": "Cobertura Wi-Fi 6 de alta velocidad en toda la casa",
  "ame.g4l2": "Cortinas motorizadas y estores opacos totales en los dormitorios",
  "ame.g4l3": "Lavadora Bosch de gama alta y secadora independiente",
  "terms.kicker": "Condiciones de alquiler y paquetes premium", "terms.title": "Contrato y servicios",
  "terms.rentLabel": "Alquiler mensual", "terms.perMonth": " / mes",
  "terms.p1": "Pago trimestral", "terms.p2": "10% de descuento por pago anual único por adelantado",
  "terms.p3": "Depósito: 30.000 RMB", "terms.p4": "Contrato mínimo de 1 año; avise con 1 mes de antelación para renovar",
  "terms.cta": "Consultar el contrato", "terms.pkgTitle": "Paquetes de servicios opcionales",
  "terms.th1": "Paquete", "terms.th2": "Cuota mensual", "terms.th3": "Detalles e inclusiones",
  "terms.r1c1": "Gestión integral", "terms.r1c3": "Incluye gestión de la propiedad, agua, internet y limpieza profunda semanal",
  "terms.r2c1": "Plaza de aparcamiento", "terms.r2c3": "1 plaza subterránea exclusiva + gastos de gestión",
  "terms.r3c1": "Suministros", "terms.r3c2": "Según consumo", "terms.r3c3": "Electricidad, gas y calefacción según factura mensual real",
  "car.kicker": "Extra exclusivo para inquilinos", "car.title": "Suscripción NIO ES6, SUV eléctrico de lujo",
  "car.lead": "Para inquilinos que buscan movilidad sin preocupaciones, ofrecemos una suscripción exclusiva de vehículo privado.",
  "car.perMonth": " / mes",
  "car.note": "Mínimo 6 meses · Depósito de 30.000 RMB · Cancelación flexible con 1 mes de aviso",
  "car.f1t": "El vehículo", "car.f1d": "NIO ES6 2022, SUV eléctrico de lujo (tracción total AWD, suspensión neumática, conducción autónoma L2.5)",
  "car.f2t": "Listo para la aventura", "car.f2d": "Cofre de techo profesional y toldo lateral, ideal para escapadas de fin de semana",
  "car.f3t": "Coste de uso casi CERO", "car.f3d": "4 cambios de batería GRATIS al mes (locales) + 12 cambios interurbanos GRATIS al año (carga completa en 3 minutos)",
  "car.f4t": "Servicio sin preocupaciones", "car.f4d": "Incluye seguro comercial completo y mantenimiento con recogida y entrega a domicilio; disponible solo para inquilinos con historial crediticio verificable",
  "ct.kicker": "Contáctenos", "ct.title": "Reserve una visita · Consulta rápida",
  "ct.lead": "Déjenos sus datos y le responderemos en un plazo de 24 horas para organizar una visita privada.",
  "ct.wechat": "WeChat",
  "ct.hint": "Atendemos en chino, inglés y español. Las familias internacionales son bienvenidas.",
  "form.title": "Consulta rápida", "form.name": "Su nombre *", "form.namePh": "Ej.: Sr. García",
  "form.contact": "Email o teléfono *", "form.contactPh": "email@example.com / +34 ...",
  "form.date": "Fecha de mudanza deseada", "form.msg": "Mensaje",
  "form.msgPh": "Número de familiares, duración del contrato, plaza de aparcamiento / suscripción NIO ES6, etc.",
  "form.submit": "Enviar — le contactaremos pronto",
  "form.note": "Al enviar, la consulta se reenvía automáticamente al correo del propietario y solo se utiliza para este alquiler.",
  "form.sending": "Enviando…", "form.ok": "¡Enviado con éxito! Le contactaremos en un plazo de 24 horas.",
  "form.err": "Error al enviar: se ha abierto su cliente de correo como alternativa. Escríbanos directamente.",
  "form.invalid": "Por favor, indique su nombre y sus datos de contacto.",
  "footer.addr": "Habitación 1802, Edificio 6, Greenland Phoenix Pearl, 196 Zhujiang Road, West Coast New Area, Qingdao, China",
  "lb.close": "Cerrar",
}
};

const TITLES = {
  zh: "绿地凤栖澜玥 · 精装四室豪华公寓出租",
  en: "Premium 4-Bedroom Luxury Apartment for Rent · Qingdao",
  es: "Apartamento de Lujo de 4 Dormitorios en Alquiler · Qingdao",
};
const HTML_LANG = { zh: "zh-CN", en: "en", es: "es" };

let lang = localStorage.getItem("gppl-lang") || "zh";
const t = (k) => (I18N[lang] && I18N[lang][k]) || I18N.zh[k] || k;

/* ---------- i18n ---------- */
function applyLang() {
  document.documentElement.lang = HTML_LANG[lang];
  document.title = TITLES[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
  buildRooms();
}

document.querySelectorAll(".lang-btn").forEach((b) =>
  b.addEventListener("click", () => { lang = b.dataset.lang; localStorage.setItem("gppl-lang", lang); applyLang(); })
);

/* ---------- Room galleries ---------- */
let lightboxList = [];

function imgName(prefix, i) { return `assets/img/${prefix}-${String(i).padStart(2, "0")}.jpg`; }

function buildRooms() {
  const tabs = document.getElementById("roomTabs");
  const panels = document.getElementById("roomPanels");
  const active = document.querySelector(".room-tab.active")?.dataset.room || ROOMS[0].id;
  tabs.innerHTML = "";
  panels.innerHTML = "";
  ROOMS.forEach((r, idx) => {
    const btn = document.createElement("button");
    btn.className = "room-tab" + (r.id === active ? " active" : "");
    btn.dataset.room = r.id;
    btn.textContent = t("room." + r.id);
    btn.addEventListener("click", () => {
      document.querySelectorAll(".room-tab").forEach((x) => x.classList.remove("active"));
      document.querySelectorAll(".room-panel").forEach((x) => x.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("panel-" + r.id).classList.add("active");
    });
    tabs.appendChild(btn);

    const panel = document.createElement("div");
    panel.className = "room-panel" + (r.id === active ? " active" : "");
    panel.id = "panel-" + r.id;
    let html = `<p class="room-desc">${t("rdesc." + r.id)}</p><div class="masonry">`;
    for (let i = 1; i <= r.count; i++) {
      const src = imgName(r.prefix, i);
      const cap = `${t("room." + r.id)} · ${i}/${r.count}`;
      html += `<figure data-src="${src}" data-cap="${cap}"><img src="${src}" alt="${cap}" loading="lazy"><figcaption>${cap}</figcaption></figure>`;
    }
    html += "</div>";
    panel.innerHTML = html;
    panels.appendChild(panel);
  });

  // Car gallery
  const cg = document.getElementById("carGallery");
  if (cg && !cg.dataset.built) {
    let html = "";
    for (let i = 1; i <= CAR_COUNT; i++) {
      const src = imgName("nio", i);
      html += `<figure data-src="${src}" data-cap="NIO ES6 · ${i}/${CAR_COUNT}"><img src="${src}" alt="NIO ES6 ${i}" loading="lazy"></figure>`;
    }
    cg.innerHTML = html;
    cg.dataset.built = "1";
  }
  bindLightbox();
}

/* ---------- Lightbox ---------- */
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCap = document.getElementById("lbCaption");
let lbIdx = 0;

function bindLightbox() {
  document.querySelectorAll("[data-src]").forEach((f) => {
    f.onclick = () => {
      lightboxList = [...document.querySelectorAll("[data-src]")];
      lbIdx = lightboxList.indexOf(f);
      openLb();
    };
  });
}
function openLb() {
  const f = lightboxList[lbIdx];
  lbImg.src = f.dataset.src;
  lbCap.textContent = f.dataset.cap;
  lb.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeLb() { lb.classList.remove("open"); document.body.style.overflow = ""; }
document.getElementById("lbClose").onclick = closeLb;
document.getElementById("lbPrev").onclick = (e) => { e.stopPropagation(); lbIdx = (lbIdx - 1 + lightboxList.length) % lightboxList.length; openLb(); };
document.getElementById("lbNext").onclick = (e) => { e.stopPropagation(); lbIdx = (lbIdx + 1) % lightboxList.length; openLb(); };
lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
document.addEventListener("keydown", (e) => {
  if (!lb.classList.contains("open")) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowLeft") document.getElementById("lbPrev").click();
  if (e.key === "ArrowRight") document.getElementById("lbNext").click();
});

/* ---------- Nav ---------- */
const nav = document.getElementById("nav");
window.addEventListener("scroll", () => nav.classList.toggle("scrolled", window.scrollY > 40), { passive: true });
document.getElementById("burger").addEventListener("click", () => document.getElementById("navLinks").classList.toggle("open"));
document.querySelectorAll("#navLinks a").forEach((a) => a.addEventListener("click", () => document.getElementById("navLinks").classList.remove("open")));

/* ---------- Reveal on scroll ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => en.isIntersecting && en.target.classList.add("in"));
}, { threshold: 0.12 });
document.querySelectorAll(".section, .aud-card, .ame-card").forEach((el) => { el.classList.add("reveal"); io.observe(el); });

/* ---------- Lead form → email ---------- */
const FORM_ENDPOINT = "https://formsubmit.co/ajax/lixu.alfred@gmail.com";
const form = document.getElementById("leadForm");
const status = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  status.className = "form-status";
  const data = Object.fromEntries(new FormData(form).entries());
  if (!data.name.trim() || !data.contact.trim()) {
    status.textContent = t("form.invalid");
    status.classList.add("err");
    return;
  }
  submitBtn.disabled = true;
  status.textContent = t("form.sending");
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        _subject: "【留资】凤栖澜玥1802 租赁咨询 / New Rental Enquiry",
        _template: "table",
        _captcha: "false",
        姓名_Name: data.name,
        联系方式_Contact: data.contact,
        期望入住日期_MoveIn: data.movein || "—",
        留言_Message: data.message || "—",
        页面语言_Lang: lang,
      }),
    });
    if (!res.ok) throw new Error("bad status");
    status.textContent = t("form.ok");
    status.classList.add("ok");
    form.reset();
  } catch (err) {
    status.textContent = t("form.err");
    status.classList.add("err");
    const body = encodeURIComponent(`Name: ${data.name}\nContact: ${data.contact}\nMove-in: ${data.movein || "—"}\nMessage: ${data.message || "—"}`);
    window.location.href = `mailto:lixu.alfred@gmail.com?subject=${encodeURIComponent("Rental Enquiry · Phoenix Pearl 1802")}&body=${body}`;
  } finally {
    submitBtn.disabled = false;
  }
});

/* ---------- init ---------- */
applyLang();
