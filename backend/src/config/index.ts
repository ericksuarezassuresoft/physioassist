export const env = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || "development",
  chromaHost: process.env.CHROMA_HOST || "localhost",
  chromaPort: Number(process.env.CHROMA_PORT) || 8000,
};
