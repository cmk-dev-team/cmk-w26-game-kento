// キャンプゲームづくりセット v0.4（基礎検討・Aimy 2026-11-22）
// ワールド側は「Aimyゲームづくり箱庭（基礎検討）」の w26set.js。ブロック → /scriptevent w26:〇〇、ワールド → /tell w26_〇〇。
//
// ■ v0.4（Miya 11/22）
//   ・分類は 役わりで4つ：イベント（きっかけ）／しかけ（コースに起きる）／あそぶ人（遊ぶ人に起きる）／ゲーム（時間・★・くりかえす）
//     （前の「モンスター」「おたから」は ゲームの種類で分けた形だった）
//   ・マーカー（v0.4.3・Miya 11/23）：見た目は うかぶ ひしがた・12色。「〔色〕の マーカーを 〔ブロック〕に する／もとに もどす」（前の ON・はし を まとめた。向きは つかわない）
//   ・めじるし → おてつだいロボ（8色）。しかけは ロボの場所に起きる。橋は そこから ロボの むいている方へ
//   ・おちたとき → アウトゆかに のったとき（どこが アウトかは、子どもが アウトゆかを しいて きめる）
//   ・おたから（ブロック）→ アイテムを 手に入れたとき（チェストに 手で 入れておく）
//   ・かぎ（v0.4.1・Miya 11/22）：チェストは マイクラの物（ふつう・トラップ・銅4だんかい）。かぎを かける ブロックは ない
//     「〔チェスト・とびら〕に さわったとき」→「もし〔アイテム〕を もっていたら ひらく そうでないなら ひらかない」を 1つのブロックで（Miya 11/22「分けないで・セット運用」）
//     アイテムは マイクラの アイテムから 何でも えらべる（MakeCode の minecraftItem。ゲームの 名前〔blocks.nameOfBlock〕で ワールドに わたし、ワールドが ID に なおす。かぎ専用の アイテムは やめた・Miya 11/22「かぎけして 好きなアイテムに」）
//     ひらく／ひらかない は 決まった形（逆には しない）。もっているかは ワールドが さわった しゅんかんに 見る（もちものを MakeCode に 送る形は 不安定なので やめた・Miya 11/22）
//     チェスト：開くかは クリックの その場で きまる。だから スタート前（w26_ping）に「チェストに さわったとき」の 中を 下見して w26:guard で 教えておく
//     とびら：さわったら key_open を 送り、ワールドが その人の もちものを 見て 消す
//     チェストは ふつうは 開く。とじて おくのは この ブロックの「ひらかない」。とびら（専用）は 置いたときから とじていて「ひらく」で 消える
//   ・v0.4.20（Miya 12/04）：とびら → 1マスの「かぎブロック」（どうせ ドアの ように 開かないので）。さわった 1つだけ 消える
//     ことば「ひらく／ひらかない」→「かぎを あける／そうでないなら あかない」。「もし ★が 〇 〔いじょう・おなじ・いか〕なら」の 形を 足した
//   ・v0.4.21（Miya 12/04「カギが1こずつ手に入る／3つのカギでひらく」）：かぎブロックを「もっていたら」で あけると その アイテムが 1こ へる（1こで 1つ）。チェストは へらない
//   ・つかまった → こうげきされた／★は ふやす・へらす を 1つのブロックで／ゆか → きえるブロック（けす・もどす）
//   ・MakeCode に もとからある分類は かくす（作品の pxt.json の toolboxFilter）。だから「くりかえす」は ここに ある
// ■ マルチ（v0.3）：作った子の MakeCode が操作盤。知らせの名前に 遊ぶ人の番号（_0〜_7、だれでもない＝_a）。
//   「する」は w26Who（いま だれの できごとか）を いっしょに送る。送ったあとで w26Who を もどす（2人が同時でも まざらない）
// ■ 時間（v0.3.1）：ワールドが数える。「〇秒ごとに」は ワールドが知らせる。「〇秒 まつ」は 待たずに、あとの「する」に 何tick あとかを書いて送る
// ■ ことば：物は絵、動きはことば。声に出すと文になる（Miya 11/10）。対象は小2〜小6（要所は漢字）

