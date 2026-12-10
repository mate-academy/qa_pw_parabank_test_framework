import { camelCaseToPhrase, capitalize } from './stringHelpers';

export function parseTestTreeHierarchy(fileName, logger) {
  const testFolder = 'tests/';
  // Windows paths use '\', so normalize them to '/' first
  const normalizedFileName = fileName.replaceAll('\\', '/');

  // The last part is always the test file name, so only folders are left
  const folders = normalizedFileName
    .substring(normalizedFileName.indexOf(testFolder) + testFolder.length)
    .split('/')
    .slice(0, -1);

  const attributes = folders.map(folder =>
    capitalize(camelCaseToPhrase(folder)),
  );

  logger.debug(`Parsed test hierarchy: ${JSON.stringify(attributes)}`);

  return attributes;
}
