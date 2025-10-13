import { TRANSACTION_KEY } from 'src/constant/transaction.constants';
import { SetMetadata } from '@nestjs/common';

export const Transactional = () => SetMetadata(TRANSACTION_KEY, true);
