
"use client";

import { ShoppingCart, UtensilsCrossed } from "lucide-react";
import { buildKeywords, buildMeituanGroceryLink, buildMeituanWaimaiLink, openDeepLink } from "@/lib/deeplink";

export type Recipe = {
  name: string;
  main: string[];
  tags: string[];
  time: number;
  gear: string[];
  cost: string;
  calorie: number;
  protein: number;
  reason: string;
  steps: string[];
};

export default function RecipeCard({ recipe, city }: { recipe: Recipe; city: string }) {
  const keywords = buildKeywords(recipe);
  return (
    <div className="bg-white rounded-2xl shadow-soft border p-5 flex flex-col gap-4 hover:shadow-lg transition">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold">{recipe.name}</h3>
          <p className="text-sm text-gray-500 mt-1">
            ⏱ {recipe.time} 分钟 · 🧰 {recipe.gear.join("/")} · 💰 {recipe.cost}/份
          </p>
          <p className="text-xs text-gray-400 mt-1">{recipe.tags.join(" · ")}</p>
        </div>
        <span className="text-xs bg-brand-50 text-brand-700 px-2 py-1 rounded-full">
          {recipe.calorie} kcal · {recipe.protein}g 蛋白
        </span>
      </div>

      <div className="text-sm text-gray-700">
        <p className="font-medium mb-1">为何适合当前场景：</p>
        <p>{recipe.reason}</p>
      </div>

      <div className="text-sm text-gray-700">
        <p className="font-medium mb-1">快速做法（≤5步）：</p>
        <ol className="list-decimal list-inside space-y-1">
          {recipe.steps.map((s, i) => <li key={i}>{s}</li>)}
        </ol>
      </div>

      <div className="flex gap-3 pt-1">
        <button
          className="px-4 py-2 rounded-xl bg-brand-600 text-white text-sm hover:bg-brand-700 inline-flex items-center gap-2"
          onClick={() => openDeepLink(buildMeituanGroceryLink({ keywords, city }))}
        >
          <ShoppingCart size={16} /> 在美团买齐
        </button>
        <button
          className="px-4 py-2 rounded-xl bg-gray-900 text-white text-sm hover:opacity-95 inline-flex items-center gap-2"
          onClick={() => openDeepLink(buildMeituanWaimaiLink({ keywords, city }))}
        >
          <UtensilsCrossed size={16} /> 点同款外卖
        </button>
      </div>
    </div>
  );
}
