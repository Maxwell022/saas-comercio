import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

const REQUIRED_VARS = [
  'DB_HOST',
  'DB_PORT',
  'DB_NAME',
  'DB_USER',
  'DB_PASSWORD',
] as const;

// Erros de configuração: tentar de novo não resolve.
const PERMANENT_ERRORS = [
  'ER_ACCESS_DENIED_ERROR',
  'ER_DBACCESS_DENIED_ERROR',
  'ER_BAD_DB_ERROR',
  'PUBLIC_KEY_RETRIEVAL_NOT_ALLOWED',
];

export function createTypeOrmOptions(
  config: ConfigService,
): TypeOrmModuleOptions {
  const missing = REQUIRED_VARS.filter((name) => !config.get<string>(name));
  if (missing.length > 0) {
    throw new Error(
      `Configuração do banco incompleta. Defina: ${missing.join(', ')} (veja server/.env.example).`,
    );
  }

  const port = Number(config.get<string>('DB_PORT'));
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('DB_PORT deve ser um número de porta entre 1 e 65535.');
  }

  return {
    type: 'mysql',
    host: config.get<string>('DB_HOST'),
    port,
    database: config.get<string>('DB_NAME'),
    username: config.get<string>('DB_USER'),
    password: config.get<string>('DB_PASSWORD'),
    charset: 'utf8mb4',
    extra: {
      // Sem TLS, o login do MySQL 8 precisa buscar a chave pública do servidor.
      // Só é seguro em rede local; em produção, use TLS e deixe desligado.
      allowPublicKeyRetrieval:
        config.get<string>('DB_ALLOW_PUBLIC_KEY_RETRIEVAL') === 'true',
    },
    // Entidades registradas com TypeOrmModule.forFeature() entram automaticamente.
    autoLoadEntities: true,
    // O schema é controlado pelos arquivos SQL em database/migrations.
    synchronize: false,
    retryAttempts: 5,
    retryDelay: 3000,
    verboseRetryLog: true,
    toRetry: (error: { code?: string }) =>
      !PERMANENT_ERRORS.includes(error.code ?? ''),
  };
}
