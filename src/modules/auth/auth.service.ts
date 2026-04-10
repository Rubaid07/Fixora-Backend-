import { randomBytes, pbkdf2Sync, timingSafeEqual } from "crypto";
import { prisma } from "@/lib/prisma";
import { AuthResponse, SigninInput, SignupInput } from "./auth.types";

const HASH_ITERATIONS = 310000;
const HASH_KEYLEN = 32;
const HASH_DIGEST = "sha256";

export class AuthService {
  async signup(input: SignupInput): Promise<AuthResponse> {
    const normalizedEmail = input.email.trim().toLowerCase();

    const existingUser = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (existingUser) {
      throw new Error("Email already registered");
    }

    const passwordSalt = randomBytes(16).toString("hex");
    const passwordHash = pbkdf2Sync(
      input.password,
      passwordSalt,
      HASH_ITERATIONS,
      HASH_KEYLEN,
      HASH_DIGEST,
    ).toString("hex");

    const user = await prisma.user.create({
      data: {
        name: input.name?.trim() || null,
        email: normalizedEmail,
        passwordHash,
        passwordSalt,
        wallet: { create: { balance: 0 } },
      },
    });

    return {
      id: user.id,
      name: user.name,
      email: user.email,
    };
  }

  async signin(input: SigninInput): Promise<AuthResponse> {
    const normalizedEmail = input.email.trim().toLowerCase();

    const user = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (!user || !user.passwordHash || !user.passwordSalt) {
      throw new Error("Invalid email or password");
    }

    const providedHash = pbkdf2Sync(
      input.password,
      user.passwordSalt,
      HASH_ITERATIONS,
      HASH_KEYLEN,
      HASH_DIGEST,
    ).toString("hex");

    const storedHashBuffer = Buffer.from(user.passwordHash, "hex");
    const providedHashBuffer = Buffer.from(providedHash, "hex");

    if (
      storedHashBuffer.length !== providedHashBuffer.length ||
      !timingSafeEqual(storedHashBuffer, providedHashBuffer)
    ) {
      throw new Error("Invalid email or password");
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
    };
  }
}
