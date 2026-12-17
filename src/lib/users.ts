import type { User } from "@/types/social";

export const CURRENT_USER = {
  id: "1",
  name: "Nirmal",
  avatar: "N",
};

const USERS: User[] = [CURRENT_USER];

export function getUser(id: string) {
  return (
    USERS.find((u) => u.id === id) ?? { id, name: "unknown", avatar: "???" }
  );
}
