import {
    LogoutUseCase,
    StoreUserUseCase,
    UploadMediaUseCase,
    RefreshTokenUseCase,
    StoreExpenseUseCase,
    FindExpensesUseCase,
    DeleteExpenseUseCase,
    AuthenticateUserUseCase,
} from "./use-cases";
import { Module } from "@nestjs/common";
import { SeedService } from "../infrastructure/services/seed.service";
import { InfrastructureModule } from "../infrastructure/infrastructure.module";

@Module({
    imports: [InfrastructureModule],
    exports: [
        LogoutUseCase,
        StoreUserUseCase,
        UploadMediaUseCase,
        RefreshTokenUseCase,
        StoreExpenseUseCase,
        FindExpensesUseCase,
        DeleteExpenseUseCase,
        AuthenticateUserUseCase,
    ],
    providers: [
        SeedService,
        LogoutUseCase,
        StoreUserUseCase,
        UploadMediaUseCase,
        RefreshTokenUseCase,
        StoreExpenseUseCase,
        FindExpensesUseCase,
        DeleteExpenseUseCase,
        AuthenticateUserUseCase,
    ],
})
export class ApplicationModule { }
