import { camelCaseToPhrase, capitalize } from './stringHelpers';

export function parseTestTreeHierarchy(fileName, logger) {
    const normalizedFileName = fileName.replace(/\\/g, '/');

    const testFolderIndex = normalizedFileName.lastIndexOf('/tests/');

    if (testFolderIndex === -1) {
        logger.warn(`Could not find tests folder in path: ${fileName}`);
        return [];
    }

    const relativePath = normalizedFileName.substring(
        testFolderIndex + '/tests/'.length
    );

    const attributes = relativePath
        .replace(/\.spec\.js$/, '')
        .split('/')
        .map(attribute => capitalize(camelCaseToPhrase(attribute)));

    logger.debug(`Parsed test hierarchy: ${JSON.stringify(attributes)}`);

    return attributes;
}
