import { assetUrl } from '../utils/asset';

export type NavHref =
  | '#home'
  | '#about'
  | '#experiences'
  | '#collection'
  | '#stores'
  | '#news'
  | '#contact';

export type Tone = 'blue' | 'pink' | 'yellow' | 'sky' | 'deep';
export type ExperienceIcon = 'joystick' | 'heart' | 'gift' | 'space';
export type NewsCategoryId = 'all' | 'store' | 'new-arrivals' | 'festival';

/**
 * Web-facing picture. `webpSrcSet` always points at the optimized WebP files in
 * public/images; `fallback` is the JPEG used only by browsers without WebP.
 */
export interface ImageAsset {
  alt: string;
  width: number;
  height: number;
  fallback: string;
  webpSrcSet: string;
}

export interface NavItem {
  label: string;
  href: NavHref;
}

export interface Pillar {
  title: string;
  text: string;
  tone: Tone;
}

export interface ExperienceItem {
  id: string;
  title: string;
  text: string;
  icon: ExperienceIcon;
  tone: Tone;
}

export interface CollectionItem {
  id: string;
  title: string;
  english: string;
  blurb: string;
  image: ImageAsset;
}

export interface GalleryItem {
  id: string;
  title: string;
  tag: string;
  caption: string;
  image: ImageAsset;
}

export interface NewsCategory {
  id: NewsCategoryId;
  label: string;
}

export interface NewsItem {
  id: string;
  category: Exclude<NewsCategoryId, 'all'>;
  title: string;
  summary: string;
  date?: string;
  image?: ImageAsset;
  href?: string;
  note?: string;
}

export interface EmptyState {
  label: string;
  title: string;
  text: string;
}

export interface StoreInfo {
  city: string;
  address: string;
  hours: string;
  mapUrl: string;
}

export interface DouyinAccount {
  role: string;
  handle: string;
  id: string;
  href: string;
  qr: ImageAsset;
}

export interface ContactInfo {
  douyin: DouyinAccount[];
  wechat: string;
  phone: string;
}

export interface LegalInfo {
  companyName: string;
  icp: string;
  icpUrl: string;
  publicSecurityRecord: string;
}

export interface BrandFilmConfig {
  eyebrow: string;
  title: string;
  lead: string;
  chapters: string[];
  meta: string;
  playLabel: string;
  badge: string;
  duration: string;
  videoMp4: string;
  poster: string;
  videoLabel: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    english: string;
    slogan: string;
    city: string;
    category: string;
    description: string;
  };
  nav: NavItem[];
  hero: {
    titleLines: [string, string];
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    highlights: string[];
    image: ImageAsset;
  };
  about: {
    eyebrow: string;
    title: string;
    statementLines: [string[], string[]];
    paragraphs: string[];
    image: ImageAsset;
    pillars: Pillar[];
  };
  experience: {
    eyebrow: string;
    title: string;
    lead: string;
    items: ExperienceItem[];
  };
  film: BrandFilmConfig;
  collection: {
    eyebrow: string;
    title: string;
    lead: string;
    note: string;
    disclaimer: string;
    items: CollectionItem[];
  };
  store: {
    eyebrow: string;
    title: string;
    lead: string;
    galleryHint: string;
    introTitle: string;
    introText: string;
    gallery: GalleryItem[];
    info: StoreInfo;
  };
  news: {
    eyebrow: string;
    title: string;
    lead: string;
    categories: NewsCategory[];
    items: NewsItem[];
    emptyStates: Record<NewsCategoryId, EmptyState>;
    socialNote: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    douyinTitle: string;
    douyinNote: string;
    pendingLabel: string;
    franchise: {
      eyebrow: string;
      text: string;
      phoneLabel: string;
    };
  };
  contacts: ContactInfo;
  footer: {
    blurb: string;
    navTitle: string;
    contactTitle: string;
  };
  legal: LegalInfo;
}

const webpSrcSet = (stem: string, widths: number[]): string =>
  widths.map((width) => `${assetUrl(`${stem}-${width}.webp`)} ${width}w`).join(', ');

