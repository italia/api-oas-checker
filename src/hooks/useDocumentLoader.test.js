import React from 'react';
import axios from 'axios';
import { render, waitFor } from '@testing-library/react';
import { setDocumentText } from '../redux/actions.js';
import { useDocumentLoader } from './useDocumentLoader.js';

const JSON_DOCUMENT = '{\n  "openapi": "3.0.3"\n}\n';

const Loader = ({ editorInstance, url, dispatch }) => {
  useDocumentLoader(editorInstance, url, null, null, dispatch);
  return null;
};

describe('useDocumentLoader', () => {
  const originalAdapter = axios.defaults.adapter;

  beforeEach(() => {
    axios.defaults.adapter = async (config) => ({
      data: JSON_DOCUMENT,
      status: 200,
      statusText: 'OK',
      headers: { 'content-type': 'application/json' },
      config,
    });
  });

  afterEach(() => {
    axios.defaults.adapter = originalAdapter;
  });

  it('loads a JSON document from a url as text', async () => {
    const setValue = jest.fn();
    const dispatch = jest.fn();
    const editorInstance = { getModel: () => ({ setValue }) };

    render(<Loader editorInstance={editorInstance} url="https://example.com/openapi.json" dispatch={dispatch} />);

    await waitFor(() => expect(setValue).toHaveBeenCalled());
    expect(setValue).toHaveBeenCalledWith(JSON_DOCUMENT);
    expect(dispatch).toHaveBeenCalledWith(setDocumentText(JSON_DOCUMENT));
  });
});
