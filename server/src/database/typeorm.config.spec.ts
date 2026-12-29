import { ConfigService } from '@nestjs/config';
import { createTypeOrmOptions } from './typeorm.config.js';

const validEnv = {
  DB_HOST: 'localhost',
  DB_PORT: '3307',
  DB_NAME: 'banco',
  DB_USER: 'usuario',
  DB_PASSWORD: 'segredo',
};

// get() simples para não ler o process.env de quem roda os testes.
const configWith = (env: Record<string, string>) =>
  ({ get: (name: string) => env[name] }) as unknown as ConfigService;

describe('createTypeOrmOptions', () => {
  it('monta a conexão a partir das variáveis de ambiente', () => {
    expect(createTypeOrmOptions(configWith(validEnv))).toMatchObject({
      type: 'mysql',
      host: 'localhost',
      port: 3307,
      database: 'banco',
      username: 'usuario',
      password: 'segredo',
    });
  });

  it('nunca altera o schema automaticamente', () => {
    expect(createTypeOrmOptions(configWith(validEnv)).synchronize).toBe(false);
  });

  it('só busca a chave pública do servidor quando habilitado', () => {
    expect(createTypeOrmOptions(configWith(validEnv)).extra).toEqual({
      allowPublicKeyRetrieval: false,
    });
    const env = { ...validEnv, DB_ALLOW_PUBLIC_KEY_RETRIEVAL: 'true' };
    expect(createTypeOrmOptions(configWith(env)).extra).toEqual({
      allowPublicKeyRetrieval: true,
    });
  });

  it('informa quais variáveis estão faltando', () => {
    const env = { ...validEnv, DB_HOST: '', DB_PASSWORD: '' };
    expect(() => createTypeOrmOptions(configWith(env))).toThrow(
      'Defina: DB_HOST, DB_PASSWORD',
    );
  });

  it.each(['abc', '0', '70000'])('rejeita DB_PORT inválida: %s', (DB_PORT) => {
    expect(() =>
      createTypeOrmOptions(configWith({ ...validEnv, DB_PORT })),
    ).toThrow('DB_PORT');
  });

  it('só tenta reconectar quando o erro pode ser temporário', () => {
    const { toRetry } = createTypeOrmOptions(configWith(validEnv));
    expect(toRetry?.({ code: 'ECONNREFUSED' })).toBe(true);
    expect(toRetry?.({ code: 'ER_ACCESS_DENIED_ERROR' })).toBe(false);
  });
});