const storefrontImage: ImageAsset = {
  alt: '猪小夹泉州门店正面，蓝色门头上是戴圆框眼镜的小猪标识与「猪小夹 ZHUXIAOJIA」发光字，玻璃门内可见娃娃机和礼品货架',
  width: 1773,
  height: 2364,
  fallback: assetUrl('/images/store/storefront-1600.jpg'),
  webpSrcSet: webpSrcSet('/images/store/storefront', [640, 900, 1200, 1600]),
};

const heroBannerImage: ImageAsset = {
  alt: '猪小夹蓝色品牌插画：戴圆框眼镜的小猪趴在粉色浮板上，周围有云朵、星星与游戏机，画面写有 ZHU XIAOJIA、弹指之间 乐享无限、WELCOME TO PLAY',
  width: 828,
  height: 466,
  fallback: assetUrl('/images/hero/hero-brand-banner-2400.jpg'),
  webpSrcSet: webpSrcSet('/images/hero/hero-brand-banner', [1200, 1800, 2400]),
};

const storeWideImage: ImageAsset = {
  alt: '猪小夹门店的蓝色品牌门头，明亮灯光与入口处的娃娃机构成一幅热闹的店铺全景',
  width: 1584,
  height: 660,
  fallback: assetUrl('/images/store/store-wide-1280.jpg'),
  webpSrcSet: webpSrcSet('/images/store/store-wide', [640, 960, 1280]),
};

const giftMarketImage: ImageAsset = {
  alt: '猪小夹门店里的礼品兑换超市，蓝白招牌下整齐摆满手办、积木、桌游和兑换礼品',
  width: 2364,
  height: 1330,
  fallback: assetUrl('/images/store/gift-market-1200.jpg'),
  webpSrcSet: webpSrcSet('/images/store/gift-market', [640, 900, 1200]),
};

const plushWallImage: ImageAsset = {
  alt: '猪小夹门店的毛绒玩偶货架，摆满黄色抱枕、小羊、小猫和各式柔软玩偶',
  width: 2364,
  height: 1773,
  fallback: assetUrl('/images/store/plush-wall-1200.jpg'),
  webpSrcSet: webpSrcSet('/images/store/plush-wall', [640, 900, 1200]),
};

const plushFriendsImage: ImageAsset = {
  alt: '猪小夹门店的毛绒玩偶货架，粉色小猪、棕色小熊、小羊和云朵抱枕挤满层架',
  width: 2364,
  height: 1773,
  fallback: assetUrl('/images/store/plush-friends-1200.jpg'),
  webpSrcSet: webpSrcSet('/images/store/plush-friends', [640, 900, 1200]),
};

const plushPalsCrop: ImageAsset = {
  alt: '门店毛绒货架上的粉色小猪、棕色小狗、绿色云朵和小羊玩偶特写',
  width: 1450,
  height: 460,
  fallback: assetUrl('/images/collection/plush-pals.jpg'),
  webpSrcSet: assetUrl('/images/collection/plush-pals.webp'),
};

const figuresCrop: ImageAsset = {
  alt: '猪小夹礼品兑换区的潮玩手办陈列，包括金属质感的熊形公仔和动漫角色手办',
  width: 750,
  height: 415,
  fallback: assetUrl('/images/collection/figures.jpg'),
  webpSrcSet: assetUrl('/images/collection/figures.webp'),
};

const funToysCrop: ImageAsset = {
  alt: '礼品兑换区的趣味玩具陈列，有卡通公仔、盒装桌游和桌面球台等',
  width: 900,
  height: 550,
  fallback: assetUrl('/images/collection/fun-toys.jpg'),
  webpSrcSet: assetUrl('/images/collection/fun-toys.webp'),
};

const giftsCrop: ImageAsset = {
  alt: '猪小夹礼品兑换超市的蓝白招牌与整面礼品货架',
  width: 1200,
  height: 675,
  fallback: assetUrl('/images/collection/gifts.jpg'),
  webpSrcSet: assetUrl('/images/collection/gifts.webp'),
};

