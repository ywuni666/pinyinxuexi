// 硬编码词库数据
const WORD_LIBRARIES = {
  "超市": {
    core: [
      { pinyin: "shōu yín yuán", chinese: "收银员" },
      { pinyin: "huò jià", chinese: "货架" },
      { pinyin: "shāng pǐn", chinese: "商品" },
      { pinyin: "tuī chē", chinese: "推车" },
      { pinyin: "lǐ huò yuán", chinese: "理货员" }
    ],
    items: [
      { pinyin: "píng guǒ", chinese: "苹果" },
      { pinyin: "niú nǎi", chinese: "牛奶" },
      { pinyin: "miàn bāo", chinese: "面包" },
      { pinyin: "shuǐ guǒ", chinese: "水果" },
      { pinyin: "shū cài", chinese: "蔬菜" },
      { pinyin: "wán jù", chinese: "玩具" },
      { pinyin: "wèi shēng zhǐ", chinese: "卫生纸" }
    ],
    environment: [
      { pinyin: "chū kǒu", chinese: "出口" },
      { pinyin: "rù kǒu", chinese: "入口" },
      { pinyin: "dēng", chinese: "灯" },
      { pinyin: "qiáng", chinese: "墙" }
    ]
  },
  "医院": {
    core: [
      { pinyin: "yī shēng", chinese: "医生" },
      { pinyin: "hù shì", chinese: "护士" },
      { pinyin: "zhěn suǒ", chinese: "诊所" },
      { pinyin: "yào", chinese: "药" }
    ],
    items: [
      { pinyin: "tīng zhěn qì", chinese: "听诊器" },
      { pinyin: "yào xiāng", chinese: "药箱" },
      { pinyin: "zhēn tóu", chinese: "针头" },
      { pinyin: "wěn dù jì", chinese: "温度计" },
      { pinyin: "yào shuǐ", chinese: "药水" },
      { pinyin: "yī yuàn", chinese: "医院" }
    ],
    environment: [
      { pinyin: "chuāng hu", chinese: "窗户" },
      { pinyin: "dēng", chinese: "灯" },
      { pinyin: "qiáng", chinese: "墙" }
    ]
  },
  "公园": {
    core: [
      { pinyin: "huā", chinese: "花" },
      { pinyin: "shù", chinese: "树" },
      { pinyin: "căo píng", chinese: "草坪" },
      { pinyin: "cháng yǐ", chinese: "长椅" }
    ],
    items: [
      { pinyin: "qiū qiān", chinese: "秋千" },
      { pinyin: "huá tǐ", chinese: "滑梯" },
      { pinyin: "mù mǎ", chinese: "木马" },
      { pinyin: "niǎo", chinese: "鸟" },
      { pinyin: "hú dié", chinese: "蝴蝶" }
    ],
    environment: [
      { pinyin: "lù", chinese: "路" },
      { pinyin: "tài yáng", chinese: "太阳" },
      { pinyin: "yún", chinese: "云" }
    ]
  },
  "学校": {
    core: [
      { pinyin: "lǎo shī", chinese: "老师" },
      { pinyin: "xué sheng", chinese: "学生" },
      { pinyin: "jiào shì", chinese: "教室" },
      { pinyin: "hēi bǎn", chinese: "黑板" }
    ],
    items: [
      { pinyin: "shū bāo", chinese: "书包" },
      { pinyin: "qiān bǐ", chinese: "铅笔" },
      { pinyin: "shū", chinese: "书" },
      { pinyin: "zuò yè běn", chinese: "作业本" },
      { pinyin: "wén jù hé", chinese: "文具盒" }
    ],
    environment: [
      { pinyin: "zhuō zi", chinese: "桌子" },
      { pinyin: "yǐ zi", chinese: "椅子" },
      { pinyin: "chuāng", chinese: "窗" }
    ]
  },
  "动物园": {
    core: [
      { pinyin: "xìng xing", chinese: "猩猩" },
      { pinyin: "lǎo hǔ", chinese: "老虎" },
      { pinyin: "dà xiàng", chinese: "大象" },
      { pinyin: "cháng jǐng lù", chinese: "长颈鹿" },
      { pinyin: "hóu zi", chinese: "猴子" }
    ],
    items: [
      { pinyin: "lóng zi", chinese: "笼子" },
      { pinyin: "qiáo", chinese: "桥" },
      { pinyin: "pái zi", chinese: "牌子" },
      { pinyin: "shuǐ", chinese: "水" }
    ],
    environment: [
      { pinyin: "shù mù", chinese: "树木" },
      { pinyin: "cǎo dì", chinese: "草地" },
      { pinyin: "tiān kōng", chinese: "天空" }
    ]
  }
};

// 获取可用场景列表
function getAvailableScenes() {
  return Object.keys(WORD_LIBRARIES);
}

// 获取指定场景的词库
function getWordsByScene(scene) {
  return WORD_LIBRARIES[scene] || null;
}
