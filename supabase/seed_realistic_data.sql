-- ====================================================================================
-- EGYPTIAN REAL ESTATE MARKET - PREMIUM SEED DATA (2024/2025)
-- Run this in your Supabase SQL Editor
-- ====================================================================================

-- Ensure schema supports new requirements (Compound Foreign Keys, Localization, Videos)
ALTER TABLE compounds ADD COLUMN IF NOT EXISTS name_ar TEXT;
ALTER TABLE compounds ADD COLUMN IF NOT EXISTS description_ar TEXT;
ALTER TABLE compounds ADD COLUMN IF NOT EXISTS location_ar TEXT;
ALTER TABLE compounds ADD COLUMN IF NOT EXISTS developer_name TEXT;
ALTER TABLE compounds ADD COLUMN IF NOT EXISTS delivery_date TEXT;
ALTER TABLE compounds ADD COLUMN IF NOT EXISTS max_installment_years INTEGER;
ALTER TABLE compounds ADD COLUMN IF NOT EXISTS amenities TEXT[];
ALTER TABLE compounds ADD COLUMN IF NOT EXISTS amenities_ar TEXT[];
ALTER TABLE compounds ADD COLUMN IF NOT EXISTS video_urls TEXT[];

ALTER TABLE properties ADD COLUMN IF NOT EXISTS compound_id UUID REFERENCES compounds(id);

-- Clean slate to prevent duplicates
TRUNCATE TABLE properties CASCADE;
TRUNCATE TABLE compounds CASCADE;

