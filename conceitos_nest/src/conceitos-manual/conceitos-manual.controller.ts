import { Controller, Get } from "@nestjs/common";
import { ConceitosManualService } from "./conceitos-manual.service";

@Controller('conceitos-manual')
export class ConceitosManualController {

    constructor(private readonly conceitosManualService: ConceitosManualService) {}
    
    @Get()
    Home(): string {
        return this.conceitosManualService.solucionaHome();
    }

    
    @Get('exemploderota')
    Conceitos(): string {
        return 'Exemplo de rota';
    }
}