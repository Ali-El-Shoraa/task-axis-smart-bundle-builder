import axios from "axios";

type PCItem = {
  id: string;
  name: string;
  price: number;
  category: string;
  incompatibleWith: string[];
};

export const fetchSitemapRoutes = async (): Promise<string[]> => {
  try {
    const response = await axios.get<PCItem[]>("http://localhost:3000/items");
    const items = response.data;

    const itemRoutes = items.map(
      (item) => `/product/${encodeURIComponent(item.id)}`,
    );

    const uniqueCategories = [
      ...new Set(items.map((item) => item.category)),
    ].filter((cat): cat is string => Boolean(cat));

    const categoryRoutes = uniqueCategories.map(
      (cat) => `/category/${encodeURIComponent(cat)}`,
    );

    const staticRoutes = ["/", "/about", "/contact", "/categories"];

    console.log(
      `✅ Sitemap Logic: ${itemRoutes.length} products & ${categoryRoutes.length} categories.`,
    );

    return [...staticRoutes, ...itemRoutes, ...categoryRoutes];
  } catch (error) {
    console.error("⚠️ Sitemap error: Fetch failed.", error);
    return ["/", "/about", "/contact", "/categories"];
  }
};