const officialDouyinQr: ImageAsset = {
  alt: '抖音官方号二维码卡片：戴圆框眼镜的粉色小猪标识，账号 @猪小夹官方号，抖音号 91365475363',
  width: 750,
  height: 764,
  fallback: assetUrl('/images/contact/douyin-official-card.jpg'),
  webpSrcSet: assetUrl('/images/contact/douyin-official-card.webp'),
};

const managerDouyinQr: ImageAsset = {
  alt: '猪小夹主理人抖音二维码卡片，中央为主理人照片，账号 @猪小夹主理人，抖音号 73659109621',
  width: 750,
  height: 764,
  fallback: assetUrl('/images/contact/douyin-manager-card.jpg'),
  webpSrcSet: assetUrl('/images/contact/douyin-manager-card.webp'),
};

const christmasActivityImage: ImageAsset = {
  alt: '猪小夹门店的圣诞活动现场：门店换上圣诞树与节日装饰，门口摆放活动立牌，玻璃门上贴有抖音扫码优惠海报',
  width: 2364,
  height: 1773,
  fallback: assetUrl('/images/news/christmas-activity-1600.jpg'),
  webpSrcSet: webpSrcSet('/images/news/christmas-activity', [640, 900, 1200, 1600]),
};

/**
 * Single source of truth for brand copy, contact details, store information,
 * gallery assets and news. Fields left empty are never invented by the UI.
 */
