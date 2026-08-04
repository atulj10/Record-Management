import prisma from "../config/prisma";
import { ROLES } from "../constants/roles";
import { organizationRepository } from "../repositories/organization.repository";
import { userRepository } from "../repositories/user.repository";
import { comparePassword, hashPassword } from "../utils/password";
import { generateToken } from "../utils/jwt";
import {
  ConflictError,
  UnauthorizedError,
} from "../utils/errors";
import type { LoginInput, RegisterInput } from "../validators/auth.validator";

export const authService = {
  async register(input: RegisterInput) {
    const existingUser = await userRepository.findByEmailIncludingDeleted(
      input.email
    );
    if (existingUser) {
      throw new ConflictError("An account with this email already exists.");
    }

    const existingOrganization = await organizationRepository.findByEmail(
      input.email
    );
    if (existingOrganization) {
      throw new ConflictError("An organization with this email already exists.");
    }

    const passwordHash = await hashPassword(input.password);

    const result = await prisma.$transaction(async (tx) => {
      const organization = await organizationRepository.create(
        {
          name: input.organizationName,
          abbreviation: input.abbreviation.toUpperCase(),
          email: input.email,
        },
        tx
      );

      const owner = await userRepository.create(
        {
          organization_id: organization.id,
          name: input.ownerName,
          email: input.email,
          password: passwordHash,
          role: ROLES.OWNER,
        },
        tx
      );

      return { organization, owner };
    });

    const token = generateToken({
      userId: result.owner.id,
      organizationId: result.organization.id,
      role: result.owner.role,
    });

    return { token, user: result.owner, organization: result.organization };
  },

  async login(input: LoginInput) {
    const user = await userRepository.findByEmailWithPassword(input.email);
    if (!user) {
      throw new UnauthorizedError("Invalid email or password.");
    }

    const valid = await comparePassword(input.password, user.password);
    if (!valid) {
      throw new UnauthorizedError("Invalid email or password.");
    }

    const organization = await organizationRepository.findById(
      user.organization_id
    );
    if (!organization) {
      throw new UnauthorizedError("Organization not found.");
    }

    const token = generateToken({
      userId: user.id,
      organizationId: user.organization_id,
      role: user.role,
    });

    const { password: _password, ...publicUser } = user;

    return { token, user: publicUser, organization };
  },

  async me(userId: string, organizationId: string) {
    const user = await userRepository.findById(userId);
    if (!user || user.organization_id !== organizationId) {
      throw new UnauthorizedError("Invalid session.");
    }

    const organization = await organizationRepository.findById(organizationId);
    if (!organization) {
      throw new UnauthorizedError("Organization not found.");
    }

    return { user, organization };
  },
};