enum W26Switch {
    //% block="あか" jres=W26Icon.sw_red
    Red = 0,
    //% block="あお" jres=W26Icon.sw_blue
    Blue = 1,
    //% block="きいろ" jres=W26Icon.sw_yellow
    Yellow = 2,
    //% block="みどり" jres=W26Icon.sw_green
    Green = 3
}
enum W26Robo {
    //% block="あか" jres=W26Icon.robo_red
    Red = 0,
    //% block="あお" jres=W26Icon.robo_blue
    Blue = 1,
    //% block="きいろ" jres=W26Icon.robo_yellow
    Yellow = 2,
    //% block="みどり" jres=W26Icon.robo_green
    Green = 3,
    //% block="オレンジ" jres=W26Icon.robo_orange
    Orange = 4,
    //% block="むらさき" jres=W26Icon.robo_purple
    Purple = 5,
    //% block="みずいろ" jres=W26Icon.robo_aqua
    Aqua = 6,
    //% block="ピンク" jres=W26Icon.robo_pink
    Pink = 7,
    //% block="くろ" jres=W26Icon.robo_black
    Black = 8,
    //% block="しろ" jres=W26Icon.robo_white
    White = 9,
    //% block="ちゃいろ" jres=W26Icon.robo_brown
    Brown = 10,
    //% block="きみどり" jres=W26Icon.robo_lime
    Lime = 11,
    //% block="ランダム" jres=W26Icon.robo_random
    Random = 12
}
enum W26Floor {
    //% block="あか" jres=W26Icon.floor_red
    Red = 0,
    //% block="あお" jres=W26Icon.floor_blue
    Blue = 1,
    //% block="きいろ" jres=W26Icon.floor_yellow
    Yellow = 2,
    //% block="みどり" jres=W26Icon.floor_green
    Green = 3
}
enum W26Door {
    //% block="あか" jres=W26Icon.door_red
    Red = 0,
    //% block="あお" jres=W26Icon.door_blue
    Blue = 1,
    //% block="きいろ" jres=W26Icon.door_yellow
    Yellow = 2,
    //% block="みどり" jres=W26Icon.door_green
    Green = 3
}
enum W26Cmp {
    //% block="いじょう"
    Ge = 0,
    //% block="おなじ"
    Eq = 1,
    //% block="いか"
    Le = 2
}
const W26_CMP_IDS = ["ge", "eq", "le"]
enum W26Lock {
    //% block="あかの かぎブロック" jres=W26Icon.door_red
    DoorRed = 0,
    //% block="あおの かぎブロック" jres=W26Icon.door_blue
    DoorBlue = 1,
    //% block="きいろの かぎブロック" jres=W26Icon.door_yellow
    DoorYellow = 2,
    //% block="みどりの かぎブロック" jres=W26Icon.door_green
    DoorGreen = 3,
    //% block="チェスト" jres=W26Icon.ch_chest
    Chest = 4,
    //% block="トラップチェスト" jres=W26Icon.ch_trapped
    Trapped = 5,
    //% block="どうの チェスト" jres=W26Icon.ch_copper
    Copper = 6,
    //% block="ふうかした どうの チェスト" jres=W26Icon.ch_exposed
    Exposed = 7,
    //% block="さびた どうの チェスト" jres=W26Icon.ch_weathered
    Weathered = 8,
    //% block="さんかした どうの チェスト" jres=W26Icon.ch_oxidized
    Oxidized = 9
}
enum W26Plate {
    //% block="いし" jres=W26Icon.pl_stone
    Stone = 0,
    //% block="オーク" jres=W26Icon.pl_oak
    Oak = 1,
    //% block="トウヒ" jres=W26Icon.pl_spruce
    Spruce = 2,
    //% block="シラカバ" jres=W26Icon.pl_birch
    Birch = 3,
    //% block="ジャングル" jres=W26Icon.pl_jungle
    Jungle = 4,
    //% block="アカシア" jres=W26Icon.pl_acacia
    Acacia = 5,
    //% block="ダークオーク" jres=W26Icon.pl_dark_oak
    DarkOak = 6,
    //% block="マングローブ" jres=W26Icon.pl_mangrove
    Mangrove = 7,
    //% block="サクラ" jres=W26Icon.pl_cherry
    Cherry = 8,
    //% block="タケ" jres=W26Icon.pl_bamboo
    Bamboo = 9,
    //% block="ペールオーク" jres=W26Icon.pl_pale_oak
    PaleOak = 10,
    //% block="しんく" jres=W26Icon.pl_crimson
    Crimson = 11,
    //% block="ゆがんだ" jres=W26Icon.pl_warped
    Warped = 12,
    //% block="きん（かるい）" jres=W26Icon.pl_gold
    Gold = 13,
    //% block="てつ（おもい）" jres=W26Icon.pl_iron
    Iron = 14,
    //% block="ブラックストーン" jres=W26Icon.pl_blackstone
    Blackstone = 15
}
enum W26Button {
    //% block="いし" jres=W26Icon.bt_stone
    Stone = 0,
    //% block="オーク" jres=W26Icon.bt_oak
    Oak = 1,
    //% block="トウヒ" jres=W26Icon.bt_spruce
    Spruce = 2,
    //% block="シラカバ" jres=W26Icon.bt_birch
    Birch = 3,
    //% block="ジャングル" jres=W26Icon.bt_jungle
    Jungle = 4,
    //% block="アカシア" jres=W26Icon.bt_acacia
    Acacia = 5,
    //% block="ダークオーク" jres=W26Icon.bt_dark_oak
    DarkOak = 6,
    //% block="マングローブ" jres=W26Icon.bt_mangrove
    Mangrove = 7,
    //% block="サクラ" jres=W26Icon.bt_cherry
    Cherry = 8,
    //% block="タケ" jres=W26Icon.bt_bamboo
    Bamboo = 9,
    //% block="ペールオーク" jres=W26Icon.bt_pale_oak
    PaleOak = 10,
    //% block="しんく" jres=W26Icon.bt_crimson
    Crimson = 11,
    //% block="ゆがんだ" jres=W26Icon.bt_warped
    Warped = 12,
    //% block="ブラックストーン" jres=W26Icon.bt_blackstone
    Blackstone = 13
}
enum W26Monster {
    //% block="ゾンビ 2" jres=W26Icon.m_zombie
    Zombie = 0,
    //% block="クモ 2" jres=W26Icon.m_spider
    Spider = 1,
    //% block="スライム 2" jres=W26Icon.m_slime
    Slime = 2,
    //% block="ハスク 2" jres=W26Icon.m_husk
    Husk = 3,
    //% block="スケルトン 2" jres=W26Icon.m_skeleton
    Skeleton = 4,
    //% block="ストレイ 2" jres=W26Icon.m_stray
    Stray = 5,
    //% block="どうくつグモ 2" jres=W26Icon.m_cave_spider
    CaveSpider = 6,
    //% block="シルバーフィッシュ 2" jres=W26Icon.m_silverfish
    Silverfish = 7,
    //% block="ドラウンド 2" jres=W26Icon.m_drowned
    Drowned = 8,
    //% block="むらびとゾンビ 2" jres=W26Icon.m_zombie_villager
    ZombieVillager = 9,
    //% block="ファントム 2" jres=W26Icon.m_phantom
    Phantom = 10,
    //% block="マグマキューブ 2" jres=W26Icon.m_magma_cube
    MagmaCube = 11,
    //% block="クリーパー 5" jres=W26Icon.m_creeper
    Creeper = 12,
    //% block="ウィッチ 5" jres=W26Icon.m_witch
    Witch = 13,
    //% block="ブレイズ 5" jres=W26Icon.m_blaze
    Blaze = 14,
    //% block="エンダーマン 5" jres=W26Icon.m_enderman
    Enderman = 15,
    //% block="ピリジャー 5" jres=W26Icon.m_pillager
    Pillager = 16,
    //% block="ヴィンディケーター 10" jres=W26Icon.m_vindicator
    Vindicator = 17,
    //% block="エヴォーカー 10" jres=W26Icon.m_evoker
    Evoker = 18,
    //% block="ラヴェジャー 10" jres=W26Icon.m_ravager
    Ravager = 19,
    //% block="ウォーデン 30" jres=W26Icon.m_warden
    Warden = 20,
    //% block="ウィザー 30" jres=W26Icon.m_wither
    Wither = 21
}
enum W26Animal {
    //% block="ブタ 1" jres=W26Icon.m_pig
    Pig = 22,
    //% block="ニワトリ 1" jres=W26Icon.m_chicken
    Chicken = 23,
    //% block="ヒツジ 1" jres=W26Icon.m_sheep
    Sheep = 24,
    //% block="ウシ 1" jres=W26Icon.m_cow
    Cow = 25,
    //% block="ウサギ 1" jres=W26Icon.m_rabbit
    Rabbit = 26
}
// エフェクト・パーティクルを つける あいて（v0.4.12・Miya 11/25「つけれる エンティティを 選びたい。プレイする人も 含む」）
// モンスター・いきものは その子の コースで 出した その しゅるいの ぜんぶ（野生・友だちの コースの 物には 効かない）
enum W26Target {
    //% block="あそぶ人" jres=W26Icon.t_player
    Player = -1,
    //% block="ゾンビ" jres=W26Icon.md_zombie
    Zombie = 0,
    //% block="クモ" jres=W26Icon.md_spider
    Spider = 1,
    //% block="スライム" jres=W26Icon.md_slime
    Slime = 2,
    //% block="ハスク" jres=W26Icon.md_husk
    Husk = 3,
    //% block="スケルトン" jres=W26Icon.md_skeleton
    Skeleton = 4,
    //% block="ストレイ" jres=W26Icon.md_stray
    Stray = 5,
    //% block="どうくつグモ" jres=W26Icon.md_cave_spider
    CaveSpider = 6,
    //% block="シルバーフィッシュ" jres=W26Icon.md_silverfish
    Silverfish = 7,
    //% block="ドラウンド" jres=W26Icon.md_drowned
    Drowned = 8,
    //% block="むらびとゾンビ" jres=W26Icon.md_zombie_villager
    ZombieVillager = 9,
    //% block="ファントム" jres=W26Icon.md_phantom
    Phantom = 10,
    //% block="マグマキューブ" jres=W26Icon.md_magma_cube
    MagmaCube = 11,
    //% block="クリーパー" jres=W26Icon.md_creeper
    Creeper = 12,
    //% block="ウィッチ" jres=W26Icon.md_witch
    Witch = 13,
    //% block="ブレイズ" jres=W26Icon.md_blaze
    Blaze = 14,
    //% block="エンダーマン" jres=W26Icon.md_enderman
    Enderman = 15,
    //% block="ピリジャー" jres=W26Icon.md_pillager
    Pillager = 16,
    //% block="ヴィンディケーター" jres=W26Icon.md_vindicator
    Vindicator = 17,
    //% block="エヴォーカー" jres=W26Icon.md_evoker
    Evoker = 18,
    //% block="ラヴェジャー" jres=W26Icon.md_ravager
    Ravager = 19,
    //% block="ウォーデン" jres=W26Icon.md_warden
    Warden = 20,
    //% block="ウィザー" jres=W26Icon.md_wither
    Wither = 21,
    //% block="ブタ" jres=W26Icon.md_pig
    Pig = 22,
    //% block="ニワトリ" jres=W26Icon.md_chicken
    Chicken = 23,
    //% block="ヒツジ" jres=W26Icon.md_sheep
    Sheep = 24,
    //% block="ウシ" jres=W26Icon.md_cow
    Cow = 25,
    //% block="ウサギ" jres=W26Icon.md_rabbit
    Rabbit = 26
}
enum W26MonsterDown {
    //% block="すべて" jres=W26Icon.md_all
    All = -1,
    //% block="ゾンビ" jres=W26Icon.md_zombie
    Zombie = 0,
    //% block="クモ" jres=W26Icon.md_spider
    Spider = 1,
    //% block="スライム" jres=W26Icon.md_slime
    Slime = 2,
    //% block="ハスク" jres=W26Icon.md_husk
    Husk = 3,
    //% block="スケルトン" jres=W26Icon.md_skeleton
    Skeleton = 4,
    //% block="ストレイ" jres=W26Icon.md_stray
    Stray = 5,
    //% block="どうくつグモ" jres=W26Icon.md_cave_spider
    CaveSpider = 6,
    //% block="シルバーフィッシュ" jres=W26Icon.md_silverfish
    Silverfish = 7,
    //% block="ドラウンド" jres=W26Icon.md_drowned
    Drowned = 8,
    //% block="むらびとゾンビ" jres=W26Icon.md_zombie_villager
    ZombieVillager = 9,
    //% block="ファントム" jres=W26Icon.md_phantom
    Phantom = 10,
    //% block="マグマキューブ" jres=W26Icon.md_magma_cube
    MagmaCube = 11,
    //% block="クリーパー" jres=W26Icon.md_creeper
    Creeper = 12,
    //% block="ウィッチ" jres=W26Icon.md_witch
    Witch = 13,
    //% block="ブレイズ" jres=W26Icon.md_blaze
    Blaze = 14,
    //% block="エンダーマン" jres=W26Icon.md_enderman
    Enderman = 15,
    //% block="ピリジャー" jres=W26Icon.md_pillager
    Pillager = 16,
    //% block="ヴィンディケーター" jres=W26Icon.md_vindicator
    Vindicator = 17,
    //% block="エヴォーカー" jres=W26Icon.md_evoker
    Evoker = 18,
    //% block="ラヴェジャー" jres=W26Icon.md_ravager
    Ravager = 19,
    //% block="ウォーデン" jres=W26Icon.md_warden
    Warden = 20,
    //% block="ウィザー" jres=W26Icon.md_wither
    Wither = 21,
    //% block="ブタ" jres=W26Icon.md_pig
    Pig = 22,
    //% block="ニワトリ" jres=W26Icon.md_chicken
    Chicken = 23,
    //% block="ヒツジ" jres=W26Icon.md_sheep
    Sheep = 24,
    //% block="ウシ" jres=W26Icon.md_cow
    Cow = 25,
    //% block="ウサギ" jres=W26Icon.md_rabbit
    Rabbit = 26
}
enum W26Fx {
    //% block="かみなり" jres=W26Icon.fx_thunder
    Thunder = 0,
    //% block="はなび" jres=W26Icon.fx_firework
    Firework = 1,
    //% block="火のついた TNT" jres=W26Icon.fx_boom
    Boom = 2,
    //% block="トロッコ" jres=W26Icon.fx_minecart
    Minecart = 3,
    //% block="チェストつき トロッコ" jres=W26Icon.fx_chest_minecart
    ChestMinecart = 4,
    //% block="ホッパーつき トロッコ" jres=W26Icon.fx_hopper_minecart
    HopperMinecart = 5,
    //% block="TNTつき トロッコ" jres=W26Icon.fx_tnt_minecart
    TntMinecart = 6,
    //% block="ボート" jres=W26Icon.fx_boat
    Boat = 7,
    //% block="チェストつき ボート" jres=W26Icon.fx_chest_boat
    ChestBoat = 8
}
// パーティクル（v0.4.8・Miya 11/24「パーティクルセットも ほしい」）。ジュニア冬と 同じ 9つ（course_dev/minecraft/particles.md から。キラキラは crop_growth_emitter）
enum W26Particle {
    //% block="ハート" jres=W26Icon.p_heart
    Heart = 0,
    //% block="キラキラ" jres=W26Icon.p_sparkle
    Sparkle = 1,
    //% block="トーテム" jres=W26Icon.p_totem
    Totem = 2,
    //% block="さくら" jres=W26Icon.p_cherry
    Cherry = 3,
    //% block="おんぷ" jres=W26Icon.p_note
    Note = 4,
    //% block="ほのお" jres=W26Icon.p_flame
    Flame = 5,
    //% block="けむり" jres=W26Icon.p_smoke
    Smoke = 6,
    //% block="ばくはつ" jres=W26Icon.p_boom
    Boom = 7,
    //% block="かぜ" jres=W26Icon.p_wind
    Wind = 8
}
enum W26Effect {   // 名前は マイクラと 同じ（12/10 Miya「マイクラと同じでいいじゃん、ジュニアじゃないし」）
    //% block="跳躍力上昇" jres=W26Icon.e_jump
    Jump = 0,
    //% block="移動速度上昇" jres=W26Icon.e_speed
    Speed = 1,
    //% block="移動速度低下" jres=W26Icon.e_slow
    Slow = 2,
    //% block="浮遊" jres=W26Icon.e_float
    Float = 3,
    //% block="落下速度低下" jres=W26Icon.e_slowfall
    SlowFall = 4,
    //% block="透明化" jres=W26Icon.e_invis
    Invisible = 5,
    //% block="暗視" jres=W26Icon.e_night
    NightVision = 6,
    //% block="火炎耐性" jres=W26Icon.e_fireres
    FireResist = 7,
    //% block="水中呼吸" jres=W26Icon.e_water
    WaterBreath = 8,
    //% block="再生能力" jres=W26Icon.e_regen
    Regen = 9,
    //% block="耐性" jres=W26Icon.e_resist
    Resist = 10,
    //% block="体力増強" jres=W26Icon.e_hpboost
    HealthBoost = 11,
    //% block="暗闇" jres=W26Icon.e_dark
    Darkness = 12
}
// 的を うった もの（v0.4.16・Miya 12/01「的が［矢 雪玉 トライデント］でうたれる」）。「いつも／はじめて」は v0.4.17 で やめた（Miya 12/01「はじめてはつかわないとおもう」。1回だけは「さいごに 〜 を けす」で）
enum W26Shot {
    //% block="どれか"
    Any = 0,
    //% block="矢"
    Arrow = 1,
    //% block="雪玉"
    Snowball = 2,
    //% block="トライデント"
    Trident = 3
}
const W26_SHOT_IDS = ["any", "arrow", "snowball", "trident"]
// 色つきの 的は 12/12 外した（Miya「いったん 色付き的ブロックを すべて 消しておこう」「もちろん makecode もだよ」）。もどすときは v0.4.25 の custom.ts から
// 音（v0.4.19・Miya 12/04「playsound もほしい。消える床のとき」）。course_dev/minecraft/playsounds.md の 落ち着いた 物（ワールドの SOUNDS と 同じ 順）
enum W26Sound {
    //% block="ピン"
    Pin = 0,
    //% block="ポロン"
    Poron = 1,
    //% block="キラキラ"
    Kira = 2,
    //% block="カチッ"
    Kachi = 3,
    //% block="ベル"
    Bell = 4,
    //% block="ハープ"
    Harp = 5,
    //% block="まほう"
    Magic = 6,
    //% block="かぜ"
    Wind = 7,
    //% block="ドン"
    Don = 8,
    //% block="ピコン"
    Pikon = 9
}
const W26_SOUND_IDS = ["pin", "poron", "kira", "kachi", "bell", "harp", "magic", "wind", "don", "pikon"]
// さいごに 反応した 1こ（v0.4.17・Miya 12/01「より汎用的な形に」「これ単体で意味が分かるものがいい」「さいごに」）
// その子が さいごに ふんだ・おした・うった・あけようとした 物。イベントの 外（〇秒ごとに）では 遊んでいる 子 それぞれの もの
enum W26Last {
    //% block="さいごに ふまれた 感圧板"
    Plate = 0,
    //% block="さいごに おされた ボタン"
    Button = 1,
    //% block="さいごに うたれた 的"
    Target = 2,
    //% block="さいごに あけようとした とびら"
    Door = 3,
    //% block="さいごに あけようとした チェスト"
    Chest = 4
}
const W26_LAST_IDS = ["plate", "button", "target", "door", "chest"]

