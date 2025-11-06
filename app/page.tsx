
"use client";

import { useMemo, useState } from "react";
import RecipeCard, { type Recipe } from "@/components/RecipeCard";
import "./globals.css";

const CITY_DEFAULT = "北京";

const DEMO_RECIPES: Recipe[] = [
  {
    name: "微波鸡蛋金针菇盅",
    main: ["鸡蛋", "金针菇"],
    tags: ["清淡", "低油烟", "15分钟", "组会前不留味"],
    time: 12,
    gear: ["微波炉"],
    cost: "¥6-8",
    calorie: 260,
    protein: 18,
    reason: "蛋白稳定、清淡不冲味，适合组会/上课前。",
    steps: [
      "金针菇洗净切段放碗底，打2枚鸡蛋加少许盐/胡椒",
      "加1勺清水或高汤调匀，盖保鲜膜扎孔",
      "微波 600-700W 3-4 分钟，静置 1 分钟",
      "淋少许生抽/芝麻油（可选）",
      "撒葱花即可",
    ],
  },
  {
    name: "电饭煲鸡胸玉米杂蔬饭",
    main: ["鸡胸", "玉米", "胡萝卜"],
    tags: ["一锅到底", "高蛋白", "批量备餐", "30分钟"],
    time: 30,
    gear: ["电饭煲"],
    cost: "¥8-12",
    calorie: 520,
    protein: 35,
    reason: "一锅出餐，省洗省事，适合考试周批量备餐。",
    steps: [
      "米洗净→内胆加水，放盐",
      "鸡胸切丁腌5分钟（酱油/胡椒/少油）",
      "加入玉米粒、胡萝卜丁，启动快煮",
      "出锅拌匀，按口味加青豆/黑胡椒",
      "分装便当盒冷藏/冷冻",
    ],
  },
  {
    name: "一口锅番茄金枪鱼意面",
    main: ["意面", "番茄", "金枪鱼罐头"],
    tags: ["通宵耐饿", "复合碳水+蛋白", "15-20分钟"],
    time: 18,
    gear: ["锅"],
    cost: "¥10-15",
    calorie: 610,
    protein: 28,
    reason: "番茄稳糖、金枪鱼补蛋白，适合刷文献不犯困。",
    steps: [
      "锅内加水和盐，水开下意面",
      "并行炒番茄蒜末（也可直接下酱）",
      "倒入金枪鱼罐头拌匀，留少许油增香",
      "意面捞出入锅，少量煮面水调和",
      "关火拌罗勒/黑胡椒",
    ],
  },
];

export default function Page() {
  const [city, setCity] = useState(CITY_DEFAULT);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim();
    if (!q) return DEMO_RECIPES;
    return DEMO_RECIPES.filter((r) =>
      [r.name, ...r.main, ...r.tags].join(" ").includes(q)
    );
  }, [query]);

  const quickTags = ["通宵看文献", "组会当天", "实验室间隙", "考试周"];

  return (
    <div className="relative">
      <header className="sticky top-0 z-10 backdrop-blur bg-white/75 border-b">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl bg-brand-600 grid place-items-center text-white font-bold">G</div>
            <h1 className="text-lg font-semibold">研究生菜谱 Agent · 深链版 MVP</h1>
          </div>
          <div className="flex items-center gap-2">
            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="px-3 py-2 rounded-xl border text-sm"
              placeholder="城市"
            />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="bg-white rounded-2xl border shadow-soft p-5 mb-6">
          <div className="flex flex-col md:flex-row md:items-center gap-3">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 px-4 py-3 rounded-2xl border shadow-sm focus:outline-none"
              placeholder="你现在有什么食材/设备/时间？如：鸡蛋 微波炉 15分钟 清淡"
            />
            <span className="text-sm text-gray-500">{filtered.length} 道匹配</span>
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            {quickTags.map((tag) => (
              <button key={tag} onClick={() => setQuery(tag)} className="px-3 py-1.5 rounded-full border text-sm hover:bg-gray-50">
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((r, i) => <RecipeCard key={i} recipe={r} city={city} />)}
        </div>

        <p className="text-xs text-gray-400 mt-10">
          提示：深度链接/唤起策略需按目标平台的最新官方文档核验。此处scheme/https为占位示例，请替换为你验证可用的格式。
        </p>
      </main>
    </div>
  );
}