-- ====================================================================================
-- 1. SEED COMPOUNDS (4 Entries: Tagamoa, Zayed, New Capital, North Coast)
-- ====================================================================================
INSERT INTO compounds (
    id, name, name_ar, location, location_ar, description, description_ar, 
    starting_price, developer_name, delivery_date, max_installment_years, 
    amenities, amenities_ar, images, video_urls, faqs
) VALUES 
-- COMPOUND 1: Tagamoa (New Cairo)
(
    '11111111-1111-1111-1111-111111111111', 
    'Mivida', 'ميفيدا', 
    'New Cairo - Golden Square', 'التجمع الخامس - الجولدن سكوير', 
    'Mivida is a fully integrated community offering luxury living in a prime location. Fully finished apartments, townhouses, and standalone villas surround a stunning 33-acre central park.', 
    'ميفيدا هو مجتمع متكامل يقدم معيشة فاخرة في موقع متميز. شقق كاملة التشطيب، تاون هاوس، وفيلات مستقلة تحيط بحديقة مركزية خلابة بمساحة 33 فدانًا.', 
    12000000, 'Emaar Misr', 'Ready to Move', 8, 
    ARRAY['Clubhouse', 'Central Park', 'International School', 'Shopping Mall', 'Medical Center'], 
    ARRAY['كلوب هاوس', 'الحديقة المركزية', 'مدارس دولية', 'مركز تجاري', 'مركز طبي'], 
    ARRAY[
        '/img/radwanImages/images_10_682477936_940132828776543_6716245561011921412_n.jpg',
        '/img/radwanImages/images_11_679394301_940132788776547_2964828423863264371_n.jpg',
        '/img/radwanImages/images_125_6aum_pQMnLN.webp',
        '/img/radwanImages/images_12_679593363_939213625535130_3904245845889533548_n.jpg',
        '/img/radwanImages/images_13_682804479_938379145618578_8913726680042277099_n.jpg'
    ],
    ARRAY['https://www.youtube.com/watch?v=y9j-BL5ocW8', 'https://www.youtube.com/watch?v=3H6Evu2hPpE'],
    '[{"q": "What is the down payment?", "a": "10% down payment with flexible installments over 8 years."}]'::jsonb
),
-- COMPOUND 2: Sheikh Zayed
(
    '22222222-2222-2222-2222-222222222222', 
    'ZED Towers', 'أبراج زيد', 
    'Sheikh Zayed City', 'مدينة الشيخ زايد', 
    'ZED El Sheikh Zayed is a breathtaking destination featuring soaring towers overlooking 65 acres of lush greenery at ZED Park. Offers fully finished apartments and flexible installments.', 
    'يعتبر مشروع زيد الشيخ زايد وجهة خلابة تضم أبراجًا شاهقة تطل على 65 فدانًا من المساحات الخضراء المورقة في حديقة زيد بارك. يوفر شققًا كاملة التشطيب مع أقساط مرنة.', 
    9500000, 'ORA Developers', '2026', 7, 
    ARRAY['ZED Park', 'Winter Wonderland', 'Luxury Retail', 'Spa & Gym', 'Hotel Serviced Apartments'], 
    ARRAY['زيد بارك', 'مدينة ملاهي شتوية', 'محلات فاخرة', 'نادي صحي وجيم', 'شقق فندقية'], 
    ARRAY[
        '/img/radwanImages/images_14_679111207_938379042285255_2250777319263436069_n.jpg',
        '/img/radwanImages/images_15_682309990_938379005618592_463015757079686444_n.jpg',
        '/img/radwanImages/images_16_679739405_938378955618597_8441901909287696738_n.jpg',
        '/img/radwanImages/images_17_678971092_938378915618601_2833198610190466377_n.jpg',
        '/img/radwanImages/images_18_680233334_937533722369787_3173713634402001393_n.jpg'
    ],
    ARRAY['https://www.youtube.com/watch?v=bjPJhljGESw', 'https://www.youtube.com/watch?v=VKAKbueezMk'],
    '[{"q": "Are the apartments fully finished?", "a": "Yes, all apartments are fully finished with ACs and kitchen cabinets."}]'::jsonb
),
-- COMPOUND 3: New Capital
(
    '33333333-3333-3333-3333-333333333333', 
    'Il Bosco', 'إل بوسكو', 
    'New Capital City - R7', 'العاصمة الإدارية - R7', 
    'A world-class residential compound nestled in the New Administrative Capital in a prime location. Features a mesmerizing vertical forest concept and highly flexible installments.', 
    'كمبوند سكني عالمي يقع في العاصمة الإدارية الجديدة في موقع استراتيجي. يتميز بمفهوم الغابة العمودية المذهل مع تسهيلات سداد مرنة للغاية.', 
    6500000, 'Misr Italia Properties', '2025', 9, 
    ARRAY['Vertical Forest', 'Clubhouse', 'Commercial Hub', 'Walking Trails', 'Water Features'], 
    ARRAY['غابة عمودية', 'كلوب هاوس', 'مركز تجاري', 'مسارات للمشي', 'مسطحات مائية'], 
    ARRAY[
        '/img/radwanImages/images_19_679001519_937533679036458_4379707888479993998_n.jpg',
        '/img/radwanImages/images_20_679449705_937533632369796_7801359478580347207_n.jpg',
        '/img/radwanImages/images_21_678345294_937533592369800_7549956817435020115_n.jpg',
        '/img/radwanImages/images_22_678559028_937533542369805_2421318231022827592_n.jpg',
        '/img/radwanImages/images_23_681332680_937533502369809_1448270367339141761_n.jpg'
    ],
    ARRAY['https://www.youtube.com/watch?v=y9j-BL5ocW8', 'https://www.youtube.com/watch?v=3H6Evu2hPpE'],
    '[{"q": "Where is it located exactly?", "a": "Directly on the Mohammed Bin Zayed Axis, overlooking the Green River."}]'::jsonb
),
-- COMPOUND 4: North Coast
(
    '44444444-4444-4444-4444-444444444444', 
    'Marassi', 'مراسي', 
    'North Coast - Sidi Abdel Rahman', 'الساحل الشمالي - سيدي عبد الرحمن', 
    'The premier destination on the North Coast in a prime location. Fully finished chalets and villas with a world-class marina, 18-hole golf course, and pristine beaches.', 
    'الوجهة الأولى في الساحل الشمالي في موقع برايم. شاليهات وفيلات كاملة التشطيب مع مارينا عالمية وملعب جولف بـ 18 حفرة وشواطئ بكر.', 
    20000000, 'Emaar Misr', 'Ready to Move', 6, 
    ARRAY['International Marina', '18-Hole Golf Course', '5 Beaches', 'Water Park', 'Luxury Hotels'], 
    ARRAY['مارينا دولية', 'ملعب جولف 18 حفرة', '5 شواطئ', 'ملاهي مائية', 'فنادق عالمية'], 
    ARRAY[
        '/img/radwanImages/images_24_678547093_937533432369816_810711467332527076_n.jpg',
        '/img/radwanImages/images_25_678209768_937533382369821_2931538890921002141_n.jpg',
        '/img/radwanImages/images_26_677903536_936682189121607_3822344889238937668_n.jpg',
        '/img/radwanImages/images_27_678525346_936682152454944_8692065685320025171_n.jpg',
        '/img/radwanImages/images_28_679389585_936682112454948_6035800981624153367_n.jpg'
    ],
    ARRAY['https://www.youtube.com/watch?v=bjPJhljGESw', 'https://www.youtube.com/watch?v=VKAKbueezMk'],
    '[{"q": "Can foreigners buy in Marassi?", "a": "Yes, it is available for both Egyptians and foreigners."}]'::jsonb
);

