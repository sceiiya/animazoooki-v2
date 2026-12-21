export interface Article {
  id: string;
  title: string;
  author: string;
  summary: string;
  image: string;
  tags: string[];
  date: string;
}

export const articles: Article[] = [
  {
    id: "mushoku-tensei-anime-japan-2023",
    title: "Mushoku Tensei 2 Stage at Anime Japan 2023",
    author: "Koyel Sardar",
    summary: "The first season of Mushoku Tensei: Jobless Reincarnation shattered the audience. Rudeus' heart was ultimately broken, and he entered a melancholic phase due to Eris' letter. The wait is over as this year's Anime Japan is expected to deliver exciting news.",
    image: "https://staticg.sportskeeda.com/editor/2023/02/871d9-16757938399220-1920.jpg",
    tags: ["Isekai", "Magic", "Tragic"],
    date: "2023-02-15"
  },
  {
    id: "tensura-film-worldwide",
    title: "Tensura Film to be Released Worldwide",
    author: "animenewsnetwork",
    summary: "The highly celebrated isekai fantasy series That Time I Got Reincarnated as a Slime with over 30 million copies in circulation will be getting its first feature film entitled 'Scarlet Bond'. It has been announced that the film will be released internationally!",
    image: "https://cdn.animenewsnetwork.com/thumbnails/max500x600/encyc/A20736-2172185775.1528434403.jpg",
    tags: ["Fantasy", "Isekai", "Magic"],
    date: "2022-11-20"
  },
  {
    id: "nijisanji-ethyria-announcement",
    title: "NIJISANJI EN Announces 3rd Virtual YouTuber Group 'Ethyria'",
    author: "animenewsnetwork | ANYCOLOR Inc.",
    summary: "NIJISANJI English announced its third Virtual YouTuber group 'Ethyria'. Its members are Enna Alouette, Nina Kosaka, Reimu Endou and Millie Parfait. The girls will hold their first livestreams and reveal their debut single.",
    image: "https://cdn.shopify.com/s/files/1/0577/1254/1891/files/y7DTwXkaDymgZyEA7Nkf.jpg?v=1664945493",
    tags: ["VTuber", "3rd Wave NIJI-EN", "Ethyria"],
    date: "2021-10-08"
  }
];

export const getArticleById = (id: string): Article | undefined => {
  return articles.find((article) => article.id === id);
};