enum W26Change {
    //% block="ふやす"
    Add = 1,
    //% block="へらす"
    Sub = -1
}

const W26_COLOR_IDS = ["red", "blue", "yellow", "green", "orange", "purple", "aqua", "pink", "black", "white", "brown", "lime", "random"]
const W26_LOCK_IDS = ["door_red", "door_blue", "door_yellow", "door_green", "chest_normal", "chest_trapped", "chest_copper", "chest_exposed", "chest_weathered", "chest_oxidized"]
const W26_PLATE_IDS = ["stone", "oak", "spruce", "birch", "jungle", "acacia", "dark_oak", "mangrove", "cherry", "bamboo", "pale_oak", "crimson", "warped", "gold", "iron", "blackstone"]
const W26_BUTTON_IDS = ["stone", "oak", "spruce", "birch", "jungle", "acacia", "dark_oak", "mangrove", "cherry", "bamboo", "pale_oak", "crimson", "warped", "blackstone"]
const W26_MONSTER_IDS = ["zombie", "spider", "slime", "husk", "skeleton", "stray", "cave_spider", "silverfish", "drowned", "zombie_villager", "phantom", "magma_cube", "creeper", "witch", "blaze", "enderman", "pillager", "vindicator", "evoker", "ravager", "warden", "wither", "pig", "chicken", "sheep", "cow", "rabbit"]
const W26_FX_IDS = ["thunder", "firework", "boom", "minecart", "chest_minecart", "hopper_minecart", "tnt_minecart", "boat", "chest_boat"]   // のりもの（v0.4.8・Miya 11/23「トロッコ・ボートも。トロッコは 各種」）
const W26_PARTICLE_IDS = ["heart", "sparkle", "totem", "cherry", "note", "flame", "smoke", "boom", "wind"]
function w26TargetId(who: number): string { return who < 0 ? "player" : W26_MONSTER_IDS[who] }
const W26_EFFECT_IDS =["jump", "speed", "slow", "float", "slowfall", "invis", "night", "fireres", "water", "regen", "resist", "hpboost", "dark"]   // v0.4.25 12/10 エフェクト 13種（さすけ先生との 通し）
let w26Watch: string[] = []  // 「〔アイテム〕を 手に入れたとき・つかったとき」で 見る アイテム（番号:名前）。スタート前に ワールドに わたす
// アイテムは ゲームの 名前で ワールドに わたす（blocks.nameOfBlock。MEE で「Wheat Seeds」「Chainmail Helmet」と 返るのを 見た・Miya 11/23）
function w26ItemName(item: number): string { return blocks.nameOfBlock(item) }
function w26WatchItem(item: number): void { const e = item + ":" + w26ItemName(item); if (w26Watch.indexOf(e) < 0) w26Watch.push(e) }
const W26_SLOTS = 8          // 同時に遊べる人数（ワールド側と同じ数）
const W26_ALL = -1           // みんな（スタート・〇秒ごと・時間切れ）
const W26_REPLAY = 100       // あとから加わった人のために「スタートしたとき」を もう一度うごかす（人に効くブロックだけ送る）
const W26_DELAY_CAP = 600    // 先に予約できる時間（秒）
let w26Who = W26_ALL         // いま うごいている「イベント」は だれの できごとか
let w26Delay = 0             // その中で「まつ」を足した合計（秒）
let w26Probe = ""            // 「さわったとき」の 下見ちゅう（スタート前に 中を 1回 なぞって、どの チェストに かぎが いるかを ワールドに 教える）
let w26Guards: string[] = [] // 下見で 見つけた「チェスト=アイテム」
let w26TouchIds: string[] = []
let w26TouchFns: (() => void)[] = []
let w26Everys: number[] = [] // 「〇秒ごとに」の秒（番号＝ならび順）。ワールドに わたす

