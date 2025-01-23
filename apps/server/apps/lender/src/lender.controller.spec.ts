import { Test, TestingModule } from '@nestjs/testing';
import { LenderController } from './lender.controller';
import { LenderService } from './lender.service';

describe('LenderController', () => {
  let lenderController: LenderController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [LenderController],
      providers: [LenderService],
    }).compile();

    lenderController = app.get<LenderController>(LenderController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(lenderController.getHello()).toBe('Hello World!');
    });
  });
});
