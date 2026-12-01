import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

const environment = ['development', 'production'];
const pluginDirectory = process.argv.includes('--demo') ? 'demo/node_modules/@rdlabo/capacitor-brotherprint' : '.';
const modulePath = join(pluginDirectory, 'ios/Sources/BrotherPrintPlugin/module.modulemap');
const packagePath = join(pluginDirectory, 'Package.swift');

type Env = (typeof environment)[number];

const headerPath: Record<Env, string> = {
  development:
    '../../../demo/ios/LocalPackages/BRLMPrinterKit/Sources/BRLMPrinterKit.xcframework/ios-arm64/BRLMPrinterKit.framework',
  production:
    '../../../../../../ios/LocalPackages/BRLMPrinterKit/Sources/BRLMPrinterKit.xcframework/ios-arm64/BRLMPrinterKit.framework',
};

const packagePathMap: Record<Env, string> = {
  development: './demo/ios/LocalPackages/BRLMPrinterKit',
  production: '../../../ios/LocalPackages/BRLMPrinterKit',
};

if (!environment.includes((process.argv as string[])[process.argv.length - 1])) {
  throw new Error('argv must be "development" or "production"');
}

const currentEnv = process.argv[process.argv.length - 1] as Env;
const oppositeEnv: Env = currentEnv === 'development' ? 'production' : 'development';

(() => {
  const content = readFileSync(modulePath, 'utf-8');
  const updated = content.replace(new RegExp(headerPath[oppositeEnv], 'g'), headerPath[currentEnv]);
  writeFileSync(modulePath, updated);
})();

(() => {
  const content = readFileSync(packagePath, 'utf-8');
  const updated = content.replace(new RegExp(packagePathMap[oppositeEnv], 'g'), packagePathMap[currentEnv]);
  writeFileSync(packagePath, updated);
})();
