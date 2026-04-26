import { Module } from '@nestjs/common';
import { AccessControlCoreModule } from '@access-control/access-control.module';
import { PolicyService } from './services/policy.service';

@Module({
  imports: [AccessControlCoreModule],
  providers: [PolicyService],
  exports: [PolicyService],
})
export class PolicyModule {}
