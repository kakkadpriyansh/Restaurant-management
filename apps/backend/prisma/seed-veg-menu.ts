// Adds a vegetarian Gujarati, Punjabi and Chinese menu to a restaurant that is
// already set up.
//
//   cd apps/backend && npx ts-node prisma/seed-veg-menu.ts [branchId]
//
// Without a branchId it uses the only branch. Safe to re-run: a category or
// dish that already exists by name is left alone, so edited prices are kept.
//
// Prices are samples in INR, tax included. Names are in English because the
// thermal printer code pages have no Gujarati; the Gujarati name is in the
// description, which is shown on the guest menu.
import { PrismaClient, type SpiceLevel } from '@prisma/client';

type Dish = [
  name: string,
  price: number,
  description: string,
  spice?: SpiceLevel,
];

// Restaurant service rate. Confirm with your accountant before billing.
const TAX_RATE_PERCENT = 5;
const KITCHEN = 'Main Kitchen';
const BEVERAGES = 'Beverages';

const MENU: { category: string; station: string; dishes: Dish[] }[] = [
  {
    category: 'Gujarati Thali',
    station: KITCHEN,
    dishes: [
      [
        'Gujarati Thali',
        220,
        'ગુજરાતી થાળી - 2 shaak, dal, kadhi, rice, rotli, farsan, sweet and chaas',
        'MILD',
      ],
      [
        'Kathiyawadi Thali',
        240,
        'કાઠિયાવાડી થાળી - Sev tameta, ringan no olo, bajra rotlo, khichdi, kadhi and chaas',
        'HOT',
      ],
      [
        'Mini Gujarati Thali',
        150,
        'મીની થાળી - 1 shaak, dal, rice, 4 rotli and chaas',
        'MILD',
      ],
    ],
  },
  {
    category: 'Gujarati Farsan',
    station: KITCHEN,
    dishes: [
      [
        'Khaman Dhokla',
        80,
        'ખમણ ઢોકળા - Soft steamed gram flour cake with mustard tempering',
        'MILD',
      ],
      [
        'Khandvi',
        100,
        'ખાંડવી - Thin gram flour rolls with coconut and coriander',
        'MILD',
      ],
      [
        'Methi Gota',
        90,
        'મેથીના ગોટા - Fenugreek fritters with kadhi chutney',
        'MEDIUM',
      ],
      [
        'Handvo',
        110,
        'હાંડવો - Baked savoury lentil and vegetable cake',
        'MEDIUM',
      ],
      [
        'Patra',
        100,
        'પાત્રા - Rolled colocasia leaves with spiced gram flour',
        'MEDIUM',
      ],
      [
        'Fafda Jalebi',
        120,
        'ફાફડા જલેબી - Crisp fafda with jalebi, papaya sambharo and chillies',
        'MILD',
      ],
      [
        'Dabeli',
        50,
        'દાબેલી - Kutchi spiced potato bun with peanuts and pomegranate',
        'MEDIUM',
      ],
    ],
  },
  {
    category: 'Gujarati Main Course',
    station: KITCHEN,
    dishes: [
      [
        'Undhiyu',
        220,
        'ઊંધિયું - Surti mixed winter vegetables with methi muthiya',
        'MEDIUM',
      ],
      [
        'Sev Tameta Nu Shaak',
        140,
        'સેવ ટામેટાનું શાક - Tangy tomato curry topped with sev',
        'MEDIUM',
      ],
      [
        'Ringan No Olo',
        150,
        'રીંગણનો ઓળો - Smoky roasted aubergine mash',
        'HOT',
      ],
      [
        'Bharela Ringan',
        160,
        'ભરેલા રીંગણ - Baby aubergines stuffed with peanut masala',
        'HOT',
      ],
      [
        'Lasaniya Batata',
        140,
        'લસણિયા બટાકા - Baby potatoes in fiery garlic chutney',
        'HOT',
      ],
      ['Gujarati Dal', 110, 'ગુજરાતી દાળ - Sweet and tangy toor dal', 'MILD'],
      [
        'Gujarati Kadhi',
        100,
        'ગુજરાતી કઢી - Sweet spiced yoghurt and gram flour soup',
        'MILD',
      ],
      [
        'Vaghareli Khichdi',
        140,
        'વઘારેલી ખીચડી - Tempered rice and lentils with vegetables',
        'MEDIUM',
      ],
    ],
  },
  {
    category: 'Punjabi Starters',
    station: KITCHEN,
    dishes: [
      [
        'Paneer Tikka',
        240,
        'પનીર ટીક્કા - Tandoori marinated paneer with peppers and onion',
        'MEDIUM',
      ],
      [
        'Hara Bhara Kabab',
        190,
        'હરા ભરા કબાબ - Spinach, pea and potato patties',
        'MILD',
      ],
      [
        'Punjabi Samosa',
        60,
        'પંજાબી સમોસા - 2 pieces with potato and pea filling',
        'MEDIUM',
      ],
    ],
  },
  {
    category: 'Punjabi Main Course',
    station: KITCHEN,
    dishes: [
      [
        'Paneer Butter Masala',
        260,
        'પનીર બટર મસાલા - Paneer in creamy tomato gravy',
        'MILD',
      ],
      [
        'Palak Paneer',
        250,
        'પાલક પનીર - Paneer in spiced spinach gravy',
        'MILD',
      ],
      [
        'Kadai Paneer',
        260,
        'કડાઈ પનીર - Paneer and capsicum in kadai masala',
        'HOT',
      ],
      ['Shahi Paneer', 270, 'શાહી પનીર - Paneer in rich cashew gravy', 'MILD'],
      [
        'Malai Kofta',
        260,
        'મલાઈ કોફ્તા - Paneer and potato dumplings in creamy gravy',
        'MILD',
      ],
      [
        'Mix Vegetable',
        210,
        'મિક્સ વેજ - Seasonal vegetables in Punjabi masala',
        'MEDIUM',
      ],
      [
        'Chana Masala',
        190,
        'ચણા મસાલા - Chickpeas in onion tomato gravy',
        'MEDIUM',
      ],
      [
        'Chole Bhature',
        160,
        'છોલે ભટૂરે - Spiced chickpeas with 2 fried bhature',
        'MEDIUM',
      ],
      [
        'Sarson Da Saag',
        220,
        'સરસોં દા સાગ - Slow cooked mustard greens with makhan',
        'MEDIUM',
      ],
      [
        'Dal Makhani',
        210,
        'દાલ મખની - Black lentils simmered with butter and cream',
        'MILD',
      ],
      [
        'Dal Tadka',
        170,
        'દાલ તડકા - Yellow dal with garlic and cumin tempering',
        'MEDIUM',
      ],
    ],
  },
  {
    category: 'Chinese Starters',
    station: KITCHEN,
    dishes: [
      [
        'Veg Manchurian Dry',
        180,
        'વેજ મંચુરિયન ડ્રાય - Fried vegetable balls in soy garlic sauce',
        'MEDIUM',
      ],
      [
        'Paneer Chilli Dry',
        230,
        'પનીર ચીલી ડ્રાય - Paneer tossed with capsicum and chilli',
        'HOT',
      ],
      [
        'Gobi Manchurian',
        180,
        'ગોબી મંચુરિયન - Crisp cauliflower in Manchurian sauce',
        'MEDIUM',
      ],
      [
        'Veg Spring Roll',
        170,
        'વેજ સ્પ્રિંગ રોલ - Crisp rolls with vegetable filling',
        'MILD',
      ],
      [
        'Chinese Bhel',
        150,
        'ચાઇનીઝ ભેળ - Fried noodles with vegetables and schezwan sauce',
        'HOT',
      ],
      [
        'Veg Manchow Soup',
        120,
        'વેજ મંચાઉ સૂપ - Spicy vegetable soup with fried noodles',
        'HOT',
      ],
      [
        'Veg Hot and Sour Soup',
        120,
        'વેજ હોટ એન્ડ સોર સૂપ - Tangy peppery vegetable soup',
        'HOT',
      ],
    ],
  },
  {
    category: 'Chinese Main Course',
    station: KITCHEN,
    dishes: [
      [
        'Veg Hakka Noodles',
        180,
        'વેજ હક્કા નૂડલ્સ - Egg-free noodles stir-fried with vegetables',
        'MILD',
      ],
      [
        'Schezwan Noodles',
        200,
        'શેઝવાન નૂડલ્સ - Egg-free noodles in hot schezwan sauce',
        'HOT',
      ],
      [
        'Veg Fried Rice',
        180,
        'વેજ ફ્રાઇડ રાઇસ - Wok-tossed rice with vegetables',
        'MILD',
      ],
      [
        'Schezwan Fried Rice',
        200,
        'શેઝવાન ફ્રાઇડ રાઇસ - Fried rice in hot schezwan sauce',
        'HOT',
      ],
      [
        'Veg Manchurian Gravy',
        200,
        'વેજ મંચુરિયન ગ્રેવી - Vegetable balls in Manchurian gravy',
        'MEDIUM',
      ],
      [
        'Triple Schezwan Rice',
        250,
        'ટ્રિપલ શેઝવાન રાઇસ - Rice, noodles and Manchurian gravy',
        'HOT',
      ],
    ],
  },
  {
    category: 'Breads',
    station: KITCHEN,
    dishes: [
      ['Rotli', 12, 'રોટલી - Thin wheat flatbread with ghee'],
      [
        'Bajra No Rotlo',
        35,
        'બાજરાનો રોટલો - Pearl millet flatbread with ghee',
      ],
      [
        'Methi Thepla',
        60,
        'મેથીના થેપલા - 3 pieces with curd or pickle',
        'MILD',
      ],
      ['Puri', 50, 'પૂરી - 5 pieces'],
      ['Tandoori Roti', 25, 'તંદૂરી રોટી - Whole wheat bread from the tandoor'],
      ['Butter Naan', 50, 'બટર નાન - Soft tandoor bread with butter'],
      ['Garlic Naan', 65, 'ગાર્લિક નાન - Naan with garlic and coriander'],
      ['Makki Di Roti', 45, 'મક્કી દી રોટી - Maize flour flatbread'],
    ],
  },
  {
    category: 'Rice',
    station: KITCHEN,
    dishes: [
      ['Jeera Rice', 130, 'જીરા રાઇસ - Basmati rice tempered with cumin'],
      ['Veg Pulao', 160, 'વેજ પુલાવ - Basmati rice with vegetables', 'MILD'],
      [
        'Veg Biryani',
        200,
        'વેજ બિરયાની - Layered rice and vegetables, served with raita',
        'MEDIUM',
      ],
    ],
  },
  {
    category: 'Sweets',
    station: KITCHEN,
    dishes: [
      [
        'Shrikhand',
        90,
        'શ્રીખંડ - Strained sweet yoghurt with saffron and cardamom',
      ],
      ['Mohanthal', 80, 'મોહનથાળ - Gram flour and ghee fudge'],
      ['Basundi', 100, 'બાસુંદી - Thickened sweet milk with nuts'],
      ['Gulab Jamun', 60, 'ગુલાબ જાંબુ - 2 pieces in sugar syrup'],
      ['Gajar Halwa', 100, 'ગાજરનો હલવો - Carrots cooked with milk and ghee'],
    ],
  },
  {
    category: 'Beverages',
    station: BEVERAGES,
    dishes: [
      ['Masala Chaas', 35, 'મસાલા છાશ - Spiced buttermilk'],
      ['Sweet Lassi', 70, 'મીઠી લસ્સી - Thick sweet yoghurt drink'],
      ['Masala Chai', 25, 'મસાલા ચા - Spiced milk tea'],
      ['Nimbu Sharbat', 40, 'લીંબુ શરબત - Fresh lemon drink'],
      ['Mineral Water 1L', 20, 'મિનરલ વોટર - Sealed bottle'],
    ],
  },
];

