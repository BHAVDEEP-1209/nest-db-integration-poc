import { ConfigService } from "@nestjs/config";
import { DataSource, DataSourceOptions } from "typeorm";
import { SeederOptions } from 'typeorm-extension';

require('dotenv').config(); // for data-source.ts as DI does not work there

let dataSourceInstance: DataSource | null = null;

export const dataSourceOptions = (configService: ConfigService, whoCalledThisFunction: string): DataSourceOptions & SeederOptions => {
    console.log('creating data Source options using config', Date.now(), whoCalledThisFunction);
    return ({
        type: 'postgres',
        host: 'localhost',
        port: configService.get<number>('DB_FORWARD_PORT'),
        username: configService.get<string>('DB_USER'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_DATABASE'),
        entities: ['dist/src/**/*entity.js'],
        synchronize: false,
        migrationsTableName: 'migrations',
        migrations: ['dist/src/migrations/*.js'],
        seedTableName: 'bhavdeepSeederTable',
        seeds: ['dist/src/seeders/*.js'],
        seedTracking: true,
    })
}

// this is only required for the commands like migrations etc.
export const dataSource = new DataSource(dataSourceOptions(new ConfigService(), 'data source file'));

// export const dataSource = (() => {
//     console.log('!dataSourceInstance', !dataSourceInstance);
//     if (!dataSourceInstance) {
//         dataSourceInstance = new DataSource(dataSourceOptions(new ConfigService()));
//         return dataSourceInstance;
//     }    
//     return dataSourceInstance;
// })();