-- ====================================================================================
-- 2. SEED PROPERTIES (12 Entries - 3 per Compound)
-- ====================================================================================
INSERT INTO properties (
    compound_id,
    title, title_en, title_ar, 
    location, location_en, location_ar, 
    price, area_sqm, bedrooms, bathrooms, 
    down_payment, installments_years, 
    property_type, property_type_en, property_type_ar, 
    sale_type, status, payment_method, ref_number, 
    developer_name, developer_name_en, developer_name_ar, 
    full_description, description_en, description_ar, 
    amenities, images, video_urls
) VALUES 
-- ================== MIVIDA (Compound 1) ==================
(
    '11111111-1111-1111-1111-111111111111',
    'Luxury Villa Central Park View', 'Luxury Villa Central Park View', 'فيلا فاخرة بإطلالة على الحديقة المركزية',
    'Mivida', 'Mivida, New Cairo', 'ميفيدا، التجمع الخامس',
    35000000, 410, 5, 6, 3500000, 8,
    'villa', 'Villa', 'فيلا', 'primary', 'available', 'installments', 'MIV-001',
    'Emaar Misr', 'Emaar Misr', 'إعمار مصر',
    'A fully finished standalone villa in a prime location overlooking the central park. Includes smart home automation and flexible installments.',
    'A fully finished standalone villa in a prime location overlooking the central park. Includes smart home automation and flexible installments.',
    'فيلا مستقلة كاملة التشطيب في موقع برايم تطل على الحديقة المركزية. تشمل أنظمة المنزل الذكي مع تسهيلات سداد مرنة.',
    ARRAY['Private Garden', 'Roof Terrace', 'Nanny Room', 'Smart Home'],
    ARRAY[
        '/img/radwanImages/images_29_677204171_936682069121619_6876506064243367411_n.jpg',
        '/img/radwanImages/images_30_677680765_935884205868072_8808871463974689802_n.jpg',
        '/img/radwanImages/images_31_677598043_935884172534742_5152794610824918876_n.jpg',
        '/img/radwanImages/images_32_678572335_935884125868080_7225295971102239585_n.jpg',
        '/img/radwanImages/images_33_676293491_935093645947128_4504107629530140873_n.jpg'
    ],
    ARRAY['https://www.youtube.com/watch?v=y9j-BL5ocW8', 'https://www.youtube.com/watch?v=3H6Evu2hPpE']
),
(
    '11111111-1111-1111-1111-111111111111',
    'Boulevard Apartment Resale', 'Boulevard Apartment Resale', 'شقة للبيع على البوليفارد',
    'Mivida', 'Mivida, New Cairo', 'ميفيدا، التجمع الخامس',
    12500000, 190, 3, 3, 12500000, 0,
    'apartment', 'Apartment', 'شقة', 'resale', 'available', 'cash', 'MIV-002',
    'Emaar Misr', 'Emaar Misr', 'إعمار مصر',
    'Fully finished apartment on Mivida Boulevard in a prime location. Ready to move immediately. Cash only.',
    'Fully finished apartment on Mivida Boulevard in a prime location. Ready to move immediately. Cash only.',
    'شقة كاملة التشطيب على بوليفارد ميفيدا في موقع برايم. جاهزة للسكن الفوري، كاش فقط.',
    ARRAY['Boulevard View', 'Walk-in Closet', 'Central AC'],
    ARRAY[
        '/img/radwanImages/images_34_678493010_935093609280465_1416541575478965885_n.jpg',
        '/img/radwanImages/images_35_674240832_935093582613801_6999457177968100904_n.jpg',
        '/img/radwanImages/images_36_676698195_935093525947140_2580647566183170816_n.jpg',
        '/img/radwanImages/images_37_674276089_935093492613810_2435188980384024215_n.jpg',
        '/img/radwanImages/images_38_669117687_928175883305571_2331639666984360339_n.jpg'
    ],
    ARRAY['https://www.youtube.com/watch?v=bjPJhljGESw', 'https://www.youtube.com/watch?v=VKAKbueezMk']
),
(
    '11111111-1111-1111-1111-111111111111',
    'Mivida Twin House', 'Mivida Twin House', 'توين هاوس ميفيدا',
    'Mivida', 'Mivida, New Cairo', 'ميفيدا، التجمع الخامس',
    21000000, 320, 4, 4, 2100000, 8,
    'twin_house', 'Twin House', 'توين هاوس', 'primary', 'available', 'installments', 'MIV-003',
    'Emaar Misr', 'Emaar Misr', 'إعمار مصر',
    'Stunning twin house in a prime location near the clubhouse. Fully finished with ACs and flexible installments.',
    'Stunning twin house in a prime location near the clubhouse. Fully finished with ACs and flexible installments.',
    'توين هاوس رائع في موقع استراتيجي بالقرب من النادي. تشطيب كامل بالتكييفات وتقسيط مرن.',
    ARRAY['Clubhouse View', 'Private Garden', 'Security', 'Parking'],
    ARRAY[
        '/img/radwanImages/images_39_663284222_923836040406222_3596076649635426378_n.jpg',
        '/img/radwanImages/images_40_675419832_934384032684756_3569573555253016358_n.jpg',
        '/img/radwanImages/images_41_677598125_934368989352927_4885691670282267001_n.jpg',
        '/img/radwanImages/images_42_674921040_934368949352931_3404677586291398148_n.jpg',
        '/img/radwanImages/images_43_663196516_923824403740719_8700632025747189925_n.jpg'
    ],
    ARRAY['https://www.youtube.com/watch?v=y9j-BL5ocW8', 'https://www.youtube.com/watch?v=3H6Evu2hPpE']
),

