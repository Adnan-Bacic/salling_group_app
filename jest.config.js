module.exports = {
    preset: '@react-native/jest-preset',
    moduleFileExtensions: [
        "ts",
        "tsx",
        "js",
        "jsx",
        "json",
        "node"
    ],
    setupFiles: ['./jest.setup.js'],
    // stops the app from updating after the test is done
    fakeTimers: {
        enableGlobally: true,
    },
    // icon fonts are required from js
    transform: {
        '^.+\\.ttf$': require.resolve('@react-native/jest-preset/jest/assetFileTransformer.js'),
    },
    transformIgnorePatterns: [
        "/node_modules/(?!react-native|@react-native|react-navigation|@react-navigation|react-redux|redux|redux-thunk|immer|standard-navigation)"
    ]
};
