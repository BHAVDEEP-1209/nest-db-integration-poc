import { Module } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { TypeOrmModule as NestTypeOrmModule } from '@nestjs/typeorm';
import { dataSource, dataSourceOptions } from "ormconfig";

@Module({
    imports: [NestTypeOrmModule.forRootAsync({
        useFactory: async (configService: ConfigService) => dataSourceOptions(configService, 'root async module'),
        inject: [ConfigService],
        async dataSourceFactory() {
            return dataSource
        }
    })]
})
export class CustomNestTypeOrmModule { }