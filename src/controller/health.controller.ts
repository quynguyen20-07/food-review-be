import {
    Controller,
    Get
} from '@nestjs/common';

@Controller('health')
export class HealthController {

    @Get()
    async healthCheck() {
        const timestampt = new Date()
        const date = `${timestampt.getMinutes()}:${timestampt.getHours()} ${timestampt.getDay()}-${timestampt.getMonth()}-${timestampt.getFullYear()}`
        return { date, message: "OK" };
    }
}
