import { ROLES } from "../constants/roles";
import { userRepository } from "../repositories/user.repository";
import {
  ConflictError,
  ForbiddenError,
  NotFoundError,
} from "../utils/errors";
import { getPaginationParams, buildPagination } from "../utils/pagination";
import { getSortParams } from "../utils/sort";
import { hashPassword } from "../utils/password";
import type { UserUpdateData } from "../repositories/user.repository";
import type {
  CreateUserInput,
  UpdateUserInput,
} from "../validators/user.validator";

export interface UserListParams {
  page?: number;
  limit?: number;
  search?: string;
  role?: string;
  sortBy?: string;
  sortOrder?: string;
}

interface AuthContext {
  userId: string;
  organizationId: string;
  role: string;
}

const USER_SORTABLE = [
  "name",
  "email",
  "role",
  "created_at",
  "updated_at",
] as const;

export const userService = {
  async listUsers(organizationId: string, query: UserListParams) {
    const { page, limit, skip, take } = getPaginationParams(
      query.page,
      query.limit
    );
    const { sortBy, sortOrder } = getSortParams(
      query.sortBy,
      query.sortOrder,
      USER_SORTABLE
    );

    const common = {
      organizationId,
      search: query.search,
      role: query.role,
    };

    const [users, total] = await Promise.all([
      userRepository.findMany({ ...common, sortBy, sortOrder, skip, take }),
      userRepository.count(common),
    ]);

    return {
      data: users,
      pagination: buildPagination(total, page, limit),
    };
  },

  async getUserById(organizationId: string, id: string) {
    const user = await userRepository.findById(id);
    if (!user || user.organization_id !== organizationId) {
      throw new NotFoundError("User not found.");
    }
    return user;
  },

  async createUser(actor: AuthContext, input: CreateUserInput) {
    if (actor.role === ROLES.ADMIN && input.role !== ROLES.EMPLOYEE) {
      throw new ForbiddenError(
        "Only the owner can create admins or change user roles."
      );
    }

    const existing = await userRepository.findByEmailIncludingDeleted(
      input.email
    );
    if (existing) {
      throw new ConflictError("A user with this email already exists.");
    }

    const passwordHash = await hashPassword(input.password);

    return userRepository.create({
      organization_id: actor.organizationId,
      name: input.name,
      email: input.email,
      password: passwordHash,
      role: input.role,
    });
  },

  async updateUser(
    actor: AuthContext,
    id: string,
    input: UpdateUserInput
  ) {
    const target = await userRepository.findById(id);
    if (!target || target.organization_id !== actor.organizationId) {
      throw new NotFoundError("User not found.");
    }

    if (input.role && actor.role !== ROLES.OWNER) {
      throw new ForbiddenError("Only the owner can change user roles.");
    }

    if (
      target.role === ROLES.OWNER &&
      input.role &&
      input.role !== ROLES.OWNER
    ) {
      const owners = await userRepository.countByRole(
        actor.organizationId,
        ROLES.OWNER
      );
      if (owners <= 1) {
        throw new ConflictError("Cannot remove the last owner.");
      }
    }

    if (input.email && input.email !== target.email) {
      const existing = await userRepository.findByEmailIncludingDeleted(
        input.email
      );
      if (existing) {
        throw new ConflictError("A user with this email already exists.");
      }
    }

    const data: UserUpdateData = {
      ...(input.name !== undefined ? { name: input.name } : {}),
      ...(input.email !== undefined ? { email: input.email } : {}),
      ...(input.role !== undefined ? { role: input.role } : {}),
    };
    if (input.password) {
      data.password = await hashPassword(input.password);
    }

    return userRepository.update(id, data);
  },

  async deleteUser(actor: AuthContext, id: string) {
    const target = await userRepository.findById(id);
    if (!target || target.organization_id !== actor.organizationId) {
      throw new NotFoundError("User not found.");
    }

    if (target.id === actor.userId && target.role === ROLES.OWNER) {
      throw new ForbiddenError("The owner cannot delete their own account.");
    }

    if (target.role === ROLES.OWNER && actor.role !== ROLES.OWNER) {
      throw new ForbiddenError("Only the owner can delete owners.");
    }

    if (actor.role === ROLES.ADMIN && target.role === ROLES.ADMIN) {
      throw new ForbiddenError("Only the owner can delete admins.");
    }

    if (target.role === ROLES.OWNER) {
      const owners = await userRepository.countByRole(
        actor.organizationId,
        ROLES.OWNER
      );
      if (owners <= 1) {
        throw new ConflictError("Cannot remove the last owner.");
      }
    }

    return userRepository.softDelete(id);
  },

  async restoreUser(actor: AuthContext, id: string) {
    const target = await userRepository.findByIdIncludingDeleted(id);
    if (!target || target.organization_id !== actor.organizationId) {
      throw new NotFoundError("User not found.");
    }
    return userRepository.restore(id);
  },
};
