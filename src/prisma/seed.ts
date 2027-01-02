// Creates the only account, or sets a new password when it already exists.
// Run it with `bun run seed`.
import { auth } from "@/lib/auth";
import { newAccountSchema } from "@/lib/zodSchema";
import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import { db } from "./db";

let isHidden = false;

// Shows what is typed, except while a password is typed.
const output = new Writable({
  write: (chunk, _encoding, callback) => {
    if (!isHidden) process.stdout.write(chunk);
    callback();
  },
});

const prompt = createInterface({
  input: process.stdin,
  output,
  terminal: process.stdin.isTTY,
});

const ask = (question: string) => prompt.question(question);

const askHidden = async (question: string) => {
  process.stdout.write(question);
  isHidden = true;
  const answer = await prompt.question("");
  isHidden = false;
  process.stdout.write("\n");

  return answer;
};

const seed = async () => {
  const { internalAdapter, password: passwords } = await auth.$context;
  const user = await db.orm.public.User.first();

  if (user) console.log(`Setting a new password for ${user.email}.`);

  const values = newAccountSchema.safeParse({
    email: user?.email ?? (await ask("Email: ")).trim(),
    password: await askHidden("New password: "),
    confirmPassword: await askHidden("Same password again: "),
  });

  if (!values.success) {
    values.error.issues.forEach(({ message }) => console.error(message));
    process.exitCode = 1;
    return;
  }

  const hash = await passwords.hash(values.data.password);
  const userId =
    user?.id ??
    (
      await internalAdapter.createUser(
        {
          name: "Owner",
          email: values.data.email.toLowerCase(),
          emailVerified: false,
        },
        { method: "email-password" },
      )
    ).id;

  const accounts = await internalAdapter.findAccounts(userId);

  if (accounts.some(({ providerId }) => providerId === "credential")) {
    await internalAdapter.updatePassword(userId, hash);
    await internalAdapter.deleteUserSessions(userId);
    console.log("Password changed. Every device has been logged out.");
    return;
  }

  await internalAdapter.linkAccount({
    userId,
    accountId: userId,
    providerId: "credential",
    password: hash,
  });
  console.log("Account created. You can log in now.");
};

try {
  await seed();
} finally {
  prompt.close();
  await db.close();
}
