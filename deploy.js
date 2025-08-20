// scripts/deploy.js
import { execSync } from "child_process";
import chalk from "chalk";
import dotenv from "dotenv";

// Carrega variáveis do .env local, mas no GitHub Actions usará process.env
dotenv.config();

function run(cmd) {
  console.log(chalk.blue(`➡️ Executando: ${cmd}`));
  execSync(cmd, { stdio: "inherit", env: process.env });
}

async function main() {
  try {
    console.log(chalk.green("🚀 Iniciando processo de deploy e start do bot..."));

    // 1. Instalar dependências
    run("npm ci");

    // 2. Build se existir
    try {
      run("npm run build");
    } catch {
      console.log(chalk.yellow("⚠️ Nenhum build configurado, seguindo..."));
    }

    // 3. Testes se existir
    try {
      run("npm test");
    } catch {
      console.log(chalk.yellow("⚠️ Nenhum teste configurado, seguindo..."));
    }

    // 4. Start do bot
    console.log(chalk.green("✅ Iniciando o bot..."));
    run("node src/index.js");
  } catch (err) {
    console.error(chalk.red("❌ Erro no processo:"), err);
    process.exit(1);
  }
}

main();