export const siteConfig: SiteConfig = {
  brand: {
    name: '猪小夹',
    english: 'ZHUXIAOJIA',
    slogan: '猪小夹，夹住快乐！',
    city: '福建 · 泉州',
    category: '泉州潮玩抓娃娃乐园',
    description:
      '来自福建泉州的潮玩抓娃娃品牌，把期待、惊喜和陪伴，装进蓝白色的线下快乐空间。',
  },
  nav: [
    { label: '首页', href: '#home' },
    { label: '品牌介绍', href: '#about' },
    { label: '潮玩精选', href: '#collection' },
    { label: '门店展示', href: '#stores' },
    { label: '活动资讯', href: '#news' },
    { label: '联系我们', href: '#contact' },
  ],
  hero: {
    titleLines: ['猪小夹，', '夹住快乐！'],
    subtitle: '泉州潮玩抓娃娃乐园，和朋友一起开启惊喜时光。',
    primaryCta: '探索猪小夹',
    secondaryCta: '寻找门店',
    highlights: ['毛绒玩偶', '潮玩手办', '礼品兑换'],
    image: heroBannerImage,
  },
  about: {
    eyebrow: 'ABOUT ZHUXIAOJIA',
    title: '欢迎来到猪小夹',
    statementLines: [
      ['让', '每一次', '开夹，'],
      ['都', '充满', '期待。'],
    ],
    paragraphs: [
      '猪小夹，是一个来自福建泉州的潮玩抓娃娃品牌。我们把「夹住快乐」写进名字里，也把这份轻松与期待，放进蓝白色的线下乐园。',
      '在这里，快乐可以是按下按钮时的屏息，是夹起心爱玩偶时的雀跃，也是和朋友分享战利品时的那一声笑。',
    ],
    image: plushFriendsImage,
    pillars: [
      {
        title: '快乐体验',
        text: '把期待、惊喜与一点点好运，装进每一次开夹。',
        tone: 'blue',
      },
      {
        title: '潮玩探索',
        text: '在毛绒、手办与趣味好物之间，发现自己的心头好。',
        tone: 'pink',
      },
      {
        title: '陪伴分享',
        text: '和重要的人一起来，把并肩的快乐带回日常。',
        tone: 'yellow',
      },
      {
        title: '快乐空间',
        text: '一处蓝白色的线下乐园，让相聚轻松一点。',
        tone: 'sky',
      },
    ],
  },
  experience: {
    eyebrow: 'THE JOY OF PLAY',
    title: '在猪小夹，快乐这样开启',
    lead: '从第一眼心动，到把快乐握在手里，每一步都有小小的惊喜。',
    items: [
      {
        id: 'claw',
        title: '抓娃娃乐趣',
        text: '握住摇杆，把注意力交给此刻。下一次开夹，就是新的期待。',
        icon: 'joystick',
        tone: 'blue',
      },
      {
        id: 'plush',
        title: '毛绒玩偶',
        text: '软乎乎的小猪、小熊和小羊，让每一次心动都有了具体的模样。',
        icon: 'heart',
        tone: 'pink',
      },
      {
        id: 'gift',
        title: '礼品兑换',
        text: '把一次次夹到的快乐积攒起来，到礼品兑换区换一份喜欢。',
        icon: 'gift',
        tone: 'yellow',
      },
      {
        id: 'space',
        title: '潮玩空间',
        text: '明亮的蓝白空间，装得下和朋友一起消磨的好时光。',
        icon: 'space',
        tone: 'deep',
      },
    ],
  },
  film: {
    eyebrow: 'STORE IN MOTION',
    title: '跟着镜头，\n逛一圈猪小夹',
    lead: '从精品娃娃机到软乎乎的毛绒墙，再到礼品兑换区和盲盒展示区。点开这支约 15 秒的门店短片，先看看现场的快乐长什么样。',
    chapters: ['精品机展示', '毛绒玩偶墙', '礼品兑换区', '盲盒展示区'],
    meta: '门店实拍 · 约 15 秒 · 建议开启声音',
    playLabel: '播放门店短片',
    badge: '门店实拍短片',
    duration: '00:15',
    videoMp4: assetUrl('/media/zhuxiaojia-store-tour.mp4'),
    poster: assetUrl('/media/zhuxiaojia-store-tour-poster.jpg'),
    videoLabel: '猪小夹门店实拍短片：精品娃娃机、毛绒玩偶墙、礼品兑换区与盲盒展示区',
  },
  collection: {
    eyebrow: 'TOY COLLECTION',
    title: '可爱好物，等你来发现',
    lead: '从软萌毛绒到精致手办，在门店里慢慢逛，总会遇见让你心动的那一件。',
    note: '门店实拍',
    disclaimer: '图片为门店实拍陈列，具体款式与兑换以门店现场为准。',
    items: [
      {
        id: 'plush',
        title: '毛绒玩偶',
        english: 'PLUSH & SOFT',
        blurb: '把软乎乎的心动，抱个满怀。',
        image: plushPalsCrop,
      },
      {
        id: 'figures',
        title: '潮玩手办',
        english: 'COLLECTIBLE FIGURES',
        blurb: '在小小细节里，发现收藏的乐趣。',
        image: figuresCrop,
      },
      {
        id: 'toys',
        title: '趣味玩具',
        english: 'FUN & PLAY',
        blurb: '给日常加一点好玩的新意思。',
        image: funToysCrop,
      },
      {
        id: 'gifts',
        title: '兑换礼品',
        english: 'GIFT COUNTER',
        blurb: '把攒下的快乐，换成一份心意。',
        image: giftsCrop,
      },
    ],
  },
  store: {
    eyebrow: 'STORE EXPERIENCE',
    title: '走进猪小夹',
    lead: '蓝白门头背后，是一整片可以亲手触碰的快乐。看看真实门店，再挑一个想来玩的日子。',
    galleryHint: '点击照片，放大看看',
    introTitle: '猪小夹 · 泉州',
    introText: '有空来夹，把快乐带走。',
    gallery: [
      {
        id: 'storefront',
        title: '正面门头',
        tag: '门店外观',
        caption: '蓝白门头与明亮通透的玻璃门，是猪小夹和你的见面方式。',
        image: storefrontImage,
      },
      {
        id: 'store-wide',
        title: '店铺全景',
        tag: '店铺一览',
        caption: '一眼认出的品牌蓝，和门后等着你的整片潮玩空间。',
        image: storeWideImage,
      },
      {
        id: 'gift-market',
        title: '礼品兑换区',
        tag: '潮玩陈列',
        caption: '把攒下的快乐带到这里，在琳琅满目的礼品里挑一份喜欢。',
        image: giftMarketImage,
      },
      {
        id: 'plush-wall',
        title: '毛绒玩偶墙',
        tag: '毛绒货架',
        caption: '一整面软乎乎的好物，每一只都在等一个拥抱。',
        image: plushWallImage,
      },
    ],
    info: {
      // 仅填写已经核实的真实信息；留空时界面会显示「待补充」并禁用导航。
      city: '福建 · 泉州',
      address: '福建省泉州市晋江市池店镇龙池路1号C区C5',
      hours: '10:00–22:00',
      mapUrl: '',
    },
  },
  news: {
    eyebrow: 'NEWS & EVENTS',
    title: '最近的快乐动态',
    lead: '门店活动、新品上架与节日企划，都会在这里留下真实的记录。',
    categories: [
      { id: 'all', label: '全部' },
      { id: 'store', label: '门店活动' },
      { id: 'new-arrivals', label: '新品上架' },
      { id: 'festival', label: '节日企划' },
    ],
    // 真实活动数据。未发布的分类继续显示友好空状态，不编造日期或优惠。
    items: [
      {
        id: 'christmas-activity',
        category: 'festival',
        title: '圣诞活动｜\n把节日快乐夹个满怀',
        summary:
          '12月20日—24日，猪小夹换上圣诞新装，用游戏币活动与满店好物陪大家过圣诞。圣诞树、节日立牌和满满的玩偶，把这个冬天的快乐留在了店里。',
        date: '12月20日—24日',
        image: christmasActivityImage,
        note: '活动详情、游戏币套餐与使用规则以门店现场公示为准。',
      },
    ],
    emptyStates: {
      all: {
        label: '正在酝酿新的快乐',
        title: '新的快乐，正在路上',
        text: '门店活动、新品上架与节日企划，都会在这里认真记录。准备好之后，我们第一时间告诉你。',
      },
      store: {
        label: '门店活动 · 敬请期待',
        title: '门店里的下一次相聚，还在准备',
        text: '活动确认后，会在这里公布真实的时间与参与方式。先别跑空，等我们的正式消息。',
      },
      'new-arrivals': {
        label: '新品上架 · 敬请期待',
        title: '新朋友还在路上',
        text: '新的毛绒玩偶与潮玩好物，准备好后会上架，也会第一时间在这里亮相。',
      },
      festival: {
        label: '节日企划 · 敬请期待',
        title: '下一份节日惊喜，正在策划',
        text: '关于节日的快乐企划，等确认后才会发布。先留一份期待，我们不见不散。',
      },
    },
    socialNote: '关注抖音官方号，新动态不错过。',
  },
  contact: {
    eyebrow: 'SAY HELLO',
    title: '想来猪小夹玩？',
    subtitle: '和我们一起发现更多快乐。',
    douyinTitle: '在抖音找到我们',
    douyinNote: '悬停或点击「二维码」查看名片，点击蓝字前往抖音。',
    pendingLabel: '待补充',
    franchise: {
      eyebrow: '加盟沟通',
      text: '想聊聊加盟合作？请联系主要负责人。',
      phoneLabel: '主要负责人电话',
    },
  },
  contacts: {
    // 抖音二维码卡片按用户后续明确要求发布。主理人专属短链未提供，
    // 暂以抖音号搜索页作为可点击入口；二维码仍为所提供的原卡。
    douyin: [
      {
        role: '抖音官方号',
        handle: '@猪小夹官方号',
        id: '91365475363',
        href: 'https://v.douyin.com/JPjBc-35FsQ/',
        qr: officialDouyinQr,
      },
      {
        role: '猪小夹主理人',
        handle: '@猪小夹主理人',
        id: '73659109621',
        href: 'https://www.douyin.com/search/73659109621?type=user',
        qr: managerDouyinQr,
      },
    ],
    wechat: 'zh-I-yp',
    phone: '17359661633',
  },
  footer: {
    blurb: '把期待与惊喜，装进每一次开夹。',
    navTitle: '逛一逛',
    contactTitle: '找到我们',
  },
  legal: {
    // 备案号、公司名称等未提供，保持为空；界面不会编造。
    companyName: '',
    icp: '',
    icpUrl: '',
    publicSecurityRecord: '',
  },
};
