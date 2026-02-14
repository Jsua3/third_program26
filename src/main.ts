import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
    // Crea una instancia de la aplicación Nest usando el módulo raíz
    const app = await NestFactory.create(AppModule);

    // Habilita CORS (para que puedas probar desde cualquier cliente)
    app.enableCors();

    // Inicia el servidor en el puerto 3000
    await app.listen(3000);
    console.log(`🚀 La aplicación está corriendo en: http://localhost:3000`);
}
bootstrap();