-- ================== ZED TOWERS (Compound 2) ==================
(
    '22222222-2222-2222-2222-222222222222',
    'ZED Park View Apartment', 'ZED Park View Apartment', 'شقة بإطلالة على زيد بارك',
    'ZED Towers', 'ZED Towers, Sheikh Zayed', 'أبراج زيد، الشيخ زايد',
    14000000, 210, 4, 4, 1400000, 7,
    'apartment', 'Apartment', 'شقة', 'primary', 'available', 'installments', 'ZED-001',
    'ORA Developers', 'ORA Developers', 'أورا ديفيلوبرز',
    'High floor apartment in a prime location with panoramic views of ZED Park. Fully finished with central AC and flexible installments.',
    'High floor apartment in a prime location with panoramic views of ZED Park. Fully finished with central AC and flexible installments.',
    'شقة في طابق مرتفع بموقع برايم وإطلالات بانورامية على زيد بارك. تشطيب كامل مع تكييف مركزي وتقسيط مرن.',
    ARRAY['Central AC', 'Park View', 'Kitchen Cabinets', 'Smart Home'],
    ARRAY[
        '/img/radwanImages/images_44_676457461_933809392742220_5266700944646468055_n.jpg',
        '/img/radwanImages/images_45_674515377_933537872769372_1739308719203550387_n.jpg',
        '/img/radwanImages/images_46_675963888_932990819490744_1068546871650883635_n.jpg',
        '/img/radwanImages/images_47_671693024_927561893366970_513272638924603776_n.jpg',
        '/img/radwanImages/images_48_668477648_923708533752306_5170212939039999626_n.jpg'
    ],
    ARRAY['https://www.youtube.com/watch?v=bjPJhljGESw', 'https://www.youtube.com/watch?v=VKAKbueezMk']
),
(
    '22222222-2222-2222-2222-222222222222',
    'ZED Duplex Sky Villa', 'ZED Duplex Sky Villa', 'سكاي فيلا دوبلكس في زيد',
    'ZED Towers', 'ZED Towers, Sheikh Zayed', 'أبراج زيد، الشيخ زايد',
    24000000, 320, 5, 5, 2400000, 7,
    'duplex', 'Duplex', 'دوبلكس', 'primary', 'available', 'installments', 'ZED-002',
    'ORA Developers', 'ORA Developers', 'أورا ديفيلوبرز',
    'Incredible sky villa duplex spanning two floors. Fully finished, prime location in the Y-Towers with flexible installments.',
    'Incredible sky villa duplex spanning two floors. Fully finished, prime location in the Y-Towers with flexible installments.',
    'سكاي فيلا دوبلكس مذهلة تمتد على طابقين. تشطيب كامل، موقع برايم في أبراج Y مع أقساط مرنة.',
    ARRAY['Double Height', 'Private Terrace', 'Panoramic View'],
    ARRAY[
        '/img/radwanImages/images_49_662852224_923700413753118_2502273641484084141_n.jpg',
        '/img/radwanImages/images_50_468350008_555052927138100_3188883738939171565_n.jpg',
        '/img/radwanImages/images_51_667763573_923632973759862_1472782883314043904_n.jpg',
        '/img/radwanImages/images_52_658127460_918308750958951_3472605933824194015_n.jpg',
        '/img/radwanImages/images_53_660034253_918179624305197_2617989566766813391_n.jpg'
    ],
    ARRAY['https://www.youtube.com/watch?v=y9j-BL5ocW8', 'https://www.youtube.com/watch?v=3H6Evu2hPpE']
),
(
    '22222222-2222-2222-2222-222222222222',
    'ZED Serviced Studio', 'ZED Serviced Studio', 'استوديو فندقي في زيد',
    'ZED Towers', 'ZED Towers, Sheikh Zayed', 'أبراج زيد، الشيخ زايد',
    7500000, 85, 1, 1, 750000, 7,
    'apartment', 'Apartment', 'شقة', 'primary', 'available', 'installments', 'ZED-003',
    'ORA Developers', 'ORA Developers', 'أورا ديفيلوبرز',
    'Fully finished and fully furnished serviced studio in a prime location. Excellent ROI and flexible installments.',
    'Fully finished and fully furnished serviced studio in a prime location. Excellent ROI and flexible installments.',
    'استوديو فندقي كامل التشطيب والفرش في موقع متميز. عائد استثماري ممتاز وأقساط مرنة.',
    ARRAY['Furnished', 'Hotel Services', 'Gym Access'],
    ARRAY[
        '/img/radwanImages/images_54_660497013_918104707646022_3494748814717467922_n.jpg',
        '/img/radwanImages/images_55_657367376_916608241129002_1398775585598815066_n.jpg',
        '/img/radwanImages/images_56_653708125_907716278684865_5808345350535306781_n.jpg',
        '/img/radwanImages/images_57_653703212_906052852184541_7240386104564924397_n.jpg',
        '/img/radwanImages/images_58_653702510_906051255518034_5392739929564436924_n.jpg'
    ],
    ARRAY['https://www.youtube.com/watch?v=bjPJhljGESw', 'https://www.youtube.com/watch?v=VKAKbueezMk']
),

