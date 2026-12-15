import babelParser from '@babel/eslint-parser';

export default [
    {
        ignores: ['dist'],
    },
    {
        files: ['**/*.{ts,tsx}'],
        languageOptions: {
            parser: babelParser,
            parserOptions: {
                requireConfigFile: false,
                babelOptions: {
                    parserOpts: {
                        plugins: ['jsx', 'typescript'],
                    },
                },
            },
        },
        rules: {
            'max-len': [
                'error',
                {
                    code: 100,
                    ignoreComments: true,
                    ignoreStrings: true,
                    ignoreTemplateLiterals: true,
                    ignoreUrls: true,
                },
            ],
        },
    },
];