// ゲスト（あとから 入った 人）の MakeCode が 送る コマンドは、1こが 長いと ホストから 切断される（v0.4.27・12/12。見立て：512 バイト。game/jiken-20261212-1600.md）
// → ワールドへ 送る コマンドは 1こ W26_CMD_MAX バイトまで。長く なる 物（subs・prog）は W26_PART バイトごとに 切って 送る。それでも 長い 物は 送らず、ワールドへ w26:toolong で 知らせる
const W26_CMD_MAX = 400
const W26_PART = 200
function w26Bytes(s: string): number {
    let n = 0
    for (let i = 0; i < s.length; i++) {
        const c = s.charCodeAt(i)
        n += c < 128 ? 1 : (c < 2048 ? 2 : 3)
    }
    return n
}
function w26Cmd(id: string, message: string): void {
    const c = "scriptevent w26:" + id + " " + message
    if (w26Bytes(c) > W26_CMD_MAX) player.execute("scriptevent w26:toolong " + id)
    else player.execute(c)
}
function w26Head(who: number, delay: number): string {
    const w = who >= W26_REPLAY ? who - W26_REPLAY : who
    const t = Math.round(delay * 20)
    return (w < 0 ? "a" : "" + w) + (t > 0 ? "@" + t : "") + ";"
}
// コース（ロボ・きえるブロック・とびら・モンスター・時間）に効く「する」。あとから加わった人のための やりなおしでは送らない
function w26World(id: string, message: string): void {
    const me = w26Who, d = w26Delay
    if (w26Probe) return
    if (me < W26_REPLAY) w26Cmd(id, w26Head(me, d) + message)
    w26Who = me
    w26Delay = d
}
// 遊ぶ人に効く「する」（★・クリア・こうか・ワープ・アイテム・メッセージ）
function w26Person(id: string, message: string): void {
    const me = w26Who, d = w26Delay
    if (w26Probe) return
    w26Cmd(id, w26Head(me, d) + message)
    w26Who = me
    w26Delay = d
}
// イベントを、みんな（_a）と 番号ごと（_0〜_7）で うける
// あとから 入った 人の MakeCode には ささやき（onTellCommand）が とどかない（11/24 ぷぷさんで 確かめた：歩いた・チャットは とどく）
// → ワールドは 知らせを その子の スコア w26ev に 書き、MakeCode が testfor（はい/いいえの 返事）で 読みに いく（v0.4.11）
//   スコア ＝ 知らせの 番号×2＋かわりばんこ（0/1）＋1。0 は「なし」。読んだら w26:ack で ワールドが 次を 出す
//   番号は 下の w26Msgs の ならび順。ワールドは w26:subs で 知る
//   （v0.4.10 の querytarget は MakeCode の 中で 結果の x・y が 読めず 止まった：「tmp.y is not a function」11/24）
//   読みに いく きっかけ：1びょうおき（MakeCode を とじていると タイマーは 1びょうに なる）＋ 歩いた・とんだ など うごいた とき
let w26Msgs: string[] = []           // 聞いている 知らせの 名前（番号＝ならび順）
let w26LMsg: number[] = []           // うけ手ごとの 知らせ番号
let w26LFn: (() => void)[] = []
let w26Busy = false
let w26Last = 0
function w26Listen(msg: string, fn: () => void): void {
    let i = w26Msgs.indexOf(msg)
    if (i < 0) {
        w26Msgs.push(msg)
        i = w26Msgs.length - 1
    }
    w26LMsg.push(i)
    w26LFn.push(fn)
}
function w26Fire(i: number): void {
    for (let j = 0; j < w26LMsg.length; j++) {
        if (w26LMsg[j] != i) continue
        const f = w26LFn[j]
        loops.runInBackground(function () { f() })
    }
}
function w26SendSubs(): void {
    let parts: string[] = []
    let cur = ""
    for (let i = 0; i < w26Msgs.length; i++) {
        if (cur.length > 0 && cur.length + w26Msgs[i].length > W26_PART) {
            parts.push(cur)
            cur = ""
        }
        cur += (cur.length ? "," : "") + w26Msgs[i]
    }
    parts.push(cur)
    for (let k = 0; k < parts.length; k++) player.execute("scriptevent w26:subs " + k + "/" + parts.length + "¦" + parts[k])
}
function w26Has(lo: number, hi: number): boolean {
    return player.execute("testfor @s[scores={w26ev=" + lo + ".." + hi + "}]")
}
// 12/06（Miya「のってすぐには反応しない。いつも」）：スコアを けたごとに いっぺんに 聞く
//   ワールド（セット 0.4.27〜）は 同じ 数を 2進の けたごとに w26b0〜w26b9 にも 書く。けたの 数だけ testfor を 同時に 出し、返事を まとめて 待つ
//   （2分さがしは 返事を 1こずつ 6〜7回 待って いた）。0 が 返ったら 古い ワールド → これまでの 2分さがし
//   けたの 返事を 待つのに タイマー（pause）は 使わない：MakeCode を とじて いる あいだ タイマーは 1びょうおきに なる。返事を 待つ コマンドを 時計の かわりに する（聞きに 行く 間かくは 下の w26Loop＝1びょう）
let w26Got = 0          // 読めた 知らせの 数
let w26Looping = false
// 読みに 行く 回し（0.4.24・12/10 Miya「進めて」）：1びょうに 1回だけ 聞く
//   0.4.22〜0.4.23 は 返事 1こぶんの 間かくで 聞きつづけ（1人 1びょう 50回ほど）、ホストの MEE が 約 1コア 重く なって いた（12/10 の 計測）。
//   セット 0.6.0〜 は ワールドが 自分で プログラムを 動かし、0.6.3 からは ▶ の 直後・わからない 名前も ワールドが 片づける。
//   MakeCode が 読む 知らせは 先生が w26:runmode makecode に もどした とき・知らない ブロックが ある ときだけ → 1びょう おくれても よい
//   何も 来ない まま 600回（10分）で やめ、歩いた・落ちた で また 回す
function w26Loop(): void {
    if (w26Looping) return
    w26Looping = true
    loops.runInBackground(function () {
        let idle = 0
        let got = w26Got
        while (idle < 600 && w26Msgs.length > 0) {
            w26Check()
            if (w26Got != got) {
                got = w26Got
                idle = 0
            } else idle += 1
            loops.pause(1000)
        }
        w26Looping = false
    })
}
// 歩いた・落ちた：回しが 止まって いれば 回す（その場では 聞かない＝歩く たびに コマンドを 送らない）
function w26Wake(): void {
    w26Loop()
}
let w26Bit: boolean[] = []
let w26BitDone = 0
function w26BitAsk(k: number): void {
    loops.runInBackground(function () {
        w26Bit[k] = player.execute("testfor @s[scores={w26b" + k + "=1}]")
        w26BitDone += 1
    })
}
function w26ReadBits(max: number): number {
    let nb = 1
    let cap = 2
    while (cap <= max && nb < 10) {
        nb += 1
        cap = cap * 2
    }
    w26BitDone = 0
    for (let k = 0; k < nb; k++) w26Bit[k] = false
    for (let k = 1; k < nb; k++) w26BitAsk(k)
    w26Bit[0] = player.execute("testfor @s[scores={w26b0=1}]")
    w26BitDone += 1
    for (let n = 0; n < 30 && w26BitDone < nb; n++) player.execute("testfor @s[scores={w26b0=1}]")
    if (w26BitDone < nb) return 0
    let v = 0
    for (let k = nb - 1; k >= 0; k--) v = v * 2 + (w26Bit[k] ? 1 : 0)
    return v
}
function w26Check(): void {
    if (w26Busy || w26Msgs.length == 0) return
    w26Busy = true
    for (let n = 0; n < 20; n++) {
        if (!w26Has(1, 99999)) break
        const top = 2 * w26Msgs.length + 2
        let lo = w26ReadBits(top)
        if (lo < 1 || lo > top) {
            lo = 1
            let hi = top
            while (lo < hi) {
                const mid = Math.floor((lo + hi) / 2)
                if (w26Has(lo, mid)) hi = mid
                else lo = mid + 1
            }
        }
        if (lo == w26Last) break     // さっき 読んだ 物（ack が まだ とどいていない）
        w26Last = lo
        w26Got += 1
        player.execute("scriptevent w26:ack " + lo)
        w26Fire(Math.floor((lo - 1) / 2))
    }
    w26Busy = false
}
player.onTravelled(TravelMethod.Walk, function () { w26Wake() })
player.onTravelled(TravelMethod.Sprint, function () { w26Wake() })
player.onTravelled(TravelMethod.Fly, function () { w26Wake() })
player.onTravelled(TravelMethod.Fall, function () { w26Wake() })

