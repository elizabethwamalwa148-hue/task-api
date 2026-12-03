const toPort = (value) => {
  const port = Number(value);
  return Number.isInteger(port) && port > 0 ? port : 3000;
};

export const config = {
  port: toPort(process.env.PORT),
  nodeEnv: process.env.NODE_ENV ?? 'development',
};
