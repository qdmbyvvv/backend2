import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductModule } from './product/product.module';

@Module({
  imports: [TypeOrmModule.forRoot({
    type:"postgres",
    username:"postgres",
    host:"localhost",
    port:5432,
    password:"20113008",
    database:"microservice",
    autoLoadEntities:true,
    synchronize:true
  }), ProductModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
