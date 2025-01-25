import { Test, TestingModule } from '@nestjs/testing';
import { InvesterController } from './invester.controller';
import { InvesterService } from './invester.service';

describe('InvesterController', () => {
  let investerController: InvesterController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [InvesterController],
      providers: [InvesterService],
    }).compile();

    investerController = app.get<InvesterController>(InvesterController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(investerController.getHello()).toBe('Hello World!');
    });
  });
});