-- ================== IL BOSCO (Compound 3) ==================
(
    '33333333-3333-3333-3333-333333333333',
    'Vertical Forest Apartment', 'Vertical Forest Apartment', 'شقة في الغابة العمودية',
    'Il Bosco', 'Il Bosco, New Capital', 'إل بوسكو، العاصمة الإدارية',
    8500000, 150, 3, 3, 850000, 9,
    'apartment', 'Apartment', 'شقة', 'primary', 'available', 'installments', 'BOS-001',
    'Misr Italia', 'Misr Italia', 'مصر إيطاليا',
    'Fully finished apartment in the iconic Vertical Forest. Prime location overlooking the Green River. Flexible installments over 9 years.',
    'Fully finished apartment in the iconic Vertical Forest. Prime location overlooking the Green River. Flexible installments over 9 years.',
    'شقة كاملة التشطيب في الغابة العمودية الأيقونية. موقع برايم يطل على النهر الأخضر. تقسيط مرن على 9 سنوات.',
    ARRAY['Vertical Garden', 'Smart Home', 'Green River View'],
    ARRAY[
        '/img/radwanImages/images_59_653808071_906047705518389_1947369848822330643_n.jpg',
        '/img/radwanImages/images_60_652678203_906041512185675_5554726317580801149_n.jpg',
        '/img/radwanImages/images_61_652929258_906024828854010_6969984883998004806_n.jpg',
        '/img/radwanImages/images_62_653414950_906018708854622_6178415440377478229_n.jpg',
        '/img/radwanImages/images_63_653709268_906005592189267_8379042014261690320_n.jpg'
    ],
    ARRAY['https://www.youtube.com/watch?v=y9j-BL5ocW8', 'https://www.youtube.com/watch?v=3H6Evu2hPpE']
),
(
    '33333333-3333-3333-3333-333333333333',
    'Il Bosco Standalone Villa', 'Il Bosco Standalone Villa', 'فيلا مستقلة في إل بوسكو',
    'Il Bosco', 'Il Bosco, New Capital', 'إل بوسكو، العاصمة الإدارية',
    25000000, 400, 5, 5, 2500000, 9,
    'villa', 'Villa', 'فيلا', 'primary', 'available', 'installments', 'BOS-002',
    'Misr Italia', 'Misr Italia', 'مصر إيطاليا',
    'Standalone villa in a prime location. Fully finished with a private garden and flexible installments.',
    'Standalone villa in a prime location. Fully finished with a private garden and flexible installments.',
    'فيلا مستقلة في موقع برايم. كاملة التشطيب مع حديقة خاصة وتسهيلات سداد مرنة.',
    ARRAY['Private Garden', 'Nanny Room', 'Driver Room'],
    ARRAY[
        '/img/radwanImages/images_64_653433507_905993418857151_1083330059396282192_n.jpg',
        '/img/radwanImages/images_65_644411503_894887163301110_8393757366326116205_n.jpg',
        '/img/radwanImages/images_66_645761492_894882803301546_7752578405550049519_n.jpg',
        '/img/radwanImages/images_67_645778150_895682849888208_276440914518180350_n.jpg',
        '/img/radwanImages/images_68_645989078_895686226554537_4400389874608679192_n.jpg'
    ],
    ARRAY['https://www.youtube.com/watch?v=bjPJhljGESw', 'https://www.youtube.com/watch?v=VKAKbueezMk']
),
(
    '33333333-3333-3333-3333-333333333333',
    'Commercial Office Space', 'Commercial Office Space', 'مقر إداري تجاري',
    'Il Bosco', 'Il Bosco, New Capital', 'إل بوسكو، العاصمة الإدارية',
    6000000, 75, 0, 1, 600000, 9,
    'office', 'Office', 'مكتب', 'primary', 'available', 'installments', 'BOS-003',
    'Misr Italia', 'Misr Italia', 'مصر إيطاليا',
    'Fully finished commercial office in a prime location within Il Bosco. Flexible installments.',
    'Fully finished commercial office in a prime location within Il Bosco. Flexible installments.',
    'مكتب تجاري كامل التشطيب في موقع متميز داخل إل بوسكو. تقسيط مرن.',
    ARRAY['Meeting Rooms', 'CCTV', 'Central AC'],
    ARRAY[
        '/img/radwanImages/images_69_645852465_895696349886858_8870642551095646972_n.jpg',
        '/img/radwanImages/images_6_683629981_940875922035567_647787554975113127_n.jpg',
        '/img/radwanImages/images_70_645878429_894856769970816_2286715123593920988_n.jpg',
        '/img/radwanImages/images_71_645964037_894912906631869_7035801236971344141_n.jpg',
        '/img/radwanImages/images_72_645703822_894909336632226_555385432610953052_n.jpg'
    ],
    ARRAY['https://www.youtube.com/watch?v=y9j-BL5ocW8', 'https://www.youtube.com/watch?v=3H6Evu2hPpE']
),

