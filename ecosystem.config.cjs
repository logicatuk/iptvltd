module.exports = {
  apps: [
    {
      name: 'iptvltd',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3007',
      instances: 'max',
      exec_mode: 'cluster',
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      env: {
        NODE_ENV: 'production',
        PORT: 3007,
      },
    },
  ],
};
