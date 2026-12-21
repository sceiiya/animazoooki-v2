import series1 from '@/assets/images/series/1.jpg';
import series2 from '@/assets/images/series/2.jpg';
import series3 from '@/assets/images/series/3.jpg';
import series4 from '@/assets/images/series/4.jpg';
import series5 from '@/assets/images/series/5.jpg';
import series6 from '@/assets/images/series/6.jpg';
import series7 from '@/assets/images/series/7.jpg';
import series8 from '@/assets/images/series/8.jpg';
import series9 from '@/assets/images/series/9.jpg';
import series10 from '@/assets/images/series/10.jpg';
import series11 from '@/assets/images/series/11.jpg';
import series12 from '@/assets/images/series/12.jpg';
import series13 from '@/assets/images/series/13.jpg';
import series14 from '@/assets/images/series/14.jpg';
import series15 from '@/assets/images/series/15.jpg';

export interface Series {
  id: string;
  name: string;
  image: string;
}

export const seriesList: Series[] = [
  { id: "darling-in-franxx", name: "Darling in the Franxx", image: series1 },
  { id: "date-a-live", name: "Date A Live", image: series2 },
  { id: "eminence-in-shadow", name: "Eminence in Shadow", image: series3 },
  { id: "hololive", name: "Hololive", image: series4 },
  { id: "jujutsu-kaisen", name: "Jujutsu Kaisen", image: series5 },
  { id: "made-in-abyss", name: "Made in Abyss", image: series6 },
  { id: "mushoku-tensei", name: "Mushoku Tensei", image: series7 },
  { id: "nijisanji", name: "Nijisanji", image: series8 },
  { id: "no-game-no-life", name: "No Game No Life", image: series9 },
  { id: "overlord", name: "Overlord", image: series10 },
  { id: "reincarnated-sword", name: "Reincarnated as a Sword", image: series11 },
  { id: "spy-x-family", name: "Spy x Family", image: series12 },
  { id: "steins-gate", name: "Steins;Gate", image: series13 },
  { id: "tensura", name: "Tensura", image: series14 },
  { id: "vshojo", name: "VShojo", image: series15 },
];

export const getSeriesBySlug = (slug: string): Series | undefined => {
  return seriesList.find(s => s.id === slug);
};
