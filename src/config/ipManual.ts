import { assetUrl } from '../utils/asset';

/**
 * Content for the brand IP section, curated from the supplied
 * 《躺平猪手册全案》 (猪小夹品牌 IP 全案手册).
 *
 * The source PDF is archived at source-assets/ip-manual/; all art, slogans,
 * colours and play/price details below come from it. The full manual is not
 * embedded on the page — only this public-facing, curated selection is.
 */

export type IpPoseTone = 'ice' | 'pink' | 'yellow';

export interface IpPose {
  id: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  tag: string;
  title: string;
  text: string;
  tone: IpPoseTone;
}

export interface IpPoster {
  image: string;
  width: number;
  height: number;
  alt: string;
  tag: string;
  title: string;
  text: string;
}

export const ipManual = {
  eyebrow: 'BRAND IP MANUAL',
  title: '认识一下，躺平猪',
  lead: '翻到《猪小夹品牌 IP 全案手册》的第一页，先和这位爱躺平、也爱抓快乐的主角打个招呼。',

  spotlight: {
    label: '品牌图库 · BRAND GALLERY',
    titleLines: ['弹指之间，', '乐享无限。'],
    text: '戴圆框眼镜的躺平猪，是猪小夹的快乐担当。骑上滑板车出发，或窝进沙发里放空——他总能把日子过成一场好玩的游戏。',
    quote: '一家治愈不开心的抓娃娃机店。',
    chips: ['潮玩无界', '快乐由我', '一起玩，才有趣'],
    image: assetUrl('/images/ip/characters/scooter-main.webp'),
    alt: '躺平猪骑着黄色滑板车，戴着圆框眼镜，微笑着向前出发',
    badge: 'PLAY',
  },

  gallery: {
    eyebrow: '角色图库 · BRAND GALLERY',
    title: '每一种心情，都有躺平猪',
    lead: '从手册的角色图库里请出六位“分身”，替今天的你出场。',
    items: [
      {
        id: 'float',
        image: assetUrl('/images/ip/characters/float.webp'),
        width: 579,
        height: 423,
        alt: '躺平猪趴在粉色浮板上，手里握着游戏遥控器，悠闲地眯着眼',
        tag: '躺平模式',
        title: '先躺一会儿',
        text: '弹指之间，先把快乐握在手里。',
        tone: 'ice',
      },
      {
        id: 'cart',
        image: assetUrl('/images/ip/characters/cart.webp'),
        width: 340,
        height: 357,
        alt: '躺平猪躺在粉色购物车里，被推着逛街',
        tag: '逛街模式',
        title: '把喜欢装满',
        text: '推着粉色小车，把心动统统带走。',
        tone: 'pink',
      },
      {
        id: 'sofa',
        image: assetUrl('/images/ip/characters/sofa.webp'),
        width: 345,
        height: 236,
        alt: '躺平猪盖着小毯子窝在灰色沙发里，手边放着遥控器和爆米花',
        tag: '宅家模式',
        title: '沙发充电中',
        text: '遥控器、爆米花，还有一条小毯子。',
        tone: 'yellow',
      },
      {
        id: 'cape',
        image: assetUrl('/images/ip/characters/cape.webp'),
        width: 546,
        height: 553,
        alt: '躺平猪披着红色小斗篷，胸前有一颗黄色星星，伸手比心',
        tag: '元气模式',
        title: '给自己比个心',
        text: '披上小斗篷，今天也要勇敢出发。',
        tone: 'ice',
      },
      {
        id: 'gift',
        image: assetUrl('/images/ip/characters/gift.webp'),
        width: 376,
        height: 435,
        alt: '躺平猪抱着游戏机和粉黄条纹礼物盒，笑得开心',
        tag: '礼物模式',
        title: '惊喜开盒',
        text: '游戏机和礼物都抱好，快乐满格。',
        tone: 'pink',
      },
      {
        id: 'box',
        image: assetUrl('/images/ip/characters/box.webp'),
        width: 382,
        height: 332,
        alt: '躺平猪坐在纸箱里，一架纸飞机从头顶飞过',
        tag: '发呆模式',
        title: '躲进纸箱里',
        text: '纸飞机飞过，让脑袋放个小假。',
        tone: 'yellow',
      },
    ] satisfies IpPose[],
  },

  sloganStrip: {
    image: assetUrl('/images/ip/posters/extension-slogan.webp'),
    alt: '品牌口号横幅：潮玩无界，快乐由我；万般有趣，玩乐不止',
    caption: '品牌延展 · 把口号做成蓝白画面',
  },

  extension: {
    eyebrow: '品牌延展 · BRAND EXTENSION',
    title: '从一句口号，到一整个快乐现场',
    lead: '手册把「一起玩，才有趣」拆成了海报、横幅，还有门店里的每一个小细节。',
    feature: {
      image: assetUrl('/images/ip/posters/extension-comic.webp'),
      width: 1590,
      height: 694,
      alt: '蓝色波点漫画风海报：躺平猪在抓娃娃机里抓着手机，另一只猪躺在沙发上看手机，画面写有 LUCK! 和「一家治愈不开心的抓娃娃机店」',
      tag: '漫画海报',
      title: 'LUCK! 抓娃娃也疯狂',
      text: '当抓娃娃变成漫画分镜，每一次开夹，都是一场值得期待的小冒险。',
    } satisfies IpPoster,
    items: [
      {
        image: assetUrl('/images/ip/posters/posters-grid.webp'),
        width: 1600,
        height: 801,
        alt: '六张蓝色系猪小夹社交海报拼贴：躺平猪在沙发上、购物车里、滑板车上和礼物堆里',
        tag: '社交海报系列',
        title: '把快乐画成六种样子',
        text: '躺平、开吃、出街、抓娃娃——每一张都想让人停下来多看一眼。',
      },
      {
        image: assetUrl('/images/ip/posters/extension-banner.webp'),
        width: 1600,
        height: 798,
        alt: '蓝白品牌主题横幅：抓娃娃机爪子、躺平猪、波点与「潮玩集结」「等你来」等字样',
        tag: '主题横幅',
        title: '等你来，把快乐抓满',
        text: '爪子、波点、对话框与大字报，拼出猪小夹热闹的蓝白现场。',
      },
    ] satisfies IpPoster[],
  },

  colors: {
    eyebrow: '品牌色准 · BRAND COLOR ACCURACY',
    title: '蓝白之间，是猪小夹的性格',
    text: '清爽的蓝、沉稳的深蓝，加上大片留白。三种颜色，把手册里的每一页都放进同一个快乐世界。',
    note: '色值取自手册第 5 页色块。',
    swatches: [
      { name: '手册浅蓝', hex: '#5EB2E4', text: '轻快 · 晴空', light: false },
      { name: '手册深蓝', hex: '#2F5EAA', text: '沉稳 · 品牌', light: false },
      { name: '纸白', hex: '#FFFFFF', text: '留白 · 呼吸', light: true },
    ],
  },

  attitude: {
    eyebrow: '品牌态度 · BRAND ATTITUDE',
    title: '把不开心，夹走。',
    slogans: ['潮玩无界，快乐由我。', '万般有趣，玩乐不止。'],
    aside: "DON'T UNHAPPY",
    asideZh: '不開心？一起玩，才有趣。',
  },

  applications: {
    eyebrow: '品牌应用 · BRAND APPLICATION',
    title: '把快乐，穿进日常',
    lead: '从手提袋、工作马甲到棒球帽，手册把猪小夹从画面里带到了生活里。',
    items: [
      {
        image: assetUrl('/images/ip/applications/application-bag.webp'),
        alt: '品牌应用效果图：白色手提袋，正面印着蓝色 ZHUXIAOJIA，侧面为蓝色',
        name: '品牌手提袋',
        text: '一只干净的白袋，把 ZHUXIAOJIA 提在手上。',
      },
      {
        image: assetUrl('/images/ip/applications/application-vest.webp'),
        alt: '品牌应用效果图：浅蓝色工作马甲正反面，背面印着猪小夹四格漫画',
        name: '工作马甲',
        text: '背面四格漫画，是会走动的品牌海报。',
      },
      {
        image: assetUrl('/images/ip/applications/application-cap.webp'),
        alt: '品牌应用效果图：浅蓝色棒球帽，帽身绣有猪小夹标志与 ZHUXIAOJIA',
        name: '棒球帽',
        text: '一顶蓝帽子，把猪小夹戴进日常。',
      },
    ],
    disclaimer:
      '以上为品牌手册中的应用效果示意，非在售商品；实际周边以品牌正式发布为准。',
  },

  playbook: {
    eyebrow: '玩法说明 · HOW TO PLAY',
    title: '夹住快乐之前，先看这里',
    lead: '游戏怎么玩、娃娃怎么兑、套餐怎么选——手册第 14 页的重点，一次讲清。',
    stepsTitle: '游戏说明',
    steps: [
      '操作摇杆控制爪子',
      '按确认键，用爪子抓住礼品，使得礼品掉落',
      '即可获得奖品',
    ],
    rulesTitle: '兑换说明',
    rules: [
      '离店后娃娃不接受寄存和兑换',
      '请勿将外店的娃娃拿来存入兑换',
      '娃娃存入后只可兑换不可再次取出',
      '手办、玩具类产品一经兑换概不退换',
    ],
    priceTitle: '会员套餐',
    priceLabel: '价目来自品牌手册，实际以门店现场公示为准。',
    packages: [
      { tier: 'A', coins: '100 枚', price: '79' },
      { tier: 'B', coins: '220 枚', price: '159' },
      { tier: 'C', coins: '330 枚', price: '229' },
      { tier: 'D', coins: '450 枚', price: '299' },
    ],
    disclaimer:
      '以上玩法、兑换规则与套餐价格均整理自你提供的《躺平猪手册全案》，实际以门店现场公示为准；价格或规则如有调整，以门店最新说明为准。',
  },

  sourceNote:
    '本板块角色、口号、色值与物料均整理自《猪小夹品牌 IP 全案手册》（躺平猪手册全案）。周边效果图为手册设计示意，不代表在售商品。',
};
