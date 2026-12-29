const {describe, it} = require('node:test');
const assert = require('node:assert/strict');

const {AI_PHOTO_DEFAULTS, aiPhotoText} = require('../../../../react/pages/settings/sections/aiPhotoTexts');

describe('"Foto da IA" texts (ui-crm#154, app-community#2141)', () => {
  it('reads the configs store and keeps a revised translation', () => {
    const calls = [];
    const translate = (...args) => {
      calls.push(args);
      return 'Avatar da IA';
    };
    assert.equal(aiPhotoText('title', 'aiPhoto', translate), 'Avatar da IA');
    assert.deepEqual(calls[0], ['configs', 'title', 'aiPhoto']);
  });

  it('falls back to pt-BR when the row is missing or still the formatted key', () => {
    assert.equal(aiPhotoText('button', 'aiPhotoSend', () => 'Ai Photo Send'), 'Enviar foto');
    assert.equal(aiPhotoText('message', 'aiPhotoInvalidType', () => ''), 'Escolha uma imagem (PNG, JPG ou WEBP).');
    assert.equal(aiPhotoText('label', 'aiFallback', null), 'IA');
  });

  it('keeps every pt-BR text under the 255 characters of the translation column', () => {
    Object.values(AI_PHOTO_DEFAULTS).forEach(group =>
      Object.entries(group).forEach(([key, text]) => {
        assert.ok(key.length <= 64, key);
        assert.ok(text.length <= 255, key);
      }),
    );
  });
});
