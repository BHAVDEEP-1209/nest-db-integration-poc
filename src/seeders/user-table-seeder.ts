import { User } from "src/entities/user-entity";
import { DataSource } from "typeorm";
import { Seeder, SeederFactoryManager } from "typeorm-extension";

export default class UserTableSeeder implements Seeder {

    async run(dataSource: DataSource) {
        const userRepo = dataSource.getRepository(User);
        console.log('userRepo', userRepo);
        const result = await userRepo.insert([
            {
                uuid: '38462d75-61e8-4c3e-853e-b13be3110eba',
                name: 'bhavdeep'
            },
            {
                uuid: '38462d75-61e8-4c3e-853e-b13be3110ebd',
                name: 'mohdeep'
            },
            {
                uuid: '38462d75-61e8-4c3e-853e-b13be3110ebc',
                name: 'dash'
            }
        ]);
        console.log('result', result);
    }
}