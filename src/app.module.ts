import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { TsMorphMetadataProvider } from '@mikro-orm/reflection';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { User } from './user.entity';
import { SqliteDriver } from '@mikro-orm/sqlite';

@Module({
  imports: [
    MikroOrmModule.forRoot({
      driver: SqliteDriver,
      metadataProvider: TsMorphMetadataProvider,
      autoLoadEntities: true,
      dbName: 'mikro-orm.db',
    }),
    MikroOrmModule.forFeature([User]),
  ],
  providers: [AppService],
})
export class AppModule {}
