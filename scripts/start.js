'use strict';

const envKeysToSanitize = [
  'HOST',
  'WDS_SOCKET_HOST',
  'WDS_SOCKET_PATH',
  'WDS_SOCKET_PORT',
  'DANGEROUSLY_DISABLE_HOST_CHECK',
];

for (const key of envKeysToSanitize) {
  const value = process.env[key];

  if (typeof value === 'string' && value.trim() === '') {
    delete process.env[key];
  }
}

require('react-scripts/scripts/start');
