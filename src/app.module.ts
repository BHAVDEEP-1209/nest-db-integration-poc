import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { CustomNestTypeOrmModule } from './typeorm/type-orm-module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), CustomNestTypeOrmModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
