import { Request, Response } from "express";
import { AuthService } from "./auth.service";
import { SigninInput, SignupInput } from "./auth.types";

const authService = new AuthService();

export class AuthController {
  async signup(req: Request, res: Response) {
    try {
      const { name, email, password } = req.body as SignupInput;

      if (!email || !password) {
        return res
          .status(400)
          .json({ message: "Email and password are required" });
      }

      const user = await authService.signup({ name, email, password });
      return res.status(201).json({ message: "Signup successful", user });
    } catch (error) {
      const message = (error as Error).message;

      if (message === "Email already registered") {
        return res.status(409).json({ message });
      }

      return res.status(500).json({ message });
    }
  }

  async signin(req: Request, res: Response) {
    try {
      const { email, password } = req.body as SigninInput;

      if (!email || !password) {
        return res
          .status(400)
          .json({ message: "Email and password are required" });
      }

      const user = await authService.signin({ email, password });
      return res.status(200).json({ message: "Signin successful", user });
    } catch (error) {
      const message = (error as Error).message;

      if (message === "Invalid email or password") {
        return res.status(401).json({ message });
      }

      return res.status(500).json({ message });
    }
  }
}
