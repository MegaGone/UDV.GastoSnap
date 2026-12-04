import { INestApplication } from "@nestjs/common";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { apiReference, NestJSReferenceConfiguration } from "@scalar/nestjs-api-reference";

export type ScalarTheme = NestJSReferenceConfiguration["theme"];

export interface IScalarOptions {
    version: string;
    theme: ScalarTheme;
}

export class APIContractConfiguration {
    public static setup(
        _app: INestApplication<unknown>,
        { version, theme }: IScalarOptions,
    ): void {
        const options = new DocumentBuilder()
            .setTitle("GastoSnap API")
            .setDescription("GastoSnap — personal expense tracking with receipt photos")
            .setVersion(`/api/${version}`)
            .addTag("Auth")
            .addTag("Expenses")
            .build();

        const document = SwaggerModule.createDocument(_app, options);
        _app.use(
            "/api/docs",
            apiReference({
                theme: theme,
                content: document,
                metaData: {
                    title: "GastoSnap API",
                    ogDescription: "GastoSnap — personal expense tracking with receipt photos",
                },
            }),
        );
    }
}