function w26On(name: string, handler: () => void): void {
    w26Listen(name + "_a", function () {
        w26Who = W26_ALL
        w26Delay = 0
        handler()
    })
    for (let i = 0; i < W26_SLOTS; i++) w26OnSlot(name, i, i, handler)
}
function w26OnSlot(name: string, slot: number, who: number, handler: () => void): void {
    w26Listen(name + "_" + slot, function () {
        w26Who = who
        w26Delay = 0
        handler()
        w26Who = W26_ALL
        w26Delay = 0
    })
}
function w26OnAll(name: string, handler: () => void): void {
    w26Listen(name, function () {
        w26Who = W26_ALL
        w26Delay = 0
        handler()
    })
}

// ---- go が とどかない 対策（11/24 Miya 決定。course_dev/minecraft/makecode-go-connection.md）
// (1) プログラムが うごきだしたら ワールドへ「つながったよ」（w26:alive）。とどかない子は MakeCode が マイクラと つながっていない
// (2) そのとき プログラムを まるごと ワールドへ 送る（w26:prog）。入りなおしたら ワールドが 組みなおして 開く
//     ジュニア冬は「うごいた ブロック」だけ 記録したが、ここは 下見（チェストと 同じ）で ぜんぶの イベントの 中を 1回 なぞる
//     → まだ ふまれていない 感圧板の 中も のこる。なぞる あいだは ブロックは 何も しない（しるしを 書くだけ）
let w26Dumping = false
let w26Toks: string[] = []
let w26EvToks: string[] = []
let w26EvFns: (() => void)[] = []
function w26Reg(tok: string, handler: () => void): void {
    w26EvToks.push(tok)
    w26EvFns.push(handler)
}
function w26Tok(tok: string): boolean {
    if (!w26Dumping) return false
    w26Toks.push(tok)
    return true
}
function w26Dump(): void {
    const n = w26EvToks.length
    if (n == 0) player.execute("scriptevent w26:prog 0/0")
    for (let i = 0; i < n; i++) {
        w26Toks = []
        w26Dumping = true
        w26EvFns[i]()
        w26Dumping = false
        // あふれる 分は 先に w26:progx で 送る（ワールドが ためる）。さいごに w26:prog＝この イベントは そろった
        let cur = ""
        for (let k = 0; k < w26Toks.length; k++) {
            const t = "¦" + w26Toks[k]
            if (cur.length > 0 && w26Bytes(cur) + w26Bytes(t) > W26_PART) {
                w26Cmd("progx", i + "/" + n + cur)
                cur = ""
            }
            cur += t
        }
        w26Cmd("prog", i + "/" + n + "¦" + w26EvToks[i] + cur)
    }
    w26Who = W26_ALL
    w26Delay = 0
}
// うごきだして すぐは とどかない ことが ある（ジュニア冬 11/24 MEE）→ 1.5びょう まって 送る
loops.runInBackground(function () {
    loops.pause(1500)
    player.execute("scriptevent w26:alive 0.4.27")
    w26SendSubs()
    // はい/いいえの 返事が 読めるかを 1回 見る（ありえない スコアで「はい」なら 読めていない）
    player.execute("scriptevent w26:boolcheck " + (w26Has(-2000000, -1999999) ? "ng" : "ok"))
    w26Dump()
    w26Loop()
})
// 決め打ちの チャット「p」（v0.4.9〜0.4.17）は やめた（v0.4.18）。合図は 子どもが「チャットで 〜と うったとき」＋「テストプレイする・おわる」で 自分で 決める
// （Miya 12/02「これを作らせて、自分で合図決めさせる」）。テストを おわる 操作を ゴールなど ゲームの 中に 置くと、つんだ 子が もどれない
//   → 「テストプレイする・おわる」は チャットの イベントの 中でだけ 動く（w26InChat）
let w26InChat = false

// ワールドからの よびかけに こたえる（プログラムが うごいているかを ワールドが たしかめる）。「〇秒ごとに」の秒も わたす
// チェストは さわった しゅんかんに 開く・開かないが きまるので、ワールドは 前もって「どの チェストに どの アイテムが いるか」を 知っておく。
// そのため スタートの前に「チェストに さわったとき」の 中を 1回 なぞる（下見。ブロックは 何も 送らない。「もし〜もっていたら」だけ 書きとめる）
w26Listen("w26_ping", function () {
    w26Guards = []
    for (let i = 0; i < w26TouchIds.length; i++) {
        if (w26TouchIds[i].indexOf("chest_") != 0) continue
        w26Probe = w26TouchIds[i]
        w26Who = W26_ALL
        w26Delay = 0
        w26TouchFns[i]()
    }
    w26Probe = ""
    w26Who = W26_ALL
    w26Delay = 0
    w26Cmd("guard", "a;" + w26Guards.join(","))
    w26Cmd("watch", "a;" + w26Watch.join(","))
    w26Cmd("pong", "a;" + w26Everys.join(","))
})

