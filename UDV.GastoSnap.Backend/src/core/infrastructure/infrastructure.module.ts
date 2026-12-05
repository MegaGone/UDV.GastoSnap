import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UserSchema } from "./schemas/user.schema";
import { ExpenseSchema } from "./schemas/expense.schema";
import { S3Provider } from "./providers/s3.provider";
import { UserRepository } from "./repositories/user.repository";
import { ExpenseRepository } from "./repositories/expense.repository";
import { S3_INTERNAL_CLIENT, S3_INTERNAL_CLIENT_KEY, S3_PUBLIC_CLIENT, S3_PUBLIC_CLIENT_KEY } from "./providers/s3.client";
import { JwtTokenProvider } from "./providers/jwt-token.provider";
import { ITokenProvider } from "../domain/providers/token.provider";
import { ICryptoProvider } from "../domain/providers/crypto.provider";
import { IStorageProvider } from "../domain/providers/storage.provider";
import { IUserRepository } from "../domain/repositories/user.repository";
import { IExpenseRepository } from "../domain/repositories/expense.repository";
import { REDIS_CLIENT, RedisProvider } from "./providers/redis.provider";
import { BcryptCryptoProvider } from "./providers/bcrypt-crypto.provider";
import { ISessionStore } from "../domain/providers/session-store.provider";
import { RedisSessionStore } from "./providers/redis-session-store.provider";

@Module({
    imports: [
        TypeOrmModule.forFeature([UserSchema, ExpenseSchema]),
        JwtModule.register({}),
    ],
    providers: [
        S3_INTERNAL_CLIENT,
        S3_PUBLIC_CLIENT,
        RedisProvider,
        { provide: IStorageProvider, useClass: S3Provider },
        { provide: IUserRepository, useClass: UserRepository },
        { provide: IExpenseRepository, useClass: ExpenseRepository },
        { provide: ISessionStore, useClass: RedisSessionStore },
        { provide: ITokenProvider, useClass: JwtTokenProvider },
        { provide: ICryptoProvider, useClass: BcryptCryptoProvider },
    ],
    exports: [
        REDIS_CLIENT,
        ISessionStore,
        S3_INTERNAL_CLIENT_KEY,
        S3_PUBLIC_CLIENT_KEY,
        ITokenProvider,
        IUserRepository,
        IExpenseRepository,
        ICryptoProvider,
        IStorageProvider,
    ],
})
export class InfrastructureModule { }
