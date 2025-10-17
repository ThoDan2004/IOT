import { ApiProperty } from "@nestjs/swagger";

export class DataHistoryQueryDto {
    @ApiProperty({ required: false,default: 1 })
    page: number;
    @ApiProperty({ required: false, default: 10 })
    limit: number;
    @ApiProperty({ required: false, default: "timestamp-ASC" })
    sort: string;
    @ApiProperty({ required: false })
    status: string;
    @ApiProperty({ required: false, default: "" })
    type: "fan" | "led" | "air_conditioner" | "timestamp" | ""
} 