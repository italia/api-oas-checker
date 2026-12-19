import { setDocumentFile, setDocumentText, setDocumentUrl, setFilename } from '../actions.js';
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

  it('forgets the uploaded file once its text is loaded', () => {
    const state = [setDocumentFile('openapi: 3.0.3'), setDocumentText('openapi: 3.0.3')].reduce(
      documentReducer,
      undefined
    );
    expect(state.file).toBeNull();
    expect(state.text).toBe('openapi: 3.0.3');
  });
});
