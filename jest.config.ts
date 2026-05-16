import type { Config } from 'jest';
import { createDefaultPreset } from 'ts-jest';

const preset = createDefaultPreset();

/**
 * @type {Config}
 * Jest configuration object with ts-jest preset and custom settings
 */
const config: Config = {
  ...preset,
  testEnvironment: 'node',
  transform: {
    ...preset.transform,
  },
};

export default config;
