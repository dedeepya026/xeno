import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: process.env.PORT || 4000,
  jwtSecret: process.env.JWT_SECRET || 'secret',
  shopifyApiVersion: process.env.SHOPIFY_API_VERSION || '2023-10'
};
