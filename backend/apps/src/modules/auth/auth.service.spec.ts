import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { AuthService } from './services/auth.service';
import { AuthSigningService } from './services/auth-signing.service';
import { AuthValidateService } from './services/auth-validate.service';
import { AuthRefreshService } from './services/auth-refresh.service';
import { User } from '@common/entities/user.entity';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: AuthSigningService,
          useValue: {
            signTokens: jest.fn(),
            verifyAccess: jest.fn(),
            verifyRefresh: jest.fn(),
            decodeSub: jest.fn(),
          },
        },
        { provide: AuthValidateService, useValue: { validateUser: jest.fn() } },
        { provide: AuthRefreshService, useValue: { refresh: jest.fn() } },
        { provide: getRepositoryToken(User), useValue: { findOne: jest.fn() } },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
