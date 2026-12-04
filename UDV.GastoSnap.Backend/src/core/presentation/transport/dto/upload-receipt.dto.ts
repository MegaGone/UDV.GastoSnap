import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsNotEmpty } from "class-validator";

export class UploadReceiptDto {
    @ApiProperty({ example: "receipt.jpg", description: "Original file name; its extension is kept in the object key." })
    @IsString()
    @IsNotEmpty()
    fileName: string;

    @ApiProperty({ example: "image/jpeg", description: "MIME type of the receipt photo to upload." })
    @IsString()
    @IsNotEmpty()
    contentType: string;
}
