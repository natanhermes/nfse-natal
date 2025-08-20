import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { NfseModule } from './nfse/nfse.module';

@Module({
  imports: [NfseModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
