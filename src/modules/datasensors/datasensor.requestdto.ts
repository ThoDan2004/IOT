import { ApiProperty } from "@nestjs/swagger";

export class DataSensorRequestDto {
    @ApiProperty()
    temperature: number;
    @ApiProperty()
    humidity: number;
    @ApiProperty()
    brightness: number;
}

export class DataSensorQueryDto {
    @ApiProperty({ required: false, default: 1 })
    page: number;
    @ApiProperty({ required: false, default: 10 })
    limit: number;
    @ApiProperty({ required: false, default: "timestamp-ASC" })
    sort: string;
    @ApiProperty({ required: false })
    type: "himidity" | "temperature" | "brightness" | "timestamp" | "";
    @ApiProperty({ required: false })
    value?: string;
} 