const prisma = new PrismaClient();

async function findBranchId(requested?: string): Promise<string> {
  const branches = await prisma.branch.findMany({
    where: requested ? { id: requested } : {},
    select: { id: true, name: true },
  });
  if (branches.length === 1) return branches[0].id;
  if (branches.length === 0) {
    throw new Error(
      requested
        ? `No branch with id ${requested}.`
        : 'No restaurant yet. Create one at /signup first, then run this again.',
    );
  }
  const list = branches.map((b) => `  ${b.id}  ${b.name}`).join('\n');
  throw new Error(`Several branches exist. Pass one of these ids:\n${list}`);
}

async function main() {
  const branchId = await findBranchId(process.argv[2]);
  let added = 0;
  let skipped = 0;

  // All or nothing, so a failure never leaves half a menu behind.
  await prisma.$transaction(
    async (tx) => {
      const stationIds = new Map<string, string>();
      for (const name of [KITCHEN, BEVERAGES]) {
        const station =
          (await tx.kitchenStation.findFirst({ where: { branchId, name } })) ??
          (await tx.kitchenStation.create({ data: { branchId, name } }));
        stationIds.set(name, station.id);
      }

      for (const [index, section] of MENU.entries()) {
        const where = { branchId, name: section.category };
        const category =
          (await tx.menuCategory.findFirst({ where })) ??
          (await tx.menuCategory.create({
            data: { ...where, sortOrder: index },
          }));

        for (const [
          sortOrder,
          [name, price, description, spiceLevel = 'NONE'],
        ] of section.dishes.entries()) {
          if (await tx.menuItem.findFirst({ where: { branchId, name } })) {
            skipped += 1;
            continue;
          }
          await tx.menuItem.create({
            data: {
              branchId,
              categoryId: category.id,
              stationId: stationIds.get(section.station),
              name,
              description,
              price,
              taxRatePercent: TAX_RATE_PERCENT,
              isVeg: true,
              spiceLevel,
              sortOrder,
            },
          });
          added += 1;
        }
      }
    },
    { timeout: 60_000 },
  );

  console.log(
    `Vegetarian menu ready: ${added} added, ${skipped} already there.`,
  );
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
