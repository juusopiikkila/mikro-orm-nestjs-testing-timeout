import { describe, it, expect, beforeEach, vi } from 'vitest';
import { AppService } from './app.service';
import { User } from './user.entity';
import { Test } from '@nestjs/testing';
import { EntityManager } from '@mikro-orm/sqlite';
import { getRepositoryToken } from '@mikro-orm/nestjs';

describe('AppService', () => {
  let service: AppService;

  beforeEach(async () => {
    const testModule = await Test.createTestingModule({
      providers: [
        AppService,
        {
          provide: EntityManager,
          useValue: {
            persistAndFlush: vi.fn(),
          },
        },
        {
          provide: getRepositoryToken(User),
          useValue: {
            findAll: vi.fn(),
          },
        },
      ],
    }).compile();

    service = testModule.get<AppService>(AppService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
