import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export type TokenPayload = { userId: string; role: string };

export const signToken = (payload: TokenPayload) => jwt.sign(payload, env.jwtSecret, { expiresIn: "7d" });
export const verifyToken = (token: string) => jwt.verify(token, env.jwtSecret) as TokenPayload;