//% color="#E04A3A" weight=100 block="イベント" icon="" groups='["ゲーム", "コース", "アイテム", "モンスター", "時間・★"]'
namespace W26Event {
    //% blockId=w26_on_start block="スタートしたとき"
    //% group="ゲーム" weight=100
    export function onStart(handler: () => void): void {
        w26Reg("start", handler)
        w26OnAll("w26_start", handler)
        // ゲームのとちゅうで加わった人：人に効くブロックだけ、その人に もう一度
        for (let i = 0; i < W26_SLOTS; i++) w26OnSlot("w26_join", i, W26_REPLAY + i, handler)
    }

    //% blockId=w26_on_goal block="ゴールしたとき"
    //% group="ゲーム" weight=95
    export function onGoal(handler: () => void): void {
        w26Reg("goal", handler)
        w26On("w26_goal", handler)
    }

    //% blockId=w26_on_plate block="$plate の 感圧板が ふまれた とき"
    //% plate.fieldEditor="imagedropdown" plate.fieldOptions.columns=6 plate.fieldOptions.width=480 plate.fieldOptions.tooltips=true
    //% group="コース" weight=90
    export function onPlate(plate: W26Plate, handler: () => void): void {
        w26Reg("plate:" + plate, handler)
        // マイクラの 感圧板（しゅるいで えらぶ）。その子が 置いた 物だけ（となりの コースと まざらない・Miya 11/23）
        w26On("w26_plate_" + W26_PLATE_IDS[plate], handler)
    }

    //% blockId=w26_on_button block="$button の ボタンが おされた とき"
    //% button.fieldEditor="imagedropdown" button.fieldOptions.columns=6 button.fieldOptions.width=480 button.fieldOptions.tooltips=true
    //% group="コース" weight=89
    export function onButton(button: W26Button, handler: () => void): void {
        w26Reg("button:" + button, handler)
        w26On("w26_button_" + W26_BUTTON_IDS[button], handler)
    }



    //% blockId=w26_on_target block="的が $shot で うたれたとき"
    //% group="コース" weight=87
    export function onTarget(shot: W26Shot, handler: () => void): void {
        w26Reg("target:" + shot, handler)
        // 的（マイクラの target）を うった 人の できごと（感圧板を 矢で ふんだ ときと 同じ。あそぶ人に 〇〇 は 当てた人に 効く）
        w26On("w26_target_" + W26_SHOT_IDS[shot], handler)
    }

    //% blockId=w26_on_out block="アウトゆかに のったとき"
    //% group="コース" weight=85
    export function onOut(handler: () => void): void {
        w26Reg("out", handler)
        w26On("w26_out", handler)
    }

    //% blockId=w26_on_touch block="$lock を あけようとしたとき"
    //% lock.fieldEditor="imagedropdown" lock.fieldOptions.columns=5 lock.fieldOptions.width=250
    //% group="コース" weight=80
    export function onTouch(lock: W26Lock, handler: () => void): void {
        w26Reg("touch:" + lock, handler)
        w26TouchIds.push(W26_LOCK_IDS[lock])
        w26TouchFns.push(handler)
        w26On("w26_touch_" + W26_LOCK_IDS[lock], handler)
    }

    //% blockId=w26_on_got block="$item を ゲットしたとき"
    //% item.shadow=minecraftItem
    //% group="アイテム" weight=75
    export function onGot(item: number, handler: () => void): void {
        w26Reg("got:" + item, handler)
        w26WatchItem(item)
        w26On("w26_got_" + item, handler)
    }

    //% blockId=w26_on_use block="$item を つかったとき"
    //% item.shadow=minecraftItem
    //% group="アイテム" weight=70
    export function onUse(item: number, handler: () => void): void {
        w26Reg("use:" + item, handler)
        w26WatchItem(item)
        w26On("w26_use_" + item, handler)
    }

    //% blockId=w26_on_monster_down block="$kind を たおしたとき"
    //% kind.fieldEditor="imagedropdown" kind.fieldOptions.columns=6 kind.fieldOptions.width=480 kind.fieldOptions.tooltips=true
    //% group="モンスター" weight=65
    export function onDown(kind: W26MonsterDown, handler: () => void): void {
        w26Reg("down:" + kind, handler)
        // v0.4.7（Miya 11/23）：しゅるいを えらぶ。「すべて」は どれを たおしても
        w26On(kind == W26MonsterDown.All ? "w26_monster_down" : "w26_mdown_" + W26_MONSTER_IDS[kind], handler)
    }

    //% blockId=w26_on_hit block="モンスターに こうげきされたとき"
    //% group="モンスター" weight=60
    export function onHit(handler: () => void): void {
        w26Reg("hit", handler)
        w26On("w26_hit", handler)
    }

    //% blockId=w26_on_dead block="やられたとき"
    //% group="モンスター" weight=55
    export function onDead(handler: () => void): void {
        w26Reg("dead", handler)
        w26On("w26_dead", handler)
    }

    //% blockId=w26_every block="$seconds 秒ごとに"
    //% seconds.defl=3 seconds.min=1 seconds.max=60
    //% group="時間・★" weight=50
    export function every(seconds: number, handler: () => void): void {
        w26Reg("every:" + seconds, handler)
        // 時間は ワールドが数える。ここは 番号と秒を おぼえて、知らせを待つだけ
        const id = w26Everys.length
        w26Everys.push(Math.max(1, seconds))
        w26OnAll("w26_every_" + id, handler)
    }

    //% blockId=w26_on_timeup block="時間ぎれに なったとき"
    //% group="時間・★" weight=45
    export function onTimeUp(handler: () => void): void {
        w26Reg("timeup", handler)
        w26OnAll("w26_timeup", handler)
    }

    // のこり時間（v0.4.26・Miya 12/11）。ワールドが 数えて、画面の ⏱ が その 数に かわる ときに 知らせる（「〇秒で おわりに する」を つかった ときだけ）
    //% blockId=w26_on_left block="のこり時間が $n 秒に なったとき"
    //% n.defl=10 n.min=1
    //% group="時間・★" weight=42
    export function onLeft(n: number, handler: () => void): void {
        w26Reg("left:" + n, handler)
        w26OnAll("w26_left_" + n, handler)
    }

    //% blockId=w26_on_point block="★が $n に なったとき"
    //% n.defl=5 n.min=1
    //% group="時間・★" weight=40
    export function onPoint(n: number, handler: () => void): void {
        w26Reg("point:" + n, handler)
        w26On("w26_point_" + n, handler)
    }

    // テストプレイの 合図（v0.4.18）。作った子 本人の チャットで 動く（MakeCode の チャットは 本人の 物だけ 来る）
    //% blockId=w26_on_chat block="チャットで $word と うったとき"
    //% word.defl="go"   // v0.4.26 Miya 12/11「デフォルト、tじゃなくてgoに」
    //% group="ゲーム" weight=98
    export function onChat(word: string, handler: () => void): void {
        w26Reg("chat:" + word.substr(0, 40), handler)
        player.onChat(word, function () {
            w26InChat = true
            w26Who = W26_ALL
            w26Delay = 0
            handler()
            w26InChat = false
        })
    }
}

//% color="#E8A202" weight=90 block="しかけ" icon=""
namespace W26Trick {
    //% blockId=w26_marker_set block="$robo の マーカーの 場所に $block を 設置する"
    //% robo.fieldEditor="imagedropdown" robo.fieldOptions.columns=7 robo.fieldOptions.width=350
    //% block.shadow=minecraftBlock
    //% weight=100
    export function markerSet(robo: W26Robo, block: number): void {
        if (w26Tok("mset:" + robo + ":" + block)) return
        // その色の マーカーを ぜんぶ、えらんだ ブロックに する（はし・かべ・かいだんは マーカーの ならべ方で きまる。Miya 11/23）
        w26World("marker_set", W26_COLOR_IDS[robo] + "|" + blocks.nameOfBlock(block))
    }

