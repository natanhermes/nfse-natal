import { Module } from '@nestjs/common';
import { NfseService } from './nfse.service';
import { NfseController } from './nfse.controller';

@Module({
  providers: [NfseService],
  controllers: [NfseController]
})
export class NfseModule {}
