import { Provider } from "@nestjs/common";
import { S3Client } from "@aws-sdk/client-s3";
import { ConfigService } from "@nestjs/config";
import { IStorageConfiguration } from "src/shared/configuration/storage.configuration";

export const S3_PUBLIC_CLIENT_KEY = "S3_PUBLIC_CLIENT";
export const S3_INTERNAL_CLIENT_KEY = "S3_INTERNAL_CLIENT";

function buildClient(endpoint: string, config: IStorageConfiguration): S3Client {
    return new S3Client({
        forcePathStyle: true,
        region: config.STORAGE_REGION,
        endpoint,
        credentials: {
            accessKeyId: config.STORAGE_ACCESS_KEY,
            secretAccessKey: config.STORAGE_SECRET_KEY,
        },
    });
}

export const S3_INTERNAL_CLIENT: Provider = {
    provide: S3_INTERNAL_CLIENT_KEY,
    inject: [ConfigService],
    useFactory: (configService: ConfigService): S3Client => {
        const config = configService.getOrThrow<IStorageConfiguration>("STORAGE");
        return buildClient(config.STORAGE_ENDPOINT, config);
    },
};

export const S3_PUBLIC_CLIENT: Provider = {
    provide: S3_PUBLIC_CLIENT_KEY,
    inject: [ConfigService],
    useFactory: (configService: ConfigService): S3Client => {
        const config = configService.getOrThrow<IStorageConfiguration>("STORAGE");
        return buildClient(config.STORAGE_PUBLIC_ENDPOINT, config);
    },
};
