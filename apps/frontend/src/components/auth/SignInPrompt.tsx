import { SignInButton } from "@clerk/react";
import styles from "../features/Features.module.css";

interface SignInPromptProps {
  action: string;
}

export function SignInPrompt({ action }: SignInPromptProps) {
  return (
    <section className={styles.input}>
      <h2>Sign in required</h2>
      <p>Sign in to {action}.</p>
      <SignInButton mode="modal">
        <button type="button">Log In</button>
      </SignInButton>
    </section>
  );
}
