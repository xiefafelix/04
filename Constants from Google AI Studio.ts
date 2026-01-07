
import { Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "第一届世界杯（1930年）是在哪个国家举办的？",
    options: ["巴西", "乌拉圭", "意大利", "法国"],
    correctIndex: 1,
    type: 'normal',
    hintText: "这个国家在南美洲，并且也是那一届的冠军。",
    encouragement: "开门红！看来你对历史了如指掌！"
  },
  {
    id: 2,
    text: "哪支球队获得过最多次世界杯冠军？",
    options: ["德国", "阿根廷", "巴西", "意大利"],
    correctIndex: 2,
    type: 'normal',
    hintText: "他们被称为“桑巴军团”，拥有五颗星。",
    encouragement: "五星巴西，实至名归！"
  },
  {
    id: 3,
    text: "在2022年卡塔尔世界杯决赛中，哪位球员上演了帽子戏法？",
    options: ["梅西", "内马尔", "姆巴佩", "本泽马"],
    correctIndex: 2,
    type: 'normal',
    hintText: "他是法国队的10号，在那场比赛中拼到了最后。",
    encouragement: "敏锐的洞察力！他确实是个进球机器。"
  },
  {
    id: 4,
    text: "世界杯历史上个人总进球数最多的球员是谁？（共16球）",
    options: ["梅西", "罗纳尔多", "克洛泽", "贝利"],
    correctIndex: 2,
    type: 'normal',
    hintText: "他是一位以稳定著称的德国前锋，参加过四届世界杯。",
    encouragement: "K神！永远的纪录保持者。"
  },
  {
    id: 5,
    text: "梅西职业生涯一共参加了几届世界杯？",
    options: ["3次", "4次", "5次", "6次"],
    correctIndex: 2,
    type: 'normal',
    hintText: "从2006年德国世界杯开始，他从未缺席。",
    encouragement: "从青涩少年到球王登基，你见证了历史！"
  },
  {
    id: 6,
    text: "哪位球员被称为“球王”，并唯一三次获得过世界杯冠军？",
    options: ["马拉多纳", "贝利", "齐达内", "克鲁伊夫"],
    correctIndex: 1,
    type: 'normal',
    hintText: "他来自巴西，是20世纪最伟大的足球运动员之一。",
    encouragement: "向贝利致敬！他是永远的传奇。"
  },
  {
    id: 7,
    text: "世界杯历史上单届进球最多的纪录是多少？（由方丹在1958年创造）",
    options: ["10球", "13球", "15球", "17球"],
    correctIndex: 1,
    type: 'normal',
    hintText: "这个数字在现代足球中几乎难以被打破，超过了12球。",
    encouragement: "太棒了！朱斯特·方丹的这个纪录至今无人能破。"
  },
  {
    id: 8,
    text: "2010年南非世界杯的官方主题曲叫什么名字？",
    options: ["The Cup of Life", "Waka Waka", "We Are One", "Live It Up"],
    correctIndex: 1,
    type: 'normal',
    hintText: "由夏奇拉（Shakira）演唱，旋律非常洗脑。",
    encouragement: "Waka Waka！非洲大陆的激情瞬间重现。"
  },
  {
    id: 9,
    text: "世界杯历史上最快进球纪录是在开场多少秒后攻入的？",
    options: ["11秒", "25秒", "45秒", "60秒"],
    correctIndex: 0,
    type: 'normal',
    hintText: "由土耳其球员哈坎·苏克在2002年创造。",
    encouragement: "瞬雷不及掩耳！11秒的纪录令人惊叹。"
  },
  {
    id: 10,
    text: "下一届世界杯（2026年）将由几个国家共同举办？",
    options: ["1个", "2个", "3个", "4个"],
    correctIndex: 2,
    type: 'normal',
    hintText: "这几个国家是：美国、加拿大和墨西哥。",
    encouragement: "完全正确！2026年我们将迎来首届由三个国家联办的世界杯。"
  }
];
