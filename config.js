export const STORAGE_KEYS = {
  USERNAME: 'toeat_username',
  PASSWORD: 'toeat_password',
  CART: 'toeat_cart'
};

export const FOOD_CATEGORIES = [
  { id: 'breakfast', name: 'Сніданок', nameEn: 'Breakfast' },
  { id: 'lunch', name: 'Обід', nameEn: 'Lunch' },
  { id: 'dinner', name: 'Вечеря', nameEn: 'Dinner' }
];

export const FOOD_ITEMS = [
  { id: 1, title: 'Овсянка', price: '80₴', emoji: '🥣', category: 'breakfast' },
  { id: 2, title: 'Панкейки', price: '120₴', emoji: '🥞', category: 'breakfast' },
  { id: 3, title: 'Яєчня', price: '90₴', emoji: '🍳', category: 'breakfast' },
  { id: 4, title: 'Тост', price: '60₴', emoji: '🍞', category: 'breakfast' },
  { id: 5, title: 'Мюліні', price: '70₴', emoji: '🧁', category: 'breakfast' },
  { id: 6, title: 'Каша', price: '75₴', emoji: '�', category: 'breakfast' },
  { id: 7, title: 'Борщ', price: '85₴', emoji: '🍲', category: 'lunch' },
  { id: 8, title: 'Гамбургер', price: '150₴', emoji: '🍔', category: 'lunch' },
  { id: 9, title: 'Піцца Маргарита', price: '180₴', emoji: '🍕', category: 'lunch' },
  { id: 10, title: 'Салат Цезар', price: '120₴', emoji: '🥗', category: 'lunch' },
  { id: 11, title: 'Рис з куркою', price: '140₴', emoji: '🍚', category: 'lunch' },
  { id: 12, title: 'Лосісь', price: '250₴', emoji: '🐟', category: 'lunch' },
  { id: 13, title: 'Стейк', price: '350₴', emoji: '🥩', category: 'dinner' },
  { id: 14, title: 'Рамен', price: '90₴', emoji: '🍜', category: 'dinner' },
  { id: 15, title: 'Суп', price: '65₴', emoji: '🍲', category: 'dinner' },
  { id: 16, title: 'Тacos', price: '140₴', emoji: '🌮', category: 'dinner' },
  { id: 17, title: 'Кальмари', price: '200₴', emoji: '🦑', category: 'dinner' },
  { id: 18, title: 'Суші', price: '220₴', emoji: '🍣', category: 'dinner' }
];

export const BLOG_ARTICLES = [
  {
    id: 'sushi',
    title: 'Як відрізнити суші від роллів',
    image: 'https://fissman.ru/upload/iblock/c52/e74p3hipu4jgv8kumjxx2uosdkelfz8m/domashnie_sushi.png',
    content: 'Суші та роли — це дві популярні японські страви з рису та риби. Головна відмінність полягає в тому, як вони приготовуються. Суші (nigirizushi або makkisu) традиційно складаються з порції рису, обгорнутої у листок норі, або просто рису з рибою на верхі. Ролл же — це рис та інгрієдієнти, загорнуті у листок норі за допомогою спеціального рукава (makibana). Роли зазвичай нарізаються на шматочки, тоді як суші подаються окремими шматочками. Також суші часто мають більший вміст рису, а роли — більше інгрієдієнтів.'
  },
  {
    id: 'pizza',
    title: 'Незвичайні факти про піцу',
    image: 'https://www.giallozafferano.com/images/295-29562/Pizza-alla-diavola_780x520_wm.jpg',
    content: 'Піцза — одна з найпопулярніших страв у світі, але не всі знають цікаві факти про неї. Наприклад, найбільша піцца у світі мала діаметр 1,85 м і була приготована в Італії у 2023 році. Піцца "Пarmigiana" у ресторані Філіппі Джексона у Токіо коштує близько $300 за штуку. У США понад 3 мільярди піцц закуповується щорічно, і піцца є найчастішою доставляною стравою. Також цікаво, що на Сході вважають піццу з ананасами та вишуканим сиром — найкращим джоусом у світі.'
  },
  {
    id: 'sticks',
    title: 'Як користуватись паличками для суші',
    image: 'https://rnr.ua/storage/2025/01/01/fa8fbdb619f501f7fc765ccca93f318a/conversions/18169359837494266-webp_wide.webp',
    content: 'Використання паличок (хоппаку чи хашії) є важливою частиною японської культури. Ось кілька кроків для початківців: 1) Візьми палички рівномірно, залишивши кінчики трохи довшими. 2) Тримай одну паличку ближче до кінчика, а другу — трохи вище. 3) Нехай верхня паличка рухається, а нижня залишається на місці. 4) Не занадто сильно тискни. 5) Не вставляй палички прямо у рот, не використовуй їх як вилку для торкання суші зверху. 6) Коли не користуєшся, клади палички на підставку.'
  }
];
