module.exports = {
  apps: [
    {
      name: "cozycorner-home-rental",
      script: "npm",
      args: "run dev",
      env: {
        NODE_ENV: "development",
      },
    },
  ],
};