-- ================== MARASSI (Compound 4) ==================
(
    '44444444-4444-4444-4444-444444444444',
    'Blanca First Row Chalet', 'Blanca First Row Chalet', 'شاليه صف أول في بلانكا',
    'Marassi', 'Marassi, North Coast', 'مراسي، الساحل الشمالي',
    18500000, 160, 3, 3, 18500000, 0,
    'chalet', 'Chalet', 'شاليه', 'resale', 'available', 'cash', 'MAR-001',
    'Emaar Misr', 'Emaar Misr', 'إعمار مصر',
    'Fully finished chalet in Blanca village. Prime location first row on the lagoon. Ready to move.',
    'Fully finished chalet in Blanca village. Prime location first row on the lagoon. Ready to move.',
    'شاليه كامل التشطيب في قرية بلانكا. موقع برايم صف أول على اللاجون. جاهز للسكن.',
    ARRAY['Lagoon View', 'Furnished', 'Private Garden', 'Beach Access'],
    ARRAY[
        '/img/radwanImages/images_73_649529911_901515035971656_5960203824429685021_n.jpg',
        '/img/radwanImages/images_74_649903405_901509795972180_4454738726957051332_n.jpg',
        '/img/radwanImages/images_75_649897862_901486339307859_2410410259517472518_n.jpg',
        '/img/radwanImages/images_76_649540407_900041272785699_7105485288517382207_n.jpg',
        '/img/radwanImages/images_77_645932790_896423976480762_5411495739323621668_n.jpg'
    ],
    ARRAY['https://www.youtube.com/watch?v=bjPJhljGESw', 'https://www.youtube.com/watch?v=VKAKbueezMk']
),
(
    '44444444-4444-4444-4444-444444444444',
    'Signature Marina Villa', 'Signature Marina Villa', 'فيلا مميزة بإطلالة على المارينا',
    'Marassi', 'Marassi, North Coast', 'مراسي، الساحل الشمالي',
    65000000, 600, 6, 8, 6500000, 6,
    'villa', 'Villa', 'فيلا', 'primary', 'available', 'installments', 'MAR-002',
    'Emaar Misr', 'Emaar Misr', 'إعمار مصر',
    'Breathtaking signature villa overlooking the Marina in a prime location. Fully finished with an infinity pool and flexible installments.',
    'Breathtaking signature villa overlooking the Marina in a prime location. Fully finished with an infinity pool and flexible installments.',
    'فيلا مذهلة تطل على المارينا في موقع متميز. كاملة التشطيب مع حمام سباحة إنفينيتي وأقساط مرنة.',
    ARRAY['Marina View', 'Infinity Pool', 'Private Dock', 'Smart Home'],
    ARRAY[
        '/img/radwanImages/images_78_648275366_897933322996494_1214652289919073208_n.jpg',
        '/img/radwanImages/images_79_646042162_896414996481660_2049854443639631438_n.jpg',
        '/img/radwanImages/images_7_681445651_940132982109861_1329225693433791233_n.jpg',
        '/img/radwanImages/images_80_649523757_900020609454432_8224841594346119832_n.jpg',
        '/img/radwanImages/images_8_681636933_940132932109866_6702759253281164864_n.jpg'
    ],
    ARRAY['https://www.youtube.com/watch?v=y9j-BL5ocW8', 'https://www.youtube.com/watch?v=3H6Evu2hPpE']
),
(
    '44444444-4444-4444-4444-444444444444',
    'Marassi Studio Resale', 'Marassi Studio Resale', 'استوديو إعادة بيع في مراسي',
    'Marassi', 'Marassi, North Coast', 'مراسي، الساحل الشمالي',
    9500000, 85, 1, 1, 9500000, 0,
    'apartment', 'Apartment', 'شقة', 'resale', 'available', 'cash', 'MAR-003',
    'Emaar Misr', 'Emaar Misr', 'إعمار مصر',
    'Fully finished and fully furnished studio in a prime location near the beach. High ROI potential.',
    'Fully finished and fully furnished studio in a prime location near the beach. High ROI potential.',
    'استوديو كامل التشطيب ومفروش بالكامل في موقع برايم بالقرب من الشاطئ. إمكانيات استثمارية وعائد مرتفع.',
    ARRAY['Furnished', 'Beach Access', 'High ROI'],
    ARRAY[
        '/img/radwanImages/images_9_684268459_940132882109871_1207011730811828610_n.jpg',
        '/img/radwanImages/images_10_682477936_940132828776543_6716245561011921412_n.jpg',
        '/img/radwanImages/images_11_679394301_940132788776547_2964828423863264371_n.jpg',
        '/img/radwanImages/images_125_6aum_pQMnLN.webp',
        '/img/radwanImages/images_12_679593363_939213625535130_3904245845889533548_n.jpg'
    ],
    ARRAY['https://www.youtube.com/watch?v=bjPJhljGESw', 'https://www.youtube.com/watch?v=VKAKbueezMk']
);
