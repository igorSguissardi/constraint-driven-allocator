#!/usr/bin/env node
import { AppDataSource } from "../config/typeorm.config";

// Inicializa a conexão e executa as migrations
AppDataSource.initialize()
  .then(async () => {
    console.log("Conexão com o banco de dados inicializada com sucesso!");
    
    try {
      // Executa todas as migrations pendentes
      const migrations = await AppDataSource.runMigrations();
      
      console.log(`Foram executadas ${migrations.length} migrations:`);
      migrations.forEach(migration => {
        console.log(`- ${migration.name}`);
      });
      
      console.log("Migrations executadas com sucesso!");
    } catch (error) {
      console.error("Erro ao executar migrations:", error);
    } finally {
      // Fecha a conexão
      await AppDataSource.destroy();
      console.log("Conexão com o banco de dados encerrada.");
    }
  })
  .catch(error => {
    console.error("Erro ao inicializar conexão com o banco de dados:", error);
  });
