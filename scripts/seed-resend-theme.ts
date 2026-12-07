import { AppDataSource } from "../server/db";
import { Theme } from "../server/entities/Theme";

async function main() {
  await AppDataSource.initialize();
  const repo = AppDataSource.getRepository(Theme);

  const resendThemeData = {
    name: "resend-dark",
    displayName: "Resend Dark",
    colors: {
      background: "hsl(0, 0%, 0%)",
      foreground: "hsl(0, 0%, 98%)",
      primary: "hsl(0, 0%, 100%)",
      primaryForeground: "hsl(0, 0%, 4%)",
      secondary: "hsl(240, 5%, 10%)",
      secondaryForeground: "hsl(0, 0%, 98%)",
      accent: "hsl(240, 5%, 15%)",
      accentForeground: "hsl(0, 0%, 100%)",
      card: "hsl(240, 6%, 5%)",
      cardForeground: "hsl(0, 0%, 98%)",
      border: "hsl(240, 4%, 16%)",
      input: "hsl(240, 4%, 12%)",
      ring: "hsl(0, 0%, 100%)",
      muted: "hsl(240, 5%, 10%)",
      mutedForeground: "hsl(240, 5%, 65%)",
      dark: "hsl(0, 0%, 0%)",
      darkBlue: "hsl(240, 6%, 6%)",
      darkNavy: "hsl(240, 6%, 10%)",
      cyan: "hsl(0, 0%, 95%)",
      text: "hsl(0, 0%, 98%)",
    },
    fonts: {
      heading: "'Outfit', -apple-system, sans-serif",
      body: "'Plus Jakarta Sans', -apple-system, sans-serif",
      code: "JetBrains Mono, monospace"
    },
    animations: {
      transition: "0.2s"
    },
    isActive: true,
  };

  // Deactivate all themes
  await repo.createQueryBuilder().update(Theme).set({ isActive: false }).execute();

  let existing = await repo.findOne({ where: { name: "resend-dark" } });
  if (existing) {
    existing.displayName = resendThemeData.displayName;
    existing.colors = resendThemeData.colors;
    existing.fonts = resendThemeData.fonts;
    existing.animations = resendThemeData.animations;
    existing.isActive = true;
    await repo.save(existing);
    console.log(`Updated and activated existing Resend Dark theme (ID: ${existing.id})`);
  } else {
    const created = repo.create(resendThemeData);
    await repo.save(created);
    console.log(`Created and activated new Resend Dark theme (ID: ${created.id})`);
  }

  const allThemes = await repo.find();
  console.log(`Total themes in DB: ${allThemes.length}`);
  allThemes.forEach(t => console.log(`- [${t.isActive ? "ACTIVE" : " "}] ${t.name}: ${t.displayName}`));

  process.exit(0);
}

main().catch(err => {
  console.error("Failed to seed Resend theme:", err);
  process.exit(1);
});
