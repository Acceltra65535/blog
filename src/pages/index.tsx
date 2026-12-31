import { Fragment } from 'react';

type HomeSection = {
  readonly heading: string;
  readonly dividerBefore?: true;
  readonly items: readonly string[];
};

const SECTIONS: readonly HomeSection[] = [
  {
    heading: 'Reading List',
    dividerBefore: true,
    items: [
      'The Kite Runner/追风筝的人',
      'The Last Wish/白狼崛起, 猎魔人卷一',
      'Sword of Destiny/宿命之剑, 猎魔人卷二',
      'Blood of Elves/精灵之血, 猎魔人卷三',
      'Time of Contempt/轻蔑时代, 猎魔人卷四',
      'Baptism of Fire/火之洗礼, 猎魔人卷五',
      'The Tower of the Swallow/雨燕之塔, 猎魔人卷六',
      'The Lady of the Lake/湖中女士, 猎魔人卷七',
      'Season of Storms/風暴季節, 猎魔人卷八',
      'Neuromancer/神经漫游者',
      'Is-slottet/冰宫',
      'The Ghost in the Shell/攻殻機動隊',
      'THuman-Error Processor/攻殻機動隊1.5',
      'The Wildfire/野火集',
    ],
  },
  {
    heading: 'Movies/Shows',
    items: [
      'The Expanse/苍穹浩瀚 2015–2022',
      'Stranger Things/怪奇物語 2016–2025',
      'The 100/地球百子 2014–2020',
      'Dark/闇 2017–2020',
      'The Walking Dead/行尸走肉 2010–2022',
      'The Last Ship/末日孤艦 2014–2018',
      'Ghost in the Shell/攻殻機動隊 1995',
      'Ghost in the Shell 2: Innocence/攻殼機動隊2: INNOCENCE 2004',
      'Ghost in the Shell: Stand Alone Complex/攻殻機動隊 STAND ALONE COMPLEX 2002',
      'Ghost in the Shell: S.A.C. 2nd GIG/攻殼機動隊 S.A.C. 2nd GIG 2004',
      'Blade Runner 2049/银翼杀手2049 2017',
      'Arrival/降临 2017',
      'Attack on Titan/進擊之巨人 2013–2023',
      'Guilty Crown/罪惡王冠 2011',
      'Cowboy Bebop/星際牛仔 1998',
      'EVANGELION:3.0+1.01 THRICE UPON A TIME/新·福音戰士劇場版: 終 2021',
      'Violet Evergarden/紫羅蘭永恆花園 2018',
      'Interstellar/星际穿越 2014',
      'Maze Runner/移动迷宫系列 2014–2018',
      'Mobile Suit Gundam: Hathaway/機動戰士高達 閃光之凱薩衛 2021',
      'Mobile Suit GUNDAM HATHAWAY THE SORCERY OF NYMPH CIRCE/機動戰士高達 閃光之凱薩衛 瑟茜的魔女 2026',
      'DARLING in the FRANXX/比翼之吻 2018',
    ],
  },
  {
    heading: 'Games',
    items: [
      'Ace Combat 8: Wings of Theve/皇牌空戰8 希孚之翼 2026',
      'Battlefield 3/戰地風雲3 2011',
      'Battlefield 4/戰地風雲4 2013',
      'Battlefield 1/戰地風雲1 2016',
      'Battlefield 5/戰地風雲5 2018',
      'Grand Theft Auto V/侠盗猎车手5 2013',
      "Tom Clancy's Rainbow Six Siege/彩虹六号: 围攻 2015",
      'The Witcher 3: Wild Hunt/巫师3: 狂猎 2015',
      'Subnautica/深海迷航 2018',
      'Subnautica: Below Zero/深海迷航: 冰点之下 2021',
      'Red Dead Redemption 2/荒野大镖客: 救赎2 2019',
      'Wolfenstein: The New Order/德軍總部: 新秩序 2014',
      'Wolfenstein II: The New Colossus/德軍總部2: 新巨像 2017',
      'Watch Dogs/看门狗 2014',
      'Warframe/戰甲神兵 2013',
      'Kingdom Come: Deliverance/天国降临: 救赎 2018',
      "Assassin's Creed IV: Black Flag/刺客教條4: 黑旗 2013",
      "Assassin's Creed Unity/刺客教條: 大革命 2014",
      "Assassin's Creed Syndicate/刺客教條: 梟雄 2015",
      "Assassin's Creed Origins/刺客教條：起源 2017",
      "Assassin's Creed Odyssey/刺客教條: 奧德賽 2018",
      'Call of Duty 4: Modern Warfare/使命召唤4: 现代战争 2007',
      'Call of Duty: Modern Warfare 2/使命召唤: 现代战争2 2009',
      'Call of Duty: Modern Warfare 3/使命召唤: 现代战争3 2011',
      'Call of Duty: Black Ops/决胜时刻: 黑色行动 2010',
      'Call of Duty: Advanced Warfare/决胜时刻: 先进战争 2014',
      'Frostpunk/冰封龐克 2018',
      'Frostpunk 2/冰汽時代2 2024',
      'Software Inc./软件公司 2015',
      "Tom Clancy's The Division/湯姆克蘭西: 全境封鎖 2016",
      "Tom Clancy's The Division 2/湯姆克蘭西: 全境封鎖2 2019",
      'S.T.A.L.K.E.R. 2: Heart of Chornobyl/浩劫杀阵2: 车诺比之心 2024',
    ],
  },
  {
    heading: 'Publications',
    dividerBefore: true,
    items: ['Not yet.'],
  },
];

export default function HomePage() {
  return (
    <div>
      <title>Home | Emondora's Blog</title>
      <meta name="description" content="Documenting the Internet!" />
      <h2 className="text-xl tracking-tight"><strong>Hi, I'm Alex Yuan!</strong> 这里是 Emondora 的博客</h2>
      <p className="my-4">A CS UG student, computer engineer, and researcher focusing on high-performance computing and accelerating science.</p>
      <p className="my-4">I specialize in building systems software, with a particular focus on cloud computing. I also enjoy developing full-stack apps with TypeScript and React, and I have a strong interest in computer networks.</p>
      <p className="my-4">A little ghost working on L2/L3，但什么都学不会 ( Blowing water while touching fish and drinking coffee/apple juice/維他檸檬茶</p>

      {SECTIONS.map((section) => (
        <Fragment key={section.heading}>
          {section.dividerBefore && <hr className="divider-dot-matrix" />}
          <h3 className="mt-5 text-2xl font-bold text-accent">{section.heading}</h3>
          {section.items.map((item) => (
            <p key={item} className="mt-2">
              {item}
            </p>
          ))}
        </Fragment>
      ))}

      <img src="https://ghchart.rshah.org/Acceltra65535" alt="GitHub Contributions" loading="lazy" decoding="async" className="mt-10 max-w-full" />
      <img src="/images/myimage.jpg" alt="My image" loading="lazy" decoding="async" className="mt-4" />
    </div>
  );
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const;
};