    // 11/29 Miya「もとに もどす というのが ダメ。ブロックを けす か air に する じゃないと」→ 文だけ かえた（blockId は 同じ・前の プログラムも そのまま）。
    // 中身は いままでどおり マーカーに もどす（遊ぶ あいだ マーカーは 見えない・通りぬけられる＝消えて 見える）
    //% blockId=w26_marker_back block="$robo の マーカーの ブロックを けす"
    //% robo.fieldEditor="imagedropdown" robo.fieldOptions.columns=7 robo.fieldOptions.width=350
    //% weight=95
    export function markerBack(robo: W26Robo): void {
        if (w26Tok("mback:" + robo)) return
        w26World("marker_back", W26_COLOR_IDS[robo])
    }

    // さいごに 反応した 1こに 起こす（v0.4.17・Miya 12/01）。マーカーの 2つと 対。空気を えらぶと けすと 同じ。スタートしなおすと もどる
    //% blockId=w26_last_set block="$last の 場所に $block を 設置する"
    //% block.shadow=minecraftBlock
    //% weight=94
    export function lastSet(last: W26Last, block: number): void {
        if (w26Tok("lset:" + last + ":" + block)) return
        w26World("last_set", W26_LAST_IDS[last] + "|" + blocks.nameOfBlock(block))
    }

    //% blockId=w26_last_back block="$last を けす"
    //% weight=93
    export function lastBack(last: W26Last): void {
        if (w26Tok("lback:" + last)) return
        w26World("last_set", W26_LAST_IDS[last] + "|air")
    }

    //% blockId=w26_monster block="$robo の マーカーで $kind を だす"
    //% robo.fieldEditor="imagedropdown" robo.fieldOptions.columns=7 robo.fieldOptions.width=350
    //% kind.fieldEditor="imagedropdown" kind.fieldOptions.columns=6 kind.fieldOptions.width=480 kind.fieldOptions.tooltips=true
    //% weight=85
    export function spawn(robo: W26Robo, kind: W26Monster): void {
        if (w26Tok("monster:" + robo + ":" + kind)) return
        w26World("monster", W26_COLOR_IDS[robo] + "|" + W26_MONSTER_IDS[kind])
    }

    //% blockId=w26_animal block="$robo の マーカーで $kind を だす"
    //% robo.fieldEditor="imagedropdown" robo.fieldOptions.columns=7 robo.fieldOptions.width=350
    //% kind.fieldEditor="imagedropdown" kind.fieldOptions.columns=5 kind.fieldOptions.width=400 kind.fieldOptions.tooltips=true
    //% weight=83
    export function spawnAnimal(robo: W26Robo, kind: W26Animal): void {
        if (w26Tok("animal:" + robo + ":" + kind)) return
        // いきもの（v0.4.8・Miya 11/23「モンスター・いきもの・そのほか で 分けたい」）。ワールドへの 送り方は モンスターと 同じ
        w26World("monster", W26_COLOR_IDS[robo] + "|" + W26_MONSTER_IDS[kind])
    }

    //% blockId=w26_fx block="$robo の マーカーで $fx を だす"
    //% robo.fieldEditor="imagedropdown" robo.fieldOptions.columns=7 robo.fieldOptions.width=350
    //% fx.fieldEditor="imagedropdown" fx.fieldOptions.columns=3 fx.fieldOptions.width=240 fx.fieldOptions.tooltips=true
    //% weight=80
    export function fx(robo: W26Robo, fx: W26Fx): void {
        if (w26Tok("fx:" + robo + ":" + fx)) return
        w26World("fx", W26_COLOR_IDS[robo] + "|" + W26_FX_IDS[fx])
    }

    //% blockId=w26_particle block="$robo の マーカーで $p を だす"
    //% robo.fieldEditor="imagedropdown" robo.fieldOptions.columns=7 robo.fieldOptions.width=350
    //% p.fieldEditor="imagedropdown" p.fieldOptions.columns=3 p.fieldOptions.width=192 p.fieldOptions.tooltips=true
    //% weight=78
    export function particle(robo: W26Robo, p: W26Particle): void {
        if (w26Tok("part:" + robo + ":" + p)) return
        w26World("particle", W26_COLOR_IDS[robo] + "|" + W26_PARTICLE_IDS[p])
    }

    //% blockId=w26_sound block="$s を ならす"
    //% weight=77
    export function sound(s: W26Sound): void {
        if (w26Tok("sound:" + s)) return
        // 音（v0.4.19・Miya 12/04）。あそぶ人に 鳴らす（Miya「〔あか〕の マーカーで…なんで」→ マーカーは いらない）
        w26Person("sound", W26_SOUND_IDS[s])
    }

    // 一覧から 外した（11/25 Miya「きえるブロックって冷静にいらないよね」→ マーカーを ブロックに する／もとに もどす で 作る）。前の プログラムは 動く
    //% blockId=w26_floor_off block="$floor の きえるブロックを けす"
    //% deprecated=1
    //% floor.fieldEditor="imagedropdown" floor.fieldOptions.columns=4 floor.fieldOptions.width=200
    //% weight=70
    export function floorOff(floor: W26Floor): void {
        if (w26Tok("floor_off:" + floor)) return
        w26World("floor_off", W26_COLOR_IDS[floor])
    }

    // 一覧から 外した（11/25 Miya「きえるブロックって冷静にいらないよね」→ マーカーを ブロックに する／もとに もどす で 作る）。前の プログラムは 動く
    //% blockId=w26_floor_on block="$floor の きえるブロックを もどす"
    //% deprecated=1
    //% floor.fieldEditor="imagedropdown" floor.fieldOptions.columns=4 floor.fieldOptions.width=200
    //% weight=65
    export function floorOn(floor: W26Floor): void {
        if (w26Tok("floor_on:" + floor)) return
        w26World("floor_on", W26_COLOR_IDS[floor])
    }

    //% blockId=w26_key_open block="もし あけようとした人が $item を もっていたら かぎを あける|そうでないなら あかない"
    //% inlineInputMode=external
    //% item.shadow=minecraftItem
    //% weight=62
    export function keyOpen(item: number): void {
        if (w26Tok("keyopen:" + item)) return
        // さわった とびら・チェストを、その人が item を もっていれば ひらく。もっていなければ ひらかない（チェストは その人だけ・はなれるまで）
        // もっているかは ワールドが さわった しゅんかんに 見る（どれを さわったかも ワールドが おぼえている）
        // チェストは 下見で 書きとめた ものを ワールドが つかう（さわった しゅんかんに きめる）。ここで 送るのは とびらの ため
        if (w26Probe) { w26Guards.push(w26Probe + "=" + w26ItemName(item)); return }
        w26World("key_open", w26ItemName(item))
    }

    //% blockId=w26_key_point block="もし あけようとした人の ★が $n $cmp なら かぎを あける|そうでないなら あかない"
    //% inlineInputMode=external
    //% n.defl=3 n.min=0 n.max=99
    //% weight=61
    export function keyPoint(n: number, cmp: W26Cmp): void {
        const c = W26_CMP_IDS[cmp]
        if (w26Tok("keypoint:" + n + ":" + c)) return
        // かぎを もっていたら と 同じ：さわった かぎブロックは ワールドが その人の ★を 見て 消す。チェストは 下見で 「@ge3」の 形で 教える（12/04 Miya）
        if (w26Probe) { w26Guards.push(w26Probe + "=@" + c + n); return }
        w26World("key_point", n + "|" + c)
    }

    //% blockId=w26_door_open block="$door の かぎブロックを あける"
    //% door.fieldEditor="imagedropdown" door.fieldOptions.columns=4 door.fieldOptions.width=200
    //% weight=60
    export function doorOpen(door: W26Door): void {
        if (w26Tok("door:" + door)) return
        w26World("door_open", W26_COLOR_IDS[door])
    }
}

//% color="#2E7D32" weight=80 block="あそぶ人" icon=""
namespace W26Player {
    //% blockId=w26_give block="$item を $n こ あげる"
    //% item.shadow=minecraftItem
    //% n.defl=1 n.min=1 n.max=64
    //% weight=100
    export function give(item: number, n: number): void {
        if (w26Tok("give:" + item + ":" + n)) return
        w26Person("give", w26ItemName(item) + "|" + Math.max(1, Math.round(n)))
    }

