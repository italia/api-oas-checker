import { setDocumentUrl, setFilename } from '../actions.js';
import documentReducer from './documentReducer.js';

describe('documentReducer', () => {
  it('keeps the requested url when the filename is reset', () => {
    const state = [setDocumentUrl('https://example.com/openapi.yaml'), setFilename(null)].reduce(
      documentReducer,
      undefined
    );
    expect(state.url).toBe('https://example.com/openapi.yaml');
    expect(state.filename).toBeNull();
  });
});
