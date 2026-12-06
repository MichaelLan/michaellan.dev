// Light Nord code theme for Shiki: Snow Storm background, darkened Frost/Aurora tokens (AA on #f8f9fb).
export const nordLight = {
  name: 'nord-light',
  type: 'light' as const,
  colors: {
    'editor.background': '#f8f9fb',
    'editor.foreground': '#2e3440',
  },
  tokenColors: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#6a7489', fontStyle: 'italic' } },
    { scope: ['keyword', 'storage', 'storage.type', 'keyword.control', 'keyword.operator.new', 'keyword.operator.expression'], settings: { foreground: '#4c6e99' } },
    { scope: ['keyword.operator', 'punctuation', 'meta.brace'], settings: { foreground: '#4c566a' } },
    { scope: ['string', 'string.quoted', 'markup.inline.raw'], settings: { foreground: '#4f7340' } },
    { scope: ['constant.numeric', 'constant.language', 'constant.character'], settings: { foreground: '#8b5a82' } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call'], settings: { foreground: '#2f6f80' } },
    { scope: ['entity.name.type', 'entity.name.class', 'support.type', 'support.class'], settings: { foreground: '#2c726f' } },
    { scope: ['variable.parameter', 'variable.other.constant', 'constant.other'], settings: { foreground: '#9a5640' } },
    { scope: ['entity.name.tag', 'entity.other.attribute-name', 'support.type.property-name', 'meta.object-literal.key'], settings: { foreground: '#4c6e99' } },
    { scope: ['variable', 'variable.other'], settings: { foreground: '#2e3440' } },
    { scope: ['markup.heading', 'entity.name.section'], settings: { foreground: '#4c6e99', fontStyle: 'bold' } },
    { scope: ['markup.inserted'], settings: { foreground: '#4f7340' } },
    { scope: ['markup.deleted'], settings: { foreground: '#a3444f' } },
  ],
};
