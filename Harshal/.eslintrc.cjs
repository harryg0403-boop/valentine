module.exports = {
  env: { browser: true, es2021: true },
  extends: ['eslint:recommended', 'plugin:react/recommended', 'prettier'],
  parserOptions: { ecmaFeatures: { jsx: true }, ecmaVersion: 'latest', sourceType: 'module' },
  plugins: ['react', 'react-hooks', 'prettier'],
  rules: { 'prettier/prettier': 'error' },
  settings: { react: { version: 'detect' } },
}
