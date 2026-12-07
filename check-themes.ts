
import { AppDataSource } from "./server/db";
import { Theme } from "./server/entities/Theme";

async function checkThemes() {
  await AppDataSource.initialize();
  const repo = AppDataSource.getRepository(Theme);
  const count = await repo.count();
  console.log(`Total Themes: ${count}`);
  const themes = await repo.find();
  themes.forEach(t => {
    console.log(`ID: ${t.id}, Name: ${t.name}, DisplayName: ${t.displayName}, Active: ${t.isActive}`);
  });
  process.exit(0);
}

checkThemes().catch(err => {
  console.error(err);
  process.exit(1);
});