    //% blockId=w26_take block="$item を $n こ けす"
    //% item.shadow=minecraftItem
    //% n.defl=1 n.min=1 n.max=64
    //% weight=95
    export function take(item: number, n: number): void {
        if (w26Tok("take:" + item + ":" + n)) return
        // もちものから けす（Miya 11/23「けすも ほしい 個数つきで」）。もっている より 多ければ ある だけ
        w26Person("take", w26ItemName(item) + "|" + Math.max(1, Math.round(n)))
    }

    //% blockId=w26_effect_to block="$who に $effect を $seconds 秒 つける　つよさ $level"
    //% inlineInputMode=inline
    //% who.fieldEditor="imagedropdown" who.fieldOptions.columns=7 who.fieldOptions.width=448 who.fieldOptions.tooltips=true
    //% effect.fieldEditor="imagedropdown" effect.fieldOptions.columns=5 effect.fieldOptions.width=250
    //% seconds.defl=5 seconds.min=1 seconds.max=60
    //% level.defl=1 level.min=1 level.max=5
    //% weight=90
    export function effectTo(who: W26Target, effect: W26Effect, seconds: number, level: number): void {
        if (w26Tok("effect2:" + who + ":" + effect + ":" + seconds + ":" + level)) return
        w26Person("effect", W26_EFFECT_IDS[effect] + "|" + seconds + "|" + level + "|" + w26TargetId(who))
    }

    //% blockId=w26_pparticle_to block="$who に $p を だす"
    //% who.fieldEditor="imagedropdown" who.fieldOptions.columns=7 who.fieldOptions.width=448 who.fieldOptions.tooltips=true
    //% p.fieldEditor="imagedropdown" p.fieldOptions.columns=3 p.fieldOptions.width=192 p.fieldOptions.tooltips=true
    //% weight=85
    export function particleTo(who: W26Target, p: W26Particle): void {
        if (w26Tok("ppart2:" + who + ":" + p)) return
        w26Person("pparticle", W26_PARTICLE_IDS[p] + "|" + w26TargetId(who))
    }

    //% blockId=w26_effect block="$effect を $seconds 秒 つける　つよさ $level"
    //% deprecated=1
    //% effect.fieldEditor="imagedropdown" effect.fieldOptions.columns=5 effect.fieldOptions.width=250
    //% seconds.defl=5 seconds.min=1 seconds.max=60
    //% level.defl=1 level.min=1 level.max=5
    //% weight=90
    export function effect(effect: W26Effect, seconds: number, level: number): void {
        if (w26Tok("effect:" + effect + ":" + seconds + ":" + level)) return
        // つよさ 1〜5（マイクラの レベル I〜V）。上を 5で とめるのは、ジャンプ・うくが 強すぎると コースの 外へ 飛ぶため（Miya 11/23「強さも 決めたい」）
        w26Person("effect", W26_EFFECT_IDS[effect] + "|" + seconds + "|" + level)
    }

    //% blockId=w26_pparticle block="あそぶ人に $p を だす"
    //% deprecated=1
    //% p.fieldEditor="imagedropdown" p.fieldOptions.columns=3 p.fieldOptions.width=192 p.fieldOptions.tooltips=true
    //% weight=85
    export function particle(p: W26Particle): void {
        if (w26Tok("ppart:" + p)) return
        w26Person("pparticle", W26_PARTICLE_IDS[p])
    }

    //% blockId=w26_warp block="$robo の マーカーへ テレポートさせる"
    //% robo.fieldEditor="imagedropdown" robo.fieldOptions.columns=7 robo.fieldOptions.width=350
    //% weight=80
    export function warp(robo: W26Robo): void {
        if (w26Tok("warp:" + robo)) return
        w26Person("warp", W26_COLOR_IDS[robo])
    }

    //% blockId=w26_back block="スタートに もどす"
    //% weight=70
    export function back(): void {
        if (w26Tok("back")) return
        w26Person("back", "")
    }

    // 11/29 Miya「アウトゆかは やられる（kill）入れたい」→「やられるは 表現 考えたい。リスポーンする とか」。やられると「やられたとき」も 動き、さわった ベッドか スタートで 生きかえる
    //% blockId=w26_die block="リスポーンする"
    //% weight=69
    export function die(): void {
        if (w26Tok("die")) return
        w26Person("die", "")
    }

    //% blockId=w26_say block="メッセージ $text を だす"
    //% text.defl="やったね！"
    //% weight=60
    export function say(text: string): void {
        if (w26Tok("say:" + text.substr(0, 60))) return
        w26Person("say", text.substr(0, 40))   // ワールドが 出すのは 40字まで（w26set.js）
    }
}

//% color="#5B6BC0" weight=70 block="ゲーム" icon=""
namespace W26Game {
    //% blockId=w26_limit block="$seconds 秒で おわりに する"
    //% seconds.defl=60 seconds.min=0 seconds.max=600
    //% weight=100
    export function setLimit(seconds: number): void {
        if (w26Tok("limit:" + seconds)) return
        w26World("limit", "" + Math.max(0, seconds))
    }

    //% blockId=w26_point block="★を $n $change"
    //% n.defl=1 n.min=1
    //% weight=90
    export function point(n: number, change: W26Change): void {
        if (w26Tok("star:" + n + ":" + change)) return
        w26Person("point", "" + (change == W26Change.Sub ? 0 - n : n))
    }

    //% blockId=w26_wait block="$seconds 秒 まつ"
    //% seconds.defl=1 seconds.min=0 seconds.max=60
    //% weight=80
    export function wait(seconds: number): void {
        if (w26Tok("wait:" + seconds)) return
        const s = Math.max(0, seconds)
        if (w26Delay + s <= W26_DELAY_CAP) {
            w26Delay += s      // 待たない。あとの「する」が そのぶん おくれて動く（ワールドが数える）
            return
        }
        const me = w26Who, d = w26Delay
        loops.pause(s * 1000)
        w26Who = me
        w26Delay = d
    }

    //% blockId=w26_wait_tick block="$ticks tick まつ"
    //% ticks.defl=1 ticks.min=1 ticks.max=20
    //% weight=79
    export function waitTick(ticks: number): void {
        if (w26Tok("tick:" + ticks)) return
        // 1 tick ＝ 1/20 秒（Miya 11/23「1tick まつも つくれたりしないかな」）。ワールドが 数える
        wait(Math.max(1, Math.round(ticks)) / 20)
    }

    // 11/25 に 一覧から 外した（Miya「1だけ同意」・11/23「〇回 くりかえす は 用意しない」）→ 12/07 一覧に もどした（Miya：Day1 の デモ4＝くりかえしは チャレンジわく。v0.4.23）
    //% blockId=w26_repeat block="$times 回 くりかえす"
    //% times.defl=4 times.min=1 times.max=100
    //% handlerStatement=1
    //% weight=70
    export function repeat(times: number, handler: () => void): void {
        if (w26Dumping) {
            w26Toks.push("rep:" + times)
            handler()
            w26Toks.push("end")
            return
        }
        for (let i = 0; i < times; i++) handler()
    }

    //% blockId=w26_clear block="クリアに する"
    //% weight=60
    export function clear(): void {
        if (w26Tok("clear")) return
        w26Person("clear", "")
    }

    //% blockId=w26_gameover block="ゲームオーバーに する"
    //% weight=50
    export function gameOver(): void {
        if (w26Tok("gameover")) return
        w26Person("gameover", "")
    }

    // テストプレイ（v0.4.18）：製作区画 → テストステージ（アドベンチャー）。ワールドの areas.js の w26:test
    // テストステージの 中で うつと おわる（区画へ もどる）。チャットの イベントの 外では 動かない（知らせる だけ）
    //% blockId=w26_test_play block="テストプレイを はじめる"   // v0.4.26 Miya 12/11「おわる なら 対応は はじめる」（blockId は そのまま＝前の プログラムも 動く）
    //% weight=45
    export function testPlay(): void {
        if (w26Tok("tplay")) return
        player.execute(w26InChat ? "scriptevent w26:test" : "scriptevent w26:tmisuse")
    }

    //% blockId=w26_test_end block="テストプレイを おわる"
    //% weight=44
    export function testEnd(): void {
        if (w26Tok("tend")) return
        player.execute(w26InChat ? "scriptevent w26:home" : "scriptevent w26:tmisuse")
    }
}
