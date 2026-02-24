import { Injectable } from '@nestjs/common';

@Injectable()
export class ConceitosAutomaticoService {

    solucionaHome(): string {
        return 'Conceitos Automatico solucionada';
    }
}
