module.exports = {
    default: {
        paths: ['features/**/*.feature'],
        requireModule: ['ts-node/register/transpile-only'],
        require: ['step-definitions/**/*.ts'],
        format: [
            'progress',
            'html:reports/cucumber-report.html',
        ],
    },
};