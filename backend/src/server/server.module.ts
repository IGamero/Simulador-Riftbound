// src/server/server.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
// import { CardsModule } from './cards/cards.module';
// import { DecksModule } from './decks/decks.module';
// import { AuthModule } from './auth/auth.module';

@Module({
    imports: [
        TypeOrmModule.forRoot({
            type: 'mariadb',
            host: 'localhost',
            port: 3306,
            username: 'root',
            password: 'tu_password',
            database: 'card_game',
            autoLoadEntities: true,
            synchronize: true,
        }),
        UsersModule,
        // CardsModule,
        // DecksModule,
        // AuthModule,
    ],
})
export class ServerModule { }
