import { Controller, Get, Inject, Query } from "@nestjs/common";
import { DataSensorService } from "./datasensor.service";
import { DataSensorQueryDto } from "./datasensor.requestdto";
import { ApiTags } from "@nestjs/swagger";

@ApiTags('datasensors')
@Controller('datasensors')
export class DataSensorController {
    @Inject()
    private readonly dataSensorService: DataSensorService;

    @Get()
    async getAllDataSensors(@Query() query: DataSensorQueryDto) {
        return await this.dataSensorService.getAllDataSensors(query);
    }
}